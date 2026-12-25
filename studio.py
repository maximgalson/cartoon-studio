"""Local vertical cartoon builder. No account or network required for rendering."""
from pathlib import Path
import math, json, shutil, wave, array, sys, os, random, argparse, subprocess as sp
os.chdir(Path(__file__).resolve().parent)
arg=argparse.ArgumentParser()
arg.add_argument('--voice',choices=['fx','files','local','demo'],default='fx')
arg.add_argument('--width',type=int,choices=[360,540,720,1080],default=720)
opts=arg.parse_args()
for name in ['ffmpeg','ffprobe','node']:
    if not shutil.which(name):sys.exit('Install '+name+' and reopen terminal.')
if not Path('node_modules/playwright').is_dir(): sys.exit('Run npm ci --ignore-scripts first.')
data=json.loads(Path('episode.json').read_text(encoding='utf-8-sig'))
if not 1<=len(data['lines'])<=100:sys.exit('Use 1 to 100 lines in episode.json.')
if not isinstance(data.get('finalText',''), str) or len(data.get('finalText',''))>19:
    sys.exit('Use up to 19 characters in finalText.')
if opts.voice=='demo' and not Path('effects').is_dir():
    sys.exit('Restore the effects folder for demo mode.')
if opts.voice=='demo':
    demo=[('A', 'Ты сколько раз нажал «Печать»?'), ('B', 'Один.'), ('A', 'Тут ещё девяносто девять копий!'), ('B', 'Ну, он же не печатал…')]
    if [(x['who'],x['text']) for x in data['lines']]!=demo:sys.exit('Demo voices only match the original lines. Use --voice files or --voice fx.')
fps=24
sr=48000
for ver in range(1,10000):
    folder=Path('out')/('v%03d'%ver)
    if not folder.exists():break
else:sys.exit('All numbered output folders are in use. Archive earlier renders.')
folder.mkdir(parents=True)
shutil.copyfile('episode.json',folder/'episode.json')
def run(*a):return sp.check_output(list(map(str,a)))
def track(i,s):
    if opts.voice=='fx':return None
    if opts.voice=='demo':
        path=Path('demo-voices')/('%02d.wav'%i)
        if not path.is_file():sys.exit('Restore demo-voices or use --voice fx.')
    elif opts.voice=='files':
        files=[Path('voices')/('%02d.%s'%(i,x)) for x in ('mp3','wav','m4a','aiff')]
        found=[f for f in files if f.is_file()]
        if len(found)!=1:sys.exit('Expected one recording: voices/%02d.wav or .mp3, .m4a, .aiff'%i)
        path=found[0]
    else:
        path=folder/('%02d.wav'%i)
        if sys.platform=='darwin':
            path=path.with_suffix('.aiff')
            run('say','-v',os.getenv('VOICE_'+s['who'],'Milena'),'-r',175 if s['who']=='A' else 150,'-o',path,'--',s['text'])
        elif shutil.which('espeak-ng'):
            run('espeak-ng','-v','ru','-s',165 if s['who']=='A' else 143,'-w',path,'--',s['text'])
        else:sys.exit('Install a local Russian voice (espeak-ng), use --voice files or --voice fx.')
    raw=run('ffmpeg','-v','error','-i',path,'-af','highpass=f=75','-ac',1,'-ar',sr,'-f','s16le','-')
    samples=array.array('h',raw)
    if not samples or max(map(abs,samples))<100:sys.exit('Empty recording '+str(i))
    gain=min(7,21000/max(map(abs,samples)))
    return array.array('h',(round(x*gain) for x in samples))
def clock(t):
    m=round(t*1000)
    return '%02d:%02d:%02d,%03d'%(m//3600000,m//60000%60,m//1000%60,m%1000)
mix=array.array('h',[0])*round(sr*.36)
srt=[]
for i,s in enumerate(data['lines'],1):
    if s['who'] not in ['A','B'] or s['shot'] not in ['A','B','wide']:sys.exit(f'Check speaker and shot on line {i}.')
    if not 0<len(s['text'].strip())<=51 or not 0<=s['pause']<=8:sys.exit(f'Check text length (1–51) and pause (0–8) on line {i}.')
    snd=track(i,s)
    start=s['start']=len(mix)/sr
    if snd is None:
        snd=array.array('h',[0])*round(sr*max(.74,len(s['text'])/14))
        s['env']=[round(.4+.37*math.sin(j*.68),2) for j in range(math.ceil(len(snd)/1000))]
    else:
        s['env']=[round(min(1,(sum(x*x for x in snd[j:j+1000])/1000)**.5/4150),3) for j in range(0,len(snd),1000)]
    mix.extend(snd)
    end=s['end']=len(mix)/sr
    mix.extend(array.array('h',[0])*round(s['pause']*sr))
    srt.append(f"{i}\n{clock(start)} --> {clock(end)}\n{s['text']}\n\n")
frames=math.ceil(len(mix)/2000)
mix.extend(array.array('h',[0])*(frames*2000-len(mix)))
rng=random.Random(741)
paper=[.03,.22]+[data['lines'][-1]['end']+.15+.116*k for k in range(12)]
# Cues are anchored to the dialogue so pauses and other voices can change.
fx=Path('effects')
if fx.is_dir():
    def put(name,t,gain=1):
        with wave.open(str(fx/(name+'.wav')),'rb') as f:
            assert f.getparams()[:3]==(1,2,sr)
            cue=array.array('h',f.readframes(f.getnframes()))
        start=round(t*sr)
        for k in range(max(0,-start),min(len(cue),len(mix)-start)):
            i=k+start
            fade=min(1,(len(mix)-1-i)/960)
            duck=1-.56*min(1,max(0,(i/sr-.305)/.055)) if name=='feed' else 1
            mix[i]=max(-30300,min(30300,mix[i]+round(cue[k]*gain*fade*duck)))
    put('feed',paper[0]-.03)
    for i,(before,after) in enumerate(zip(data['lines'],data['lines'][1:])):
        gap=after['start']-before['end']
        if before['shot']==after['shot'] or gap>=.50:continue
        if gap>=.28:put('turn',after['start']-.28)
        elif gap>=.19:put('pan',after['start']-.2)
    put('counter',paper[2]-.125)
    put('batch',paper[2])
else:
    # Basic fallback for sketches without an effects directory.
    for t in paper+[s['start']-.074 for s in data['lines']]:
        begin=round(t*sr)
        for k in range(min(8500,len(mix)-begin)):
            r=k/sr
            v=(rng.random()-.5)*math.exp(-28*r)+.4*math.exp(-79*r)*math.sin(1111*r)
            mix[begin+k]=max(-30400,min(30400,mix[begin+k]+round(v*(7300 if t in paper else 3800))))
with wave.open(str(folder/'mix.wav'),'wb') as f:
    f.setparams((1,2,sr,0,'NONE',''));f.writeframes(mix.tobytes())
(folder/'captions.srt').write_text(''.join(srt),encoding='utf8')
(folder/'timeline.json').write_text(json.dumps(dict(**data,frames=frames,fps=fps,paper=paper,width=opts.width,mode=opts.voice),ensure_ascii=False),encoding='utf8')
run('node','render.mjs',folder)
mp4=folder/'film.mp4'
streams=json.loads(run('ffprobe','-v','error','-show_streams','-of','json',mp4))['streams']
v=next(s for s in streams if s['codec_type']=='video')
a=next(s for s in streams if s['codec_type']=='audio')
assert (v['codec_name'],a['codec_name'],v['width'],v['height'],int(v['nb_frames']))==('h264','aac',opts.width,opts.width*16//9,frames)
assert abs(float(a['duration'])-frames/fps)<.055
run('ffmpeg','-v','error','-xerror','-i',mp4,'-f','null','-')
run('ffmpeg','-v','error','-i',mp4,'-vf',f'fps={8*fps/frames},scale=198:352,tile=4x2:padding=3','-frames:v',1,folder/'check.jpg')
print(str(mp4.resolve()),frames,'frames',round(frames/fps,2),'seconds',opts.voice)

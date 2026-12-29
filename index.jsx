import {BasicCaptions} from './basic-captions.element';
import {AudioParticles} from './audio-particles.element';
import {Audio} from '@remotion/media';
import React from 'react';
import {
 AbsoluteFill,
 Composition,
 registerRoot,
 staticFile,
 useCurrentFrame,
 Sequence,
 Interactive,
 Img,
 interpolate,
 useVideoConfig,
} from 'remotion';
const words=['신림동에 눈이 내려요.','외출 전, 미끄러운 길을 조심하세요.'];
function Forecast({answer=false,particles=false}){
 const front=particles?{position:'relative'}:null;
 const f=useCurrentFrame(), t=f/30;
 const caption=t>=1.22&&t<3.1?words[0]:t>=3.64&&t<6.49?words[1]:'';
 return <AbsoluteFill style={{background:'linear-gradient(#122859,#487bc1 61%,#cde6ff)',color:'white',fontFamily:'Malgun Gothic, Apple SD Gothic Neo,sans-serif',textAlign:'center'}}>
 {particles&&<AudioParticles
  name="제목 파티클"
  from={30}
  audioSrc={staticFile('voice.mp3')}
  playAudio={false}
  startTimeInSeconds={-5}
  inputGainDb={30}
  density={50}
  width={720}
  height={414}
  color="#c9ecff"
  style={{position:'absolute',top:0,left:0,opacity:interpolate(f,[30,45],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),maskImage:'linear-gradient(black 75%,transparent)'}}
 />}
 <div style={{marginTop:100,fontSize:27,letterSpacing:4,color:'#bbdbff',...front}}>서울  /  신림동</div>
 <div style={{marginTop:20,fontSize:76,fontWeight:900,letterSpacing:-4,...front}}>{t<3.55?'오늘은 눈':'빙판길 주의'}</div>
 <div style={{fontSize:28,color:'#d2edff',marginTop:16,...front}}>{t<3.55?'하얗게 물드는 거리':'천천히 걸어가세요'}</div>
 <svg viewBox="0 0 720 1280" style={{position:'absolute',inset:0}}>
 <circle cx="518" cy="460" r="84" fill="#fff1bd"/>
 <path d="M0 650L165 490L390 710L530 596L720 742V1280H0Z" fill="#628dc9"/>
 <path d="M0 747Q250 600 720 800V1280H0" fill="#e4f1ff"/>
 {Array.from({length:16},(_,i)=><g transform={'translate('+((i*171)%750)+' '+(665+i*14)+') scale('+(0.48+i*.036)+')'} key={i}>
 <path d="M-6 0V-60H6V0" fill="#1a3560"/><path d="M0-180L-69-32H69Z" fill="#183c65"/><path d="M0-186L-42-98L-6-117L20-98L43-98Z" fill="white"/></g>)}
 <path d="M0 880Q300 790 720 920V1280H0" fill="#f8fbff"/>
 {Array.from({length:125},(_,i)=><circle key={i} cx={(i*173)%720+Math.sin(i+f/36)*16} cy={(i*251+f*(1+i%4))%940} r={1+i%5} fill="white" opacity=".76"/>)}</svg>
 <div style={{position:'absolute',bottom:78,width:'100%',fontSize:22,color:'#395789'}}>날씨 릴스 실습용 가상 예보</div>
 <Sequence from={30} name="내레이션">{answer?<Audio src={staticFile('voice.mp3')} />:<CaptionedAudio />}</Sequence>
 {answer&&caption&&<div style={{position:'absolute',bottom:215,width:'100%',fontSize:34,fontWeight:700}}><span style={{background:'#112849',padding:'16px 23px',borderRadius:12}}>{caption}</span></div>}
 </AbsoluteFill>
}
const WeatherEnd=()=>{
 const frame=useCurrentFrame();
 const {fps,durationInFrames}=useVideoConfig();
 return <AbsoluteFill style={{background:'linear-gradient(to bottom,#112957,#357bd4)',fontFamily:'Malgun Gothic, Apple SD Gothic Neo,sans-serif'}}>
  <AbsoluteFill style={{alignItems:'center',justifyContent:'center'}}>
   <Img
    src={staticFile('snow.svg')}
    style={{
     width:320,
     scale:interpolate(frame,[0,durationInFrames-1],[1,1.1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
    }}
   />
  </AbsoluteFill>
  <Interactive.Div
   name="마무리 문구"
   style={{
    position:'absolute',
    top:856,
    width:'100%',
    textAlign:'center',
    color:'white',
    fontSize:54,
    fontWeight:700,
    opacity:interpolate(frame,[0,0.5*fps],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
    translate:interpolate(frame,[0,0.5*fps],['0px 30px','0px 0px'],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
   }}
  >내일도 만나요!</Interactive.Div>
 </AbsoluteFill>;
};
const WeatherFinal=()=><>
 <Sequence durationInFrames={240} name="Answer"><Forecast answer particles/></Sequence>
 <Sequence from={240} durationInFrames={90} name="WeatherEnd"><WeatherEnd/></Sequence>
</>;
const Root=()=><>
 {['Practice','Answer'].map(id=><Composition key={id} id={id} component={Forecast} defaultProps={{answer:id==='Answer'}} durationInFrames={240} fps={30} width={720} height={1280}/>)}
 <Composition
  id="CaptionedAudio"
  component={CaptionedAudio}
  durationInFrames={182}
  fps={30}
  width={720}
  height={1280}
 />
 <Composition
  id="WeatherEnd"
  component={WeatherEnd}
  durationInFrames={90}
  fps={30}
  width={720}
  height={1280}
 />
 <Composition
  id="WeatherFinal"
  component={WeatherFinal}
  durationInFrames={330}
  fps={30}
  width={720}
  height={1280}
 />
</>;
registerRoot(Root);

const CaptionedAudioInner = () => {
 return (
  <>
   <Audio src={staticFile('voice.mp3')} />
   <BasicCaptions
    captions={[
     {
      text: '실림동에',
      startMs: 380,
      endMs: 1000,
      timestampMs: 690,
      confidence: null,
     },
     {
      text: ' 눈이',
      startMs: 1000,
      endMs: 1280,
      timestampMs: 1140,
      confidence: null,
     },
     {
      text: ' 내려요.',
      startMs: 1280,
      endMs: 2420,
      timestampMs: 1850,
      confidence: null,
     },
     {
      text: ' 외출전',
      startMs: 2780,
      endMs: 3760,
      timestampMs: 3270,
      confidence: null,
     },
     {
      text: ' 미끄러운',
      startMs: 3760,
      endMs: 4320,
      timestampMs: 4040,
      confidence: null,
     },
     {
      text: ' 길을',
      startMs: 4320,
      endMs: 4680,
      timestampMs: 4500,
      confidence: null,
     },
     {
      text: ' 조심하세요.',
      startMs: 4680,
      endMs: 6048,
      timestampMs: 5364,
      confidence: null,
     },
    ]}
   />
  </>
 );
};

export const CaptionedAudio = Interactive.create({
 Component: CaptionedAudioInner,
 layout: 'absolute-fill',
});

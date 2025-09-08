import React from 'react'
import { useState,useEffect } from 'react';
import Nav from './Nav';
import ban1 from '../assets/ban1.mp4'
import ban2 from '../assets/ban2.mp4'
import ban4 from '../assets/ban4.mp4'
import Container from '@mui/material/Container';
import Rotate from '@mui/icons-material/RotateLeft';
import RecordVoice from '@mui/icons-material/RecordVoiceOver';
import PlaceIcon from '@mui/icons-material/Place';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Tabs from '@mui/material/Tabs';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import three1 from '../assets/rider.png'
import three2 from '../assets/blkScoot.png'
import three3 from '../assets/vida-web.png'
import Know1 from '../assets/dual.svg';
import Know2 from '../assets/couple.png';
import Know3 from '../assets/helmet.png';
import Know4 from '../assets/Exchange.png';
import Arrow from '@mui/icons-material/ArrowOutward';
import SingleOwner from '../assets/SingleOwner.png'
import BackArrow from '@mui/icons-material/ArrowBackIosNew';
import sc1 from '../assets/sc1.png'
import sc2 from '../assets/sc2.png'
import sc3 from '../assets/sc3.png'
import sc4 from '../assets/sc4.jpg'
import sc5 from '../assets/sc5.png'
import sc6 from '../assets/sc6.jpg'
import sc7 from '../assets/sc7.jpg'
import sc8 from '../assets/sc8.webp'
import sc9 from '../assets/sc9.webp'
import sc10 from '../assets/sc10.png'
import sc11 from '../assets/sc11.png'
import sc12 from '../assets/sc12.png'
import xt1 from '../assets/xt1.png'
import xt2 from '../assets/xt2.png'
import xt3 from '../assets/xt3.png'
import xt4 from '../assets/xt4.png'
import xt5 from '../assets/xt5.png'
import xt6 from '../assets/xt6.png'
import xt7 from '../assets/xt7.png'
import xt8 from '../assets/xt8.png'
import xt9 from '../assets/xt9.png'
import xt10 from '../assets/xt10.png'
import xt11 from '../assets/xt11.png'
import xt12 from '../assets/xt12.png'
import xt13 from '../assets/xt13.png'
import xt14 from '../assets/xt14.jpg'
import xt15 from '../assets/xt15.png'
import xt16 from '../assets/xt16.png'
import Dot from '@mui/icons-material/FiberManualRecord';
import xtreme1 from '../assets/bannerImage00.jpg'
import xtreme2 from '../assets/xtreme2.png'
import xtreme3 from '../assets/xtreame3.jpg'
import xtreme4 from '../assets/xtreme4.png'
import LinearProgress from '@mui/material/LinearProgress';
import Slider from '@mui/material/Slider';
import FormControl from '@mui/material/FormControl';
import Input from '@mui/material/Input';
import InputAdornment from '@mui/material/InputAdornment';
import Currency from '@mui/icons-material/CurrencyRupee';
import Snackbar from '@mui/material/Snackbar';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import li1 from '../assets/3.png'
import li2 from '../assets/li2.png'
import li3 from '../assets/li3.png'
import li4 from '../assets/li4.png'
import li5 from '../assets/li5.png'
import li6 from '../assets/li6.png'
import li7 from '../assets/li7.png'
import li8 from '../assets/li8.png'
import li9 from '../assets/li9.png'
import li10 from '../assets/li10.png'
import li11 from '../assets/li11.png'
import li12 from '../assets/li12.png'
import li13 from '../assets/li13.png'
import li14 from '../assets/li14.png'
import li15 from '../assets/li15.png'
import li16 from '../assets/li16.png'
import li17 from '../assets/li17.png'
import li18 from '../assets/li18.png'
import glamour from '../assets/glamour.mp4'
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import scc1 from '../assets/scc1.png'
import scc2 from '../assets/scc2.png'
import scc3 from '../assets/scc3.png'
import scc4 from '../assets/scc4.png'
import scc5 from '../assets/scc5.png'
import scc6 from '../assets/scc6.png'
import part1 from '../assets/part-1(1).png'
import part2 from '../assets/part-1(2).png'
import part3 from '../assets/part-1(3).png'
import part4 from '../assets/part-1(4).png'
import part5 from '../assets/part-1(5).png'
import part6 from '../assets/part6.png'
import hel1 from '../assets/hel1.png'
import hel2 from '../assets/hel2.png'
import hel3 from '../assets/hel3.png'
import hel4 from '../assets/hel4.png'
import hel5 from '../assets/hel5.svg'
import hel6 from '../assets/hel6.png'
import kit1 from '../assets/kit1.png'
import kit2 from '../assets/kit2.png'
import kit3 from '../assets/ki3.png'
import kit4 from '../assets/kit4.png'
import par1 from '../assets/par1.png'
import par2 from '../assets/par2.png'
import par3 from '../assets/par3.png'
import par4 from '../assets/par4.png'
import par5 from '../assets/par5.png'
import par6 from '../assets/par6.png'
import oth1 from '../assets/oth1.png'
import oth2 from '../assets/oth2.png'
import oth3 from '../assets/oth3.png'
import oth4 from '../assets/oth4.png'
import oth5 from '../assets/oth5.png'
import oth6 from '../assets/oth6.png'
import Marquee from 'react-fast-marquee'
import marq1 from '../assets/marq1.png'
import marq2 from '../assets/marq2.png'
import marq3 from '../assets/marq4.svg'
import marq4 from '../assets/marq3.png'
import marq5 from '../assets/marq5.png'
import DownloadIcon from '@mui/icons-material/Download';
import FooterPage from './FooterPage';
import lanch1 from '../assets/lanch1.png'
import lanch2 from '../assets/lanch2.png'
import lanch3 from '../assets/lanch3.png'
import lanch4 from '../assets/lanch4.png'
import cc1 from '../assets/cc1.png'
import cc2 from '../assets/cc2.png'
import cc3 from '../assets/cc3.png'
import cc4 from '../assets/cc4.png'
import cc5 from '../assets/cc5.png'
import xmr1 from '../assets/xmr1.png'
import xmr2 from '../assets/xmr2.png'
import xmr3 from '../assets/xmr3.png'
import xmr5 from '../assets/xmr5.png'
import pre1 from '../assets/pre1.png'
import pre2 from '../assets/pre2.png'
import pre3 from '../assets/pre3.png'
import pre4 from '../assets/pre4.png'
import scooter1 from '../assets/scooter1.png'
import scooter2 from '../assets/scooter2.png'
import scooter3 from '../assets/scooter3.svg'
import scooter4 from '../assets/scooter4.png'
import scooter5 from '../assets/scooter5.png'
import {useNavigate} from 'react-router-dom'
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import { forwardRef } from 'react';
import Link from '@mui/material/Link';
import Close from '@mui/icons-material/Close';
import InputLabel from '@mui/material/InputLabel';
import NativeSelect from '@mui/material/NativeSelect';


const Transition =forwardRef(function Transition(props, ref) {
  return <Slide direction="bottom" ref={ref} {...props} />;
});
function Home() {
  const [count,setCount]=useState(0)
  useEffect(()=>{
    const intervel=setInterval(()=>{
      setCount((perv)=>perv + 1)
    },15000)
    return()=>clearInterval(intervel)
  },[])
  const videos=[glamour,ban1,ban4,ban2]
  const videoClip=videos[count%videos.length]

  const [progress, setProgress] =useState(0);
  useEffect(() => {
  const timer = setInterval(() => {
    setProgress((prevProgress) => (prevProgress >= 100 ? 0 : prevProgress + 1));
  }, 160);
  return () => {
      clearInterval(timer);
  };
  }, []);

  const [active,setActive]=useState('btn1')
  const styleActive=(btn)=>({
     backgroundColor:active===btn ? "red":'gray',
     borderColor:active===btn ? 'red':'gray',
     marginRight:'1px',marginTop:'10px',
     color:'white',
     borderRadius:0,
     height:56,width:180,
     fontSize:'19px',fontWeight:600
  })

   const navigate=useNavigate()
   const handleBooking=()=>{
     navigate('/bookingPage')
   }
   const handleVida=()=>{
    navigate('/vida')
   }
   const handleSpare=()=>{
    navigate('/spare')
   }
    const [opened, setOpened] = useState(false);
     const handleClickOpen = () => {
       setOpened(true);
     }
  
  const minDistence=10
  const [line,setLine]=useState([97,440])
  const handleSlider=(event,newvalue,activeTum)=>{
    if(activeTum===0){
      setLine([Math.min(newvalue[0],line[1]-minDistence),line[1]])
    }else{
      setLine([line[0],Math.max(newvalue[1],line[0]+minDistence)])
    }
  }
  const handleInput=(index,newval)=>{
    const updated=[...line]
    updated[index]=Number(newval)
    line(updated)
  }
  const [line2,setLine2]=useState(["50000","250000"])
  const handleThumb=(event,newval1,activeTum1)=>{
    if(activeTum1===0){
      setLine2([Math.min(newval1[0]),line2[1]])
    }else{
      setLine2([line2[0],Math.max(newval1[1])])
    }
  }
  const handleInput2=(index1,newvalue1)=>{
   const upadated=[...line2]
   upadated[index1]=Number(newvalue1)
   line2(upadated)
  }
  const [open,setOpen]=useState(false)
  const handleCLick=()=>{
    setOpen(true)
  }
  const handleClose=(event)=>{
    setOpened(false);
  }
  const[scooter,setScooter]=useState([97,160])
  const handelScooter=(event,newValues,activeThumb1)=>{
   if(activeThumb1===0){
    setScooter([Math.min(newValues[0],scooter[1]-minDistence),scooter[1]])
   }else{
    setScooter([scooter[0],Math.max(newValues[1],scooter[0]+minDistence)])
   }
  }
  const handleInput3=(index,newval)=>{
      const updated=[...scooter]
      updated[index]=Number(newval)
      scooter(updated)
  }
  const [scootPrice,setScootPrice]=useState([70000,150000])
  const handlePrice=(event,newvl,thumb)=>{
    if(thumb===0){
      setScootPrice([Math.min(newvl[0]),scootPrice[1]])
    }else{
      setScootPrice([scootPrice[0],Math.max(newvl[1])])
    }
  }
  const hnadleInput4=(index,newvalue)=>{
    const updated=[...scootPrice]
    updated[index]=Number(newvalue)
    scootPrice(updated)
  }
  const imageList=[
    {img:li1,name:'HF DELUXE'},{img:li2,name:'XTREME 125R'},
    {img:li3,name:'HF 100'},{img:li11,name:'XTREME 160R'},
    {img:li4,name:'SPLENDOR+'},{img:li12,name:'XTREME 160R 4V'},
    {img:li5,name:'PASSION+'},{img:li13,name:'XPLUS 200 4V'},
    {img:li6,name:'SPLENDOR XTEC'},{img:li14,name:'XPLUS 210'},
    {img:li7,name:'GLAMOUR'},{img:li15,name:'XTREME 250R'},
    {img:li8,name:'SPLENDOR+ XTEC'},{img:li16,name:'MAVERICK 440'},
    {img:li9,name:'SUPER SPLENDOR'},{img:li17,name:'KARIZMA XMR'},
    {img:li10,name:'GLAMOUR X'},{img:li18,name:'HARLEY-DAVIDSON'},
  ]
  const [state,setState]=useState(0)
  const handlePrev=()=>{
    if(state>0){
    setState((prev)=>(prev - 1 + imageList.length) % imageList.length)
    }
  }
  const handleNext=()=>{
setState((prev)=>(prev + 1) % imageList.length) 
  }
const nextImage = (state + 1) % imageList.length; 
  const scootImg=[
    {img:scc1,name:'DESTINI PRIME'},{img:scc4,name:'NEW DESTINI 125'},
    {img:scc2,name:'PLEASURE+XTEC'},{img:scc5,name:'XDOOM 125'},
    {img:scc3,name:'XDOOM'},{img:scc6,name:'XDOOM 160'}
  ]
   const [scoot,setScoot]=useState(0)
   const handleScootNext=()=>{
    setScoot((prev)=>(prev + 1) % scootImg.length)
   }
   const handleScootPrev=()=>{
    setScoot((perv)=>(perv - 1 + scootImg.length) % scootImg.length)
   }
   const nextImg2= scoot+1 %scootImg.length

   const[update,setUpdate]=useState('li1')
   const spares=[
    {img:part1,name:`SPLENDER FIREFY GOLDEN GRAPICS`,rate:1399},
    {img:part5,name:`GOD IDOL-LORD KANESHA`,rate:249},
    {img:part2,name:`KIT REAR TOOL HUGGER`,rate:460},
    {img:part4,name:`MATT PHANTOM KARIZMA SEAT`,rate:749},
    {img:part3,name:`MOBILE & ACTION CAMERA HOLDER`,rate:4850},
    {img:part6,name:`XPLUS RALLY RIDING KIT`,rate:46000},
   ]
   const [startIndex,setStartIndex]=useState(0)
   const showtoImage=4
   const handleSparePrev=()=>{
    if(startIndex>0){
      setStartIndex(startIndex-2)
    }
   }
   const handleSpareNext=()=>{
    if(showtoImage+startIndex<spares.length){
      setStartIndex(startIndex+2)
    }
   }
   const styleUpdate=(btnn)=>({
    borderBottom:update===btnn ?'3px solid red':'none',
    fontWeight:update===btnn ? 700 : 400,
   })
   const helmetList=[
    {img:hel1,name:'MAVRICK VINTAGE FF HELMET BLACK',rate:'5150'},{img:hel4,name:'XMR BRAZEN EMINENT',rate:'3050'},
    {img:hel2,name:'MAVRICK THUNDER FULL FACE',rate:'1350'},{img:hel5,name:'XPLUS 160R MOTOCROSS',rate:'2450'},
    {img:hel3,name:'ARMENDO SERIES MOTOCROSS',rate:'3250'},{img:hel6,name:'XTREME 120R TORNADO WHITE',rate:'2150'},
   ]
   const luggages =[
     {img:kit1,name:'CONVERTIBLE TANK BAG GLAMOUR',rate:'1200'},
     {img:kit2,name:'KIT SIDE BLACK BOX',rate:'1280'},
     {img:kit3,name:'MAGNATIC TANK BAG',rate:'3600'},
     {img:kit4,name:'MAGNATIC TANK BAG XMR',rate:'2800'},
   ]
   const parts=[
    {img:par1,name:'SPEEDOMETER SPLENDER PLUS',rate:'2300'},{img:par4,name:'ENGINE CYLINDER BLOCK KIT',rate:'2210'},
    {img:par2,name:'SPEEDOMETER PASSION PLUS',rate:'1700'},{img:par5,name:'ENGINE CYLINDER XPLUS 160R',rate:'1200'},
    {img:par3,name:'REAR SHOCK ABSORBR XPLUS',rate:'3250'},{img:par6,name:'CHAIN SPROCKET KIT-XPLUS 160',rate:'1100'},
   ]
   const others=[
     {img:oth1,name:'4T PLUS 10W-30 ENGINE OIL',rate:'390'},{img:oth2,name:'RIDING KIT FOG LAMBS-440 ',rate:'4300'},
     {img:oth3,name:'COOL PLUS COOLENT OIL',rate:'290'},{img:oth4,name:'BAR END MIRROR KIT',rate:'2100'},
     {img:oth5,name:'PREMIUM NUMBER LOCK',rate:'680'},{img:oth6,name:'SMART INTERCOM HELMET DEVICE',rate:'8300'},
   ]
   const lanchImg=[
    {src:lanch1,title:'XPLUS 210',engine:'210 cc',max:'20.7 nm'},
    {src:lanch2,title:'XTREME 250R',engine:'250 cc',max:'25 nm'},
    {src:lanch3,title:'GLAMOUR X',engine:'125 cc',max:'10.5 nm'},
    {src:lanch4,title:'KARIZMA XMR',engine:'210 cc',max:'20.4 nm'},
  ]
  const [slider,setSlider]=useState(0)
  const handleLanchNext=()=>{
    if(slider < lanchImg.length-2 ){
      setSlider(slider+1)
    }
  }
  const handleLanchPrev=()=>{
    if(slider>0){
      setSlider(slider-1)
    }
  }
  const ccImg=[
    {src:cc1,title:'SPLENDER +XTEC',engine:'97.2 cc',max:'8.05 nm'},
    {src:cc2,title:'SPLENDER +',engine:'97.2 cc',max:'8.05 nm'},
    {src:cc3,title:'SPLENDER + 2.0',engine:'97.2 cc',max:'8.05 nm'},
    {src:cc4,title:'HF DELUXE',engine:'97.2 cc',max:'8.05 nm'},
    {src:cc5,title:'PASSION PLUS',engine:'97.2 cc',max:'8.05 nm'},
  ]
   const handleLanchNext1=()=>{
    if(slider < ccImg.length-2 ){
      setSlider(slider+1)
    }
  }
  const cc125=[
    {src:lanch3,title:'GLAMOUR X',engine:'125 cc',max:'10.5 nm'},
    {src:xmr1,title:'XTREME 125R',engine:'124.7 cc',max:'10.5 nm'},
    {src:xmr2,title:'SUPER SPLENDOR',engine:'124.7 cc',max:'10.5 nm'},
    {src:xmr3,title:'GLAMOUR',engine:'124.7 cc',max:'10.5 nm'},
    {src:xmr5,title:'GLAMOUR XTEC',engine:'124.7 cc',max:'10.5 nm'},
  ]
   const handleLanchNext2=()=>{
    if(slider < cc125.length-2 ){
      setSlider(slider+1)
    }
  }
  const premium=[
    {src:pre1,title:'XTREME 160R 4V',engine:'163.7 cc',max:'14.6.4 nm'},
    {src:pre2,title:'XPULSE 200 4V',engine:'199.6 cc',max:'17.4 nm'},
    {src:pre3,title:'MAVRICK 440',engine:'440 cc',max:'36 nm'},
    {src:pre4,title:'HARLEY-DAVIDSON ',engine:'440 cc',max:'38 nm'},
  ]
  const scooterImg=[
    {src:scooter1,title:'XOOM 160',engine:'156.7 cc',max:'14 nm'},
    {src:scooter2,title:'XOOM 125',engine:'124.4 cc',max:'10.4 nm'},
    {src:scooter3,title:'NEW DESTINI 125',engine:'125 cc',max:'10.3 nm'},
  ]
  const scooterImg2=[
    {src:scooter1,title:'XOOM 160',engine:'156.7 cc',max:'14 nm'},
    {src:scooter2,title:'XOOM 125',engine:'124.4 cc',max:'10.4 nm'},
    {src:scooter3,title:'NEW DESTINI 125',engine:'125 cc',max:'10.3 nm'},
    {src:scooter4,title:'DESTINI PRIME',engine:'124.7 cc',max:'11.3 nm'},
    {src:scooter5,title:'PLEASURE+ XTEC',engine:'110.9 cc',max:'8.70 nm'},
  ]
  const bannerLinear=[
    {img:xtreme1},
    {img:xtreme2},
    {img:xtreme3},
    {img:xtreme4},
  ]
   const handleLanchNext3=()=>{
    if(slider < premium.length-2 ){
      setSlider(slider+1)
    }
  }
   const handleScootNext1=()=>{
    if(slider < scooterImg.length-2 ){
      setSlider(slider+1)
    }
  }
   const handleScootNext2=()=>{
    if(slider < scooterImg2.length-2 ){
      setSlider(slider+1)
    }
  }
  const gotStyle=(btnnn)=>({
     borderBottom:scactive===btnnn ?'3px solid red':'none',
     fontWeight:scactive===btnnn ? 700 : 400,
     fontSize:scactive===btnnn? 20:'none',
     cursor:'pointer'
  })
  const gotStyle1=(btnnn)=>({
     borderBottom:display===btnnn ?'3px solid red':'none',
     fontWeight:display===btnnn ? 700 : 400,
     fontSize:display===btnnn? 20:'none',
     cursor:'pointer'
  })
   const [scactive,setScactive]=useState('new1')
   const [display,setDisplay]=useState('scooter1')
   const scaleImg=[
    {img:three1,title:'Motorcycle',text:(
      <Box>
        <ul style={{listStyleType:'none',display:'flex',gap:'100px'}}>
          <li onClick={()=>setScactive('new1')} style={gotStyle('new1')}> New Lanch</li>
          <li onClick={()=>setScactive('new2')} style={gotStyle('new2')}> 100cc</li>
          <li onClick={()=>setScactive('new3')} style={gotStyle('new3')}> 125cc</li>
          <li onClick={()=>setScactive('new4')} style={gotStyle('new4')}> Primium</li>
        </ul>
        <div style={{marginBottom:14,marginLeft:40}}>
        <div style={{height:1,width:520,backgroundColor:'lightgray'}}/>
     </div>
        <Box>
           { scactive==='new1' && (
      <div style={{ width: "420px", textAlign: "center",marginLeft:'300px' }}>
      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        {lanchImg.slice(slider, slider + 2).map((img, index) => (
          <Box  key={index}>
            <Box sx={{mt:2}}>
               <div style={{fontSize:'35px',color:'gray',fontWeight:700}}>
              {img.title}
            </div>
              <img
            src={img.src}
            alt="carousel"
            style={{
              height:'350px',
              width:'450px',
              cursor: "pointer",
            }}
            // if second image is clicked → next
            onClick={index === 1 ? handleLanchNext : handleLanchPrev}
          />
          <div style={{display:'flex',justifyContent:'center',height:'60px',marginTop:'20px'}}>
             <div style={{borderRight:'2px solid gray',paddingRight:'20px'}} >
              <div className='engine'>
                   Engine
              </div>
              <p className='enginetext'>{img.engine}</p>
             </div>
             <div style={{marginLeft:'20px'}}>
              <div className='engine' >
                Max.torque
              </div>
              <p className='enginetext'>{img.max}</p>
             </div>
          </div>
            </Box>
          </Box>
        ))}
      </div>
    </div>
           )}{
            scactive==='new2' &&(
              <div style={{ width: "420px", textAlign: "center",marginLeft:'300px' }}>
      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        {ccImg.slice(slider, slider + 2).map((img, index) => (
          <Box  key={index}>
            <Box sx={{mt:2}}>
               <div style={{fontSize:'35px',color:'gray',fontWeight:700}}>
              {img.title}
            </div>
              <img
            src={img.src}
            alt="carousel"
            style={{
              height:'350px',
              width:'450px',
              cursor: "pointer",
            }}
            onClick={index === 1 ? handleLanchNext1 : handleLanchPrev}
          />
          <div style={{display:'flex',justifyContent:'center',height:'60px',marginTop:'20px'}}>
             <div style={{borderRight:'2px solid gray',paddingRight:'20px'}} >
              <div className='engine'>
                   Engine
              </div>
              <p className='enginetext'>{img.engine}</p>
             </div>
             <div style={{marginLeft:'20px'}}>
              <div className='engine' >
                Max.torque
              </div>
              <p className='enginetext'>{img.max}</p>
             </div>
          </div>
            </Box>
          </Box>
        ))}
      </div>
    </div>
    )}
    {scactive==='new3' && (
      <div style={{ width: "420px", textAlign: "center",marginLeft:'300px' }}>
      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        {cc125.slice(slider, slider + 2).map((img, index) => (
          <Box  key={index}>
            <Box sx={{mt:2}}>
               <div style={{fontSize:'35px',color:'gray',fontWeight:700}}>
              {img.title}
            </div>
              <img
            src={img.src}
            alt="carousel"
            style={{
              height:'350px',
              width:'450px',
              cursor: "pointer",
            }}
            // if second image is clicked → next
            onClick={index === 1 ? handleLanchNext2 : handleLanchPrev}
          />
          <div style={{display:'flex',justifyContent:'center',height:'60px',marginTop:'20px'}}>
             <div style={{borderRight:'2px solid gray',paddingRight:'20px'}} >
              <div className='engine'>
                   Engine
              </div>
              <p className='enginetext'>{img.engine}</p>
             </div>
             <div style={{marginLeft:'20px'}}>
              <div className='engine' >
                Max.torque
              </div>
              <p className='enginetext'>{img.max}</p>
             </div>
          </div>
            </Box>
          </Box>
        ))}
      </div>
    </div>
           )}
      {scactive==='new4' && (
      <div style={{ width: "420px", textAlign: "center",marginLeft:'300px' }}>
      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        {premium.slice(slider, slider + 2).map((img, index) => (
          <Box  key={index}>
            <Box sx={{mt:2}}>
               <div style={{fontSize:'35px',color:'gray',fontWeight:700}}>
              {img.title}
            </div>
              <img
            src={img.src}
            alt="carousel"
            style={{
              height:'350px',
              width:'450px',
              cursor: "pointer",
            }}
            // if second image is clicked → next
            onClick={index === 1 ? handleLanchNext3 : handleLanchPrev}
          />
          <div style={{display:'flex',justifyContent:'center',height:'60px',marginTop:'20px'}}>
             <div style={{borderRight:'2px solid gray',paddingRight:'20px'}} >
              <div className='engine'>
                   Engine
              </div>
              <p className='enginetext'>{img.engine}</p>
             </div>
             <div style={{marginLeft:'20px'}}>
              <div className='engine' >
                Max.torque
              </div>
              <p className='enginetext'>{img.max}</p>
             </div>
          </div>
            </Box>
          </Box>
        ))}
      </div>
    </div>
    )}
           <Box sx={{display:'flex',justifyContent:'center',mt:5}}>
            <Button  variant='outlined'
            sx={{border:'2px solid red',color:'red',borderRadius:0,height:50,width:150}}
            >view details</Button>
            <Button  variant='outlined' onClick={handleBooking}
            sx={{border:'2px solid red',color:'white',bgcolor:'red',borderRadius:0,ml:1,p:1,height:50,width:150}}
            >book now</Button>
           </Box>
           
        </Box>
      </Box>
    )},{img:three2,title:'Scooter',text:(
        <Box>
        <ul style={{listStyleType:'none',display:'flex',gap:'100px'}}>
          <li onClick={()=>setDisplay('scooter1')} style={gotStyle1('scooter1')}> New Lanch</li>
          <li onClick={()=>setDisplay('scooter2')} style={gotStyle1('scooter2')}> Scooter</li>
        </ul>
        <div style={{marginBottom:14,marginLeft:40}}>
        <div style={{height:1,width:235,backgroundColor:'lightgray'}}/>
     </div>
        <Box>
           { display==='scooter1' && (
      <div style={{ width: "420px", textAlign: "center",marginLeft:'300px' }}>
      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        {scooterImg.slice(slider, slider + 2).map((img, index) => (
          <Box  key={index}>
            <Box sx={{mt:2}}>
               <div style={{fontSize:'35px',color:'gray',fontWeight:700}}>
              {img.title}
            </div>
              <img
            src={img.src}
            alt="carousel"
            style={{
              height:'350px',
              width:'450px',
              cursor: "pointer",
            }}
            // if second image is clicked → next
            onClick={index === 1 ? handleScootNext1 : handleLanchPrev}
          />
          <div style={{display:'flex',justifyContent:'center',height:'60px',marginTop:'20px'}}>
             <div style={{borderRight:'2px solid gray',paddingRight:'20px'}} >
              <div className='engine'>
                   Engine
              </div>
              <p className='enginetext'>{img.engine}</p>
             </div>
             <div style={{marginLeft:'20px'}}>
              <div className='engine' >
                Max.torque
              </div>
              <p className='enginetext'>{img.max}</p>
             </div>
          </div>
            </Box>
          </Box>
        ))}
      </div>
    </div>)}

    { display==='scooter2' &&(
              <div style={{ width: "420px", textAlign: "center",marginLeft:'300px' }}>
      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        {scooterImg2.slice(slider, slider + 2).map((img, index) => (
          <Box  key={index}>
            <Box sx={{mt:2}}>
               <div style={{fontSize:'35px',color:'gray',fontWeight:700}}>
              {img.title}
            </div>
              <img
            src={img.src}
            alt="carousel"
            style={{
              height:'350px',
              width:'450px',
              cursor: "pointer",
            }}
            // if second image is clicked → next
            onClick={index === 1 ? handleScootNext2 : handleLanchPrev}
          />
          <div style={{display:'flex',justifyContent:'center',height:'60px',marginTop:'20px'}}>
             <div style={{borderRight:'2px solid gray',paddingRight:'20px'}} >
              <div className='engine'>
                   Engine
              </div>
              <p className='enginetext'>{img.engine}</p>
             </div>
             <div style={{marginLeft:'20px'}}>
              <div className='engine' >
                Max.torque
              </div>
              <p className='enginetext'>{img.max}</p>
             </div>
          </div>
            </Box>
          </Box>
        ))}
      </div>
    </div>
    )}
     <Box sx={{display:'flex',justifyContent:'center',mt:5}}>
        <Button  variant='outlined'
          sx={{border:'2px solid red',color:'red',borderRadius:0,height:50,width:150}}
         >view details</Button>
      <Button  variant='outlined' onClick={handleVida}
        sx={{border:'2px solid red',color:'white',bgcolor:'red',borderRadius:0,ml:1,p:1,height:50,width:150}}
          >book now</Button>
      </Box>
    </Box>
  </Box>
    )}
   ]
   const [show,setShow]=useState(null)
  const [activeIndex, setActiveIndex] = useState(0);
  const [progressKey, setProgressKey] = useState(0); 

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % bannerLinear.length);
      setProgressKey((prev) => prev + 1); 
    }, 15000); // 15 seconds
    return () => clearInterval(interval);
  }, [])


  return (
<Box>
  <Nav/>
<div className='videopage'>
  <video className='banner'
    src={videoClip} autoPlay loop muted >Video</video>
  <div className='button'>
    <Button sx={{
      color:'white',
      width:'280px',
      height:'40px',
      borderColor:'white',
      borderRadius:0,
      fontWeight:950,
      position:'fixed'  }}
      variant='outlined' onClick={handleBooking} >BOOKINGS OPEN</Button>
  </div>
  <div className='banner-image'>
    {bannerLinear.map((src,i)=>(
      <div key={i} className='bannerImgs' >
       <img src={src.img} alt="bannerimages" />
             {i === activeIndex && (
              <div
                key={progressKey}
                style={{
                  position: "absolute",
                  bottom: 4,
                  left: 0,right:18,
                  height: "4px",
                  overflow:'hidden',
                  background: "red",
                  animation: "progress 15s linear forwards",
                }}
              />
            )}
    </div>
    ))}
  </div>
  <p className='bannerTimer'>
        {activeIndex + 1}/{bannerLinear.length}
    </p>
 <div className='iconFeatures'>
   <Container sx={{height: 280,position:'relative'}}>
    <Typography
      sx={{ color: 'white', fontSizeAdjust: 'from-font', fontSize: 22, pt:7,}}>How can we help you?
    </Typography>
      <Stack direction={'row'} sx={{justifyContent:'center',alignItems:'center', pt:4, gap:5 }}>
        <div className='iconBox'>
          <div>
           <Rotate sx={{fontSize:'30px'}}/> <Typography>Exchange your Bike</Typography>
          </div>
         </div>
        <div className='iconBox'>
          <div>
           <PlaceIcon sx={{fontSize:'30px'}}/> <Typography>Find Dealers </Typography>
          </div>
        </div>
        <div className='iconBox'>
          <div>
           <RecordVoice sx={{fontSize:'30px'}}/><Typography>Help & Support</Typography>
          </div>
        </div>
        <div className='iconBox'> 
          <div>
           <WorkOutlineIcon sx={{fontSize:'30px'}}/><Typography>Corporate Offers</Typography>
          </div>
        </div>
      </Stack>
    </Container>
 </div>
</div>
    {/* main scrollable page  */}
<section id='manicontent'> 
<div> 
  <Container sx={{
    m: 11,
    display: { xs: 'none', md: 'block'}}}>
    <div style={{ color: '#ff2b20', fontSize: 25 }}> <strong>OUR RANGE</strong> </div>
    <div style={{ fontSize: 60, paddingTop: 10 }}>Discover Your Hero</div>
  </Container>
    <div>
      {show===null ? (
        <div className='hoverimg'>
          {scaleImg.map((i,index)=>(
            <div key={index} className='threeimg' onClick={()=>setShow(index)}>
              <img className='covered' src={i.img} alt="" />
              <p className='covedText'>{i.title}</p>
            </div>
          ))}
          <div className='threeimg'>
             <img className='covered' src={three3} alt="" onClick={handleVida} />
              <p className='covedText'>Vida</p>
          </div>
          
             </div>
      ):(
        <div style={{ display: "flex", gap: "20px" }}>
           <div
            style={{
              width: "400px",
              height: "650px",
              position: "relative"
            }}
          >
               <img
              src={scaleImg[show].img}
              alt=''
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            <button
              onClick={() => setShow(null)}
              style={{
                position: "absolute",
                top: "10px",
                right: "10px",
                padding: "6px 12px",
                background: "red",
                color: "white",
                border: "none",
                cursor: "pointer",
              }}
            >
              Exit
            </button>
          </div>
          <div
            style={{
              width: "900px",
              height: "650px",
              textAlign: "start"
            }}
          >
            <p>{scaleImg[show].text}</p>
          </div>
        </div>
      )}
      
    </div>
  <Box className='findBox' >  
    <Container sx={{mx:2,pt:2}}>
      <Typography sx={{ mt:1,color: 'white', fontSize: 61,}}> Find Your Ride
       </Typography>
      <div>
        <Button variant='outlined' onClick={()=>setActive('btn1')} style={styleActive('btn1')}>
          MOTORCYCLES</Button>
        <Button  variant='outlined' onClick={()=>setActive('btn2')}  style={styleActive('btn2')}>
          SCOOTERS</Button>
      </div>
    {
      active==='btn1'&&(
      <Grid container spacing={5} sx={{color:'white'}}>
        <Grid size={6}
        sx={{mt:11}}>
           <div style={{fontSize:'25px',fontStyle:'italic',fontWeight:'600'}}>
            Engine
          </div>
         <Slider
             value={line}
             onChange={handleSlider}
             disableSwap
             min={0}
             max={600}
             sx={{mt:3,
              color:'red',
              width:430,
             '& .MuiSlider-thumb': {
             width: 15,
             height: 25,
             bgcolor:'white',
             border: "2px solid white",
             borderRadius:1 }
             }}
         />
         <Box sx={{mt:2,display:'flex',justifyContent:'space-between'}}>
          <FormControl sx={{}}>
         <span style={{fontSize:'19px'}}>Min</span>
          <Input sx={{color:'white',borderBottom:'1px solid white',width:100,fontSize:'21px'}}
          color='primary'
          value={line[0]}
          onChange={(e)=>handleInput(0,e.target.value)}
          type='text'
          endAdornment={<InputAdornment sx={{mb:-2,color:'white',fontSize:'13px'}} position="end"><span>cc</span></InputAdornment>}
          />
          </FormControl>
          <FormControl sx={{mr:10}}>
         <span style={{fontSize:'19px'}}>Max</span>
          <Input sx={{color:'white',borderBottom:'1px solid white',width:100,fontSize:'21px'}}
          color='primary'
          value={line[1]}
          onChange={(e)=>handleInput(1,e.target.value)}
          type='text'
          endAdornment={<InputAdornment sx={{mb:-2,color:'white',fontSize:'13px'}} position="end"><span>cc</span></InputAdornment>}
          />
          </FormControl>
         </Box>
         <Box sx={{mt:7}}>
         <div style={{fontSize:'25px',fontStyle:'italic',fontWeight:'600'}}>
          Price
         </div>
         <Slider
            value={line2}
             onChange={handleThumb}
             disableSwap
             min={0}
             max={400000}
             sx={{mt:3,
              color:'red',
              width:430,
             '& .MuiSlider-thumb': {
             width: 15,
             height: 25,
             bgcolor:'white',
             border: "2px solid white",
             borderRadius:1 }
             }}/>
         <Box sx={{mt:2,display:'flex',justifyContent:'space-between'}}>
          <FormControl sx={{}}>
         <span style={{fontSize:'19px'}}>Min</span>
          <Input sx={{color:'white',borderBottom:'1px solid white',width:100,fontSize:'21px'}}
          color='primary'
          value={line2[0]}
          onChange={(e)=>handleInput2(0,e.target.value)}
          type='text'
          startAdornment={<InputAdornment sx={{color:'white',fontSize:'13px'}} position="start"><Currency sx={{fontSize:'18px'}}/></InputAdornment>}
          />
          </FormControl>
          <FormControl sx={{mr:10}}>
         <span style={{fontSize:'19px'}}>Max</span>
          <Input sx={{color:'white',borderBottom:'1px solid white',width:100,fontSize:'21px'}}
          color='primary'
          value={line2[1]}
          onChange={(e)=>handleInput2(1,e.target.value)}
          type='text'
          startAdornment={<InputAdornment sx={{color:'white',fontSize:'13px'}} position="start"><Currency sx={{fontSize:'18px'}}/></InputAdornment>}
          />
          </FormControl>
         </Box>
         </Box>
           <Box sx={{mt:10}}>
            <Button variant='outlined' onClick={handleClickOpen}
            sx={{borderRadius:0,bgcolor:'red',borderColor:'red',color:'white',
                 height:45,width:280,fontSize:'16px',fontFamily:'sans-serif',
            }}
            >
              Request A Callback
            </Button>
            <FormControlLabel sx={{ml:1}} control={<Checkbox color="default" onClick={handleCLick} sx={{color: 'white','& .MuiSvgIcon-root': {fontSize:50} }} />} label="Add to Compare"/>
            <Snackbar
            open={open}
            autoHideDuration={3000}
            onClose={handleClose}
            message="Compare Item One"
            />
           </Box>
        </Grid>
        <Grid size={6}>
          <Box sx={{ml:0,mt:-5}}>
            <Box sx={{textAlign:'left'}} >
              <div style={{ marginBottom: "10px",fontSize:'40px',fontWeight:600, fontStyle:'italic',marginLeft:'30px'}}>
            {imageList[state].name}
              </div>
              <Box sx={{display:'flex'}}>
              <img 
              src={imageList[state].img} 
              alt="bike images"
              style={{height:'250px',width:'250px',marginTop:'40px'}}
              />
              <img
              src={imageList[nextImage].img}
              alt='after image'
              style={{
                marginTop:'170px',
                marginLeft:'40px',
              width: "150px",
              height: "150px",
              objectFit: "cover",
              opacity: 0.9,
              borderRadius: "10px",
              transition: "all 0.4s ease",
            }}
             /> 
              </Box>
                 <img
              src={imageList[state].img}
              alt="shadow"
              style={{
                marginTop:'-30px',
                width: "250px",
                height: "100%",
                objectFit: "cover",
                transform: "scaleY(-1)",  
                opacity: 0.2,
                filter: "blur(1px)",
              }}/>
              <Box sx={{mt:2,ml:5,gap:3,display:'flex'}}>
                 <Button onClick={handlePrev}>
                <ArrowBackIosIcon sx={{color:'white',mr:5,fontSize:40,fontWeight:900,m:'auto'}}/>
              </Button>
              <div className='divline' style={{height:5,width:60,backgroundColor:'lightgray',marginTop:'24px',position:'relative'}}/>
              <div className='divline' style={{height:5,width:60,backgroundColor:'lightgray',marginTop:'24px',position:'relative'}}/>
               <Button onClick={handleNext}>
                <ArrowBackIosIcon sx={{rotate:'180deg',color:'white',fontSize:40,fontWeight:900}}/>
              </Button>
              </Box>
            </Box>
          </Box>
        </Grid>

      </Grid>
      )
}
{
  active==='btn2'&&(
    <Grid container spacing={5} sx={{color:'white'}}>
       <Grid size={6} sx={{mt:10}}>
        <div style={{fontSize:'25px',fontStyle:'italic',fontWeight:'600'}}>
          Engine
        </div>
        <Box sx={{mt:-1}}>
          <Slider
          value={scooter}
          onChange={handelScooter}
          disableSwap
          min={0}max={300}
          sx={{mt:3,
            color:'red',
            width:430,
            '& .MuiSlider-thumb': {
            width: 15,
            height: 25,
            bgcolor:'white',
            border: "2px solid white",
            borderRadius:1 }
            }}
          />
        <Box sx={{mt:0,display:'flex',justifyContent:'space-between'}}>
          <FormControl >
         <span style={{fontSize:'19px'}}>Min</span>
          <Input sx={{color:'white',borderBottom:'1px solid white',width:100,fontSize:'21px'}}
          color='primary'
          value={scooter[0]}
          onChange={(e)=>handleInput3(0,e.target.value)}
          type='text'
          endAdornment={<InputAdornment sx={{mb:-2,color:'white',fontSize:'13px'}} position="end"><span>cc</span></InputAdornment>}
          />
          </FormControl>
          <FormControl sx={{mr:10}}>
         <span style={{fontSize:'19px'}}>Max</span>
          <Input sx={{color:'white',borderBottom:'1px solid white',width:100,fontSize:'21px'}}
          color='primary'
          value={scooter[1]}
          onChange={(e)=>handleInput3(1,e.target.value)}
          type='text'
          endAdornment={<InputAdornment sx={{mb:-2,color:'white',fontSize:'13px'}} position="end"><span>cc</span></InputAdornment>}
          />
          </FormControl>
         </Box>
        </Box>
        <Box sx={{mt:8}}>
          <div style={{fontSize:'25px',fontStyle:'italic',fontWeight:'600'}}>
          Price
          </div>
          <Box sx={{mt:2}}>
            <Slider
            value={scootPrice}
            onChange={handlePrice}
            disableSwap
            min={0}max={200000}
             sx={{mt:3,
            color:'red',
            width:430,
            '& .MuiSlider-thumb': {
            width: 15,
            height: 25,
            bgcolor:'white',
            border: "2px solid white",
            borderRadius:1 }
            }}
            />
              <Box sx={{mt:2,display:'flex',justifyContent:'space-between'}}>
          <FormControl sx={{}}>
         <span style={{fontSize:'19px'}}>Min</span>
          <Input sx={{color:'white',borderBottom:'1px solid white',width:100,fontSize:'21px'}}
          color='primary'
          value={scootPrice[0]}
          onChange={(e)=>hnadleInput4(0,e.target.value)}
          type='text'
          startAdornment={<InputAdornment sx={{color:'white',fontSize:'13px'}} position="start"><Currency sx={{fontSize:'18px'}}/></InputAdornment>}
          />
          </FormControl>
          <FormControl sx={{mr:10}}>
         <span style={{fontSize:'19px'}}>Max</span>
          <Input sx={{color:'white',borderBottom:'1px solid white',width:100,fontSize:'21px'}}
          color='primary'
          value={scootPrice[1]}
          onChange={(e)=>hnadleInput4(1,e.target.value)}
          type='text'
          startAdornment={<InputAdornment sx={{color:'white',fontSize:'13px'}} position="start"><Currency sx={{fontSize:'18px'}}/></InputAdornment>}
          />
          </FormControl>
         </Box>
          <Box sx={{mt:10}}>
            <Button variant='outlined' onClick={handleClickOpen}
            sx={{borderRadius:0,bgcolor:'red',borderColor:'red',color:'white',
                 height:45,width:280,fontSize:'16px',fontFamily:'sans-serif',
            }}
            >
              Request A Callback
            </Button>
            <FormControlLabel sx={{ml:1}} control={<Checkbox color="default" onClick={handleCLick} sx={{color: 'white','& .MuiSvgIcon-root': {fontSize:50} }} />} label="Add to Compare"/>
            <Snackbar
            open={open}
            autoHideDuration={3000}
            onClose={handleClose}
            message="Compare Item One"
            />
           </Box>
        </Box>
        </Box>
       </Grid>
       <Grid size={6}>
          <Box sx={{ml:0,mt:-5}}>
            <Box sx={{textAlign:'left'}} >
              <div style={{ marginBottom: "10px",fontSize:'40px',fontWeight:600, fontStyle:'italic',marginLeft:'30px'}}>
            {scootImg[scoot].name}
              </div>
              <Box sx={{display:'flex'}}>
              <img 
              src={scootImg[scoot].img} 
              alt="bike images"
              style={{height:'250px',width:'250px',marginTop:'40px'}}
              />
              <img
              src={scootImg[nextImg2].img}
              alt='after image'
              style={{
                marginTop:'170px',
                marginLeft:'40px',
              width: "150px",
              height: "150px",
              objectFit: "cover",
              opacity: 0.9,
              borderRadius: "10px",
              transition: "all 0.4s ease",
            }}
             /> 
              </Box>
                 <img
              src={scootImg[scoot].img}
              alt="shadow"
              style={{
                marginTop:'-30px',
                width: "250px",
                height: "100%",
                objectFit: "cover",
                transform: "scaleY(-1)",  
                opacity: 0.2,
                filter: "blur(1px)",
              }}/>
              <Box sx={{mt:2,ml:5,gap:1,display:'flex',}}>
                 <Button onClick={handleScootPrev}>
                <ArrowBackIosIcon sx={{color:'white',mr:5,fontSize:40,fontWeight:900,m:'auto'}}/>
              </Button>
              <div className='divline' style={{height:5,width:60,backgroundColor:'lightgray',marginTop:'24px',position:'relative'}}/>
              <div className='divline' style={{height:5,width:60,backgroundColor:'lightgray',marginTop:'24px',position:'relative'}}/>
               <Button onClick={handleScootNext}>
                <ArrowBackIosIcon sx={{rotate:'180deg',color:'white',fontSize:40,fontWeight:900}}/>
              </Button>
              </Box>
            </Box>
          </Box>
       </Grid>
       </Grid>
      )
    }
    </Container>
  </Box>
  <Box sx={{width:'100%',mb:14}}>
    <Container sx={{mx:15, my:7,display: { xs: 'none', md: 'block' }}}>
      <div style={{ color: '#ff2b20', fontSize: 25 }}> <strong>EXPLORE SPECIAL PROGRAMS</strong></div>
      <div style={{ fontSize: 60, paddingTop: 10 }}>Make The Most Of Hero</div>
    </Container>
  <Box sx={{mx:15}}>
    <div style={{ display: 'flex',justifyContent:'space-evenly',widows:'100%',}}>
        <div className='imageCut' >
          <img src={Know1} alt="" />
            <div style={{position:'absolute',top:250,color:'white',overflow:'hidden',paddingLeft:"20px"}}>
              <p className='image-text'>Goodlife Benefits</p>
              <p className='image-text2'>Earn rewards with every ride, Make the most of your <br /> Hero Goodlife Membership</p>
              <hr style={{opacity:0.7}} />
              <p style={{fontSize:'25px'}}>Know More <Arrow className='Arrowicon'/></p>
            </div>
        </div>
      <Box>
        <div style={{position:'relative'}}>
          <img src={Know2} alt=""/>
            <div style={{position:'absolute',top:100,color:'white',paddingLeft:"20px"}}>
              <p className='image-text' >Finace Your Dream</p>
              <p className='image-text3'>Easy financing for your perfect ride <Arrow className='Arrowicon2'/></p>
            </div>
        </div>
        <div style={{marginTop:'16px',position:'relative'}}>
          <img src={Know3} alt="" /> 
            <div style={{position:'absolute',top:70,color:'white',paddingLeft:"20px"}}>
              <p className='image-text' >Special Corporate <br /> Benefits</p>
              <p className='image-text3'>Personalized Hero offers crafted for your<Arrow className='Arrowicon3'/>
              <br />company </p>
            </div>
        </div>
      </Box>
      <div className='imageCut'>
        <img src={Know4} alt="" />
          <div style={{position:'absolute',top:250,color:'white',overflow:'hidden',paddingLeft:"20px"}}>
            <p className='image-text'>Goodlife Benefits</p>
            <p className='image-text2'>Earn rewards with every ride, Make the most of your <br /> Hero Goodlife Membership</p>
            <hr style={{opacity:0.7}} />
            <p style={{fontSize:'25px'}}>Know More <Arrow className='Arrowicon'/></p>
        </div>
      </div>
    </div>
   </Box>
  </Box> 
</div>
<div>
  <div className='Fixed-img'>
    <Grid container>
      <Grid className='content' size={6}>
        <img src={SingleOwner} alt="" />
          <p>A new revolution <br />is here</p>
          <Button sx={{
            fontSize:20,mt:-2,
            ml:3,borderRadius:0,color:'white',bgcolor:'red',borderColor:'red',width:170,height:50}}
            variant='outlined'> <span style={{fontSize:'16px',fontFamily:'sans-serif'}}>Explore Now</span>
          </Button>
      </Grid>
      <Grid size={8} sx={{color:'white',right:0,left:4,position:'relative'}} >
        <div className='fiximg-text'>
          <p>RIDES & COMMUNITY</p>
          <p>Stay ahead of the <br /> curve with us!</p>
          <p>All Events <BackArrow sx={{rotate:'270deg',px:2}}/></p>
          <Box sx={{maxwidth:'100%',mt:10,left:0,position:'relative'}}>
      {/* Tab start      */}
        <Tabs
          variant="scrollable"
          scrollButtons={false}    
          aria-label='fullWidth'>
            <div  style={{marginRight:"25px",width:'auto',}}> 
              <div style={{position:'relative'}}>
                <img className='border-img' src={sc1} alt="" />
                  <div className='xplus'>
                    Xplus Fanatics <br /> Competition <br />
                    <span style={{fontSize:'20px',fontWeight:300}}>goa</span>
                  </div>
              </div>
              <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
                <Dot sx={{position:'relative',top:-13,right:4}}/>
                <span style={{fontSize:'30px'}}>Comming Soon</span>
              </div>
            </div>
            <div  style={{marginRight:"25px",width:'100%'}}> 
              <div style={{position:'relative',overflow:'hidden'}}>
                <img className='border-img' src={sc2} alt="" />
               <div className='xplus'>
                  Unbound Adventure <br />Andaman <br />
                  <span style={{fontSize:'20px',fontWeight:300}}>Andaman & nicobar Iland</span>
              </div>
              </div>
              <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
                <Dot sx={{position:'relative',top:-13,right:4}}/>
                <span style={{fontSize:'30px'}}>Comming Soon</span>
              </div>
            </div>
            <div  style={{marginRight:"25px",width:'100%',}}> 
              <div style={{position:'relative',overflow:'hidden'}}>
                <img className='border-img' src={sc3} alt="" />
                  <div className='xplus'>
                    Mystic mustang <br /> Adventure <br />
                    <span style={{fontSize:'20px',fontWeight:300}}>Nepal</span>
                  </div>
              </div>
                <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
                  <Dot sx={{position:'relative',top:-13,right:4}}/>
                  <span style={{fontSize:'30px'}}>Comming Soon</span>
                </div>
            </div>
            <div  style={{marginRight:"25px",width:'100%',}}> 
              <div style={{position:'relative',overflow:'hidden'}}>
                <img className='border-img' src={sc4} alt="" />
                  <div className='xplus'>
                    Xtracks <br /> Off Road Training <br />
                    <span style={{fontSize:'20px',fontWeight:300}}>Bhopal</span>
                  </div>
              </div>
              <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
                <Dot sx={{position:'relative',top:-13,right:4}}/>
                <span style={{fontSize:'30px'}}>27 April 2025</span>
              </div>
            </div>
            <div  style={{marginRight:"25px",width:'100%',}}> 
              <div style={{position:'relative',overflow:'hidden'}}>
                <img className='border-img' src={sc5} alt="" />
                  <div className='xplus'>
                    Unbound North East <br /> Adventure <br />
                    <span style={{fontSize:'20px',fontWeight:300}}>North East India</span>
                  </div>
              </div>
              <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
                <Dot sx={{position:'relative',top:-13,right:4}}/>
                <span style={{fontSize:'30px'}}>25 May 2025</span>
              </div>
            </div>
            <div  style={{marginRight:"25px",width:'100%',}}> 
              <div style={{position:'relative',overflow:'hidden'}}>
                <img className='border-img' src={sc6} alt="" />
                  <div className='xplus'>
                    Xtracks <br /> Off Road Traninig <br />
                    <span style={{fontSize:'20px',fontWeight:300}}>Chittorgrap</span>
                  </div>
                </div>
                <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
                  <Dot sx={{position:'relative',top:-13,right:4}}/>
                    <span style={{fontSize:'30px'}}>20 April 2025</span>
                </div>
              </div>
              <div  style={{marginRight:"25px",width:'100%',}}> 
                <div style={{position:'relative',overflow:'hidden'}}>
                  <img className='border-img' src={sc7} alt="" />
                    <div className='xplus'>
                     Xtracks <br /> Off Road Training <br />
                     <span style={{fontSize:'20px',fontWeight:300}}>Udaipur</span>
                    </div>
                </div>
                <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
                  <Dot sx={{position:'relative',top:-13,right:4}}/>
                  <span style={{fontSize:'30px'}}>13 April 2025</span>
                </div>
              </div>
              <div  style={{marginRight:"25px",width:'100%',}}> 
                <div style={{position:'relative',overflow:'hidden'}}>
                  <img className='border-img' src={sc8} alt="" />
                    <div className='xplus'>
                      Xplus Fanatics <br /> Competition <br />
                      <span style={{fontSize:'20px',fontWeight:300}}>goa</span>
                    </div>
                </div>
                <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
                  <Dot sx={{position:'relative',top:-13,right:4}}/>
                  <span style={{fontSize:'30px'}}>6 Dec 2024</span>
                </div>
              </div>
              <div  style={{marginRight:"25px",width:'100%',}}> 
                <div style={{position:'relative',overflow:'hidden'}}>
                  <img className='border-img' src={sc9} alt="" />
                    <div className='xplus'>
                    Ride to IBW Goa-2 <br /> Tarmac <br />
                    <span style={{fontSize:'20px',fontWeight:300}}>goa</span>
                    </div>
                </div>
                <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
                  <Dot sx={{position:'relative',top:-13,right:4}}/>
                    <span style={{fontSize:'30px'}}>7 Nov 2024</span>
                  </div>
              </div>
              <div  style={{marginRight:"25px",width:'100%',}}> 
                <div style={{position:'relative',overflow:'hidden'}}>
                <img className='border-img' src={sc10} alt="" />
                  <div className='xplus'>
                    Xtracks <br /> Off Road/Training <br />
                    <span style={{fontSize:'20px',fontWeight:300}}>Nagpur</span>
                  </div>
                </div>
                  <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
                    <Dot sx={{position:'relative',top:-13,right:4}}/>
                    <span style={{fontSize:'30px'}}>3 Nov 2024</span>
                  </div>
              </div>
              <div  style={{marginRight:"25px",width:'100%',}}> 
                <div style={{position:'relative'}}>
                  <img className='border-img' src={sc11} alt="" />
                  <div className='xplus'>
                    Mavarick Winder <br />Adventure <br />
                    <span style={{fontSize:'20px',fontWeight:300}}>Pune</span>
                  </div>
                </div>
                <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
                  <Dot sx={{position:'relative',top:-13,right:4}}/>
                    <span style={{fontSize:'30px'}}>21 aug 2024</span>
                </div>
              </div>
              <div  style={{marginRight:"25px",width:'100%',}}> 
                <div style={{position:'relative'}}>
                  <img className='border-img' src={sc12} alt="" />
                     <div className='xplus'>
                      Xtrack-2.0 <br /> Off Road/Training <br />
                    <span style={{fontSize:'20px',fontWeight:300}}>Hyderabad</span>
                  </div>
                </div>
                <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
                  <Dot sx={{position:'relative',top:-13,right:4}}/>
                    <span style={{fontSize:'30px'}}>18 Aug 2024</span>
                </div>
              </div>
              <div  style={{marginRight:"25px",width:'100%',}}> 
                <div style={{position:'relative'}}>
                  <img className='border-img' src={xt1} alt="" />
                    <div className='xplus'>
                      Mystic Mustang <br /> Adventure <br />
                    <span style={{fontSize:'20px',fontWeight:300}}>Nepal</span>
                  </div>
                </div>
                <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
                  <Dot sx={{position:'relative',top:-13,right:4}}/>
                  <span style={{fontSize:'30px'}}>15 Aug 2024</span>
                </div>
              </div>
              <div  style={{marginRight:"25px",width:'100%',}}> 
                <div style={{position:'relative'}}>
                <img className='border-img' src={xt2} alt="" />
                <div className='xplus'>
                  Xtracks Fanatics <br /> Competition <br />
                    <span style={{fontSize:'20px',fontWeight:300}}>Banglore</span>
                </div>
              </div>
              <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
                     <Dot sx={{position:'relative',top:-13,right:4}}/>
                     <span style={{fontSize:'30px'}}>10 Aug 2024</span>
              </div>
           </div>
          <div  style={{marginRight:"25px",width:'100%',}}> 
            <div style={{position:'relative'}}>
              <img className='border-img' src={xt3} alt="" />
                <div className='xplus'>
                D5 Motocycle <br /> Adventure <br />
                <span style={{fontSize:'20px',fontWeight:300}}>All India</span>
                </div>
            </div>
            <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
              <Dot sx={{position:'relative',top:-13,right:4}}/>
              <span style={{fontSize:'30px'}}>1 Aug 2024</span>
            </div>
          </div>
          <div  style={{marginRight:"25px",width:'100%',}}> 
              <div style={{position:'relative'}}>
                <img className='border-img' src={xt4} alt="" />
                  <div className='xplus'>
                Xtrack-2.o <br /> Adventure <br />
              <span style={{fontSize:'20px',fontWeight:300}}>Coimbatore</span>
            </div>
            </div>
            <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
              <Dot sx={{position:'relative',top:-13,right:4}}/>
                <span style={{fontSize:'30px'}}>21 July 2024</span>
              </div>
          </div>
          <div  style={{marginRight:"25px",width:'100%',}}> 
            <div style={{position:'relative'}}>
              <img className='border-img' src={xt5} alt="" />
                <div className='xplus'>
                  Xtrack <br /> Adventure <br />
                  <span style={{fontSize:'20px',fontWeight:300}}>Ladakh</span>
                </div>
              </div>
              <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
                <Dot sx={{position:'relative',top:-13,right:4}}/>
                <span style={{fontSize:'30px'}}>17 July 2024</span>
              </div>
          </div>
          <div  style={{marginRight:"25px",width:'100%',}}> 
            <div style={{position:'relative',overflow:'hidden'}}>
              <img className='border-img' src={xt6} alt="" />
                <div className='xplus'>
                 Xtrack time track <br /> Adventure <br />
                <span style={{fontSize:'20px',fontWeight:300}}>Kochi</span>
              </div>
            </div>
              <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
                <Dot sx={{position:'relative',top:-13,right:4}}/>
                <span style={{fontSize:'30px'}}>1 July 2024</span>
                </div>
          </div>
          <div  style={{marginRight:"25px",width:'100%',}}> 
            <div style={{position:'relative'}}>
              <img className='border-img' src={xt7} alt="" />
                <div className='xplus'>
                   D5 Motocycle <br /> Adventure <br />
                  <span style={{fontSize:'20px',fontWeight:300}}>Delhi NCR</span>
                </div>
              </div>
              <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
                <Dot sx={{position:'relative',top:-13,right:4}}/>
                  <span style={{fontSize:'30px'}}>20 June 2024</span>
              </div>
            </div>
             <div  style={{marginRight:"25px",width:'100%',}}> 
              <div style={{position:'relative'}}>
                <img className='border-img' src={xt8} alt="" />
                 <div className='xplus'>
                  Mystic Mustang <br /> Adventure <br />
                  <span style={{fontSize:'20px',fontWeight:300}}>Delhi NCR</span>
                </div>
              </div>
              <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
                <Dot sx={{position:'relative',top:-13,right:4}}/>
                <span style={{fontSize:'30px'}}>15 June 2024</span>
                </div>
              </div>
          <div  style={{marginRight:"25px",width:'100%',}}> 
            <div style={{position:'relative'}}>
               <img className='border-img' src={xt9} alt="" />
                <div className='xplus'>
                 Mavarick Winder <br />Adventure <br />
                <span style={{fontSize:'20px',fontWeight:300}}>Banglore</span>
              </div>
              </div>
              <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
                <Dot sx={{position:'relative',top:-13,right:4}}/>
                <span style={{fontSize:'30px'}}>9 June 2024</span>
            </div>
        </div>
        <div  style={{marginRight:"25px",width:'100%',}}> 
          <div style={{position:'relative'}}>
            <img className='border-img' src={xt10} alt="" />
              <div className='xplus'>
               Xplus Fanatics <br /> Competition <br />
              <span style={{fontSize:'20px',fontWeight:300}}>goa</span>
              </div>
          </div>
        <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
          <Dot sx={{position:'relative',top:-13,right:4}}/>
              <span style={{fontSize:'30px'}}>1 May 2024</span>
          </div>
      </div>
    <div  style={{marginRight:"25px",width:'100%',}}> 
      <div style={{position:'relative'}}>
        <img className='border-img' src={xt11} alt="" />
         <div className='xplus'>
          Xtrack-2.0 <br /> Off Road/Training <br />
          <span style={{fontSize:'20px',fontWeight:300}}>Hyderabad</span>
      </div>
    </div>
  <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
      <Dot sx={{position:'relative',top:-13,right:4}}/>
      <span style={{fontSize:'30px'}}>17 May 2024</span>
    </div>
    </div>
  <div  style={{marginRight:"25px",width:'100%',}}> 
    <div style={{position:'relative'}}>
       <img className='border-img' src={xt12} alt="" />
          <div className='xplus'>
           Xplus Fanatics <br /> Competition <br />
          <span style={{fontSize:'20px',fontWeight:300}}>goa</span>
       </div>
    </div>
   <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
      <Dot sx={{position:'relative',top:-13,right:4}}/>
        <span style={{fontSize:'30px'}}>17 April 2024</span>
    </div>
  </div>
  <div  style={{marginRight:"25px",width:'100%',}}> 
    <div style={{position:'relative'}}>
    <img className='border-img' src={xt13} alt="" />
          <div className='xplus'>
            D5 Motocycle <br /> Adventure <br />
        <span style={{fontSize:'20px',fontWeight:300}}>Mumbai</span>
            </div>
          </div>
      <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
           <Dot sx={{position:'relative',top:-13,right:4}}/>
              <span style={{fontSize:'30px'}}>8 March 2024</span>
        </div>
    </div>
  <div  style={{marginRight:"25px",width:'100%',}}> 
          <div style={{position:'relative'}}>
          <img className='border-img' src={xt14} alt="" />
      <div className='xplus'>
       Xplus Fanatics <br /> Competition <br />
         <span style={{fontSize:'20px',fontWeight:300}}>goa</span>
      </div>
    </div>
  <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
        <Dot sx={{position:'relative',top:-13,right:4}}/>
        <span style={{fontSize:'30px'}}>15 nov 2023</span>
  </div>
  </div>
    <div  style={{marginRight:"25px",width:'100%',}}> 
      <div style={{position:'relative'}}>
       <img className='border-img' src={xt15} alt="" />
          <div className='xplus'>
            Ride to IBW Goa-2 <br /> Tarmac <br />
          <span style={{fontSize:'20px',fontWeight:300}}>Chennai</span>
        </div>
    </div>
  <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
    <Dot sx={{position:'relative',top:-13,right:4}}/>
      <span style={{fontSize:'30px'}}>21 Nov 2023</span>
      </div>
    </div>
  <div  style={{marginRight:"25px",width:'100%',}}> 
    <div style={{position:'relative'}}>
        <img className='border-img' src={xt16} alt="" />
      <div className='xplus'>
        Xtracks <br /> Off Road/Training <br />
      <span style={{fontSize:'20px',fontWeight:300}}>Ladakh</span>
     </div>
  </div>
    <div style={{display:'flex',flexDirection:'column',borderTop:'2px solid white',marginTop:'50px'}}>
       <Dot sx={{position:'relative',top:-13,right:4}}/>
        <span style={{fontSize:'30px'}}>19 Dec 2023</span>
          </div>
       </div>
     </Tabs>
    </Box>
      <Button sx={{
       borderRadius:'0px', bgcolor:'red',borderColor:'red',fontWeight:700,
       color:'white',top:'40px',height:'50px',width:'300px',fontSize:'20px'}}
       variant='outlined'> Explore All Events
     </Button>
    </div>
   </Grid>
  </Grid>
 </div>
</div>
      <Box sx={{mt:12}}>
     <Container sx={{ml:12,mb:6}}>
      <div style={{ color: '#ff2b20', fontSize: 25,fontWeight:700 }}>
        PARTS AND ACCESSORIES
      </div>
       <div style={{fontSize:60,marginTop:10}}>
        Upgrade Your Style
       </div>
     </Container>
     <Container sx={{display:'flex',gap:4,listStyleType:'none',ml:13,fontSize:27}}>
      <li className='accossories' style={styleUpdate('li1')} onClick={()=>setUpdate('li1')}>All</li>
      <li className='accossories' style={styleUpdate('li2')}  onClick={()=>setUpdate('li2')}>Helmets</li>
      <li className='accossories' style={styleUpdate('li3')}  onClick={()=>setUpdate('li3')}>Luggages</li>
      <li className='accossories' style={styleUpdate('li4')}  onClick={()=>setUpdate('li4')}>Parts</li>
      <li className='accossories' style={styleUpdate('li5')}  onClick={()=>setUpdate('li5')}>Others</li>
     </Container>
     <Container sx={{ml:13,mb:4}}>
        <div style={{height:1,width:530,backgroundColor:'lightgray'}}/>
     </Container>
     {
      update==='li1' && (
        <Box>
         <Box sx={{ml:15,mb:20,mr:15,display:'flex',justifyContent:'space-between',position:'relative'}}>
        {spares.slice(startIndex,startIndex+showtoImage).map((image)=>(
           <Box className='parts'sx={{}}>
          <div className='partimg'>
          <div key={image}>
            <img className='part1' src={image.img} alt="" />
            </div>
            </div>
      <Container>
        <div style={{fontSize:24,marginTop:30,marginBottom:30}}>
          {image.name}
        </div>
          <div style={{fontSize:28,display:'flex',gap:2,fontWeight:500,textAlign:'left',marginTop:50}}>
             <Currency sx={{fontSize:28}}/>{image.rate} 
           <div className='arrow'>
            <Arrow sx={{fontSize:35,fontWeight:800,ml:17}}/>
           </div>
          </div> 
      </Container>
      </Box>
        ))}
       </Box>
      <Box sx={{mt:-13,display:'flex',justifyContent:'space-between'}}>
        <Button onClick={handleSpare}
        sx={{ml:15,color:'red',bgcolor:'white',fontSize:25,height:65,width:750,mb:15,borderRadius:0,border:'1px solid red',fontWeight:550}}>
        Expolore all products
      </Button>
      <Container sx={{ml:40,display:'flex'}}>
       <Button 
        onClick={handleSparePrev}
        disabled={startIndex===0}
        sx={{height:50,color:startIndex > 0 ? 'red':'lightgray'}}
        ><ArrowBackIosIcon sx={{fontSize:40}}/>
        </Button>
        <div className='nextline'
          style={{
            backgroundColor:
              startIndex + showtoImage < spares.length ? "red" : "lightgray",
           }}
          />
          <div className='nextline1'
          style={{
            backgroundColor: startIndex > 0 ? "red" : "lightgray",
            transition: "0.3s",
          }}
        />
        <Button sx={{
        height:50,  
        color:
        startIndex + showtoImage >= spares.length ? "#3d3c3cff" : "red",}}
        onClick={handleSpareNext}
        disabled={startIndex>0}
        ><ArrowBackIosIcon sx={{rotate:"180deg",fontSize:40}}/>
        </Button>
      </Container>
       </Box>
       </Box>
      )
     }
     {
      update==='li2' &&(
        <Box>
         <Box sx={{ml:15,mb:20,mr:15,display:'flex',justifyContent:'space-between',position:'relative'}}>
        {helmetList.slice(startIndex,startIndex+showtoImage).map((image)=>(
           <Box className='parts'sx={{}}>
          <div className='partimg'>
          <div key={image}>
            <img className='part1' src={image.img} alt="" />
            </div>
            </div>
      <Container>
        <div style={{fontSize:24,marginTop:30,marginBottom:30}}>
          {image.name}
        </div>
          <div style={{fontSize:28,display:'flex',gap:2,fontWeight:500,textAlign:'left',marginTop:50}}>
             <Currency sx={{fontSize:28}}/>{image.rate} 
           <div className='arrow'>
            <Arrow sx={{fontSize:35,fontWeight:800,ml:17}}/>
           </div>
          </div> 
      </Container>
      </Box>
        ))}
       </Box>
      <Box sx={{mt:-13,display:'flex',justifyContent:'space-between'}}>
        <Button onClick={handleSpare}
         sx={{ml:15,color:'red',bgcolor:'white',fontSize:25,height:65,width:750,mb:15,borderRadius:0,border:'1px solid red',fontWeight:550}}>
        Expolore all products
      </Button>
      <Container sx={{ml:40,display:'flex'}}>
       <Button 
        onClick={handleSparePrev}
        disabled={startIndex===0}
        sx={{height:50,color:startIndex > 0 ? 'red':'lightgray'}}
        ><ArrowBackIosIcon sx={{fontSize:40}}/>
        </Button>
        <div className='nextline'
          style={{
            backgroundColor:
              startIndex + showtoImage < spares.length ? "red" : "lightgray",
           }}
          />
          <div className='nextline1'
          style={{
            backgroundColor: startIndex > 0 ? "red" : "lightgray",
            transition: "0.3s",
          }}
        />
        <Button sx={{
        height:50,  
        color:
        startIndex + showtoImage >= spares.length ? "#3d3c3cff" : "red",}}
        onClick={handleSpareNext}
        disabled={startIndex>0}
        ><ArrowBackIosIcon sx={{rotate:"180deg",fontSize:40}}/>
        </Button>
      </Container>
       </Box>
       </Box>
      )
     }
     {
      update==='li3' && (
             <Box>
         <Box sx={{ml:15,mb:20,mr:15,display:'flex',justifyContent:'space-between',position:'relative'}}>
        {luggages.map((image)=>(
           <Box className='parts'sx={{}}>
          <div className='partimg'>
          <div key={image}>
            <img className='part1' src={image.img} alt="" />
            </div>
            </div>
      <Container>
        <div style={{fontSize:24,marginTop:30,marginBottom:30}}>
          {image.name}
        </div>
          <div style={{fontSize:28,display:'flex',gap:2,fontWeight:500,textAlign:'left',marginTop:50}}>
             <Currency sx={{fontSize:28}}/>{image.rate} 
           <div className='arrow'>
            <Arrow sx={{fontSize:35,fontWeight:800,ml:17}}/>
           </div>
          </div> 
      </Container>
      </Box>
        ))}
       </Box>
      <Box sx={{mt:-13}}>
        <Button onClick={handleSpare}
        sx={{ml:15,color:'red',bgcolor:'white',fontSize:25,height:65,width:350,mb:15,borderRadius:0,border:'1px solid red',fontWeight:550}}>
        Expolore all products
      </Button>
       </Box>
       </Box>
      )
     }
     {
      update==='li4' && (
         <Box>
         <Box sx={{ml:15,mb:20,mr:15,display:'flex',justifyContent:'space-between',position:'relative'}}>
        {parts.slice(startIndex,startIndex+showtoImage).map((image)=>(
           <Box className='parts'sx={{}}>
          <div className='partimg'>
          <div key={image}>
            <img className='part1' src={image.img} alt="" />
            </div>
            </div>
      <Container>
        <div style={{fontSize:24,marginTop:30,marginBottom:30}}>
          {image.name}
        </div>
          <div style={{fontSize:28,display:'flex',gap:2,fontWeight:500,textAlign:'left',marginTop:50}}>
             <Currency sx={{fontSize:28}}/>{image.rate} 
           <div className='arrow'>
            <Arrow sx={{fontSize:35,fontWeight:800,ml:17}}/>
           </div>
          </div> 
      </Container>
      </Box>
        ))}
       </Box>
      <Box sx={{mt:-13,display:'flex',justifyContent:'space-between'}}>
        <Button onClick={handleSpare}
        sx={{ml:15,color:'red',bgcolor:'white',fontSize:25,height:65,width:750,mb:15,borderRadius:0,border:'1px solid red',fontWeight:550}}>
        Expolore all products
      </Button>
      <Container sx={{ml:40,display:'flex'}}>
       <Button 
        onClick={handleSparePrev}
        disabled={startIndex===0}
        sx={{height:50,color:startIndex > 0 ? 'red':'lightgray'}}
        ><ArrowBackIosIcon sx={{fontSize:40}}/>
        </Button>
        <div className='nextline'
          style={{
            backgroundColor:
              startIndex + showtoImage < spares.length ? "red" : "lightgray",
           }}
          />
          <div className='nextline1'
          style={{
            backgroundColor: startIndex > 0 ? "red" : "lightgray",
            transition: "0.3s",
          }}
        />
        <Button sx={{
        height:50,  
        color:
        startIndex + showtoImage >= spares.length ? "#3d3c3cff" : "red",}}
        onClick={handleSpareNext}
        disabled={startIndex>0}
        ><ArrowBackIosIcon sx={{rotate:"180deg",fontSize:40}}/>
        </Button>
      </Container>
       </Box>
       </Box>
      )
     }
     {
      update==='li5' && (
            <Box>
         <Box sx={{ml:15,mb:20,mr:15,display:'flex',justifyContent:'space-between',position:'relative'}}>
        {others.slice(startIndex,startIndex+showtoImage).map((image)=>(
           <Box className='parts'sx={{}}>
          <div className='partimg'>
          <div key={image}>
            <img className='part1' src={image.img} alt="" />
            </div>
            </div>
      <Container>
        <div style={{fontSize:24,marginTop:30,marginBottom:30}}>
          {image.name}
        </div>
          <div style={{fontSize:28,display:'flex',gap:2,fontWeight:500,textAlign:'left',marginTop:50}}>
             <Currency sx={{fontSize:28}}/>{image.rate} 
           <div className='arrow'>
            <Arrow sx={{fontSize:35,fontWeight:800,ml:17}}/>
           </div>
          </div> 
      </Container>
      </Box>
        ))}
       </Box>
      <Box sx={{mt:-13,display:'flex',justifyContent:'space-between'}}>
        <Button onClick={handleSpare}
         sx={{ml:15,color:'red',bgcolor:'white',fontSize:25,height:65,width:750,mb:15,borderRadius:0,border:'1px solid red',fontWeight:550}}>
        Expolore all products
      </Button>
      <Container sx={{ml:40,display:'flex'}}>
       <Button 
        onClick={handleSparePrev}
        disabled={startIndex===0}
        sx={{height:50,color:startIndex > 0 ? 'red':'lightgray'}}
        ><ArrowBackIosIcon sx={{fontSize:40}}/>
        </Button>
        <div className='nextline'
          style={{
            backgroundColor:
              startIndex + showtoImage < spares.length ? "red" : "lightgray",
           }}
          />
          <div className='nextline1'
          style={{
            backgroundColor: startIndex > 0 ? "red" : "lightgray",
            transition: "0.3s",
          }}
        />
        <Button sx={{
        height:50,  
        color:
        startIndex + showtoImage >= spares.length ? "#3d3c3cff" : "red",}}
        onClick={handleSpareNext}
        disabled={startIndex>0}
        ><ArrowBackIosIcon sx={{rotate:"180deg",fontSize:40}}/>
        </Button>
      </Container>
       </Box>
       </Box>
      )
     }
      </Box>
      <Box sx={{mb:10}}>
        <Container sx={{ml:12,mb:6}}>
      <div style={{ color: '#ff2b20', fontSize: 25,fontWeight:700 }}>
        PARTS AND ACCESSORIES
      </div>
       <div style={{fontSize:60,marginTop:10}}>
        Upgrade Your Style
       </div>
     </Container>
       <Marquee speed={80}>
        <div style={{position:'relative'}}>
          <img src={marq1} alt="" />
          <div style={{position:'absolute',top:'330px',left:'20px',color:'white',fontSize:22}}>
              <p>FINANCIAL REPORTS AND <br /> PRESENTATIONS</p>
              <Button
              sx={{border:'1px solid white',borderRadius:0,color:'white'}}
              variant='outlined'>DOWNLOAD <DownloadIcon sx={{ml:3}}/></Button>
          </div>
        </div>
        <div style={{display:'flex',flexDirection:'column',width:'100%',margin:'0px 15px',marginTop:'-2px'}}>
          <div style={{position:'relative'}}>
            <img src={marq2} alt=""  />
            <div style={{position:'absolute',top:'160px',color:'white',fontSize:23,marginLeft:'15px'}}>
              <p>CREATE.COLABRATE.INSPIRE</p>
              <Button
              variant='outlined'
              sx={{bgcolor:'red',border:'1px solid red',borderRadius:0,color:'white',p:1}}
              >Explore career options</Button>
            </div>
          </div>
         <div style={{backgroundColor:'black',width:'490px',marginTop:10,display:'flex',gap:15,color:'white'}}>
          <img src={marq4} alt="" style={{}}/>
          <div style={{textTransform:'uppercase',fontSize:14,overflow:'hidden',marginTop:'50px'}}>
            21 Aug 2025,<br /> Hero Motocrop unveil the all-new <br /> glamour x125 
          </div>
         </div>
        </div>
      <div style={{overflow:'hidden',width:'300px',display:"flex",flexDirection:'column',gap:10,marginRight:'20px'}}>
          <div style={{}}>
            <img src={marq5} alt="" style={{height:'300px',width:'100%',position:'relative'}} />
            <div style={{position:'absolute',color:'white',top:'200px',marginLeft:'30px'}}>
             <p style={{color:'red',fontSize:'17px',fontWeight:700}}>  HERO IN THE NEWS </p>
               In the press
            </div>
          </div>
          <div style={{ position:'relative'}}>
             <img src={marq3} alt="" style={{height:'180px',width:'100%',objectFit:'cover'}} />
             <div style={{position:'absolute',color:'white',top:'30px',fontSize:'25px',marginLeft:'30px'}}>
               <p> INVESTER <br /> RELATIONS</p>
             </div>
          </div>
         </div>
       <div style={{position:'relative'}}>
          <img src={marq1} alt="" />
          <div style={{position:'absolute',top:'330px',left:'20px',color:'white',fontSize:22}}>
              <p>FINANCIAL REPORTS AND <br /> PRESENTATIONS</p>
              <Button
              sx={{border:'1px solid white',borderRadius:0,color:'white'}}
              variant='outlined'>DOWNLOAD <DownloadIcon sx={{ml:3}}/></Button>
          </div>
        </div>
        <div style={{display:'flex',flexDirection:'column',width:'100%',margin:'0px 15px',marginTop:'-2px'}}>
          <div style={{position:'relative'}}>
            <img src={marq2} alt=""  />
            <div style={{position:'absolute',top:'160px',color:'white',fontSize:23,marginLeft:'15px'}}>
              <p>CREATE.COLABRATE.INSPIRE</p>
              <Button
              variant='outlined'
              sx={{bgcolor:'red',border:'1px solid red',borderRadius:0,color:'white',p:1}}
              >Explore career options</Button>
            </div>
          </div>
         <div style={{backgroundColor:'black',width:'490px',marginTop:10,display:'flex',gap:15,color:'white'}}>
          <img src={marq4} alt="" style={{}}/>
          <div style={{textTransform:'uppercase',fontSize:14,overflow:'hidden',marginTop:'50px'}}>
            21 Aug 2025,<br /> Hero Motocrop unveil the all-new <br /> glamour x125 
          </div>
         </div>
        </div>
         <div style={{overflow:'hidden',width:'300px',display:"flex",flexDirection:'column',gap:10,marginRight:'20px'}}>
          <div style={{}}>
            <img src={marq5} alt="" style={{height:'300px',width:'100%',position:'relative'}} />
            <div style={{position:'absolute',color:'white',top:'200px',marginLeft:'30px'}}>
             <p style={{color:'red',fontSize:'17px',fontWeight:700}}>  HERO IN THE NEWS </p>
               In the press
            </div>
          </div>
          <div style={{ position:'relative'}}>
             <img src={marq3} alt="" style={{height:'180px',width:'100%',objectFit:'cover'}} />
             <div style={{position:'absolute',color:'white',top:'30px',fontSize:'25px',marginLeft:'30px'}}>
               <p> INVESTER <br /> RELATIONS</p>
             </div>
          </div>
         </div>
       </Marquee>
      </Box>
      <Dialog maxWidth='xl'
        open={opened}
        slots={{transition: Transition,}}
        keepMounted
        aria-describedby="alert-dialog-slide-description">
      <DialogTitle>
        <Grid container>
            <Grid size={8} sx={{textAlign:'end',fontWeight:600,fontSize:"25px",opacity:0.8,display:'inline'}} >
               <p style={{paddingRight:'40px',textTransform:'uppercase'}}>Request a callback</p>
            </Grid>
            <Grid size={4}>
                 <p onClick={handleClose} style={{textAlign:'end',cursor:'pointer',color:'black'}}><Close/></p> 
            </Grid>
          </Grid>          
        </DialogTitle>
        <DialogContent sx={{height:'40vh',width:'67vw'}}>
          <DialogContentText id="alert-dialog-slide-description">
            <div>
              <Grid container sx={{textAlign:'start'}} spacing={3}>
               <Grid size={6}>
                <div>
                  <p style={{fontSize:'13px',fontWeight:'600'}}>Name <span style={{color:'red'}}>*</span></p>
                 <FormControl variant="standard" sx={{width:'100%',mt:-2}}>
                  <Input
                   id="input-with-icon-adornment"/>
                  </FormControl>
                </div>
                <div style={{marginTop:'-15px'}}>
                  <p style={{fontSize:'13px',fontWeight:'600'}}>OTP <span style={{color:'red'}}>*</span></p>
                 <FormControl variant="standard" sx={{width:'100%',mt:-2}}>
                  <Input
                   id="input-with-icon-adornment"/>
                  </FormControl>
                </div>
                   <FormControl fullWidth>
                     <InputLabel variant="standard" htmlFor="uncontrolled-native">
                     State <span style={{color:'red'}}>*</span>
                    </InputLabel>
                       <NativeSelect
                      defaultValue={30}
                       inputProps={{
                        name: 'age',
                      id: 'uncontrolled-native',
                     }} >
                        <option value={10}>TamilNadu</option>
                        <option value={20}>Telngana</option>
                        <option value={30}>Delhi</option>
                        <option>Goa</option>
                        <option>Rajeshthan</option>
                        <option>Assam</option>
                        <option>Kerala</option>
                        <option >Karnataka</option>
                     </NativeSelect>
                     </FormControl>
                 </Grid>
                <Grid size={6}>
                  <div>
                <p style={{fontSize:'13px',fontWeight:'600'}}>Mobile Number <span style={{color:'red'}}>*</span></p>
                 <FormControl variant="standard" sx={{width:'100%',mt:-2}}>
                  <Input
                   id="input-with-icon-adornment"
                   startAdornment={
                  <InputAdornment position="start">+91</InputAdornment>}/>
                  </FormControl>
                 <FormControl fullWidth>
                     <InputLabel variant="standard" htmlFor="uncontrolled-native">
                      Vehicle <span style={{color:'red'}}>*</span>
                    </InputLabel>
                       <NativeSelect
                      defaultValue={30}
                      inputProps={{
                      name: 'age',
                      id: 'uncontrolled-native',}} >
                      <option value={10}>Xplus</option>
                      <option value={20}>Harly Davidson</option>
                       <option value={30}>Mavrick</option>
                     </NativeSelect>
                     </FormControl>
                 <FormControl fullWidth sx={{mt:1}}>
                     <InputLabel variant="standard" htmlFor="uncontrolled-native">
                       City <span style={{color:'red'}}>*</span>
                    </InputLabel>
                       <NativeSelect
                      defaultValue={30}
                       inputProps={{
                        name: 'age',
                      id: 'uncontrolled-native',
                     }}>
                       <option value={30}>Delhi</option>
                     </NativeSelect>
                     </FormControl>
                  </div>
                </Grid>
               </Grid>
            <div style={{display:'block',justifyContent:'center',alignItems:'center',textAlign:'center'}}>
              <div style={{display:'flex',justifyContent:'center'}}>
              <Checkbox defaultChecked sx={{ '&.Mui-checked': {color: 'red',}}} /> 
                <p style={{fontSize:'13px'}}>By clicking checkbox, I agree to the <Link href='#'>Terms of Use,Disclaimer,Privacy Policy,Rules & Regulations</Link> and <Link href='#'>Data Collection Contract.</Link></p>
              </div>
             <Button sx={{border:'1px solid white',color:'white',bgcolor:'gray',borderRadius:0,ml:2,mt:3,height:45,width:175}}> 
              Submit
             </Button>
              </div>
              </div>
            
          </DialogContentText>
        </DialogContent>
      </Dialog>
      <FooterPage/>
       </section>      
    </Box>
  )
}

export default Home
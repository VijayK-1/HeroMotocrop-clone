import React from 'react'
import { useState,useEffect } from 'react'
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import '../Spare.css'
import Nav from './Nav'
import sparebanner from '../assets/sparebanner.png'
import Button from '@mui/material/Button';
import sparei1 from '../assets/sparei1.svg'
import sparei2 from '../assets/sparei2.png'
import sparei3 from '../assets/sparei3.svg'
import sparei4 from '../assets/sparei4.svg'
import tool from '../assets/1-web.webp'
import tool2 from '../assets/2-web.webp'
import tool3 from '../assets/3-web.webp'
import AOS from 'aos';
import 'aos/dist/aos.css';
import ArrowBack from '@mui/icons-material/ArrowBackIos';
import Karizma from '../assets/Karizma.png'
import Scooter from '../assets/scooter1.png'
import Scooter2 from '../assets/scooter2.png'
import Scooter3 from '../assets/scooter3.svg'
import Scooter4 from '../assets/scooter4.png'
import Scooter5 from '../assets/scooter5.png'
import cc1 from '../assets/cc1.png'
import cc2 from '../assets/cc2.png'
import cc3 from '../assets/cc3.png'
import cc4 from '../assets/cc4.png'
import cc5 from '../assets/cc5.png'
import lanch1 from '../assets/lanch1.png'
import lanch3 from '../assets/lanch3.png'
import Arrow from '@mui/icons-material/ArrowOutward';
import xplusBody from '../assets/xplusBody.png'
import karizmaBody from '../assets/karizmaBody.png'
import xtremeBody from '../assets/xtremeBody.png'
import hel1 from '../assets/hel1.png'
import hel2 from '../assets/hel2.png'
import hel3 from '../assets/hel3.png'
import hel4 from '../assets/hel4.png'
import hel5 from '../assets/hel5.svg'
import hel6 from '../assets/hel6.png'
import hel7 from '../assets/hel7.webp'
import hel8 from '../assets/hel8.webp'
import hel9 from '../assets/hel9.webp'
import hel10 from '../assets/hel10.webp'
import Marquee from 'react-fast-marquee'
import set01 from '../assets/set1.1.jpg'
import set02 from '../assets/set1.2.jpg'
import set03 from '../assets/set1.3.jpg'
import set04 from '../assets/set1.4.jpg'
import z1 from '../assets/z1.jpg'
import z2 from '../assets/z2.jpg'
import z3 from '../assets/z3.jpg'
import z4 from '../assets/z4.jpg'
import set003 from '../assets/set003.jpg'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import card1 from '../assets/card1.png'
import card2 from '../assets/card2.png'
import card3 from '../assets/card3.png'
import card4 from '../assets/card4.png'
import Footerpage from './FooterPage'


const images=[
  {src:tool,title:'Hero H1 Bluetooth Helmet Device',content:'Elevate Your Daily Ride with Hero H1 smart device a perfect fusion of styule , safety and connecvtivity . stay connected while riding making your helmet a smart device with hi-defination audio and call quality with wind and noise sepration , compatible with android and IOS mobile phones, 20+ hrs of battery life'},
  {src:tool3,title:'Hero Premium Mobile holder ',content:'When you ride a high-end motorcycle, every detail matters—including how you secure your phone. Our Premium Mobile Holder is designed for riders who demand luxury, precision, and uncompromising quality.'},
  {src:tool2,title:'Hero H30 Smart Intercom Device ',content:'Featuring advanced noise cancellation, voice clarity, and long-range connectivity with Hero H30, this intercom ensures you stay connected with your crew, take calls, or enjoy music—all without compromising safety or performance. Engineered for luxury motorcycles, it blends sleek design with rugged durability, making every ride an immersive experience.'},
]

const motorcycle=[
  {src:Karizma,text:'Karizma XMR',engine:'210ccEngine'},{src:lanch3,text:'Glamour',engine:'260ccEngine'}
  ,{src:lanch1,text:'Xplus 160R',engine:'160ccEngine'},{src:cc1,text:'Splender plus',engine:'97ccEngine'},
  {src:cc2,text:'Splender +new',engine:'100ccEngine'},{src:cc3,text:'splender',engine:'100ccEngine'},
  {src:cc4,text:'Ct100',engine:'100ccEngine'},{src:cc5,text:'passion plus',engine:'100ccEngine'},
]
const scooters=[
  {src:Scooter,text:'XDoom',engine:'210ccEngine'},
  {src:Scooter4,text:'New Destini',engine:'110ccEngine'},
  {src:Scooter2,text:'Pleasure',engine:'160ccEngine'},
  {src:Scooter3,text:'Destini Prime',engine:'210ccEngine'},
  {src:Scooter5,text:'XDoom 160R',engine:'160ccEngine'},
]
const helmets=[
  {src:hel1},{src:hel2},{src:hel5},{src:hel3},{src:hel4},
  {src:hel6},{src:hel7},{src:hel8},{src:hel9},{src:hel10},
]
const cardpage=[
  {img:card1,title:'How to Choose and Care for Your Bike Helmet...',content:"  If you're like us, your bike is more than just a means of transportation—it's a companion a way to clear your mind. But whether we're cruising down a scenic route or weaving through city traffic. And the cornerstone of that safety? Our helmet."},
  {img:card2,title:'7 Essential Accessories for Your Two-Wheeled Ride...',content:"Owning a two-wheeler is all about embracing freedom, adventure, and the thrill of the road. But let's be honest—your ride is more enjoyable and safer when it's equipped with the right accessories."},
  {img:card3,title:'Top Bike Accessories For Long Highway Trips...',content:"There's nothing like the freedom of a long highway trip on your bike, where every twist and your phone fully charged, and all your gear securely fastened."},
  {img:card4,title:'Smart Intercom Helmets Device...',content:" Motorcycling is about freedom—freedom to explore, feel the rush of wind, and experience the open road. But what if we told you that you could experience that freedom without losing touch with your ride companions or missing out on important calls or directions?"},
]

function Spare() {

useEffect(() => {
AOS.init({
duration: 1000,
easing: 'ease-in-out',
delay: 300,
once:'true',
});
}, [])
   const [index, setIndex] = useState(0);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  }
    const goToSlide = (index) => {
    setIndex(index);
  }
  const [gallery,setGallery]=useState('btn1')
  const getStyled=(btn)=>({
    backgroundColor:gallery === btn ? 'red' :'gray',
    border:gallery === btn ? '1px solid red' :'1px solid gray',
    color:'white',
    borderRadius:0,
    height:55,
    width:250,
    marginRight:'10px',
  })
  const [open,setOpen]=useState('li1')
  const[state,setState]=useState(0)
  const prevHelmet=()=>{
    if(state>0){
     setState((perv)=>(perv - 1 + helmets.length )% helmets.length)
    }
  }
  const nextHelmet=()=>{
    if(state<motorcycle.length){
       setState((perv)=>(perv + 1) % helmets.length)
    }
  }
  const nextShower=state+ 1 % helmets.length
  const pervShower=(state- 1 +helmets.length)%helmets.length
  const getGoSlide=(state)=>{
    setState(state) 
  }

  return ( 
   <Box sx={{fontFamily:' Verdana, Geneva, Tahoma, sans-serif'}}>
    <Nav/>
   <div style={{marginTop:64,height:'60vh',width:'100%'}}>
    <img src={sparebanner} alt="" style={{objectFit:'cover',width:'100%'}} />
    <div style={{position:'absolute',top:'140px',color:'white',marginLeft:'100px'}}>
      <p style={{fontSize:'50px',fontWeight:800,marginBottom:'30px'}}>Gear Up for Your Next <br /> Adventure!</p>
      <p style={{fontSize:'24px',marginBottom:'30px'}}>Arriving Soon</p>
      <Button sx={{border:'1px soild red',bgcolor:"red",color:'white',height:40,width:175,borderRadius:0}}>
        explore now
      </Button>
    </div>
    <div className='spareBox'>
      <Box className='sparein' sx={{textAlign:'center'}}>
          <Grid container>
            <Grid size={3} >
              <div style={{marginTop:'35px'}} className='bannerline'>
              <img src={sparei1} alt="" />
              <p> Functionally tested</p>
              </div>
            </Grid>
            <Grid size={3}>
              <div  style={{marginTop:'35px'}} className='bannerline'>
                <img src={sparei2} alt="" />
                <p>Seamless aesthetics</p>
              </div>
            </Grid>
            <Grid size={3}>
              <div  style={{marginTop:'35px'}} className='bannerline'>
                <img src={sparei3} alt="" />
                <p>⁠Contemporary designs</p>
              </div>
            </Grid>
            <Grid size={3}>
              <div  style={{marginTop:'35px'}}>
                <img src={sparei4} alt="" />
                <p>Purposeful engineering</p>
              </div>
            </Grid>
          </Grid>
      </Box>
    </div>
    </div>
    <Box sx={{mx:20,my:3}}>
      <div>
        <p style={{color:'red',fontSize:20}}>NEWLY INTRODUCED</p>
        <p style={{fontSize:60}}> Exclusive Products</p>
        <Grid container sx={{mt:2}}>
          <Grid size={6}>
            <div data-aos='fade-left'>
               <img src={images[index].src} alt="" />
            </div>
          </Grid>
          <Grid size={6} className='divs' >
              <div style={{margin:'20px',overflow:'hidden'}}>
             <p style={{fontSize:'20px',fontWeight:'600'}}>{images[index].title}</p> 
             <p style={{fontSize:'14px',marginTop:20}}>{images[index].content}</p>
             <Button sx={{border:'1px solid red',borderRadius:0,bgcolor:'red',height:45,width:175,color:'white',mt:5}}>explore now</Button>
              </div>
          </Grid>
        </Grid>
         <div style={{display:'flex',justifyContent:'center',alignItems:'center',marginTop:'50px'}}>
        <ArrowBack onClick={prevSlide} sx={{fontSize:'30px',fontWeight:900,cursor:'pointer'}}  />
             <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "5px",
          gap: "8px",
        }}
      >
        <span className='indicator'
          onClick={() => goToSlide(0)}
          style={{backgroundColor: index === 0 ? "red" : "lightgray",}}></span>
        <span className='indicator'
         onClick={() => goToSlide(1)}
          style={{background: index === 1 ? "red" : "lightgray"}}></span>
        <span className='indicator'
        onClick={() => goToSlide(2)}
          style={{background: index === 2 ? "red" : "lightgray"}}></span>
      </div>
      <ArrowBack onClick={nextSlide} sx={{rotate:'180deg',fontSize:'30px',fontWeight:900,cursor:'pointer'}} />
        </div>
      </div>
   </Box>
   <Box sx={{mx:10,my:10}}>
    <div className='shopBy'>
      <Grid container >
        <Grid size={6}>
        <div style={{padding:'20px 20px'}}>
        <p style={{fontSize:'20px',color:'red',fontWeight:700,textTransform:'uppercase'}}>Shop By</p>
        <p style={{fontSize:'60px',display:'inline'}}>vehicle</p>
       </div>
       <div style={{marginLeft:'60px'}}>
        <Button style={getStyled('btn1')} onClick={()=>setGallery('btn1')}>Motorcycle</Button>
        <Button style={getStyled('btn2')} onClick={()=>setGallery('btn2')}>scooter</Button>
       </div>
        </Grid>
        <Grid size={6} sx={{paddingLeft:'180px',position:'absolute',right:0,zIndex:'1000',marginTop:'-50px'}}>
          {gallery==='btn1' &&(
             <div>
              <div data-aos='fade-right'>
              <p className='names'>Motorcycles</p>
            <div style={{margin:'-100px 0px 0px 100px'}}>
                 <img src={Karizma} alt="" style={{height:'230px'}} />
              </div>
            </div>
          </div>
          )}
          {gallery==='btn2' &&(
          <div>
            <div data-aos='fade-right'>
              <p className='names'>Scooters</p>
              <div style={{margin:'-100px 0px 0px 100px'}}>
              <img src={Scooter} alt="" style={{height:'230px'}} />
              </div>
            </div>
          </div>
          )}
        </Grid>
      </Grid>
      <Box sx={{mt:4,ml:7}}>
        {
          gallery==='btn1'&&(
           <div>
            {motorcycle.map((img)=>(
                <div className='motor'>
                <div style={{display:'flex',gap:'50px'}}>
              <img src={img.src} alt="" style={{height:'80px'}} />
              <div style={{}}>
                <p style={{fontSize:'19px',fontWeight:'600',display:'inline'}}>{img.text}</p>
                <p style={{color:'gray',display:'inline-block'}}>{img.engine}</p>
              </div>
              <p className='arr'><Arrow/></p>
              </div>
              </div>
            ))}
          </div>
          )
        }
        {
          gallery==='btn2'&&(
           <div>
            {scooters.map((img)=>(
                <div className='motor'>
                <div style={{display:'flex',gap:'50px'}}>
              <img src={img.src} alt="" style={{height:'80px'}} />
              <div style={{}}>
                <p style={{fontSize:'19px',fontWeight:'600',display:'inline'}}>{img.text}</p>
                <p style={{color:'gray'}}>{img.engine}</p>
              </div>
              <p className='arr'><Arrow/></p>
              </div>
              </div>
            ))}
          </div>
          )
        }
      </Box>
    </div>
   </Box>
   <div className='backGround'>
     <Box sx={{pl:15,pt:5}}>
      <p style={{fontSize:'20px',color:'red',fontWeight:'bold'}}>PERMIA</p>
      <p style={{fontSize:'55px',opacity:'0.8',display:'inline'}}>Helmets & Accessories</p>
      <Grid container spacing={3} sx={{mt:2}}>
        <Grid size={8}>
          {open==='li1' &&(
          <div className='permiapage' data-aos='fade-left'>
           <img src={xplusBody} alt="" style={{height:540,width:'100%'}} />
          </div>
          )}
          {open==='li2' &&(
          <div className='permiapage' data-aos='fade-left'>
           <img src={xtremeBody} alt="" style={{height:540,width:'100%'}} />
          </div>
          )}
          {open==='li3' &&(
          <div className='permiapage'data-aos='fade-left'>
           <img src={karizmaBody} alt="" style={{height:540,width:'100%'}} />
          </div>
          )}
          
        </Grid>
        <Grid size={1} className='permiatexts'>
          <div className='degtext' onClick={()=>setOpen('li1')}>
           <p className='tex'>KARIZMA XMR</p>
           <p className='tex1'>Live The Legend</p>
          </div>
        </Grid>
        <Grid size={1} className='permiatexts'>
          <div className='degtext' onClick={()=>setOpen('li2')}>
           <p className='tex'>MAVRICK 440</p>
           <p className='tex1'>Me X Machine</p>
          </div>
        </Grid>
        <Grid size={1} className='permiatexts' onClick={()=>setOpen('li3')}>
          <div className='degtext'>
           <p className='tex'>XTREME 250R</p>
           <p className='tex1'>Challenge the Extreme</p>
          </div>
        </Grid>
      </Grid>
     </Box>
   </div>
   <Box sx={{mx:14,my:4}}>
     <div style={{height:'80vh',width:'100%'}}>
       <Grid container spacing={5}>
        <Grid size={6}>
        <p style={{fontSize:'22px',color:'red'}}>Must Have</p>
        <p style={{fontSize:'60px',display:'inline'}}>Featured Products</p>
        <p style={{fontSize:'30px',fontWeight:600}}>Premium Helmet</p>
        <p style={{fontSize:'14px'}}>When you ride a high-end motorcycle, your helmet should be just as exceptional. Our Premium Helmets combine luxury, cutting-edge safety, and unmatched comfort, ensuring you ride with confidence and style.</p>
        <Button sx={{mt:2,border:'1px solid red',backgroundColor:'red',color:'white',borderRadius:0,height:45,width:155}}>explore now</Button>
        </Grid>
        <Grid size={6} sx={{overflow:"hidden",mt:20}}>
          <div style={{display:'flex',justifyContent:'center',alignItems:'center'}}>
            <div>
              <img src={helmets[pervShower].src} alt="" style={{height:'200px',width:'100%'}} />
            </div>
           <div>
             <img src={helmets[state].src} alt="" style={{height:'350px',width:'100%'}} />
           </div>
           <div>
            <img src={helmets[nextShower].src} alt="" style={{height:'200px',width:'100%'}} />
           </div>
          </div>
          <div style={{display:'flex'}}>
           <div onClick={prevHelmet} ><ArrowBack sx={{fontSize:'40px',cursor:'pointer',mt:-2}}/></div>
            <span className='indicator'
             onClick={() => getGoSlide(0)}
             style={{backgroundColor: state === 0 ? "red" : "lightgray",}}></span>
            <span className='indicator'
             onClick={() => getGoSlide(1)}
             style={{background: state === 1 ? "red" : "lightgray"}}></span>
            <span className='indicator'
            onClick={() => getGoSlide(2)}
            style={{background: state === 2 ? "red" : "lightgray"}}></span>
            <span className='indicator'
             onClick={() => getGoSlide(3)}
             style={{backgroundColor: state === 3 ? "red" : "lightgray",}}></span>
            <span className='indicator'
             onClick={() => getGoSlide(4)}
             style={{background: state === 4 ? "red" : "lightgray"}}></span>
            <span className='indicator'
            onClick={() => getGoSlide(5)}
            style={{background: state === 5 ? "red" : "lightgray"}}></span>
            <span className='indicator'
             onClick={() => getGoSlide(6)}
             style={{backgroundColor: state === 6 ? "red" : "lightgray",}}></span>
            <span className='indicator'
             onClick={() => getGoSlide(7)}
             style={{background: state === 7 ? "red" : "lightgray"}}></span>
            <span className='indicator'
            onClick={() => getGoSlide(8)}
            style={{background: state === 8 ? "red" : "lightgray"}}></span>
           <div onClick={nextHelmet}><ArrowBack sx={{rotate:'180deg',fontSize:'40px',cursor:'pointer',mt:-2}}/></div>
          </div>
        </Grid>
       </Grid>
     </div>
   </Box>
   <Marquee speed={150}>
    <div style={{display:'flex'}}>
      <img src={set04} alt="" style={{marginRight:'15px',borderRadius:'15px'}} />
      <div style={{display:'flex',flexDirection:'column'}}>
        <img src={set02} alt=""  style={{marginBottom:'20px',borderRadius:'15px'}}/>
        <img src={set01} alt="" style={{borderRadius:'15px'}} />
      </div>
      <img src={set03} alt="" style={{marginLeft:'15px',borderRadius:'15px'}} />
    </div>
    <div style={{display:'flex',height:'500px'}}>
      <img src={z1} alt="" style={{margin:'0px 15px',borderRadius:'15px'}} />
      <div style={{display:'flex',flexDirection:'column'}}>
        <img src={z2} alt=""  style={{marginBottom:'20px',borderRadius:'15px',height:'235px'}}/>
        <img src={z3} alt="" style={{borderRadius:'15px',height:'235px'}} />
      </div>
      <img src={z4} alt="" style={{margin:'0px 15px',borderRadius:'15px'}} />
    </div>
    <div style={{display:'flex',height:'500px'}}>
      <img src={set003} alt="" style={{margin:'0px 15px',borderRadius:'15px'}} />
      <div style={{display:'flex',flexDirection:'column'}}>
        <img src={z2} alt=""  style={{marginBottom:'20px',borderRadius:'15px',height:'235px'}}/>
        <img src={set03} alt="" style={{borderRadius:'15px',height:'235px'}} />
      </div>
      <img src={set02} alt="" style={{margin:'0px 15px',borderRadius:'15px'}} />
    </div>
   </Marquee>
   <Box sx={{mx:10,my:5,height:'70vh'}}>
    <div style={{textTransform:'uppercase',fontSize:'60px',opacity:'0.8'}}>
      Blogs
    </div>
    <Box sx={{mt:4,display:'flex',justifyContent:'space-evenly'}}>
      {cardpage.map((exp,i)=>(
      <Card sx={{ maxWidth: 320 }} key={i}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="160"
          image={exp.img}
        />
        <CardContent sx={{height:200}}>
          <Typography gutterBottom variant="h6" component="div">
            {exp.title}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary',overflow:'hidden' }}>
           {exp.content}
          </Typography>
        </CardContent>
      </CardActionArea>
      <Button sx={{color:'rgba(0, 195, 255, 1)',fontWeight:600}}>
      read more {<ArrowBack sx={{fontSize:'16px',rotate:'180deg'}}/>}
      </Button>
    </Card>
      ))}
    </Box>
   </Box>
     <Footerpage/>
   </Box>
  )
}

export default Spare
import React from 'react'
import { useState,useEffect } from 'react'
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import '../Vida.css'
import vidaLOGO from '../assets/vidalogo.svg'
import vidabanner from '../assets/vidabanner.jpg'
import vidabanner1 from '../assets/vidabanner1.jpg'
import vidabanner2 from '../assets/vidabanner2.jpg'
import vida1 from '../assets/vida1.png'
import vida2 from '../assets/vida2.png'
import vida3 from '../assets/vida3.png'
import vida4 from '../assets/vida4.png'
import vida5 from '../assets/vida5.png'
import Grid from '@mui/material/Grid';
import service from '../assets/service.png'
import Mobile from '../assets/Mobile.png'
import Marquee from 'react-fast-marquee'
import community1 from '../assets/community1.png'
import community2 from '../assets/community2.png'
import community3 from '../assets/community3.png'
import community4 from '../assets/community3.png'
import community5 from '../assets/community4.png'
import community6 from '../assets/community5.png'
import community7 from '../assets/community6.png'
import FooterPage from './FooterPage'

function Vida() {
  const [banner,setBanner]=useState(0)
  useEffect(()=>{
    const intervel=setInterval(()=>{
      setBanner((perv)=>perv + 1)
    },3000)
    return ()=>clearInterval(intervel)
  },[])
  const imageList=[vidabanner,vidabanner1,vidabanner2]
  const imageChip=imageList[banner%imageList.length]
  
  const vidaimageList=[
    {img:vida1,text:'VX2 Plus',range:'142 km',speed:'80 km/h',acc:'3.1sec',rate:'₹57,990'},
    {img:vida2,text:'VX2 Go',range:'92 km',speed:'70 km/h',acc:'4.2 sec',rate:'₹44,990'},
    {img:vida3,text:'V2 Pro',range:'165 km',speed:'90 km/h',acc:'2.9 sec',rate:'₹1,20,300'},
    {img:vida4,text:'V2 Plus',range:'143 km',speed:'85 km/h',acc:'3.4 sec',rate:'₹92,800'},
    {img:vida5,text:'V2 Lite',range:'94 km',speed:'69 km/h',acc:'4.2 sec',rate:'₹74,000'},
  ]
  const [state,setState]=useState(0)
    const handlePrev=()=>{
      if(state>0){
      setState((prev)=>(prev - 1 + vidaimageList.length) % vidaimageList.length)
      }
    }
    const handleNext=()=>{
  setState((prev)=>(prev + 1) % vidaimageList.length) 
    }
  const nextImage = (state + 1) % vidaimageList.length;
  const prevImage = (state - 1 + vidaimageList.length) % vidaimageList.length;
  return (
    <Box fullWidth>
     <nav className='vidaNav'>
       <img src={vidaLOGO} alt="" style={{margin:'15px 40px'}}/>
     </nav>
     <Box fullWidth sx={{mt:4}}>
       <img src={imageChip} alt="" style={{objectFit:'cover',height:'90vh',width:'98vw'}} />
     </Box>
      <div className='banner-box'>
         <p className='content'>
          Born from the legacy of Hero MotoCorp - the world’s largest two-wheeler manufacturer with over 120 million customers - VIDA is a bold step toward clean, smart mobility that seamlessly fits into modern life.
         </p>
      </div>
      <Box sx={{height:'99vh',fontFamily:'Segoe UI'}}>
        <div style={{textAlign:'center',fontSize:'45px',fontWeight:700,marginTop:'50px'}}>
          Choose your VIDA
         <p style={{color:'lightgray',fontWeight:700,fontSize:'70px',marginTop:'-1px'}}>{vidaimageList[state].text}</p>
        </div>
        <div style={{display:'flex',textAlign:'center',justifyContent:'center',alignItems:'center'}}>
          <div>
         <img src={vidaimageList[prevImage].img} alt="" style={{height:'160px'}} />
        </div>
        <div style={{marginTop:'-120px'}}>
        <img src={vidaimageList[state].img} alt="" style={{height:'450px'}} />
        </div>
        <div>
         <img src={vidaimageList[nextImage].img} alt="" style={{height:'160px'}} />
        </div>
        </div>
        <div style={{marginTop:'-40px'}}>
          <ul style={{display:'flex',justifyContent:'center',alignItems:'center',listStyleType:'none',gap:'30px'}}>
            <li>
              <p className='list-li'>IDC RANGE</p>
              <p  className='list-items'>{vidaimageList[state].range}</p>
            </li>
            <li>
              <p className='list-li'>TOP Speed</p>
              <p  className='list-items'>{vidaimageList[state].speed}</p>
            </li>
            <li>
              <p className='list-li'>ACCELERATION</p>
              <p  className='list-items'>{vidaimageList[state].acc}</p>
            </li>
            <li style={{marginTop:'-12px'}}>
              <p className='list-li'>COLOURS</p>
          <div style={{display:'flex'}}>
            <div style={{height:'30px',width:'30px',backgroundColor:'yellow',border:'1px soild chcolate',borderRadius:'50%'}}/>
            <div style={{height:'30px',position:'relative',right:"5px",width:'30px',backgroundColor:'black',border:'1px soild chcolate',borderRadius:'50%'}}/>
            <div style={{height:'30px',position:'relative',right:"10px",width:'30px',backgroundColor:'wheat',border:'1px soild chcolate',borderRadius:'50%'}}/>
            <div style={{height:'30px',position:'relative',right:"15px",width:'30px',backgroundColor:'red',border:'1px soild chcolate',borderRadius:'50%'}}/>
            <div style={{height:'30px',position:'relative',right:"20px",width:'30px',backgroundColor:'blue',border:'1px soild chcolate',borderRadius:'50%'}}/>
            <div style={{height:'30px',position:'relative',right:"25px",width:'30px',backgroundColor:'orange',border:'1px soild chcolate',borderRadius:'50%'}}/>
            <div style={{height:'30px',position:'relative',right:"30px",width:'30px',backgroundColor:'gray',border:'1px soild chcolate',borderRadius:'50%'}}/>
              </div>
            </li>
            <li>
              <p className='list-li'>STARTING FROM</p>
              <p  className='list-items'>{vidaimageList[state].rate}</p>
            </li>
           
             <p className='mover' onClick={handlePrev}>{"<"}</p>
            <p className='mover'  onClick={handleNext}>{">"}</p>
           
          </ul>
        </div>
        <div style={{textAlign:'center'}}>
            <Button 
            sx={{textAlign:'center',border:'1px soild black',bgcolor:'black',borderRadius:"25px",height:40,width:150,color:'white'}} 
            > explore</Button>
        </div>
      </Box>
      <div className='battery'>
        <div style={{paddingTop:'55px'}}>
       <Grid container sx={{outline:'5px solid rgb(250, 245, 235)',mx:10,borderRadius:'15px'}}>
          <Grid size={6}>
            <div className='outerBorder'>
              <div style={{fontSize:49,fontWeight:700,padding:"40px 60px"}}>
                Removable Battery
               </div>
               <div style={{fontSize:24,padding:"40px 60px",opacity:0.8}}>
                Every VIDA Electric Scooter model allows you to remove and charge the battery. Charge them anytime, anywhere - at home, at the office, or even at your favourite cafe.
               </div>
               <div style={{fontSize:26,padding:"40px 60px"}}>
                <Button variant='outlined' sx={{color:'white',bgcolor:'black',borderColor:'black',borderRadius:10,opacity:0.9,height:55,width:205}}>explore charging</Button>
               </div>
            </div>
          </Grid>
          <Grid size={6}>
          </Grid>
       </Grid>
       </div>
      </div>
      <Box sx={{height:'70vh',my:10}}>
        <Grid container sx={{mx:20,height:'80vh'}}>
          <Grid size={6}>
            <div style={{backgroundColor:'rgba(255, 246, 232, 1)',height:'70vh',borderRadius:'20px 0px 0px 20px'}}>
              <div style={{margin:'-55px 30px',fontFamily:'Segoe UI'}}>
                <div>
                  <p style={{fontSize:'55px',fontWeight:500}}>500 <span style={{color:'red'}}>+</span></p>
                  <p style={{fontSize:'35px',marginTop:'-60px'}}>Service Stations</p>
                </div>
                <p style={{fontSize:24,opacity:0.8}}>
                  Need help with your VIDA Electric Scooter? We’re available 24/7 at your service with roadside assistance and a network of Hero & Vida service stations nationwide.
                </p>
                 <div style={{fontSize:26,paddingTop:"40px"}}>
                <Button variant='outlined' sx={{color:'white',bgcolor:'black',borderColor:'black',borderRadius:10,opacity:0.9,height:55,width:205}}>learn more</Button>
               </div>
              </div>
            </div>
          </Grid>
          <Grid size={6}>
            <div style={{backgroundColor:'red',height:'70vh'}}>
              <img src={service} alt="" style={{objectFit:'cover',height:'100%',width:'100%'}} />
            </div>
          </Grid>
        </Grid>
      </Box>
       <div className='battery1'>
        <div style={{paddingTop:'55px'}}>
       <Grid container sx={{outline:'5px solid rgb(250, 245, 235)',mx:10,borderRadius:'15px'}}>
          <Grid size={6}>
            <div className='outerBorder'>
              <div style={{fontSize:49,fontWeight:700,padding:"40px 60px"}}>
                3600 <span style={{color:'red'}}>+</span>
                <p style={{fontSize:'35px',fontWeight:'400',marginTop:'-5px'}}>Fast Charging Points</p>
               </div>
               <div style={{fontSize:24,padding:"0px 60px",opacity:0.8}}>
                Experience what fast truly is when you plug in at one of VIDA’s Fast Charging stations.
               </div>
               <div style={{fontSize:26,padding:"80px 60px"}}>
                <Button variant='outlined' sx={{color:'white',bgcolor:'black',borderColor:'black',borderRadius:10,opacity:0.9,height:55,width:305}}>discover fast charging</Button>
               </div>
            </div>
          </Grid>
          <Grid size={6}>
          </Grid>
       </Grid>
       </div>
      </div>
      <div className='mobileappp'>
         <div style={{textAlign:'center'}}>
          <p style={{fontSize:'45px',fontWeight:"600",paddingTop:'50px'}}>Do more with our Connected App</p>
          <Button sx={{color:'white',bgcolor:'black',borderColor:'black',borderRadius:10,opacity:0.9,height:55,width:200,fontSize:'20px',mb:10}}>
            explore app
          </Button>
          <div style={{width:'100%'}}>
               <img src={Mobile} alt="" style={{width:'100%',objectFit:'cover'}} />
          </div>
         </div>
      </div>
      <div style={{height:'100px',width:'100%'}}>
         <div style={{margin:"40px 20px",fontFamily:'Segoe UI'}}>
            <p style={{fontSize:'40px',fontWeight:600}}>Join The <span style={{color:"red"}}>VIDA </span> Community</p>
            <Button sx={{color:'white',bgcolor:'black',borderColor:'black',borderRadius:10,opacity:0.9,height:55,width:125,mb:7}}>
            explore
          </Button>
         </div>
      </div>
      <Marquee speed={120}>
        <div style={{marginTop:'100px',marginBottom:'60px'}}>
         <img src={community1} alt="" style={{marginRight:'30px',borderRadius:'20px'}} />
         <img src={community2} alt="" style={{marginRight:'30px',borderRadius:'20px'}} />
         <img src={community3} alt="" style={{marginRight:'30px',borderRadius:'20px'}} />
         <img src={community4} alt="" style={{marginRight:'30px',borderRadius:'20px'}} />
         <img src={community5} alt="" style={{marginRight:'30px',borderRadius:'20px'}} />
         <img src={community6} alt="" style={{marginRight:'30px',borderRadius:'20px'}} />
         <img src={community7} alt="" style={{marginRight:'30px',borderRadius:'20px'}} />
        </div> 
      </Marquee>
      <FooterPage/>
    </Box>
  )
}

export default Vida
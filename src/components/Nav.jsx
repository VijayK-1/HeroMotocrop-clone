import * as React from 'react';
import { useState,useEffect } from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import Img from '../assets/logo.svg'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import Flag from '../assets/flag.svg'
import Drawer from '@mui/material/Drawer';
import Grid from '@mui/material/Grid';
import harly from '../assets/harly.png'
import Arrow from '@mui/icons-material/ArrowOutward';
import lanch1 from '../assets/lanch1.png'
import lanch2 from '../assets/lanch2.png'
import lanch3 from '../assets/lanch3.png'
import lanch4 from '../assets/lanch4.png'
import pre2 from '../assets/pre2.png'
import pre3 from '../assets/pre3.png'
import pre4 from '../assets/pre4.png'
import scooter1 from '../assets/scooter1.png'
import scooter2 from '../assets/scooter2.png'
import scooter3 from '../assets/scooter3.svg'
import scooter4 from '../assets/scooter4.png'
import company from '../assets/company.png'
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
import scooter5 from '../assets/scooter5.png'
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import { forwardRef } from 'react';
import Input from '@mui/material/Input';
import InputAdornment from '@mui/material/InputAdornment';
import FormControl from '@mui/material/FormControl';
import Checkbox from '@mui/material/Checkbox';
import Link from '@mui/material/Link';
import { useNavigate } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import xplore1 from '../assets/xplore1.png'
import xplore2 from '../assets/xplore2.png'
import xplore3 from '../assets/xplore3.png'


const Transition =forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});
function Nav() {
  
  useEffect(() => {
  AOS.init({
  duration: 1000,
  easing: 'ease-in-out',
  delay: 300,
  once:true,
  });}, [])

  const [state, setState] =useState({ top: false });
  const [state1, setState1] =useState({ top: false });
  const [state2, setState2] =useState({ top: false });
  const[state3,setState3]=useState({top:false})

  const [active,setActive]=useState('li1')
  const [active1,setActive1]=useState('li1')
  const [active2,setActive2]=useState('li1')
  const [active3,setActive3]=useState('li1')

  const [open, setOpen] = useState(false);
  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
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

  // Toggle function
  const toggleDrawer = (anchor, open) => (event) => {
    if (
      event &&
      event.type === 'keydown' &&
      (event.key === 'Tab' || event.key === 'Shift')
    ) {
      return;
    }
    setState({ ...state, [anchor]: open });
  };
  const toggleDrawer1 = (anchor, open) => (event) => {
    if (
      event &&
      event.type === 'keydown' &&
      (event.key === 'Tab' || event.key === 'Shift')
    ) {
      return;
    }
    setState1({ ...state1, [anchor]: open });
  };
  const toggleDrawer2 = (anchor, open) => (event) => {
    if (
      event &&
      event.type === 'keydown' &&
      (event.key === 'Tab' || event.key === 'Shift')
    ) {
      return;
    }
    setState2({ ...state2, [anchor]: open });
  };
  const toggleDrawer3 = (anchor, open) => (event) => {
    if (
      event &&
      event.type === 'keydown' &&
      (event.key === 'Tab' || event.key === 'Shift')
    ) {
      return;
    }
    setState3({ ...state3, [anchor]: open });
  };
  const permiaImage=[
    {src:lanch1,text:'XPULSE 210',engine:'210cc engine'},
    {src:lanch2,text:'XTREME 250R',engine:'210cc engine'},
    {src:lanch3,text:'GLAMOUR X',engine:'150cc engine'},
    {src:lanch4,text:'KARIZMA XMR',engine:'210cc engine'},
    {src:pre2,text:'XPULSE 200 4V',engine:'210cc engine'},
    {src:pre3,text:'MAVRICK 440',engine:'440cc engine'},
    {src:pre4,text:'HARLEY-DAVIDSON ',engine:'440cc engine'},
    {src:scooter1,text:'XOOM 160',engine:'120cc engine'},
    {src:scooter2,text:'XOOM 125',engine:'150cc engine'},
    {src:scooter4,text:'NEW DESTINI 125',engine:'97cc engine'},
  ]
  const motocycle=[
    {src:lanch1,text:'XPULSE 210',engine:'210cc engine'},
    {src:lanch2,text:'XTREME 250R',engine:'210cc engine'},
    {src:lanch3,text:'GLAMOUR X',engine:'150cc engine'},
    {src:lanch4,text:'KARIZMA XMR',engine:'210cc engine'},
  ]
  const motocycle100=[
        {src:cc1,text:'SPLENDER +XTEC',engine:'97.2cc engine'},
        {src:cc2,text:'SPLENDER +',engine:'97.2cc engine'},
        {src:cc3,text:'SPLENDER + 2.0',engine:'97.2cc engine'},
        {src:cc4,text:'HF DELUXE',engine:'97.2cc engine'},
        {src:cc5,text:'PASSION PLUS',engine:'97.2cc engine'},
  ]
  const motocycle125=[
    {src:lanch3,text:'GLAMOUR X',engine:'125cc engine',},
    {src:xmr1,text:'XTREME 125R',engine:'124.7cc engine',},
    {src:xmr2,text:'SUPER SPLENDOR',engine:'124.7cc engine',},
    {src:xmr3,text:'GLAMOUR',engine:'124.7cc engine',},
    {src:xmr5,text:'GLAMOUR XTEC',engine:'124.7cc engine',},
  ]
   const premium=[
      {src:pre1,text:'XTREME 160R 4V',engine:'163.7cc engine',},
      {src:pre2,text:'XPULSE 200 4V',engine:'199.6cc engine',},
      {src:pre3,text:'MAVRICK 440',engine:'440cc engine',},
      {src:pre4,text:'HARLEY-DAVIDSON ',engine:'440cc engine',},
    ]
     const scooterImg=[
        {src:scooter1,text:'XOOM 160',engine:'156.7cc engine',},
        {src:scooter2,text:'XOOM 125',engine:'124.4cc engine',},
        {src:scooter3,text:'NEW DESTINI 125',engine:'125cc engine',},
      ]
    const scooterImg2=[
          {src:scooter1,text:'XOOM 160',engine:'156.7cc engine',},
          {src:scooter2,text:'XOOM 125',engine:'124.4cc engine',},
          {src:scooter3,text:'NEW DESTINI 125',engine:'125cc engine',},
          {src:scooter4,text:'DESTINI PRIME',engine:'124.7cc engine',},
          {src:scooter5,text:'PLEASURE+ XTEC',engine:'110.9cc engine',},
    ]
    const explore01=[
      {title:'Parts',content:'Shop Hero Genuine Parts- Reliable, High Quality & Perfect fit for your vehicle'},
      {title:'Libricants',content:'Shop Hero Genuine Oil for Optimum Performance of your vehicle'},
      {title:'Bike Care Products',content:'Shop Hero Genuine Bike Care Products- Superior Care for your vehicle'},
      {title:'Battery',content:'Shop Hero Battery - Boost your Ride with Enduring Energy'},
    ]
    const gotStyle=(btn)=>({
      fontWeight:active === btn ? 700 :400,
      borderBottom:active === btn ? '2px solid red' : '1px solid gray'
    })
    const gotStyle1=(btn)=>({
      fontWeight:active1 === btn ? 700 :400,
      borderBottom:active1 === btn ? '2px solid red' : '1px solid gray'
    })
    const gotStyle2=(btn)=>({
      fontWeight:active2 === btn ? 700 :400,
      borderBottom:active2 === btn ? '2px solid red' : '1px solid gray'
    })
    const gotStyle3=(btn)=>({
      fontWeight:active3 === btn ? 700 :400,
      borderBottom:active3 === btn ? '2px solid red' : '1px solid gray'
    })
  
  // Drawer Content
  const DrawerList = (anchor) => (
    <Box
      sx={{ width: 'auto',height:'580px'}}
      role="presentation"
      onKeyDown={toggleDrawer(anchor, false)}>
     <Grid container sx={{height:'580px'}}>
       <Grid size={3} sx={{bgcolor:'black',color:'white'}}> 
        <div style={{marginLeft:'80px',marginTop:'20px'}}>
          <ul style={{listStyleType:'none',padding:'20px'}} data-aos='fade-right'>
            <li onClick={()=>setActive('li1')} className='permia-list' style={gotStyle('li1')}>Premia Product</li>
            <li onClick={()=>setActive('li2')} className='permia-list' style={gotStyle('li2')}>About Premia</li>
          </ul>
        </div>
        <div style={{height:'190px',width:'100%',marginTop:'140px'}} className='drawer-img' data-aos='fade-right'>
          <img src={harly} alt="harly-davidson img"/>
          <div style={{position:'absolute',bottom:"1px",fontFamily:' Verdana, sans-serif',marginLeft:'20px'}}>
            <p style={{fontSize:'20px',fontWeight:600}}>Harley-Davidson X440</p>
            <p>Roadstar.Reimagined</p>
          </div>
        </div>
       </Grid>
        <Grid size={3} sx={{bgcolor:'lightgray'}}>
          {active==='li1' && (
      <div
      style={{
        height:'579px',
        overflowY: "auto", 
        scrollbarWidth: "none",     
      }}
    >
      {permiaImage.map((img) => (
        <div
          key={img}
          style={{
            display: "flex",
            gap: "50px",
            borderBottom: "1px solid black",
            alignItems: "center",
            padding: "8px 0",
          }}
        >
          <div style={{ height: "90px" }}>
            <img src={img.src} alt="" style={{ height: "80px" }} />
          </div>
          <div style={{fontFamily:'Segoe UI'}}>
            <p style={{fontSize:'17px',fontWeight:700}}>{img.text}</p>
            <p style={{marginTop:'-13px'}}>{img.engine}</p>
          </div>
        </div>
      ))}
    </div> 
          )}
           {
            active==='li2' &&(
              <div style={{overflow:'hidden',marginTop:'50px',fontFamily:'system-ui',margin:'50px 15px'}}>
               <p style={{fontSize:'23px',fontWeight:700,}}>Hero Premia - A new horizon of experiences</p>
               <p style={{color:'gray'}}>Hero Premia is an exclusively crafted retail & service experience housing premium range of motorcycles and scooters including Harley-Davidson X440, Vida electric scooters, Mavrick 440, Xpulse, Karizma and Xtreme.</p>
               <Button 
               sx={{border:'1px solid red',color:'white',bgcolor:'red',height:50,width:200,ml:10,mt:5,borderRadius:0}}>
                explore more
                </Button>
              </div> ) }
        </Grid>
        <Grid size={6}>
         {active==='li1' && (
            <div style={{display:'flex',gap:'50px',marginTop:'110px',marginLeft:'60px'}}>
              <div style={{display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center'}}>
                <div className='Permia-text'>KARIZMA XMR</div>
                <img src={lanch4} alt="" style={{height:'200px'}} data-aos='fade-right' />
                <div style={{marginTop:'50px'}}>
                  <Button
                  sx={{border:'1px solid red',borderRadius:0,height:'40px',width:'125px',color:'red',mr:2}}
                  variant='outlined'>Explore</Button>
                <Button onClick={handleBooking}
                 sx={{border:'1px solid red',borderRadius:0,height:'40px',width:'125px',color:'white',bgcolor:'red'}}
                >Booking now</Button>
                </div>
              </div>
              <div style={{marginTop:'40px'}} >
                <div style={{borderBottom:'1px solid black'}}>
                 <p className='permia-cc'>250 cc</p>
                 <p className='permia-detail'>4 Stroke, 4 Valve, Single Cylinder Liquid Cooled, DOHC</p>

                </div>
                <div style={{borderBottom:'1px solid black'}}>
                 <p className='permia-cc'>25 nm</p>
                 <p className='permia-detail'>@7250 RPM</p>
                </div>
              </div>
            </div>
          )}
          {
            active==='li2' &&(
              <div>
               <img src={company} alt="" style={{display: "block", objectFit: "cover",width:'100%'}} />
              </div>
            )
          }
        </Grid>
     </Grid>
    </Box>
  );
  const DrawerList1 = (anchor) => (
    <Box
      sx={{ width: 'auto',height:'580px'}}
      role="presentation"
      onKeyDown={toggleDrawer1(anchor, false)}>
     <Grid container sx={{height:'580px'}}>
       <Grid size={3} sx={{bgcolor:'black',color:'white'}}> 
        <div style={{marginLeft:'80px',marginTop:'20px'}}>
          <ul style={{listStyleType:'none',padding:'20px'}} data-aos='fade-right'>
            <li onClick={()=>setActive1('li1')} className='permia-list' style={gotStyle1('li1')}>New Lanch</li>
            <li onClick={()=>setActive1('li2')} className='permia-list'  style={gotStyle1('li2')}>100 cc</li>
            <li onClick={()=>setActive1('li3')} className='permia-list'  style={gotStyle1('li3')}>125 cc</li>
            <li onClick={()=>setActive1('li4')} className='permia-list'  style={gotStyle1('li4')}>Primium</li>
          </ul>
        </div>
        <div style={{height:'190px',width:'100%',marginTop:'-20px'}} className='drawer-img'>
          <img src={harly} alt="harly-davidson img" data-aos='fade-right'/>
          <Arrow className='Nav-arrow'/>
          <div style={{position:'absolute',bottom:"1px",fontFamily:' Verdana, sans-serif',marginLeft:'20px'}}>
            <p style={{fontSize:'20px',fontWeight:600}}>Harley-Davidson X440</p>
            <p>Roadstar.Reimagined</p>
          </div>
        </div>
       </Grid>
        <Grid size={3} sx={{bgcolor:'lightgray'}}>
          {active1==='li1' && (
      <div
      style={{
        height:'579px',
        overflowY: "auto", 
        scrollbarWidth: "none",     
      }}
    >
      {motocycle.map((img) => (
        <div
          key={img}
          style={{
            display: "flex",
            gap: "50px",
            borderBottom: "1px solid black",
            alignItems: "center",
            padding: "8px 0",
          }}
        >
          <div style={{ height: "90px" }} data-aos='fade-right'>
            <img src={img.src} alt="" style={{ height: "80px" }} />
          </div>
          <div style={{fontFamily:'Segoe UI'}} data-aos='fade-up'>
            <p style={{fontSize:'17px',fontWeight:700}}>{img.text}</p>
            <p style={{marginTop:'-13px'}}>{img.engine}</p>
          </div>
        </div>
      ))}
    </div> 
          )}
           {
            active1==='li2' &&(
              <div
      style={{
        height:'579px',
        overflowY: "auto", 
        scrollbarWidth: "none",     
      }}
    >
      {motocycle100.map((img) => (
        <div
          key={img}
          style={{
            display: "flex",
            gap: "50px",
            borderBottom: "1px solid black",
            alignItems: "center",
            padding: "8px 0",
          }}
        >
          <div style={{ height: "90px" }}>
            <img src={img.src} alt="" style={{ height: "80px" }} data-aos='fade-right'/>
          </div>
          <div style={{fontFamily:'Segoe UI'}} data-aos='fade-up'>
            <p style={{fontSize:'17px',fontWeight:700}}>{img.text}</p>
            <p style={{marginTop:'-13px'}}>{img.engine}</p>
          </div>
        </div>
      ))}
    </div> 
  )}
           {
            active1==='li3' &&(
              <div
      style={{
        height:'579px',
        overflowY: "auto", 
        scrollbarWidth: "none",     
      }}
    >
      {motocycle125.map((img) => (
        <div
          key={img}
          style={{
            display: "flex",
            gap: "50px",
            borderBottom: "1px solid black",
            alignItems: "center",
            padding: "8px 0",
          }}
        >
          <div style={{ height: "90px" }}>
            <img src={img.src} alt="" style={{ height: "80px" }} data-aos='fade-right' />
          </div>
          <div style={{fontFamily:'Segoe UI'}} data-aos='fade-up'>
            <p style={{fontSize:'17px',fontWeight:700}}>{img.text}</p>
            <p style={{marginTop:'-13px'}}>{img.engine}</p>
          </div>
        </div>
      ))}
    </div> 
  )}{
      active1==='li4' &&(
              <div
      style={{
        height:'579px',
        overflowY: "auto", 
        scrollbarWidth: "none",     
      }}
    >
      {premium.map((img) => (
        <div
          key={img}
          style={{
            display: "flex",
            gap: "50px",
            borderBottom: "1px solid black",
            alignItems: "center",
            padding: "8px 0",
          }}
        >
          <div style={{ height: "90px" }}>
            <img src={img.src} alt="" style={{ height: "80px" }} data-aos='fade-right'/>
          </div>
          <div style={{fontFamily:'Segoe UI'}} data-aos='fade-up'>
            <p style={{fontSize:'17px',fontWeight:700}}>{img.text}</p>
            <p style={{marginTop:'-13px'}}>{img.engine}</p>
          </div>
        </div>
      ))}
    </div> 
  )}
        </Grid>
        <Grid size={6}>
         {active1==='li1' && (
            <div style={{display:'flex',gap:'50px',marginTop:'110px',marginLeft:'60px'}}>
              <div style={{display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center'}}>
                <div className='Permia-text'>XPULSE 200 4V</div>
                <img src={pre2} alt="" style={{height:'200px'}} data-aos='fade-right' />
                <div style={{marginTop:'50px'}}>
                  <Button
                  sx={{border:'1px solid red',borderRadius:0,height:'40px',width:'125px',color:'red',mr:2}}
                  variant='outlined'>Explore</Button>
                <Button onClick={handleBooking}
                 sx={{border:'1px solid red',borderRadius:0,height:'40px',width:'125px',color:'white',bgcolor:'red'}}
                >Booking now</Button>
                </div>
              </div>
              <div style={{marginTop:'40px'}}>
                <div style={{borderBottom:'1px solid black'}}>
                 <p className='permia-cc'>200 cc</p>
                 <p className='permia-detail'>4 Stroke, 4 Valve, Single Cylinder Liquid Cooled, DOHC</p>

                </div>
                <div style={{borderBottom:'1px solid black'}}>
                 <p className='permia-cc'>25 nm</p>
                 <p className='permia-detail'>@7250 RPM</p>
                </div>
              </div>
            </div>
          )}
         {active1==='li2' && (
            <div style={{display:'flex',gap:'50px',marginTop:'110px',marginLeft:'60px'}}>
              <div style={{display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center'}}>
                <div className='Permia-text'>SPLENDER +XTEC</div>
                <img src={cc1} alt="" style={{height:'200px'}} data-aos='fade-right' />
                <div style={{marginTop:'50px'}}>
                  <Button
                  sx={{border:'1px solid red',borderRadius:0,height:'40px',width:'125px',color:'red',mr:2}}
                  variant='outlined'>Explore</Button>
                <Button
                 sx={{border:'1px solid red',borderRadius:0,height:'40px',width:'125px',color:'white',bgcolor:'red'}}
                >Booking now</Button>
                </div>
              </div>
              <div style={{marginTop:'40px'}}>
                <div style={{borderBottom:'1px solid black'}}>
                 <p className='permia-cc'>100 cc</p>
                 <p className='permia-detail'>4 Stroke, 4 Valve, Single Cylinder Liquid Cooled, DOHC</p>

                </div>
                <div style={{borderBottom:'1px solid black'}}>
                 <p className='permia-cc'>15 nm</p>
                 <p className='permia-detail'>@1250 RPM</p>
                </div>
              </div>
            </div>
          )}
         {active1==='li3' && (
            <div style={{display:'flex',gap:'50px',marginTop:'110px',marginLeft:'60px'}}>
              <div style={{display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center'}}>
                <div className='Permia-text'>XTREME 125R</div>
                <img src={xmr1} alt="" style={{height:'200px'}} data-aos='fade-right' />
                <div style={{marginTop:'50px'}}>
                  <Button
                  sx={{border:'1px solid red',borderRadius:0,height:'40px',width:'125px',color:'red',mr:2}}
                  variant='outlined'>Explore</Button>
                <Button
                 sx={{border:'1px solid red',borderRadius:0,height:'40px',width:'125px',color:'white',bgcolor:'red'}}
                >Booking now</Button>
                </div>
              </div>
              <div style={{marginTop:'40px'}}>
                <div style={{borderBottom:'1px solid black'}}>
                 <p className='permia-cc'>125 cc</p>
                 <p className='permia-detail'>4 Stroke, 4 Valve, Single Cylinder Liquid Cooled, DOHC</p>

                </div>
                <div style={{borderBottom:'1px solid black'}}>
                 <p className='permia-cc'>25 nm</p>
                 <p className='permia-detail'>@4250 RPM</p>
                </div>
              </div>
            </div>
          )}
         {active1==='li4' && (
            <div style={{display:'flex',gap:'50px',marginTop:'110px',marginLeft:'60px'}}>
              <div style={{display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center'}}>
                <div className='Permia-text'>HARLEY-DAVIDSON </div>
                <img src={pre4} alt="" style={{height:'200px'}} data-aos='fade-right'/>
                <div style={{marginTop:'50px'}}>
                  <Button
                  sx={{border:'1px solid red',borderRadius:0,height:'40px',width:'125px',color:'red',mr:2}}
                  variant='outlined'>Explore</Button>
                <Button
                 sx={{border:'1px solid red',borderRadius:0,height:'40px',width:'125px',color:'white',bgcolor:'red'}}
                >Booking now</Button>
                </div>
              </div>
              <div style={{marginTop:'40px'}}>
                <div style={{borderBottom:'1px solid black'}}>
                 <p className='permia-cc'>440 cc</p>
                 <p className='permia-detail'>4 Stroke, 4 Valve, Single Cylinder Liquid Cooled, DOHC</p>
                </div>
                <div style={{borderBottom:'1px solid black'}}>
                 <p className='permia-cc'>25 nm</p>
                 <p className='permia-detail'>@7250 RPM</p>
                </div>
              </div>
            </div>
          )}
        </Grid>
     </Grid>
    </Box>
  );
  const DrawerList2 = (anchor) => (
    <Box
      sx={{ width: 'auto',height:'580px'}}
      role="presentation"
      onKeyDown={toggleDrawer1(anchor, false)}>
     <Grid container sx={{height:'580px'}}>
       <Grid size={3} sx={{bgcolor:'black',color:'white'}}> 
        <div style={{marginLeft:'80px',marginTop:'20px'}}>
          <ul style={{listStyleType:'none',padding:'20px'}} data-aos='fade-right'>
            <li onClick={()=>setActive2('li1')}  style={gotStyle2('li1')} className='permia-list'>New Lanch</li>
            <li onClick={()=>setActive2('li2')}  style={gotStyle2('li2')} className='permia-list'>Scooters</li>
          </ul>
        </div>
        <div style={{height:'190px',width:'100%',marginTop:'-20px'}} className='drawer-img'>
          <img src={harly} alt="harly-davidson img" data-aos='fade-right'/>
          <Arrow className='Nav-arrow'/>
          <div style={{position:'absolute',bottom:"1px",fontFamily:' Verdana, sans-serif',marginLeft:'20px'}}>
            <p style={{fontSize:'20px',fontWeight:600}}>Harley-Davidson X440</p>
            <p>Roadstar.Reimagined</p>
          </div>
        </div>
       </Grid>
        <Grid size={3} sx={{bgcolor:'lightgray'}}>
          {active2==='li1' && (
      <div
      style={{
        height:'579px',
        overflowY: "auto", 
        scrollbarWidth: "none",     
      }}
    >
      {scooterImg.map((img) => (
        <div
          key={img}
          style={{
            display: "flex",
            gap: "50px",
            borderBottom: "1px solid black",
            alignItems: "center",
            padding: "8px 0",
          }}
        >
          <div style={{ height: "90px" }}>
            <img src={img.src} alt="" style={{ height: "80px" }} data-aos='fade-right' />
          </div>
          <div style={{fontFamily:'Segoe UI'}} data-aos='fade-up'>
            <p style={{fontSize:'17px',fontWeight:700}}>{img.text}</p>
            <p style={{marginTop:'-13px'}}>{img.engine}</p>
          </div>
        </div>
      ))}
    </div> 
          )}
           {
            active2==='li2' &&(
              <div
      style={{
        height:'579px',
        overflowY: "auto", 
        scrollbarWidth: "none",     
      }}
    >
      {scooterImg2.map((img) => (
        <div
          key={img}
          style={{
            display: "flex",
            gap: "50px",
            borderBottom: "1px solid black",
            alignItems: "center",
            padding: "8px 0",
          }}
        >
          <div style={{ height: "90px" }}>
            <img src={img.src} alt="" style={{ height: "80px" }}data-aos='fade-right' />
          </div>
          <div style={{fontFamily:'Segoe UI'}} data-aos='fade-up'>
            <p style={{fontSize:'17px',fontWeight:700}}>{img.text}</p>
            <p style={{marginTop:'-13px'}}>{img.engine}</p>
          </div>
        </div>
      ))}
    </div> 
  )}
        </Grid>
        <Grid size={6}>
         {active2==='li1' && (
            <div style={{display:'flex',gap:'50px',marginTop:'110px',marginLeft:'60px'}}>
              <div style={{display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center'}}>
                <div className='Permia-text'>XTOOM 125</div>
                <img src={scooter2} alt="" style={{height:'200px'}} data-aos='fade-right' />
                <div style={{marginTop:'50px'}}>
                  <Button
                  sx={{border:'1px solid red',borderRadius:0,height:'40px',width:'125px',color:'red',mr:2}}
                  variant='outlined'>Explore</Button>
                <Button
                 sx={{border:'1px solid red',borderRadius:0,height:'40px',width:'125px',color:'white',bgcolor:'red'}}
                >Booking now</Button>
                </div>
              </div>
              <div style={{marginTop:'40px'}}>
                <div style={{borderBottom:'1px solid black'}}>
                 <p className='permia-cc'>125 cc</p>
                 <p className='permia-detail'>2 Stroke, 4 Valve, Single Cylinder Liquid Cooled, DOHC</p>

                </div>
                <div style={{borderBottom:'1px solid black'}}>
                 <p className='permia-cc'>15 nm</p>
                 <p className='permia-detail'>@3250 RPM</p>
                </div>
              </div>
            </div>
          )}
         {active2==='li2' && (
            <div style={{display:'flex',gap:'50px',marginTop:'110px',marginLeft:'60px'}}>
              <div style={{display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center'}}>
                <div className='Permia-text'>XTOOM 160</div>
                <img src={scooter1} alt="" style={{height:'200px'}} data-aos='fade-right' />
                <div style={{marginTop:'50px'}}>
                  <Button
                  sx={{border:'1px solid red',borderRadius:0,height:'40px',width:'125px',color:'red',mr:2}}
                  variant='outlined'>Explore</Button>
                <Button
                 sx={{border:'1px solid red',borderRadius:0,height:'40px',width:'125px',color:'white',bgcolor:'red'}}
                >Booking now</Button>
                </div>
              </div>
              <div style={{marginTop:'40px'}}>
                <div style={{borderBottom:'1px solid black'}}>
                 <p className='permia-cc'>160 cc</p>
                 <p className='permia-detail'>4 Stroke, 4 Valve, Single Cylinder Liquid Cooled, DOHC</p>
                </div>
                <div style={{borderBottom:'1px solid black'}}>
                 <p className='permia-cc'>15 nm</p>
                 <p className='permia-detail'>@8250 RPM</p>
                </div>
              </div>
            </div>
          )}
        </Grid>
     </Grid>
    </Box>
  );
  const DrawerList3 = (anchor) => (
    <Box
      sx={{ width: 'auto',height:'580px'}}
      role="presentation"
      onKeyDown={toggleDrawer1(anchor, false)}>
     <Grid container sx={{height:'580px'}}>
       <Grid size={3} sx={{bgcolor:'black',color:'white'}}> 
        <div style={{marginLeft:'80px',marginTop:'20px'}}>
          <ul style={{listStyleType:'none',padding:'20px'}} data-aos='fade-right'>
            <li onClick={()=>setActive3('li1')}  style={gotStyle3('li1')} className='permia-list'>Parts</li>
            <li onClick={()=>setActive3('li2')}  style={gotStyle3('li2')} className='permia-list'>Accessories</li>
            <li onClick={()=>setActive3('li3')}  style={gotStyle3('li3')} className='permia-list'>Merchandise</li>
          </ul>
        </div>
        <div style={{height:'190px',width:'100%',marginTop:'-20px'}} className='drawer-img'>
          <img src={harly} alt="harly-davidson img" data-aos='fade-right'/>
          <Arrow className='Nav-arrow'/>
          <div style={{position:'absolute',bottom:"1px",fontFamily:' Verdana, sans-serif',marginLeft:'20px'}}>
            <p style={{fontSize:'20px',fontWeight:600}}>Harley-Davidson X440</p>
            <p>Roadstar.Reimagined</p>
          </div>
        </div>
       </Grid>
        <Grid size={3} sx={{bgcolor:'lightgray'}}>
          {active3==='li1' && (
      <div
      style={{
        height:'579px',
        overflowY: "auto", 
        scrollbarWidth: "none",     
      }}
    >
      {explore01.map((name) => (
        <div
          key={name}
          style={{
            gap: "10px",
            borderBottom: "1px solid black",
            alignItems: "center",
            padding: "8px 0",
          }}
        >
          <div style={{margin:'20px 20px',fontFamily:'Segoe UI'}}>
           <p style={{fontWeight:'700',fontSize:'16px'}}>{name.title}</p>
            <p style={{fontSize:'14px'}}>{name.content}</p>
           </div>
        </div>
      ))}
    </div> 
          )}
           {
            active3==='li2' &&(
             <div style={{margin:'60px 40px',fontFamily:'Segoe UI'}}>
               <p style={{fontSize:'18px',fontWeight:700}}>Accessories</p>
               <p style={{fontSize:'15px'}}>Discover Hero Accessories to boost comfort, style & ride quality</p>
               <Button sx={{mt:2,bgcolor:'red',color:'white',height:45,width:185,border:'1px solid red',borderRadius:0}}>explore more</Button>
             </div>)}
           {
            active3==='li3' &&(
             <div style={{margin:'60px 40px',fontFamily:'Segoe UI'}}>
               <p style={{fontSize:'18px',fontWeight:700}}>Merchandise</p>
               <p style={{fontSize:'15px'}}>Official Hero apparel, riding gear and lifestyle accessories.</p>
               <Button sx={{mt:2,bgcolor:'red',color:'white',height:45,width:185,border:'1px solid red',borderRadius:0}}>explore more</Button>
             </div>)}
          </Grid>
        <Grid size={6}>
         {active3==='li1' && (
           <div style={{backgroundColor:'black'}}>
            <img src={xplore3} alt="" style={{width:'100%',objectFit:'cover'}} />
           </div>
          )}
         {active3==='li2' && (
            <div style={{backgroundColor:'black'}} >
            <img src={xplore2} alt="" style={{width:'100%',objectFit:'cover'}} />
           </div>
          )}
         {active3==='li3' && (
            <div style={{backgroundColor:'black'}}>
            <img src={xplore1} alt="" style={{width:'100%',objectFit:'cover'}} />
           </div>
          )}
        </Grid>
     </Grid>
    </Box>
  );
  return (
    <AppBar sx={{ position: "fixed", bgcolor: 'white' }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <img src={Img} alt="hero" />
          {/* Pages */}
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, mx:25,gap:10 }}>
              <Button
                onClick={toggleDrawer("top", true)} //  open top drawer
                sx={{ my: 0, color: 'black', display: 'block', fontWeight: 100, fontSize: 15 }}>
                Permia
              </Button>
              <Button
                onClick={toggleDrawer1("top", true)} //  open top drawer
                sx={{ my: 0, color: 'black', display: 'block', fontWeight: 100, fontSize: 15 }}>
                Motorcycles
              </Button>
              <Button
                onClick={toggleDrawer2("top", true)} //  open top drawer
                sx={{ my: 0, color: 'black', display: 'block', fontWeight: 100, fontSize: 15 }}>
                Scooters
              </Button>
              <Button onClick={handleVida}
                sx={{ my: 0, color: 'black', display: 'block', fontWeight: 100, fontSize: 15 }}>
                Vida
              </Button>
              <Button onClick={toggleDrawer3("top", true)} //  open top drawer
                sx={{ my: 0, color: 'black', display: 'block', fontWeight: 100, fontSize: 15 }}>
                Explore
              </Button>
          </Box>
          {/* Icons */}
          <Box sx={{ flexGrow: 0 }}>
            <Tooltip>
              <IconButton onClick={handleSpare}>
                <ShoppingCartIcon sx={{ color: 'black' }} />
              </IconButton>
              <IconButton>
                <PersonOutlineIcon sx={{ color: 'black' }} onClick={handleClickOpen} />
              </IconButton>
              <IconButton>
                <img src={Flag} alt="flag img" />
              </IconButton>
            </Tooltip>
          </Box>
        </Toolbar>
      </Container>

      {/*  Single Drawer rendered once */}
      <Drawer
        anchor="top"
        open={state.top}
        onClose={toggleDrawer("top", false)}
        PaperProps={{
    sx: {
      mt: "64px",},}}>
        {DrawerList("top")}
      </Drawer>
      <Drawer
        anchor="top"
        open={state1.top}
        onClose={toggleDrawer1("top", false)}
        PaperProps={{
    sx: {
      mt: "64px",},}}>
        {DrawerList1("top")}
      </Drawer>
      <Drawer
        anchor="top"
        open={state2.top}
        onClose={toggleDrawer2("top", false)}
        PaperProps={{
    sx: {
      mt: "64px",},}}>
        {DrawerList2("top")}
      </Drawer>
      <Drawer
        anchor="top"
        open={state3.top}
        onClose={toggleDrawer3("top", false)}
        PaperProps={{
    sx: {
      mt: "64px",},}}>
        {DrawerList3("top")}
      </Drawer>
       <Dialog
        open={open}
        slots={{
          transition: Transition,
        }}
        keepMounted
        aria-describedby="alert-dialog-slide-description"
      >
        <DialogTitle>
          <div style={{display:'flex',gap:40,fontSize:"25px",fontWeight:600,justifyContent:'center',textAlign:'center'}}>
           <p style={{borderRight:'2px solid black',paddingRight:'40px'}}>Login</p> 
           <p>Signup</p> 
           <p onClick={handleClose} style={{right:0,cursor:'pointer',color:'red'}}> X</p> 
          </div>
        </DialogTitle>
        <DialogContent sx={{height:350,width:400}}>
          <DialogContentText id="alert-dialog-slide-description">
            <div className='diabad'>
                <div style={{display:'flex',flexDirection:'column',textAlign:'start',marginLeft:'75px'}}>
            <div>
              <p style={{fontSize:'16px'}}>Mobile Number <span style={{color:'red'}}>*</span></p>
               <FormControl variant="standard" sx={{width:225}}>
                <Input
                   id="input-with-icon-adornment"
                    startAdornment={
                <InputAdornment position="start">
                   +91
                </InputAdornment>}
                />
                </FormControl>
              <div style={{display:'flex',textAlign:'start',marginLeft:'-65px',marginTop:'30px'}}>
              <Checkbox defaultChecked sx={{ '&.Mui-checked': {color: 'red',}}} /> 
                <p style={{fontSize:'13px'}}>i agree to the <Link href='#'>terms and conditions</Link> and <Link href='#'>privacy policy</Link> </p>
              </div>
             <Button sx={{border:'1px solid white',color:'white',bgcolor:'lightgray',borderRadius:0,mt:2,ml:2}}> 
              get verification code
             </Button>
            <div style={{height:1,width:300,backgroundColor:'lightgray',margin:'40px 0px 30px -40px'}}/>
              <Button sx={{border:'1px solid red',color:'red',borderRadius:0,mt:2,ml:2}}> 
              get verification code
              </Button>
              </div>
              </div>
            </div>
          </DialogContentText>
        </DialogContent>
      </Dialog>
    </AppBar>
  );
}

export default Nav;
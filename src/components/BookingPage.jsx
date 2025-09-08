import React from 'react'
import { useState } from 'react';
import bookingpage from '../assets/bookingpage.png'
import Grid from '@mui/material/Grid';
import lanch1 from '../assets/lanch1.png'
import xplus100 from '../assets/xplus100.png'
import xplus125 from '../assets/xplus125.png'
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import FooterPage from './FooterPage';
import CloseIcon from '@mui/icons-material/Close';
import TextField from '@mui/material/TextField';
import AddIcon from '@mui/icons-material/Add';
import Checkbox from '@mui/material/Checkbox';
import Box from '@mui/material/Box';

function BookingPage() {
  const [active,setActive]=useState('div1')
  const [open,setOpen]=useState('top')
  const getStyle=(btn)=>({
    height:active===btn ? '39px':'31px',
    width:active===btn ? '35px' : '27px',
    cursor:'pointer'
  })
  return (
    <Box fullWidth>
    <nav className='nav-1'>
      <img src={bookingpage} alt="" style={{height:'60px',margin:'10px 0px 10px 110px'}} />
    </nav>
    <Grid container spacing={2} sx={{mx:15,mt:6}}>
      <Grid size={7}>
        <div style={{display:'flex',flexDirection:'column',width:'240px'}}>
          <div style={{fontFamily:'Geneva, Tahoma',fontSize:'17px',marginBottom:'5px'}}>
              Select from below varients
          </div>
        <FormControl sx={{ minWidth: 150,}}>
        <Select
        sx={{fontFamily:'system-ui',fontWeight:700,borderRadius:0,border:'1px soild black',}}
          labelId="top"
          id="demo-simple-select"
          defaultValue={'top'} >
          <MenuItem value={'top'} onClick={()=>setOpen('top')}>Top</MenuItem>
          <MenuItem value={'base'} onClick={()=>setOpen('base')}>Base</MenuItem>
          </Select>
         </FormControl>
        </div>
        {
          open==='top' &&(
            <div>
             <div style={{marginTop:'30px',display:'flex'}}>
          <div>
            {active==='div1' && (
             <img src={lanch1} alt="" style={{height:250}} />
            )}
            {active==='div2' && (
             <img src={xplus100} alt="" style={{height:274}} />
            )}
          </div>
          <div>
            <ul className='detail-ul'>
              <li>
                <p style={{fontSize:'16px'}}>200 <span style={{fontSize:'10px'}}>cc</span></p>
                <p style={{fontSize:'10px'}}>DOHC LIQUID COOLED ENGINE</p>
                <div style={{height:1,width:250,backgroundColor:'lightgray'}} />
              </li>
             <li>
                <p style={{fontSize:'16px'}}>24.6 <span style={{fontSize:'10px'}}>ps</span></p>
                <p style={{fontSize:'10px'}}>@9250 MAX POWER</p>
                <div style={{height:1,width:250,backgroundColor:'lightgray'}} />
              </li>
             <li>
                <p style={{fontSize:'16px'}}>6</p>
                <p style={{fontSize:'10px'}}>SPEED TRANSMISSION WITH ASSIST & SLIPPER CLUTCH</p>
                <div style={{height:1,width:250,backgroundColor:'lightgray'}} />
              </li>
             <li>
                <p style={{fontSize:'16px'}}>210  <span style={{fontSize:'10px'}}>mm</span></p>
                <p style={{fontSize:'10px'}}>FRONT SUSPENSION TRAVEL</p>
                <div style={{height:1,width:250,backgroundColor:'lightgray'}} />
              </li>
            </ul>
          </div>
        </div>
          <div style={{display:'flex',justifyContent:'space-around',textAlign:'start',gap:70,marginTop:'40px',fontFamily:'sans-serif'}}>
          <div style={{height:'200px',width:'100%'}}>
            <div style={{fontSize:'24px',display:'flex'}}>
              <CurrencyRupeeIcon/>1,85,800
            </div>
            <div>
              <p style={{fontSize:'12px',fontWeight:600}}>Introductory Price of the Xpulse 210 at DELHI</p>
              <p style={{fontSize:'10px'}}> <span style={{color:'red'}}>*</span> All prices are ex-showroom, T&C apply.</p>
            </div>
          </div>
          <div style={{backgroundColor:'black',height:90,width:2}}/>
          <div style={{height:'200px',width:'100%',fontSize:'21px'}}>
           Colors
             <div style={{display:'flex',gap:"10px",marginTop:'20px'}}>
            <div className='blue' style={getStyle('div1')} onClick={()=>setActive('div1')}></div>
            <div className='red' style={getStyle('div2')} onClick={()=>setActive('div2')}></div>
          </div>
          </div>
        </div>
        </div>
          )
        }
        {
          open==='base' && (
            <div>
             <div style={{marginTop:'30px',display:'flex'}}>
          <div>
             <img src={xplus125} alt="" style={{height:290}} />           
          </div>
          <div>
            <ul className='detail-ul'>
              <li>
                <p style={{fontSize:'16px'}}>200 <span style={{fontSize:'10px'}}>cc</span></p>
                <p style={{fontSize:'10px',marginTop:'-10px'}}>DOHC LIQUID COOLED ENGINE</p>
                <div style={{height:1,width:250,backgroundColor:'lightgray'}} />
              </li>
             <li>
                <p style={{fontSize:'16px'}}>24.6 <span style={{fontSize:'10px'}}>ps</span></p>
                <p style={{fontSize:'10px',marginTop:'-10px'}}>@9250 MAX POWER</p>
                <div style={{height:1,width:250,backgroundColor:'lightgray'}} />
              </li>
             <li>
                <p style={{fontSize:'16px'}}>6</p>
                <p style={{fontSize:'10px',marginTop:'-10px'}}>SPEED TRANSMISSION WITH ASSIST & SLIPPER CLUTCH</p>
                <div style={{height:1,width:250,backgroundColor:'lightgray'}} />
              </li>
             <li>
                <p style={{fontSize:'16px'}}>210  <span style={{fontSize:'10px'}}>mm</span></p>
                <p style={{fontSize:'10px',marginTop:'-10px'}}>FRONT SUSPENSION TRAVEL</p>
                <div style={{height:1,width:250,backgroundColor:'lightgray'}} />
              </li>
            </ul>
          </div>
        </div>
          <div style={{display:'flex',justifyContent:'space-around',textAlign:'start',gap:70,marginTop:'40px',fontFamily:'sans-serif'}}>
          <div style={{height:'200px',width:'100%'}}>
            <div style={{fontSize:'24px',display:'flex'}}>
              <CurrencyRupeeIcon/>1,85,800
            </div>
            <div>
              <p style={{fontSize:'12px',fontWeight:600}}>Introductory Price of the Xpulse 210 at DELHI</p>
              <p style={{fontSize:'10px'}}> <span style={{color:'red'}}>*</span> All prices are ex-showroom, T&C apply.</p>
            </div>
          </div>
          <div style={{backgroundColor:'black',height:90,width:2}}/>
          <div style={{height:'200px',width:'100%',fontSize:'21px'}}>
           Color{'(Glacier white)'}
             <div style={{display:'flex',gap:"10px",marginTop:'30px'}}>
            <div className='gray'></div>
          </div>
          </div>
        </div>
        </div>
          )
        }
      </Grid>
      <Grid size={5}>
       <div>
        <div style={{height:45,width:'500px',backgroundColor:'black',color:'white',display:'flex',}}>
          <p style={{paddingRight:'300px',paddingLeft:'20px',fontFamily:'Geneva, Tahoma',margin:'auto'}}>contect info</p>
          <p style={{fontWeight:900,color:'red',margin:'auto'}} ><CloseIcon/></p>
        </div>
        <div style={{marginTop:'40px',fontSize:'13px'}}>
           <TextField sx={{width:500,fontSize:'5px'}}
          label="Name*"
          id="outlined-size-small"
          defaultValue="Enter Your Name"
          size="small"
        />
        </div>
        <div style={{marginTop:'40px',fontSize:'13px'}}>
           <TextField sx={{width:500,fontSize:'5px'}}
          label="Mobile Number*"
          id="outlined-size-small"
          defaultValue="+91"
          size="small"
        />
        </div>
        <div style={{marginTop:'40px',fontSize:'13px'}}>
           <TextField sx={{width:500,fontSize:'5px'}}
          label="OTP*"
          id="outlined-size-small"
          defaultValue="Enter OTP"
          size="small"
          disabled
        />
        </div>
        <div style={{marginTop:'40px',fontSize:'13px'}}>
           <TextField sx={{width:500,fontSize:'5px'}}
          label="Email*"
          id="outlined-size-small"
          defaultValue="Enter Your Email"
          size="small"
          disabled
        />
        </div>
         <div style={{height:45,width:'500px',backgroundColor:'lightgray',color:'white',display:'flex',marginTop:'30px',}}>
          <p style={{paddingRight:'300px',paddingLeft:'20px',fontFamily:'Geneva, Tahoma',margin:'auto'}}>Location</p>
          <p style={{fontWeight:900,color:'black',margin:'auto'}} ><AddIcon/></p>
        </div>
         <div style={{height:45,width:'500px',backgroundColor:'lightgray',color:'white',display:'flex',marginTop:'30px',marginBottom:'10px'}}>
          <p style={{paddingRight:'300px',paddingLeft:'20px',fontFamily:'Geneva, Tahoma',margin:'auto'}}>Address</p>
          <p style={{fontWeight:900,color:'black',margin:'auto'}} ><AddIcon/></p>
        </div>
         <div style={{fontSize:'10px',fontFamily:'Geneva, Tahoma'}}>
          <Checkbox size='small' defaultChecked sx={{'&.Mui-checked': {color:'red'}}}/>
          I agree to Terms of Use, Disclaimer, Privacy Policy, Rules & Regulations and Data Collection Contract
         </div>
          <div style={{height:45,width:'500px',backgroundColor:'black',opacity:'0.5',color:'white',display:'flex',marginTop:'10px',}}>
          <p style={{fontFamily:'Geneva, Tahoma',margin:'auto'}}>
            Book Now @ <CurrencyRupeeIcon sx={{fontSize:'15px'}}/>10,000 (FULLY REFUNDABLE)
          </p>
        </div>
         
       </div>
      </Grid>
    </Grid>
    <FooterPage/>
    </Box>
  )
}

export default BookingPage
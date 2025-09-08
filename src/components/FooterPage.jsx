import React from 'react'
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import whiteHeroIcon from '../assets/footerHero.svg'
import Link from '@mui/material/Link';
import YouTubeIcon from '@mui/icons-material/YouTube';
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import appstore from '../assets/appstore.png'
import playstore from '../assets/playstore.png'
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';

function FooterPage() {
  return (
    <Box style={{color:'white',backgroundColor:'black',height:"105vh",width:'100%'}}>
        <Grid container spacing={5} sx={{mx:25,py:10}}>
           <Grid size={3} sx={{textAlign:'start'}}>
            <div>
                <img src={whiteHeroIcon} alt="heroicon" />
            </div>
            <div style={{marginTop:35}} className='footerTitle'>
                 About us
            </div>
            <ul style={{listStyleType:'none',marginLeft:-39,marginTop:30}}>
                <li className='footertext'><Link href='#' underline='hover' color='white'>Board of Directors</Link> </li>
                <li className='footertext'><Link href='#' underline='hover' color='white'>Leadership Team</Link> </li>
                <li className='footertext'><Link href='#' underline='hover' color='white'>Key Policies</Link> </li>
                <li className='footertext'><Link href='#' underline='hover' color='white'>Sustainability</Link> </li>
                <li className='footertext'><Link href='#' underline='hover' color='white'>Our Reports</Link> </li>
            </ul>
            <div style={{display:'flex',flexDirection:'row',justifyContent:'space-evenly',marginTop:'155px',marginLeft:-39}}>
                 <YouTubeIcon/>
                 <FacebookIcon/>
                 <LinkedInIcon/>
                 <InstagramIcon/>
                 <TwitterIcon/>
            </div>
           </Grid>
           <Grid size={3} sx={{textAlign:'start',mt:10}}>
            <div className='footerTitle'>
                 my hero
            </div>
              <ul style={{listStyleType:'none',marginLeft:-39,marginTop:30}}>
                <li className='footertext'><Link href='#' underline='hover' color='white'>Blogs</Link> </li>
                <li className='footertext'><Link href='#' underline='hover' color='white'>Owner's Manual</Link> </li>
                <li className='footertext'><Link href='#' underline='hover' color='white'>Hero Goodlife</Link> </li>
                <li className='footertext'><Link href='#' underline='hover' color='white'>XClan</Link> </li>
                <li className='footertext'><Link href='#' underline='hover' color='white'>Be A Safe Hero</Link> </li>
                <li className='footertext'><Link href='#' underline='hover' color='white'>Service & Maintenance</Link> </li>
                <li className='footertext'><Link href='#' underline='hover' color='white'>Hero Joyride</Link> </li>
            </ul>
           </Grid>
           <Grid size={3} sx={{textAlign:'start',mt:10}}>
            <div className='footerTitle'>
                 reach us
            </div>
              <ul style={{listStyleType:'none',marginLeft:-39,marginTop:30}}>
                <li className='footertext'><Link href='#' underline='hover' color='white'>Contact Us</Link> </li>
                <li className='footertext'><Link href='#' underline='hover' color='white'>Leadership Team</Link> </li>
                <li className='footertext'><Link href='#' underline='hover' color='white'>Find a Dealer</Link> </li>
                <li className='footertext'><Link href='#' underline='hover' color='white'>Corporate Enquiry</Link> </li>
                <li className='footertext'><Link href='#' underline='hover' color='white'>Become a Channel Partner</Link> </li>
            </ul>
           </Grid>
           <Grid size={3} sx={{textAlign:'start',mt:10}}>
             <div className='footerTitle'>
               newsroom
            </div>
              <ul style={{listStyleType:'none',marginLeft:-39,marginTop:30}}>
                <li className='footertext'><Link href='#' underline='hover' color='white'>Media Kit</Link> </li>
                <li className='footertext'><Link href='#' underline='hover' color='white'>In the Press</Link> </li>
                <li className='footertext'><Link href='#' underline='hover' color='white'>Press Releases</Link> </li>
            </ul>
            <div style={{display:'flex',justifyContent:'space-evenly',marginTop:'195px'}}>
                <img src={playstore} alt="" style={{height:'40px',width:'100%',marginRight:'40px'}} />
                <img src={appstore} alt=""  style={{height:'30px',width:'100%',marginTop:'10px'}} />
            </div>
           </Grid>
        </Grid>
        <div className='footerline' style={{height:'1px',width:'100%',margin:'auto'}}/>
        <Grid container spacing={5} sx={{mx:15,pt:5}}>
            <Grid size={8}>
              <div style={{display:'flex'}}>
                <p className='footerBorder'>Privacy Policy</p>
                <p className='footerBorder'>Disclaimer</p>
                <p className='footerBorder'>Terms of Use</p>
                <p className='footerBorder'>Rules & Regulations</p>
                <p className='footerBorder'>Data Collection Contract</p>
                <p style={{fontFamily:'Gill Sans MT',marginLeft:'5px'}}>Sitemap</p>
              </div>
            </Grid>
            <Grid size={4}>
               <p style={{fontFamily:'Gill Sans MT'}}>
                Copyright Hero MotoCorp Ltd. 2025 . All Rights Reserved.
               </p>
            </Grid>

        </Grid>
    </Box>
  )
}

export default FooterPage
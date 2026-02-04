import React from 'react'
import { Outlet } from 'react-router'
import {styled} from '@mui/material/styles'
import Tab  from '@mui/material/Tab'
import Tabs  from '@mui/material/Tabs'
import AppBar from '@mui/material/AppBar'
import Drawer from '@mui/material/Drawer'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import { Link } from 'react-router'


const StyledTabs = styled(Tabs)({
      '& .MuiTabs-indicator': {
        backgroundColor:'transparent',
        left:0,
      },
      borderLeft: '1px solid rgba(0, 0, 0, 0.6)',
      marginLeft:20,
      height:'100%',
})

const StyledTab = styled(props=> <Tab disableRipple {...props}/>)(({theme})=> ({
  fontWeight: theme.typography.fontWeightRegular,
  fontSize: theme.typography.pxToRem(14),
  color: theme.palette.text.secondary,
  width:'100%',
  '&.Mui-selected': {
      color: theme.palette.text.primary
  },
  textTransform:'capitalize'
}))

const MyAppBar = styled(AppBar)(({theme})=> ({
    background:'aliceblue',
    borderBottom:'1px solid rgba(0, 0, 0, 0.12)',
    zIndex: theme.zIndex.drawer + 1,
    '& .MuiToolbar-root': {
        paddingRight: 20,
        paddingLeft:20
    }
}))


function activeLink() {
   const sidebarLinksEls = document.querySelectorAll('.link');
   const windowPathname = window.location.pathname;
  
    sidebarLinksEls.forEach(link => {
      const linkPathname = new URL(link).pathname
       link.classList.remove('active')
      if(windowPathname === linkPathname){
        link.classList.add('active')
      }})
    }

function Layout() {
  const [value, setValue] = React.useState(false)
  
  const drawer = (
    <div style={{height:'100%',overflow:'hidden'}}>
        <StyledTabs 
         value={value}
         onChange={(e,val)=> setValue(val)} 
         orientation='vertical'
        >
          <StyledTab  label='Home' component={Link} to='/'  className='link' />
          <StyledTab  label='Page2' component={Link} to='/page2' className='link' />
          <StyledTab  label='Page3' component={Link} to='/page3' className='link' />
        </StyledTabs>
    </div>
  )
  React.useEffect(()=> {
    activeLink()
  })
  return (
    <>
      <MyAppBar elevation={0}>
          <Toolbar>
              <Typography variant='h6' sx={{color: theme => theme.palette.text.primary}}>
                  Mui Sidebar
              </Typography>
          </Toolbar>
      </MyAppBar>
      <Drawer
         open
         variant='permanent'
         sx={{
            width: 120,
            overflow:'hidden',
            '& .MuiDrawer-paper': {
              width:120,
              background:'aliceblue',
              boxSizing:'border-box'
            }
        }}
        >
            <Toolbar/>
        {drawer}
        </Drawer>
        <Outlet/>
    </>
  )
}

export default Layout
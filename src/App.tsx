import { useState } from 'react'
import reactLogo from '@/assets/react.svg'
import '@/styles/App.css'
import {
  AppBar,
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography
} from '@mui/material'
import { MenuOutlined, Inbox, Mail, Person } from '@mui/icons-material'

function App() {
  const DrawerList = (
    <Box
      sx={{
        width: 200,
        position: 'relative',
        justifyContent: 'space-between',
        display: 'flex',
        flexDirection: 'column',
        top: 64,
        paddingTop: 3,
        height: 'calc(100vh - 64px)',
        borderRight: 2
      }}
      role='presentation'
    >
      <Box>
        <Typography variant='body2' component='div' className='text-left pl-4'>
          Dashboard
        </Typography>
        <List>
          {['Inbox', 'Starred', 'Send email', 'Drafts'].map((text, index) => (
            <ListItem key={text} disablePadding>
              <ListItemButton>
                <ListItemIcon>{index % 2 === 0 ? <Inbox /> : <Mail />}</ListItemIcon>
                <ListItemText primary={text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Divider />
        <List>
          {['All mail', 'Trash', 'Spam'].map((text, index) => (
            <ListItem key={text} disablePadding>
              <ListItemButton>
                <ListItemIcon>{index % 2 === 0 ? <Inbox /> : <Mail />}</ListItemIcon>
                <ListItemText primary={text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>
      <Box>
        <ListItem disablePadding>
          <ListItemButton sx={{ paddingTop: 0, paddingBottom: 0 }}>
            <ListItemIcon sx={{ minWidth: 32 }}>
              <Person />
            </ListItemIcon>
            <List disablePadding>
              <ListItemText primary={'ADMIN'} />
              <ListItemText primary={'admin@gmail.com'} />
            </List>
          </ListItemButton>
        </ListItem>
      </Box>
    </Box>
  )

  return (
    <>
      <Box>
        <AppBar className='h-16 border-b border-black' sx={{ zIndex: 1300 }}>
          <Toolbar>
            <Typography variant='h6' component='div' sx={{ flexGrow: 1 }}>
              Survey Application
            </Typography>
          </Toolbar>
        </AppBar>
      </Box>
      <Box sx={{ height: '100vh', paddingTop: 8, display: 'flex' }}>
        <Drawer variant='persistent' className='relative w-50' open={true}>
          {DrawerList}
        </Drawer>
        <Box sx={{ backgroundColor: '#ffffff', flexGrow: 1 }}>
          <Typography className='text-black'>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
            dolore magna aliqua. Rhoncus dolor purus non enim praesent elementum facilisis leo vel. Risus at ultrices mi
            tempus imperdiet. Semper risus in hendrerit gravida rutrum quisque non tellus. Convallis convallis tellus id
            interdum velit laoreet id donec ultrices. Odio morbi quis commodo odio aenean sed adipiscing. Amet nisl
            suscipit adipiscing bibendum est ultricies integer quis. Cursus euismod quis viverra nibh cras. Metus
            vulputate eu scelerisque felis imperdiet proin fermentum leo. Mauris commodo quis imperdiet massa tincidunt.
            Cras tincidunt lobortis feugiat vivamus at augue. At augue eget arcu dictum varius duis at consectetur
            lorem. Velit sed ullamcorper morbi tincidunt. Lorem donec massa sapien faucibus et molestie ac.
          </Typography>
        </Box>
      </Box>
    </>
  )
}

export default App

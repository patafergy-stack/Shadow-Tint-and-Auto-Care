import { useState } from 'react';
import { AppBar, Toolbar, Typography, Button, Box, IconButton, Drawer, List, ListItemButton, ListItemText } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import site from '../content/site.json';

export const NAV = [
  { label: 'Packages', id: 'packages' },
  { label: 'About', id: 'about' },
  { label: 'Gallery', id: 'gallery' },
  { label: 'Contact', id: 'contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <AppBar position="sticky" color="secondary">
      <Toolbar>
        <Typography variant="h6" component="a" href="#top" sx={{ flexGrow: 1, color: 'inherit', textDecoration: 'none', fontWeight: 800 }}>
          {site.name}
        </Typography>
        <Box component="nav" aria-label="Main" sx={{ display: { xs: 'none', md: 'block' } }}>
          {NAV.map((n) => (
            <Button key={n.id} color="inherit" href={`#${n.id}`}>{n.label}</Button>
          ))}
          <Button variant="contained" href="#contact" sx={{ ml: 1 }}>Free Estimate</Button>
        </Box>
        <IconButton color="inherit" aria-label="Open menu" edge="end" sx={{ display: { md: 'none' } }} onClick={() => setOpen(true)}>
          <MenuIcon />
        </IconButton>
      </Toolbar>
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <List sx={{ width: 220 }}>
          {NAV.map((n) => (
            <ListItemButton key={n.id} component="a" href={`#${n.id}`} onClick={() => setOpen(false)}>
              <ListItemText primary={n.label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </AppBar>
  );
}

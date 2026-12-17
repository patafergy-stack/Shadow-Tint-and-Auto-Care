import { createTheme } from '@mui/material/styles';

// Brand colors: change here.
const theme = createTheme({
  palette: {
    primary: { main: '#1B7F4B', dark: '#11593A', light: '#4CAF7A', contrastText: '#FFFFFF' },
    secondary: { main: '#0B1F14' },
    background: { default: '#FFFFFF', paper: '#F3F8F5' },
  },
  typography: { fontFamily: 'Roboto, Arial, sans-serif', h2: { fontWeight: 800 }, h3: { fontWeight: 700 } },
  shape: { borderRadius: 10 },
});
export default theme;

import { Box, Container, Typography, Button, Stack } from '@mui/material';
import site from '../content/site.json';

export default function Hero() {
  return (
    <Box id="top" sx={{ color: '#fff', py: { xs: 10, md: 16 }, background: 'linear-gradient(135deg,#0B1F14 0%,#11593A 60%,#1B7F4B 100%)' }}>
      <Container maxWidth="md" sx={{ textAlign: 'center' }}>
        <Typography variant="h2" component="h1" sx={{ fontSize: { xs: '2.2rem', md: '3.5rem' } }}>{site.tagline}</Typography>
        <Typography variant="h6" sx={{ mt: 2, opacity: 0.9 }}>{site.heroSubtitle}</Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center" sx={{ mt: 4 }}>
          <Button size="large" variant="contained" color="inherit" href="#contact" sx={{ color: 'primary.dark', bgcolor: '#fff' }}>Get a Free Estimate</Button>
          <Button size="large" variant="outlined" color="inherit" href="#packages">View Packages</Button>
        </Stack>
      </Container>
    </Box>
  );
}

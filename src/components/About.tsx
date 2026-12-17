import { Box, Container, Typography } from '@mui/material';
import site from '../content/site.json';

export default function About() {
  return (
    <Box id="about" sx={{ py: 8, bgcolor: 'background.paper' }}>
      <Container maxWidth="md">
        <Typography variant="h3" component="h2" align="center" gutterBottom>About Us</Typography>
        {site.about.map((t, i) => (
          <Typography key={i} paragraph sx={{ fontSize: '1.1rem' }}>{t}</Typography>
        ))}
      </Container>
    </Box>
  );
}

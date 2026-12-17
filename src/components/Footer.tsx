import { Box, Container, Typography, IconButton, Stack } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import MusicNoteIcon from '@mui/icons-material/MusicNote';
import LinkIcon from '@mui/icons-material/Link';
import site from '../content/site.json';

const ICONS: Record<string, JSX.Element> = {
  facebook: <FacebookIcon />, instagram: <InstagramIcon />, youtube: <YouTubeIcon />, tiktok: <MusicNoteIcon />,
};

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: 'secondary.main', color: '#fff', py: 5 }}>
      <Container sx={{ textAlign: 'center' }}>
        <Typography variant="h6" fontWeight={700}>{site.name}</Typography>
        <Typography variant="body2" sx={{ opacity: 0.8 }}>{site.address} | {site.phone} | {site.hours}</Typography>
        <Stack direction="row" spacing={1} justifyContent="center" sx={{ my: 2 }}>
          {site.social.map((s) => (
            <IconButton key={s.label} color="inherit" component="a" href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
              {ICONS[s.icon] ?? <LinkIcon />}
            </IconButton>
          ))}
        </Stack>
        <Typography variant="caption" sx={{ opacity: 0.7 }}>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</Typography>
      </Container>
    </Box>
  );
}

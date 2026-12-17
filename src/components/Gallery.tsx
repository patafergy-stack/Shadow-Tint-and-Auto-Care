import { Box, Container, Typography, ImageList, ImageListItem, ImageListItemBar } from '@mui/material';
import ImageIcon from '@mui/icons-material/Image';
import site from '../content/site.json';

// Add photos to public/gallery/ and set "src" to e.g. "/gallery/job1.jpg" in site.json.
export default function Gallery() {
  return (
    <Box id="gallery" sx={{ py: 8 }}>
      <Container>
        <Typography variant="h3" component="h2" align="center" gutterBottom>Gallery</Typography>
        <ImageList cols={3} gap={12} sx={{ '@media (max-width:600px)': { gridTemplateColumns: 'repeat(1, 1fr) !important' } }}>
          {site.gallery.map((g) => (
            <ImageListItem key={g.title}>
              {g.src ? (
                <img src={g.src} alt={g.title} loading="lazy" style={{ height: 240, objectFit: 'cover', borderRadius: 10 }} />
              ) : (
                <Box sx={{ height: 240, borderRadius: 2, bgcolor: 'primary.light', color: '#fff', display: 'grid', placeItems: 'center' }}>
                  <ImageIcon fontSize="large" />
                </Box>
              )}
              <ImageListItemBar title={g.title} sx={{ borderRadius: '0 0 10px 10px' }} />
            </ImageListItem>
          ))}
        </ImageList>
      </Container>
    </Box>
  );
}

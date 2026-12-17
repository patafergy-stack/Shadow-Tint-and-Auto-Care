import { Box, Container, Typography, Card, CardContent, CardActions, Button, List, ListItem, ListItemIcon, ListItemText, Chip } from '@mui/material';
import Grid from '@mui/material/Grid2';
import CheckIcon from '@mui/icons-material/Check';
import packages from '../content/packages.json';

export default function Packages() {
  return (
    <Box id="packages" sx={{ py: 8 }}>
      <Container>
        <Typography variant="h3" component="h2" align="center" gutterBottom>Our Packages</Typography>
        <Typography align="center" color="text.secondary" sx={{ mb: 5 }}>Pricing varies by vehicle. Request a free estimate.</Typography>
        <Grid container spacing={3} alignItems="stretch">
          {packages.map((p) => (
            <Grid key={p.name} size={{ xs: 12, sm: 6, md: 3 }}>
              <Card variant="outlined" sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderColor: p.featured ? 'primary.main' : undefined, borderWidth: p.featured ? 2 : 1 }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  {p.featured && <Chip label="Most Popular" color="primary" size="small" sx={{ mb: 1 }} />}
                  <Typography variant="h5" fontWeight={700}>{p.name}</Typography>
                  <Typography variant="h4" color="primary" sx={{ my: 1 }}>{p.price}</Typography>
                  <Typography variant="caption" color="text.secondary">{p.note}</Typography>
                  <List dense>
                    {p.features.map((f) => (
                      <ListItem key={f} disableGutters>
                        <ListItemIcon sx={{ minWidth: 32 }}><CheckIcon color="primary" fontSize="small" /></ListItemIcon>
                        <ListItemText primary={f} />
                      </ListItem>
                    ))}
                  </List>
                </CardContent>
                <CardActions sx={{ p: 2 }}>
                  <Button fullWidth variant={p.featured ? 'contained' : 'outlined'} href="#contact">Get Estimate</Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

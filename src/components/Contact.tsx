import { useState, FormEvent } from 'react';
import { Box, Container, Typography, TextField, Button, Alert, MenuItem, Stack } from '@mui/material';
import packages from '../content/packages.json';

const API_URL = import.meta.env.VITE_CONTACT_API_URL as string | undefined;
type Status = { type: 'success' | 'error'; msg: string } | null;

export default function Contact() {
  const [status, setStatus] = useState<Status>(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', vehicle: '', pkg: '', message: '', website: '' });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [k]: e.target.value });

  async function submit(e: FormEvent) {
    e.preventDefault();
    setStatus(null);
    if (!API_URL) { setStatus({ type: 'error', msg: 'Contact service is not configured yet.' }); return; }
    setLoading(true);
    try {
      const res = await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      if (!res.ok) throw new Error();
      setStatus({ type: 'success', msg: 'Thanks! We received your request and will contact you soon.' });
      setForm({ name: '', email: '', phone: '', vehicle: '', pkg: '', message: '', website: '' });
    } catch {
      setStatus({ type: 'error', msg: 'Something went wrong. Please call us instead.' });
    } finally { setLoading(false); }
  }

  return (
    <Box id="contact" sx={{ py: 8, bgcolor: 'background.paper' }}>
      <Container maxWidth="sm">
        <Typography variant="h3" component="h2" align="center" gutterBottom>Get a Free Estimate</Typography>
        <Box component="form" onSubmit={submit}>
          <Stack spacing={2}>
            <TextField label="Name" required value={form.name} onChange={set('name')} inputProps={{ maxLength: 100 }} />
            <TextField label="Email" type="email" required value={form.email} onChange={set('email')} inputProps={{ maxLength: 150 }} />
            <TextField label="Phone" value={form.phone} onChange={set('phone')} inputProps={{ maxLength: 30 }} />
            <TextField label="Vehicle (year, make, model)" value={form.vehicle} onChange={set('vehicle')} inputProps={{ maxLength: 100 }} />
            <TextField select label="Package of interest" value={form.pkg} onChange={set('pkg')}>
              {packages.map((p) => <MenuItem key={p.name} value={p.name}>{p.name}</MenuItem>)}
            </TextField>
            <TextField label="Message" multiline minRows={4} required value={form.message} onChange={set('message')} inputProps={{ maxLength: 2000 }} />
            {/* Honeypot: hidden from people, bots fill it */}
            <input type="text" name="website" value={form.website} onChange={set('website')} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }} />
            {status && <Alert severity={status.type}>{status.msg}</Alert>}
            <Button type="submit" variant="contained" size="large" disabled={loading}>{loading ? 'Sending...' : 'Send Request'}</Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}

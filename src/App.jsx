import {
  AppBar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  Grid,
  Stack,
  Paper,
  TextField,
  Toolbar,
  Typography,
} from '@mui/material'
import CoffeeIcon from '@mui/icons-material/Coffee'
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment'
import TimerIcon from '@mui/icons-material/Timer'
import PlaceIcon from '@mui/icons-material/Place'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'
import StarRoundedIcon from '@mui/icons-material/StarRounded'
import EmojiPeopleRoundedIcon from '@mui/icons-material/EmojiPeopleRounded'

const heroChips = [
  'Slow-bar brewed to order',
  'Single origin, zero bitterness',
  'Natural sweetness—no syrups',
]

const tastingNotes = [
  { label: 'Origin', value: 'Guji, Ethiopia' },
  { label: 'Process', value: 'Washed, elevated drying beds' },
  { label: 'Notes', value: 'Dark cacao, ripe plum, honey florals' },
  { label: 'Roast', value: 'Light-medium' },
]

const perks = [
  {
    title: 'Temperature perfect',
    copy: 'Brewed on a two-step bloom for balanced sweetness and clarity.',
    icon: <TimerIcon sx={{ color: '#9c6644' }} />,
  },
  {
    title: 'Roasted nearby',
    copy: 'Delivered weekly from our partner roaster 6 miles away.',
    icon: <PlaceIcon sx={{ color: '#9c6644' }} />,
  },
  {
    title: 'Fire-kissed',
    copy: 'Finished with a gentle flame to unlock cacao aromatics.',
    icon: <LocalFireDepartmentIcon sx={{ color: '#9c6644' }} />,
  },
]

const menuHighlights = [
  { title: 'Lunar Bloom', tag: 'Signature', desc: 'Our special cup—round, creamy, luminous.' },
  { title: 'Amber Cortado', tag: 'Velvety', desc: 'Short and silky with caramel warmth.' },
  { title: 'Foggy Cold Brew', tag: 'Slow steep', desc: '18-hour brew, naturally sweet and low acid.' },
]

const menuBoard = [
  { name: 'Lunar Bloom', desc: 'Signature pour-over, cacao + plum', price: '$7' },
  { name: 'Moondrop Flat White', desc: 'Ethiopian base, microfoam silk', price: '$6' },
  { name: 'Amber Cortado', desc: 'Short, caramel warmth, balanced', price: '$5' },
  { name: 'Foggy Cold Brew', desc: '18-hour steep, low acid clarity', price: '$6' },
  { name: 'Charcoal Tonic', desc: 'Sparkling, citrus peel finish', price: '$6' },
  { name: 'Firelight Cocoa', desc: 'Single-origin cacao, toasted', price: '$5' },
]

const experience = [
  {
    title: 'Taste',
    detail: 'We guide you through origin, aroma, and brew temperature so every sip is intentional.',
    icon: <StarRoundedIcon sx={{ color: '#9c6644' }} />,
  },
  {
    title: 'Reserve',
    detail: 'Pick a time; we grind and bloom the lot just before you arrive to keep it vivid.',
    icon: <TimerIcon sx={{ color: '#9c6644' }} />,
  },
  {
    title: 'Stay',
    detail: 'Quiet seats, soft light, and a bar designed for conversation—not queues.',
    icon: <EmojiPeopleRoundedIcon sx={{ color: '#9c6644' }} />,
  },
]

const testimonials = [
  {
    quote: 'The Lunar Bloom cup tastes like chocolate dusk—clean, sweet, and never bitter.',
    name: 'Mara T.',
    role: 'Food writer',
  },
  {
    quote: 'Best slow-bar experience in town. Intentional pacing, thoughtful staff, flawless extraction.',
    name: 'Dev K.',
    role: 'Coffee competitor',
  },
]

const sectionSpacing = { xs: 10, md: 12 }

function App() {
  return (
    <Box sx={{ minHeight: '100vh', color: '#1f120a' }}>
      <AppBar
        position="static"
        elevation={0}
        sx={{
          bgcolor: 'transparent',
          color: '#1f120a',
          backdropFilter: 'blur(6px)',
          borderBottom: '1px solid rgba(60,34,21,0.08)',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between', maxWidth: 1180, width: '100%', mx: 'auto' }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <CoffeeIcon />
            <Typography variant="h6" sx={{ letterSpacing: '0.05em', fontWeight: 700 }}>
              Colorless Coffee
            </Typography>
          </Stack>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Button href="#special" variant="text" sx={{ color: '#5b3624', fontWeight: 600 }}>
              Menu
            </Button>
            <Button href="#experience" variant="text" sx={{ color: '#5b3624', fontWeight: 600 }}>
              Experience
            </Button>
            <Button
              href="#reserve"
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              sx={{ bgcolor: '#1f120a', '&:hover': { bgcolor: '#2b1810' } }}
            >
              Reserve a pour
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
          <Grid item xs={12} md={6}>
            <Stack spacing={3}>
              <Chip
                label="Special release · Limited roast"
                sx={{
                  alignSelf: 'flex-start',
                  bgcolor: '#f2e7dd',
                  color: '#5b3624',
                  fontWeight: 600,
                  borderRadius: '999px',
                }}
              />
              <Typography variant="h2" sx={{ fontSize: { xs: '2.8rem', md: '3.4rem' }, fontWeight: 700, lineHeight: 1.1 }}>
                A single cup that tastes like dusk and honey.
              </Typography>
              <Typography variant="body1" sx={{ color: '#4a2e20', fontSize: '1.05rem', maxWidth: 520 }}>
                Meet our special coffee—Lunar Bloom. An Ethiopian lot brewed on a slow bar to capture cacao depth, plum sweetness, and a floral glow. Inspired by benchmark cafés in Copenhagen and Melbourne, without the rush.
              </Typography>
              <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
                {heroChips.map((label) => (
                  <Chip
                    key={label}
                    label={label}
                    sx={{
                      bgcolor: 'rgba(92,60,40,0.1)',
                      color: '#3b2417',
                      borderRadius: '999px',
                      fontWeight: 600,
                    }}
                  />
                ))}
              </Stack>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button
                  href="#special"
                  size="large"
                  variant="contained"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    bgcolor: '#1f120a',
                    px: 3,
                    py: 1.2,
                    fontWeight: 700,
                    '&:hover': { bgcolor: '#2b1810' },
                  }}
                >
                  Taste the special
                </Button>
                <Button
                  href="#menu"
                  size="large"
                  variant="outlined"
                  sx={{
                    borderColor: '#1f120a',
                    color: '#1f120a',
                    px: 3,
                    py: 1.2,
                    fontWeight: 700,
                    '&:hover': { borderColor: '#2b1810', color: '#2b1810', bgcolor: 'rgba(31,18,10,0.05)' },
                  }}
                >
                  View full menu
                </Button>
              </Stack>
            </Stack>
          </Grid>

          <Grid item xs={12} md={6} id="special">
            <Card
              elevation={0}
              sx={{
                bgcolor: 'linear-gradient(135deg, #fdf5ec 0%, #f3e4d6 100%)',
                border: '1px solid rgba(90,60,40,0.15)',
                borderRadius: 4,
                overflow: 'hidden',
              }}
            >
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Stack spacing={2.5}>
                  <Stack direction="row" alignItems="center" spacing={1.5}>
                    <Box
                      sx={{
                        bgcolor: '#1f120a',
                        color: '#f9f5f0',
                        width: 44,
                        height: 44,
                        borderRadius: 2,
                        display: 'grid',
                        placeItems: 'center',
                      }}
                    >
                      <CoffeeIcon />
                    </Box>
                    <Box>
                      <Typography variant="overline" sx={{ letterSpacing: '0.08em', color: '#6f4d38', fontWeight: 700 }}>
                        Lunar Bloom
                      </Typography>
                      <Typography variant="h5" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
                        Our signature cup, brewed to order.
                      </Typography>
                    </Box>
                  </Stack>
                  <Divider sx={{ borderColor: 'rgba(90,60,40,0.15)' }} />
                  <Grid container spacing={2.5}>
                    {tastingNotes.map((note) => (
                      <Grid item xs={12} sm={6} key={note.label}>
                        <Typography variant="subtitle2" sx={{ color: '#6f4d38', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700 }}>
                          {note.label}
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 600 }}>
                          {note.value}
                        </Typography>
                      </Grid>
                    ))}
                  </Grid>
                  <Stack spacing={1}>
                    <Typography variant="subtitle2" sx={{ color: '#6f4d38', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700 }}>
                      Brew method
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#4a2e20' }}>
                      Double bloom, 3-pour V60 with a final fire-finish to lift aromatics. Served at 56°C for peak sweetness.
                    </Typography>
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Box id="experience" sx={{ mt: sectionSpacing }}>
          <Stack spacing={2} mb={4}>
            <Typography variant="overline" sx={{ letterSpacing: '0.08em', color: '#6f4d38', fontWeight: 700 }}>
              Experience
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              Intuitive, human, unhurried.
            </Typography>
            <Typography variant="body1" sx={{ color: '#4a2e20', maxWidth: 720 }}>
              We benchmarked leading specialty bars to design a guest journey that is clear and calm. Each touchpoint—arrival, tasting notes, seating, and pour timing—stays effortless.
            </Typography>
          </Stack>
          <Grid container spacing={3}>
            {experience.map((step) => (
              <Grid item xs={12} md={4} key={step.title}>
                <Card
                  elevation={0}
                  sx={{
                    height: '100%',
                    borderRadius: 3,
                    border: '1px solid rgba(90,60,40,0.15)',
                    bgcolor: '#ffffff',
                  }}
                >
                  <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                    <Box sx={{ width: 44, height: 44, borderRadius: 2, bgcolor: 'rgba(90,60,40,0.08)', display: 'grid', placeItems: 'center' }}>
                      {step.icon}
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      {step.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#4a2e20' }}>
                      {step.detail}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box sx={{ mt: sectionSpacing }}>
          <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'center' }} spacing={2} mb={3}>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              Crafted with intention
            </Typography>
            <Button variant="text" endIcon={<ArrowForwardIcon />} sx={{ color: '#5b3624', fontWeight: 700 }}>
              Book the slow bar
            </Button>
          </Stack>
          <Grid container spacing={3}>
            {perks.map((perk) => (
              <Grid item xs={12} md={4} key={perk.title}>
                <Card
                  elevation={0}
                  sx={{
                    height: '100%',
                    borderRadius: 3,
                    border: '1px solid rgba(90,60,40,0.15)',
                    bgcolor: '#fffaf5',
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Stack spacing={1.5}>
                      <Box sx={{ width: 44, height: 44, borderRadius: 2, bgcolor: 'rgba(90,60,40,0.08)', display: 'grid', placeItems: 'center' }}>
                        {perk.icon}
                      </Box>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        {perk.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#4a2e20' }}>
                        {perk.copy}
                      </Typography>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box id="menu" sx={{ mt: sectionSpacing, mb: { xs: 8, md: 10 } }}>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
            Menu highlights
          </Typography>
          <Grid container spacing={3}>
            {menuHighlights.map((item) => (
              <Grid item xs={12} sm={4} key={item.title}>
                <Card
                  elevation={0}
                  sx={{
                    borderRadius: 3,
                    border: '1px solid rgba(90,60,40,0.12)',
                    bgcolor: '#ffffff',
                  }}
                >
                  <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        {item.title}
                      </Typography>
                      <Chip label={item.tag} size="small" sx={{ bgcolor: '#f2e7dd', color: '#5b3624', fontWeight: 700 }} />
                    </Stack>
                    <Typography variant="body2" sx={{ color: '#4a2e20' }}>
                      {item.desc}
                    </Typography>
                    <Button variant="text" endIcon={<ArrowForwardIcon />} sx={{ mt: 1, alignSelf: 'flex-start', color: '#5b3624', fontWeight: 700 }}>
                      Details
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          <Paper
            elevation={0}
            sx={{
              mt: 4,
              p: { xs: 3, md: 4 },
              borderRadius: 3,
              border: '1px solid rgba(90,60,40,0.12)',
              bgcolor: '#fffdf9',
            }}
          >
            <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'center' }} spacing={2} mb={2}>
              <Stack spacing={0.5}>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  Full slow-bar board
                </Typography>
                <Typography variant="body2" sx={{ color: '#4a2e20' }}>
                  Straightforward names, transparent notes, no add-on confusion.
                </Typography>
              </Stack>
              <Chip icon={<CheckCircleRoundedIcon />} label="Barista recommendations updated daily" sx={{ bgcolor: '#f2e7dd', color: '#5b3624', fontWeight: 700 }} />
            </Stack>
            <Grid container spacing={2}>
              {menuBoard.map((item) => (
                <Grid item xs={12} sm={6} key={item.name}>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2} sx={{ borderBottom: '1px solid rgba(90,60,40,0.08)', pb: 1.5 }}>
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                        {item.name}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#4a2e20' }}>
                        {item.desc}
                      </Typography>
                    </Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                      {item.price}
                    </Typography>
                  </Stack>
                </Grid>
              ))}
            </Grid>
          </Paper>
        </Box>

        <Box
          id="reserve"
          sx={{
            mt: { xs: 10, md: 12 },
            mb: { xs: 6, md: 12 },
            p: { xs: 3, md: 4 },
            borderRadius: 4,
            bgcolor: '#fffaf5',
            border: '1px solid rgba(90,60,40,0.15)',
          }}
        >
          <Grid container spacing={{ xs: 3, md: 5 }} alignItems="center">
            <Grid item xs={12} md={6}>
              <Stack spacing={2.5}>
                <Chip label="Reserve" sx={{ alignSelf: 'flex-start', bgcolor: '#f2e7dd', color: '#5b3624', fontWeight: 700 }} />
                <Typography variant="h4" sx={{ fontWeight: 700, lineHeight: 1.1 }}>
                  Reserve a pour at the slow bar.
                </Typography>
                <Typography variant="body1" sx={{ color: '#4a2e20' }}>
                  Choose your time, we’ll grind and bloom the Lunar Bloom lot just before you arrive. Seats are limited to keep every cup unhurried.
                </Typography>
                <Stack direction="row" spacing={2}>
                  <Chip icon={<TimerIcon />} label="20 minute ritual" sx={{ bgcolor: 'rgba(90,60,40,0.08)' }} />
                  <Chip icon={<CoffeeIcon />} label="One cup per slot" sx={{ bgcolor: 'rgba(90,60,40,0.08)' }} />
                </Stack>
              </Stack>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card elevation={0} sx={{ borderRadius: 3, border: '1px solid rgba(90,60,40,0.15)' }}>
                <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <TextField label="Name" variant="outlined" fullWidth size="medium" />
                  <TextField label="Email" variant="outlined" fullWidth size="medium" />
                  <TextField label="Preferred date" type="date" InputLabelProps={{ shrink: true }} fullWidth size="medium" />
                  <TextField label="Time window" placeholder="e.g., 4:00 - 4:30 PM" fullWidth size="medium" />
                  <Button
                    size="large"
                    variant="contained"
                    endIcon={<ArrowForwardIcon />}
                    sx={{ bgcolor: '#1f120a', '&:hover': { bgcolor: '#2b1810' }, mt: 1 }}
                  >
                    Reserve a pour
                  </Button>
                  <Typography variant="caption" sx={{ color: '#6f4d38' }}>
                    We’ll confirm your slot by email. Walk-ins welcome before noon.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>

        <Box sx={{ mt: sectionSpacing, mb: { xs: 6, md: 10 } }}>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
            Guests love Lunar Bloom
          </Typography>
          <Grid container spacing={3}>
            {testimonials.map((t) => (
              <Grid item xs={12} md={6} key={t.name}>
                <Card
                  elevation={0}
                  sx={{
                    height: '100%',
                    borderRadius: 3,
                    border: '1px solid rgba(90,60,40,0.12)',
                    bgcolor: '#ffffff',
                  }}
                >
                  <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <StarRoundedIcon sx={{ color: '#9c6644' }} />
                      <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                        {t.name}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#6f4d38' }}>
                        · {t.role}
                      </Typography>
                    </Stack>
                    <Typography variant="body1" sx={{ color: '#2f1a11' }}>
                      “{t.quote}”
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box
          sx={{
            py: 6,
            borderTop: '1px solid rgba(90,60,40,0.12)',
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            gap: 3,
          }}
        >
          <Stack spacing={1}>
            <Stack direction="row" spacing={1.2} alignItems="center">
              <CoffeeIcon />
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Colorless Coffee
              </Typography>
            </Stack>
            <Typography variant="body2" sx={{ color: '#4a2e20' }}>
              214 Brew Lane · Open daily 7a–7p · Slow bar reservations encouraged.
            </Typography>
          </Stack>
          <Stack direction="row" spacing={2} alignItems="center">
            <Button href="#special" variant="text" sx={{ color: '#5b3624', fontWeight: 700 }}>
              Taste the special
            </Button>
            <Divider orientation="vertical" flexItem sx={{ borderColor: 'rgba(90,60,40,0.12)' }} />
            <Button href="#menu" variant="text" sx={{ color: '#5b3624', fontWeight: 700 }}>
              View menu
            </Button>
            <Divider orientation="vertical" flexItem sx={{ borderColor: 'rgba(90,60,40,0.12)' }} />
            <Button href="#reserve" variant="contained" sx={{ bgcolor: '#1f120a', '&:hover': { bgcolor: '#2b1810' } }}>
              Reserve
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  )
}

export default App

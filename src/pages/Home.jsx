import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
    Box,
    Container,
    Grid,
    Typography,
    Button,
    Card,
    CardContent,
    Rating,
} from '@mui/material';
import {
    ShieldOutlined,
    AccessTimeOutlined,
    StarOutlined,
    GroupsOutlined,
    ArrowForward,
} from '@mui/icons-material';
import { animate, createTimeline, stagger } from 'animejs';
import VehicleCard from '../components/VehicleCard';
import { vehicles } from '../data/vehicles';
import heroImage from '../assets/Screenshot from 2025-12-24 01-02-56.png';

const Home = () => {
    const heroRef = useRef(null);
    const featuredVehicles = vehicles.slice(0, 3);

    useEffect(() => {
        // Animate hero content using timeline
        const tl = createTimeline({ easing: 'easeOutCubic' });

        tl.add('.hero-accent', {
            opacity: [0, 1],
            translateX: [-30, 0],
            duration: 600,
        })
            .add('.hero-title', {
                opacity: [0, 1],
                translateY: [40, 0],
                duration: 800,
            }, '-=400')
            .add('.hero-subtitle', {
                opacity: [0, 1],
                translateY: [30, 0],
                duration: 600,
            }, '-=500')
            .add('.hero-buttons', {
                opacity: [0, 1],
                translateY: [20, 0],
                duration: 600,
            }, '-=400')
            .add('.hero-stat', {
                opacity: [0, 1],
                translateY: [20, 0],
                delay: stagger(100),
                duration: 500,
            }, '-=300');
    }, []);

    const features = [
        {
            icon: ShieldOutlined,
            title: 'Fully Insured',
            description: 'Complete coverage for your peace of mind on every journey.',
        },
        {
            icon: AccessTimeOutlined,
            title: '24/7 Service',
            description: 'Round-the-clock support and vehicle delivery anywhere.',
        },
        {
            icon: StarOutlined,
            title: 'Premium Quality',
            description: 'Meticulously maintained vehicles in pristine condition.',
        },
        {
            icon: GroupsOutlined,
            title: 'VIP Treatment',
            description: 'Personalized service tailored to your preferences.',
        },
    ];

    const stats = [
        { value: '50+', label: 'Luxury Vehicles' },
        { value: '24/7', label: 'Concierge Service' },
        { value: '5★', label: 'Customer Rating' },
    ];

    return (
        <Box sx={{ bgcolor: 'background.default' }}>
            {/* Hero Section */}
            <Box
                ref={heroRef}
                sx={{
                    position: 'relative',
                    minHeight: '100vh',
                    display: 'flex',
                    alignItems: 'center',
                    overflow: 'hidden',
                }}
            >
                {/* Background */}
                <Box
                    sx={{
                        position: 'absolute',
                        inset: 0,
                        '&::before': {
                            content: '""',
                            position: 'absolute',
                            inset: 0,
                            background: 'linear-gradient(to right, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.7) 50%, rgba(10,10,10,0.4) 100%)',
                            zIndex: 1,
                        },
                        '&::after': {
                            content: '""',
                            position: 'absolute',
                            inset: 0,
                            background: 'linear-gradient(to top, rgba(10,10,10,1) 0%, transparent 30%, transparent 70%, rgba(10,10,10,0.5) 100%)',
                            zIndex: 1,
                        },
                    }}
                >
                    <Box
                        component="img"
                        src={heroImage}
                        alt="Luxury Car"
                        sx={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                        }}
                    />
                </Box>

                {/* Decorative gradient */}
                <Box
                    sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '40%',
                        height: '100%',
                        background: 'linear-gradient(to right, rgba(212, 175, 55, 0.03) 0%, transparent 100%)',
                        zIndex: 2,
                    }}
                />

                {/* Content */}
                <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 3, py: 8 }}>
                    <Box sx={{ maxWidth: 700 }}>
                        {/* Accent */}
                        <Box className="hero-accent" sx={{ display: 'flex', alignItems: 'center', mb: 3, opacity: 0 }}>
                            <Box
                                sx={{
                                    width: 48,
                                    height: 2,
                                    background: 'linear-gradient(90deg, #D4AF37, #B8860B)',
                                    mr: 2,
                                }}
                            />
                            <Typography
                                variant="overline"
                                sx={{
                                    color: 'primary.main',
                                    fontSize: '0.75rem',
                                    letterSpacing: '0.3em',
                                }}
                            >
                                Premium Car Rental
                            </Typography>
                        </Box>

                        {/* Title */}
                        <Typography
                            className="hero-title"
                            variant="h1"
                            sx={{
                                fontSize: { xs: '2.75rem', sm: '3.5rem', md: '4.5rem', lg: '5rem' },
                                fontWeight: 700,
                                lineHeight: 1.1,
                                mb: 3,
                                opacity: 0,
                            }}
                        >
                            Drive{' '}
                            <Box
                                component="span"
                                sx={{
                                    background: 'linear-gradient(135deg, #E5C76B 0%, #D4AF37 50%, #B8860B 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                            >
                                Extraordinary
                            </Box>
                        </Typography>

                        {/* Subtitle */}
                        <Typography
                            className="hero-subtitle"
                            variant="h6"
                            sx={{
                                color: 'text.secondary',
                                fontWeight: 400,
                                lineHeight: 1.8,
                                mb: 5,
                                maxWidth: 550,
                                opacity: 0,
                            }}
                        >
                            Experience the pinnacle of automotive luxury. Our curated collection
                            of premium vehicles awaits your command.
                        </Typography>

                        {/* CTAs */}
                        <Box className="hero-buttons" sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 6, opacity: 0 }}>
                            <Button
                                component={Link}
                                to="/fleet"
                                variant="contained"
                                color="primary"
                                size="large"
                                sx={{ px: 5, py: 1.5, textTransform: 'uppercase', letterSpacing: '0.1em' }}
                            >
                                View Our Fleet
                            </Button>
                            <Button
                                component={Link}
                                to="/contact"
                                variant="outlined"
                                color="primary"
                                size="large"
                                sx={{ px: 5, py: 1.5, textTransform: 'uppercase', letterSpacing: '0.1em' }}
                            >
                                Book Now
                            </Button>
                        </Box>

                        {/* Stats */}
                        <Box
                            sx={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: { xs: 4, md: 8 },
                                pt: 4,
                                borderTop: '1px solid rgba(212, 175, 55, 0.2)',
                            }}
                        >
                            {stats.map((stat, index) => (
                                <Box key={index} className="hero-stat" sx={{ textAlign: 'center', opacity: 0 }}>
                                    <Typography
                                        variant="h4"
                                        sx={{
                                            fontWeight: 700,
                                            background: 'linear-gradient(135deg, #E5C76B 0%, #D4AF37 50%, #B8860B 100%)',
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                            mb: 0.5,
                                        }}
                                    >
                                        {stat.value}
                                    </Typography>
                                    <Typography
                                        variant="caption"
                                        sx={{
                                            color: 'text.secondary',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.15em',
                                        }}
                                    >
                                        {stat.label}
                                    </Typography>
                                </Box>
                            ))}
                        </Box>
                    </Box>
                </Container>

                {/* Scroll indicator */}
                <Box
                    sx={{
                        position: 'absolute',
                        bottom: 40,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        zIndex: 3,
                    }}
                >
                    <Box
                        sx={{
                            width: 24,
                            height: 40,
                            border: '2px solid rgba(212, 175, 55, 0.5)',
                            borderRadius: 12,
                            display: 'flex',
                            justifyContent: 'center',
                            pt: 1,
                        }}
                    >
                        <Box
                            sx={{
                                width: 4,
                                height: 10,
                                bgcolor: 'primary.main',
                                borderRadius: 2,
                                animation: 'scroll 2s infinite',
                                '@keyframes scroll': {
                                    '0%, 100%': { opacity: 1, transform: 'translateY(0)' },
                                    '50%': { opacity: 0.3, transform: 'translateY(8px)' },
                                },
                            }}
                        />
                    </Box>
                </Box>
            </Box>

            {/* Features Section */}
            <Box sx={{ py: { xs: 10, md: 14 } }}>
                <Container maxWidth="xl">
                    <Box sx={{ textAlign: 'center', mb: 8 }}>
                        <Typography
                            variant="h3"
                            sx={{ fontWeight: 700, mb: 2 }}
                        >
                            Why Choose{' '}
                            <Box
                                component="span"
                                sx={{
                                    background: 'linear-gradient(135deg, #E5C76B 0%, #D4AF37 50%, #B8860B 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                            >
                                Pristine Fleet
                            </Box>
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{ color: 'text.secondary', maxWidth: 600, mx: 'auto' }}
                        >
                            We don't just rent cars — we deliver experiences. Every vehicle,
                            every journey, every moment crafted to perfection.
                        </Typography>
                    </Box>

                    <Grid container spacing={4}>
                        {features.map((feature, index) => (
                            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                                <Card
                                    sx={{
                                        height: '100%',
                                        textAlign: 'center',
                                        p: 3,
                                        background: 'transparent',
                                        border: '1px solid',
                                        borderColor: 'divider',
                                        '&:hover': {
                                            borderColor: 'primary.main',
                                            '& .feature-icon': {
                                                bgcolor: 'rgba(212, 175, 55, 0.2)',
                                            },
                                        },
                                    }}
                                >
                                    <CardContent>
                                        <Box
                                            className="feature-icon"
                                            sx={{
                                                width: 72,
                                                height: 72,
                                                mx: 'auto',
                                                mb: 3,
                                                borderRadius: '50%',
                                                bgcolor: 'rgba(212, 175, 55, 0.1)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                transition: 'background-color 0.3s ease',
                                            }}
                                        >
                                            <feature.icon sx={{ fontSize: 32, color: 'primary.main' }} />
                                        </Box>
                                        <Typography variant="h6" sx={{ mb: 1.5, fontWeight: 600 }}>
                                            {feature.title}
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                                            {feature.description}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* Featured Vehicles */}
            <Box
                sx={{
                    py: { xs: 10, md: 14 },
                    background: 'linear-gradient(180deg, #0A0A0A 0%, #1A1A1A 100%)',
                }}
            >
                <Container maxWidth="xl">
                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: { xs: 'column', md: 'row' },
                            justifyContent: 'space-between',
                            alignItems: { xs: 'flex-start', md: 'flex-end' },
                            mb: 6,
                            gap: 2,
                        }}
                    >
                        <Box>
                            <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
                                Featured{' '}
                                <Box
                                    component="span"
                                    sx={{
                                        background: 'linear-gradient(135deg, #E5C76B 0%, #D4AF37 50%, #B8860B 100%)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                    }}
                                >
                                    Vehicles
                                </Box>
                            </Typography>
                            <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 500 }}>
                                Explore our handpicked selection of extraordinary machines,
                                each offering a unique driving experience.
                            </Typography>
                        </Box>
                        <Button
                            component={Link}
                            to="/fleet"
                            endIcon={<ArrowForward />}
                            sx={{
                                color: 'primary.main',
                                textTransform: 'uppercase',
                                letterSpacing: '0.1em',
                                '&:hover': { bgcolor: 'rgba(212, 175, 55, 0.08)' },
                            }}
                        >
                            View All
                        </Button>
                    </Box>

                    <Grid container spacing={4}>
                        {featuredVehicles.map((vehicle, index) => (
                            <Grid size={{ xs: 12, md: 4 }} key={vehicle.id}>
                                <VehicleCard vehicle={vehicle} index={index} />
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* CTA Section */}
            <Box
                sx={{
                    py: { xs: 12, md: 16 },
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                <Box
                    sx={{
                        position: 'absolute',
                        inset: 0,
                        background: 'radial-gradient(ellipse at center, rgba(212, 175, 55, 0.08) 0%, transparent 70%)',
                    }}
                />
                <Container maxWidth="md" sx={{ position: 'relative', textAlign: 'center' }}>
                    <Typography
                        variant="h3"
                        sx={{ fontWeight: 700, mb: 3 }}
                    >
                        Ready to Experience{' '}
                        <Box
                            component="span"
                            sx={{
                                background: 'linear-gradient(135deg, #E5C76B 0%, #D4AF37 50%, #B8860B 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                            }}
                        >
                            Excellence
                        </Box>
                        ?
                    </Typography>
                    <Typography
                        variant="body1"
                        sx={{ color: 'text.secondary', mb: 5, maxWidth: 550, mx: 'auto', lineHeight: 1.8 }}
                    >
                        Whether it's a business trip, special occasion, or simply indulging in luxury,
                        we're here to make it unforgettable.
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 2 }}>
                        <Button
                            component={Link}
                            to="/contact"
                            variant="contained"
                            color="primary"
                            size="large"
                            sx={{ px: 5, py: 1.5, textTransform: 'uppercase', letterSpacing: '0.1em' }}
                        >
                            Book Your Experience
                        </Button>
                        <Button
                            component="a"
                            href="tel:+1234567890"
                            variant="outlined"
                            color="primary"
                            size="large"
                            sx={{ px: 5, py: 1.5, textTransform: 'uppercase', letterSpacing: '0.1em' }}
                        >
                            Call Us Now
                        </Button>
                    </Box>
                </Container>
            </Box>

            {/* Testimonial */}
            <Box sx={{ py: { xs: 10, md: 14 }, bgcolor: 'background.paper' }}>
                <Container maxWidth="md" sx={{ textAlign: 'center' }}>
                    <Typography
                        variant="h2"
                        sx={{
                            color: 'primary.main',
                            mb: 4,
                            fontSize: '4rem',
                            lineHeight: 1,
                        }}
                    >
                        "
                    </Typography>
                    <Typography
                        variant="h5"
                        sx={{
                            fontWeight: 300,
                            fontStyle: 'italic',
                            lineHeight: 1.8,
                            mb: 4,
                            color: 'text.primary',
                        }}
                    >
                        Pristine Fleet exceeded every expectation. The GT-R was immaculate,
                        the service impeccable. This is what true luxury feels like.
                    </Typography>
                    <Rating value={5} readOnly sx={{ mb: 2, '& .MuiRating-iconFilled': { color: 'primary.main' } }} />
                    <Typography variant="body1" sx={{ color: 'primary.main', fontWeight: 600 }}>
                        Michael Chen
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        Executive Client
                    </Typography>
                </Container>
            </Box>
        </Box>
    );
};

export default Home;

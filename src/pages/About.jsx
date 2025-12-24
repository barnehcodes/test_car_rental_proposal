import { useEffect, useRef } from 'react';
import {
    Box,
    Container,
    Grid,
    Typography,
    Card,
    CardContent,
    Button,
} from '@mui/material';
import {
    GpsFixed as TargetIcon,
    Favorite as HeartIcon,
    EmojiEvents as AwardIcon,
    SupportAgent as ServiceIcon,
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { animate } from 'animejs';
import heroImage from '../assets/Screenshot from 2025-12-24 01-03-05.png';

const About = () => {
    const heroRef = useRef(null);
    const storyRef = useRef(null);

    useEffect(() => {
        if (heroRef.current) {
            animate(heroRef.current, {
                opacity: [0, 1],
                duration: 1000,
                easing: 'easeOutCubic',
            });
        }
    }, []);

    const values = [
        {
            icon: TargetIcon,
            title: 'Excellence',
            description: 'We pursue perfection in every detail, from the vehicles we select to the service we deliver.',
        },
        {
            icon: HeartIcon,
            title: 'Passion',
            description: 'Our love for automotive excellence drives everything we do, inspiring us to exceed expectations.',
        },
        {
            icon: AwardIcon,
            title: 'Quality',
            description: 'Only the finest vehicles make it into our fleet, each maintained to the highest standards.',
        },
        {
            icon: ServiceIcon,
            title: 'Service',
            description: 'Your experience is our priority. We go above and beyond to ensure your complete satisfaction.',
        },
    ];

    const milestones = [
        { year: '2018', title: 'Founded', description: 'Pristine Fleet was born with a vision for luxury' },
        { year: '2020', title: 'Expansion', description: 'Grew our fleet to 50+ premium vehicles' },
        { year: '2022', title: 'Recognition', description: 'Named "Best Luxury Rental" in the region' },
        { year: '2024', title: 'Innovation', description: 'Launched digital-first booking experience' },
    ];

    return (
        <Box sx={{ bgcolor: 'background.default' }}>
            {/* Hero */}
            <Box
                ref={heroRef}
                sx={{
                    position: 'relative',
                    height: { xs: '50vh', md: '60vh' },
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    opacity: 0,
                }}
            >
                <Box
                    sx={{
                        position: 'absolute',
                        inset: 0,
                        '&::before': {
                            content: '""',
                            position: 'absolute',
                            inset: 0,
                            background: 'linear-gradient(to right, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.7) 50%, rgba(10,10,10,0.5) 100%)',
                            zIndex: 1,
                        },
                    }}
                >
                    <Box
                        component="img"
                        src={heroImage}
                        alt="About Pristine Fleet"
                        sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                </Box>
                <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
                    <Typography
                        variant="h2"
                        sx={{ fontWeight: 700, mb: 2 }}
                    >
                        About{' '}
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
                        variant="h6"
                        sx={{ color: 'text.secondary', fontWeight: 400, maxWidth: 600, mx: 'auto' }}
                    >
                        Where passion for automobiles meets uncompromising service excellence
                    </Typography>
                </Container>
            </Box>

            {/* Story Section */}
            <Container maxWidth="xl" sx={{ py: { xs: 10, md: 14 } }}>
                <Grid container spacing={8} alignItems="center">
                    <Grid size={{ xs: 12, lg: 6 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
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
                                sx={{ color: 'primary.main', letterSpacing: '0.3em' }}
                            >
                                Our Story
                            </Typography>
                        </Box>
                        <Typography
                            variant="h3"
                            sx={{ fontWeight: 700, mb: 4 }}
                        >
                            Redefining the Art of{' '}
                            <Box
                                component="span"
                                sx={{
                                    background: 'linear-gradient(135deg, #E5C76B 0%, #D4AF37 50%, #B8860B 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                            >
                                Luxury Travel
                            </Box>
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                            <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.9 }}>
                                Pristine Fleet was founded with a singular vision: to elevate the car rental experience
                                beyond mere transportation. We believe that the journey should be as extraordinary as
                                the destination.
                            </Typography>
                            <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.9 }}>
                                Every vehicle in our collection is handpicked for its exceptional performance,
                                impeccable condition, and ability to deliver an unforgettable driving experience.
                                From the moment you step behind the wheel, you'll understand why discerning clients
                                choose Pristine Fleet.
                            </Typography>
                            <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.9 }}>
                                Our commitment goes beyond the vehicles themselves. We've built a team of automotive
                                enthusiasts and hospitality experts who share our passion for excellence and dedication
                                to client satisfaction.
                            </Typography>
                        </Box>
                    </Grid>
                    <Grid size={{ xs: 12, lg: 6 }}>
                        <Box
                            sx={{
                                position: 'relative',
                                '&::before': {
                                    content: '""',
                                    position: 'absolute',
                                    top: -16,
                                    right: -16,
                                    width: 100,
                                    height: 100,
                                    borderTop: '2px solid',
                                    borderRight: '2px solid',
                                    borderColor: 'rgba(212, 175, 55, 0.3)',
                                },
                                '&::after': {
                                    content: '""',
                                    position: 'absolute',
                                    bottom: -16,
                                    left: -16,
                                    width: 100,
                                    height: 100,
                                    borderBottom: '2px solid',
                                    borderLeft: '2px solid',
                                    borderColor: 'rgba(212, 175, 55, 0.3)',
                                },
                            }}
                        >
                            <Box
                                component="img"
                                src={heroImage}
                                alt="Luxury vehicle"
                                sx={{
                                    width: '100%',
                                    borderRadius: 2,
                                    aspectRatio: '4/3',
                                    objectFit: 'cover',
                                }}
                            />
                        </Box>
                    </Grid>
                </Grid>
            </Container>

            {/* Values */}
            <Box
                sx={{
                    py: { xs: 10, md: 14 },
                    background: 'linear-gradient(180deg, #0A0A0A 0%, #1A1A1A 100%)',
                }}
            >
                <Container maxWidth="xl">
                    <Box sx={{ textAlign: 'center', mb: 8 }}>
                        <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
                            Our{' '}
                            <Box
                                component="span"
                                sx={{
                                    background: 'linear-gradient(135deg, #E5C76B 0%, #D4AF37 50%, #B8860B 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                            >
                                Core Values
                            </Box>
                        </Typography>
                        <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 600, mx: 'auto' }}>
                            The principles that guide every decision we make and every service we provide
                        </Typography>
                    </Box>

                    <Grid container spacing={4}>
                        {values.map((value, index) => (
                            <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={index}>
                                <Card
                                    sx={{
                                        height: '100%',
                                        textAlign: 'center',
                                        p: 3,
                                        background: 'rgba(10, 10, 10, 0.5)',
                                    }}
                                >
                                    <CardContent>
                                        <Box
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
                                            }}
                                        >
                                            <value.icon sx={{ fontSize: 32, color: 'primary.main' }} />
                                        </Box>
                                        <Typography variant="h6" sx={{ mb: 1.5, fontWeight: 600 }}>
                                            {value.title}
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                                            {value.description}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* Timeline */}
            <Container maxWidth="md" sx={{ py: { xs: 10, md: 14 } }}>
                <Box sx={{ textAlign: 'center', mb: 8 }}>
                    <Typography variant="h3" sx={{ fontWeight: 700 }}>
                        Our{' '}
                        <Box
                            component="span"
                            sx={{
                                background: 'linear-gradient(135deg, #E5C76B 0%, #D4AF37 50%, #B8860B 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                            }}
                        >
                            Journey
                        </Box>
                    </Typography>
                </Box>

                <Box sx={{ position: 'relative' }}>
                    {/* Timeline line */}
                    <Box
                        sx={{
                            position: 'absolute',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            width: 2,
                            height: '100%',
                            background: 'linear-gradient(to bottom, #D4AF37, rgba(212, 175, 55, 0.2))',
                        }}
                    />

                    {milestones.map((milestone, index) => (
                        <Box
                            key={index}
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: index % 2 === 0 ? 'flex-start' : 'flex-end',
                                mb: 6,
                                position: 'relative',
                            }}
                        >
                            <Box
                                sx={{
                                    width: '45%',
                                    textAlign: index % 2 === 0 ? 'right' : 'left',
                                    pr: index % 2 === 0 ? 4 : 0,
                                    pl: index % 2 === 0 ? 0 : 4,
                                }}
                            >
                                <Typography variant="h5" sx={{ color: 'primary.main', fontWeight: 700 }}>
                                    {milestone.year}
                                </Typography>
                                <Typography variant="h6" sx={{ fontWeight: 600, mt: 0.5 }}>
                                    {milestone.title}
                                </Typography>
                                <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                                    {milestone.description}
                                </Typography>
                            </Box>
                            {/* Dot */}
                            <Box
                                sx={{
                                    position: 'absolute',
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                    width: 16,
                                    height: 16,
                                    borderRadius: '50%',
                                    bgcolor: 'primary.main',
                                    border: '4px solid',
                                    borderColor: 'background.default',
                                }}
                            />
                        </Box>
                    ))}
                </Box>
            </Container>

            {/* CTA */}
            <Box sx={{ py: { xs: 10, md: 14 }, bgcolor: 'background.paper' }}>
                <Container maxWidth="md" sx={{ textAlign: 'center' }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: 3 }}>
                        Ready to Experience the{' '}
                        <Box
                            component="span"
                            sx={{
                                background: 'linear-gradient(135deg, #E5C76B 0%, #D4AF37 50%, #B8860B 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                            }}
                        >
                            Difference
                        </Box>
                        ?
                    </Typography>
                    <Typography
                        variant="body1"
                        sx={{ color: 'text.secondary', mb: 5, maxWidth: 600, mx: 'auto', lineHeight: 1.8 }}
                    >
                        Join our distinguished clientele and discover why Pristine Fleet is the choice
                        of those who demand excellence.
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 2 }}>
                        <Button
                            component={Link}
                            to="/fleet"
                            variant="contained"
                            color="primary"
                            size="large"
                            sx={{ px: 5, py: 1.5, textTransform: 'uppercase', letterSpacing: '0.1em' }}
                        >
                            Explore Our Fleet
                        </Button>
                        <Button
                            component={Link}
                            to="/contact"
                            variant="outlined"
                            color="primary"
                            size="large"
                            sx={{ px: 5, py: 1.5, textTransform: 'uppercase', letterSpacing: '0.1em' }}
                        >
                            Get in Touch
                        </Button>
                    </Box>
                </Container>
            </Box>
        </Box>
    );
};

export default About;

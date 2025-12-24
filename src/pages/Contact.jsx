import { useEffect, useRef } from 'react';
import {
    Box,
    Container,
    Grid,
    Typography,
    Card,
    CardContent,
} from '@mui/material';
import {
    LocationOn as LocationIcon,
    Phone as PhoneIcon,
    Email as EmailIcon,
    AccessTime as ClockIcon,
    ChatBubbleOutline as ChatIcon,
} from '@mui/icons-material';
import { animate, createTimeline, stagger } from 'animejs';
import EnquiryForm from '../components/EnquiryForm';

const Contact = () => {
    const headerRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        const tl = createTimeline({ easing: 'easeOutCubic' });
        tl.add(headerRef.current, {
            opacity: [0, 1],
            translateY: [30, 0],
            duration: 700,
        })
            .add(contentRef.current?.querySelectorAll('.animate-item'), {
                opacity: [0, 1],
                translateX: [-30, 0],
                delay: stagger(100),
                duration: 600,
            }, '-=400');
    }, []);

    const contactInfo = [
        {
            icon: LocationIcon,
            title: 'Visit Us',
            details: ['123 Luxury Lane', 'Premium District', 'City 10001'],
        },
        {
            icon: PhoneIcon,
            title: 'Call Us',
            details: ['+1 (234) 567-890', '+1 (234) 567-891'],
            links: ['tel:+1234567890', 'tel:+1234567891'],
        },
        {
            icon: EmailIcon,
            title: 'Email Us',
            details: ['info@pristinefleet.com', 'bookings@pristinefleet.com'],
            links: ['mailto:info@pristinefleet.com', 'mailto:bookings@pristinefleet.com'],
        },
        {
            icon: ClockIcon,
            title: 'Hours',
            details: ['24/7 Availability', 'Office: Mon-Fri 9AM-7PM'],
        },
    ];

    return (
        <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
            {/* Header */}
            <Box
                ref={headerRef}
                sx={{
                    py: { xs: 6, md: 8 },
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                    textAlign: 'center',
                    opacity: 0,
                }}
            >
                <Container maxWidth="md">
                    <Typography variant="h2" sx={{ fontWeight: 700, mb: 2 }}>
                        Get in{' '}
                        <Box
                            component="span"
                            sx={{
                                background: 'linear-gradient(135deg, #E5C76B 0%, #D4AF37 50%, #B8860B 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                            }}
                        >
                            Touch
                        </Box>
                    </Typography>
                    <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
                        Ready to experience luxury? Contact us to reserve your perfect vehicle
                        or learn more about our premium services.
                    </Typography>
                </Container>
            </Box>

            <Container maxWidth="xl" sx={{ py: { xs: 8, md: 12 } }} ref={contentRef}>
                <Grid container spacing={6}>
                    {/* Contact Info */}
                    <Grid size={{ xs: 12, lg: 4 }}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                            {contactInfo.map((item, index) => (
                                <Card
                                    key={index}
                                    className="animate-item"
                                    sx={{
                                        p: 2.5,
                                        opacity: 0,
                                        transition: 'border-color 0.3s ease',
                                        '&:hover': {
                                            borderColor: 'primary.main',
                                        },
                                    }}
                                >
                                    <CardContent sx={{ display: 'flex', alignItems: 'flex-start', gap: 2.5, p: 0, '&:last-child': { pb: 0 } }}>
                                        <Box
                                            sx={{
                                                width: 52,
                                                height: 52,
                                                borderRadius: '50%',
                                                bgcolor: 'rgba(212, 175, 55, 0.1)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                flexShrink: 0,
                                            }}
                                        >
                                            <item.icon sx={{ color: 'primary.main', fontSize: 24 }} />
                                        </Box>
                                        <Box>
                                            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                                                {item.title}
                                            </Typography>
                                            {item.details.map((detail, i) =>
                                                item.links ? (
                                                    <Typography
                                                        key={i}
                                                        component="a"
                                                        href={item.links[i]}
                                                        variant="body2"
                                                        sx={{
                                                            display: 'block',
                                                            color: 'text.secondary',
                                                            transition: 'color 0.3s ease',
                                                            '&:hover': { color: 'primary.main' },
                                                        }}
                                                    >
                                                        {detail}
                                                    </Typography>
                                                ) : (
                                                    <Typography key={i} variant="body2" sx={{ color: 'text.secondary' }}>
                                                        {detail}
                                                    </Typography>
                                                )
                                            )}
                                        </Box>
                                    </CardContent>
                                </Card>
                            ))}

                            {/* Quick Contact CTA */}
                            <Card
                                className="animate-item"
                                sx={{
                                    p: 3,
                                    opacity: 0,
                                    background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.08) 0%, transparent 100%)',
                                    borderColor: 'rgba(212, 175, 55, 0.2)',
                                }}
                            >
                                <CardContent sx={{ p: 0, '&:last-child': { pb: 0 } }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                        <ChatIcon sx={{ color: 'primary.main', mr: 1.5 }} />
                                        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                                            Need Immediate Assistance?
                                        </Typography>
                                    </Box>
                                    <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                                        Our concierge team is available 24/7 to assist you with any inquiries or urgent bookings.
                                    </Typography>
                                    <Box
                                        component="a"
                                        href="tel:+1234567890"
                                        sx={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            color: 'primary.main',
                                            fontWeight: 600,
                                            transition: 'opacity 0.3s ease',
                                            '&:hover': { opacity: 0.8 },
                                        }}
                                    >
                                        <PhoneIcon sx={{ fontSize: 18, mr: 1 }} />
                                        Call Now
                                    </Box>
                                </CardContent>
                            </Card>
                        </Box>
                    </Grid>

                    {/* Contact Form */}
                    <Grid size={{ xs: 12, lg: 8 }}>
                        <Card
                            className="animate-item"
                            sx={{
                                p: { xs: 3, md: 5 },
                                opacity: 0,
                            }}
                        >
                            <Box sx={{ mb: 4 }}>
                                <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
                                    Send Us a Message
                                </Typography>
                                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                    Fill out the form below and our team will respond within 24 hours.
                                </Typography>
                            </Box>
                            <EnquiryForm />
                        </Card>
                    </Grid>
                </Grid>

                {/* Map Placeholder */}
                <Card
                    sx={{
                        mt: 8,
                        height: 350,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'linear-gradient(135deg, #1A1A1A 0%, #0A0A0A 100%)',
                    }}
                >
                    <Box sx={{ textAlign: 'center' }}>
                        <LocationIcon sx={{ fontSize: 56, color: 'primary.main', mb: 2 }} />
                        <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                            Find Us Here
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            123 Luxury Lane, Premium District
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'text.disabled', display: 'block', mt: 2 }}>
                            [Map integration placeholder]
                        </Typography>
                    </Box>
                </Card>
            </Container>
        </Box>
    );
};

export default Contact;

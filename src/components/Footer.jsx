import { Link } from 'react-router-dom';
import { Box, Container, Grid, Typography, IconButton, Divider } from '@mui/material';
import {
    Instagram as InstagramIcon,
    Facebook as FacebookIcon,
    Twitter as TwitterIcon,
    LocationOn as LocationIcon,
    Phone as PhoneIcon,
    Email as EmailIcon,
    AccessTime as ClockIcon,
} from '@mui/icons-material';
import logo from '../assets/image.png';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Our Fleet', path: '/fleet' },
        { name: 'About Us', path: '/about' },
        { name: 'Contact', path: '/contact' },
    ];

    const services = [
        { name: 'Luxury Rentals', path: '/fleet' },
        { name: 'Corporate Hire', path: '/contact' },
        { name: 'Airport Transfer', path: '/contact' },
        { name: 'Wedding Cars', path: '/contact' },
    ];

    const socialLinks = [
        { icon: InstagramIcon, href: '#', label: 'Instagram' },
        { icon: FacebookIcon, href: '#', label: 'Facebook' },
        { icon: TwitterIcon, href: '#', label: 'Twitter' },
    ];

    const contactInfo = [
        { icon: LocationIcon, text: '123 Luxury Lane, Premium District, City 10001' },
        { icon: PhoneIcon, text: '+1 (234) 567-890', href: 'tel:+1234567890' },
        { icon: EmailIcon, text: 'info@pristinefleet.com', href: 'mailto:info@pristinefleet.com' },
        { icon: ClockIcon, text: 'Mon - Sun: 24/7 Available' },
    ];

    return (
        <Box
            component="footer"
            sx={{
                bgcolor: 'background.default',
                borderTop: '1px solid',
                borderColor: 'divider',
            }}
        >
            <Container maxWidth="xl" sx={{ py: 8 }}>
                <Grid container spacing={6}>
                    {/* Brand Column */}
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Link to="/">
                            <Box
                                component="img"
                                src={logo}
                                alt="Pristine Fleet"
                                sx={{ height: 48, mb: 3 }}
                            />
                        </Link>
                        <Typography
                            variant="body2"
                            sx={{ color: 'text.secondary', mb: 4, maxWidth: 300, lineHeight: 1.8 }}
                        >
                            Experience luxury without compromise. Pristine Fleet offers an exclusive collection
                            of premium vehicles for those who demand excellence.
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1.5 }}>
                            {socialLinks.map((social) => (
                                <IconButton
                                    key={social.label}
                                    href={social.href}
                                    aria-label={social.label}
                                    sx={{
                                        border: '1px solid',
                                        borderColor: 'rgba(212, 175, 55, 0.3)',
                                        color: 'primary.main',
                                        transition: 'all 0.3s ease',
                                        '&:hover': {
                                            bgcolor: 'primary.main',
                                            color: 'background.default',
                                            transform: 'translateY(-3px)',
                                        },
                                    }}
                                >
                                    <social.icon fontSize="small" />
                                </IconButton>
                            ))}
                        </Box>
                    </Grid>

                    {/* Navigation */}
                    <Grid size={{ xs: 6, md: 2 }}>
                        <Typography
                            variant="overline"
                            sx={{
                                color: 'text.primary',
                                fontWeight: 600,
                                display: 'block',
                                mb: 3,
                            }}
                        >
                            Navigation
                        </Typography>
                        <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
                            {navLinks.map((link) => (
                                <Box component="li" key={link.path} sx={{ mb: 1.5 }}>
                                    <Link to={link.path}>
                                        <Typography
                                            variant="body2"
                                            sx={{
                                                color: 'text.secondary',
                                                transition: 'color 0.3s ease',
                                                '&:hover': { color: 'primary.main' },
                                            }}
                                        >
                                            {link.name}
                                        </Typography>
                                    </Link>
                                </Box>
                            ))}
                        </Box>
                    </Grid>

                    {/* Services */}
                    <Grid size={{ xs: 6, md: 2 }}>
                        <Typography
                            variant="overline"
                            sx={{
                                color: 'text.primary',
                                fontWeight: 600,
                                display: 'block',
                                mb: 3,
                            }}
                        >
                            Services
                        </Typography>
                        <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
                            {services.map((link, index) => (
                                <Box component="li" key={index} sx={{ mb: 1.5 }}>
                                    <Link to={link.path}>
                                        <Typography
                                            variant="body2"
                                            sx={{
                                                color: 'text.secondary',
                                                transition: 'color 0.3s ease',
                                                '&:hover': { color: 'primary.main' },
                                            }}
                                        >
                                            {link.name}
                                        </Typography>
                                    </Link>
                                </Box>
                            ))}
                        </Box>
                    </Grid>

                    {/* Contact */}
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Typography
                            variant="overline"
                            sx={{
                                color: 'text.primary',
                                fontWeight: 600,
                                display: 'block',
                                mb: 3,
                            }}
                        >
                            Contact Us
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            {contactInfo.map((info, index) => (
                                <Box
                                    key={index}
                                    sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}
                                >
                                    <info.icon sx={{ color: 'primary.main', fontSize: 20, mt: 0.3 }} />
                                    {info.href ? (
                                        <Typography
                                            component="a"
                                            href={info.href}
                                            variant="body2"
                                            sx={{
                                                color: 'text.secondary',
                                                transition: 'color 0.3s ease',
                                                '&:hover': { color: 'primary.main' },
                                            }}
                                        >
                                            {info.text}
                                        </Typography>
                                    ) : (
                                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                            {info.text}
                                        </Typography>
                                    )}
                                </Box>
                            ))}
                        </Box>
                    </Grid>
                </Grid>
            </Container>

            {/* Bottom Bar */}
            <Divider sx={{ borderColor: 'rgba(255,255,255,0.05)' }} />
            <Container maxWidth="xl">
                <Box
                    sx={{
                        py: 3,
                        display: 'flex',
                        flexDirection: { xs: 'column', md: 'row' },
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 2,
                    }}
                >
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        © {currentYear} Pristine Fleet. All rights reserved.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 4 }}>
                        <Typography
                            component="a"
                            href="#"
                            variant="body2"
                            sx={{
                                color: 'text.secondary',
                                transition: 'color 0.3s ease',
                                '&:hover': { color: 'primary.main' },
                            }}
                        >
                            Privacy Policy
                        </Typography>
                        <Typography
                            component="a"
                            href="#"
                            variant="body2"
                            sx={{
                                color: 'text.secondary',
                                transition: 'color 0.3s ease',
                                '&:hover': { color: 'primary.main' },
                            }}
                        >
                            Terms of Service
                        </Typography>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default Footer;

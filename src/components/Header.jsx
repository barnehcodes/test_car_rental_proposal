import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    AppBar,
    Toolbar,
    Box,
    Container,
    IconButton,
    Drawer,
    List,
    ListItem,
    ListItemText,
    Button,
    useScrollTrigger,
} from '@mui/material';
import { Menu as MenuIcon, Close as CloseIcon, Phone as PhoneIcon } from '@mui/icons-material';
import { animate } from 'animejs';
import logo from '../assets/image.png';

const Header = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();
    const headerRef = useRef(null);

    const trigger = useScrollTrigger({
        disableHysteresis: true,
        threshold: 50,
    });

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Fleet', path: '/fleet' },
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/contact' },
    ];

    useEffect(() => {
        // Animate header on mount
        if (headerRef.current) {
            animate(headerRef.current, {
                opacity: [0, 1],
                translateY: [-20, 0],
                duration: 800,
                easing: 'easeOutCubic',
            });
        }
    }, []);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    return (
        <>
            <AppBar
                ref={headerRef}
                position="fixed"
                elevation={trigger ? 4 : 0}
                sx={{
                    background: trigger
                        ? 'rgba(10, 10, 10, 0.95)'
                        : 'transparent',
                    backdropFilter: trigger ? 'blur(20px)' : 'none',
                    borderBottom: trigger ? '1px solid rgba(212, 175, 55, 0.1)' : 'none',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
            >
                <Container maxWidth="xl">
                    <Toolbar
                        disableGutters
                        sx={{
                            height: { xs: 70, md: 80 },
                            justifyContent: 'space-between',
                        }}
                    >
                        {/* Logo */}
                        <Link to="/">
                            <Box
                                component="img"
                                src={logo}
                                alt="Pristine Fleet"
                                sx={{
                                    height: { xs: 40, md: 48 },
                                    transition: 'transform 0.3s ease',
                                    '&:hover': {
                                        transform: 'scale(1.05)',
                                    },
                                }}
                            />
                        </Link>

                        {/* Desktop Navigation */}
                        <Box
                            sx={{
                                display: { xs: 'none', md: 'flex' },
                                alignItems: 'center',
                                gap: 4,
                            }}
                        >
                            {navLinks.map((link) => (
                                <Link key={link.path} to={link.path}>
                                    <Box
                                        sx={{
                                            position: 'relative',
                                            color: location.pathname === link.path ? 'primary.main' : 'text.secondary',
                                            fontWeight: 500,
                                            fontSize: '0.875rem',
                                            letterSpacing: '0.1em',
                                            textTransform: 'uppercase',
                                            transition: 'color 0.3s ease',
                                            '&:hover': {
                                                color: 'primary.main',
                                            },
                                            '&::after': {
                                                content: '""',
                                                position: 'absolute',
                                                bottom: -4,
                                                left: 0,
                                                width: location.pathname === link.path ? '100%' : '0%',
                                                height: 2,
                                                background: 'linear-gradient(90deg, #D4AF37, #B8860B)',
                                                transition: 'width 0.3s ease',
                                            },
                                            '&:hover::after': {
                                                width: '100%',
                                            },
                                        }}
                                    >
                                        {link.name}
                                    </Box>
                                </Link>
                            ))}
                        </Box>

                        {/* CTA & Contact */}
                        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 3 }}>
                            <Box
                                component="a"
                                href="tel:+1234567890"
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    color: 'text.secondary',
                                    fontSize: '0.875rem',
                                    transition: 'color 0.3s ease',
                                    '&:hover': {
                                        color: 'primary.main',
                                    },
                                }}
                            >
                                <PhoneIcon sx={{ fontSize: 18, mr: 1 }} />
                                +1 (234) 567-890
                            </Box>
                            <Button
                                component={Link}
                                to="/contact"
                                variant="contained"
                                color="primary"
                                sx={{
                                    px: 4,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.1em',
                                }}
                            >
                                Book Now
                            </Button>
                        </Box>

                        {/* Mobile Menu Button */}
                        <IconButton
                            color="inherit"
                            aria-label="open drawer"
                            edge="start"
                            onClick={handleDrawerToggle}
                            sx={{ display: { md: 'none' } }}
                        >
                            <MenuIcon />
                        </IconButton>
                    </Toolbar>
                </Container>
            </AppBar>

            {/* Mobile Drawer */}
            <Drawer
                variant="temporary"
                anchor="right"
                open={mobileOpen}
                onClose={handleDrawerToggle}
                ModalProps={{ keepMounted: true }}
                sx={{
                    display: { xs: 'block', md: 'none' },
                    '& .MuiDrawer-paper': {
                        width: '100%',
                        maxWidth: 320,
                        background: '#0A0A0A',
                        borderLeft: '1px solid rgba(212, 175, 55, 0.1)',
                    },
                }}
            >
                <Box sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                        <Box
                            component="img"
                            src={logo}
                            alt="Pristine Fleet"
                            sx={{ height: 40 }}
                        />
                        <IconButton onClick={handleDrawerToggle} sx={{ color: 'text.primary' }}>
                            <CloseIcon />
                        </IconButton>
                    </Box>

                    <List>
                        {navLinks.map((link) => (
                            <ListItem
                                key={link.path}
                                component={Link}
                                to={link.path}
                                onClick={handleDrawerToggle}
                                sx={{
                                    py: 2,
                                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                                    color: location.pathname === link.path ? 'primary.main' : 'text.primary',
                                }}
                            >
                                <ListItemText
                                    primary={link.name}
                                    primaryTypographyProps={{
                                        fontSize: '1.1rem',
                                        fontWeight: 500,
                                        letterSpacing: '0.1em',
                                        textTransform: 'uppercase',
                                    }}
                                />
                            </ListItem>
                        ))}
                    </List>

                    <Button
                        component={Link}
                        to="/contact"
                        onClick={handleDrawerToggle}
                        variant="contained"
                        color="primary"
                        fullWidth
                        sx={{ mt: 4, py: 1.5, textTransform: 'uppercase', letterSpacing: '0.1em' }}
                    >
                        Book Now
                    </Button>
                </Box>
            </Drawer>

            {/* Toolbar spacer */}
            <Toolbar sx={{ height: { xs: 70, md: 80 } }} />
        </>
    );
};

export default Header;

import { createTheme } from '@mui/material/styles';

// Pristine Fleet Luxury Theme
const theme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#D4AF37',
            light: '#E5C76B',
            dark: '#B8860B',
            contrastText: '#0A0A0A',
        },
        secondary: {
            main: '#C0C0C0',
            light: '#D0D0D0',
            dark: '#A0A0A0',
        },
        background: {
            default: '#0A0A0A',
            paper: '#1A1A1A',
        },
        text: {
            primary: '#FFFFFF',
            secondary: '#A0A0A0',
        },
        divider: 'rgba(212, 175, 55, 0.1)',
    },
    typography: {
        fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        h1: {
            fontWeight: 700,
            letterSpacing: '-0.02em',
        },
        h2: {
            fontWeight: 700,
            letterSpacing: '-0.01em',
        },
        h3: {
            fontWeight: 600,
        },
        h4: {
            fontWeight: 600,
        },
        h5: {
            fontWeight: 600,
        },
        h6: {
            fontWeight: 600,
        },
        button: {
            textTransform: 'none',
            fontWeight: 600,
            letterSpacing: '0.05em',
        },
        overline: {
            letterSpacing: '0.2em',
            fontWeight: 500,
        },
    },
    shape: {
        borderRadius: 8,
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 4,
                    padding: '12px 28px',
                    fontSize: '0.875rem',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                },
                containedPrimary: {
                    background: 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)',
                    boxShadow: '0 4px 20px rgba(212, 175, 55, 0.25)',
                    '&:hover': {
                        background: 'linear-gradient(135deg, #E5C76B 0%, #D4AF37 100%)',
                        boxShadow: '0 6px 25px rgba(212, 175, 55, 0.35)',
                        transform: 'translateY(-2px)',
                    },
                },
                outlinedPrimary: {
                    borderWidth: 2,
                    '&:hover': {
                        borderWidth: 2,
                        background: 'rgba(212, 175, 55, 0.08)',
                    },
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    background: 'linear-gradient(180deg, #1A1A1A 0%, #0A0A0A 100%)',
                    border: '1px solid #2A2A2A',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                        borderColor: 'rgba(212, 175, 55, 0.3)',
                        transform: 'translateY(-4px)',
                        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
                    },
                },
            },
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    '& .MuiOutlinedInput-root': {
                        backgroundColor: '#1A1A1A',
                        '& fieldset': {
                            borderColor: '#2A2A2A',
                        },
                        '&:hover fieldset': {
                            borderColor: '#D4AF37',
                        },
                        '&.Mui-focused fieldset': {
                            borderColor: '#D4AF37',
                        },
                    },
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    borderRadius: 20,
                },
                outlinedPrimary: {
                    borderColor: 'rgba(212, 175, 55, 0.3)',
                    backgroundColor: 'rgba(212, 175, 55, 0.08)',
                },
            },
        },
        MuiDivider: {
            styleOverrides: {
                root: {
                    borderColor: 'rgba(212, 175, 55, 0.1)',
                },
            },
        },
    },
});

export default theme;

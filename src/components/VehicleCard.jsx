import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardMedia, Box, Typography, Chip, Button } from '@mui/material';
import { PeopleOutline, SettingsOutlined, LocalGasStationOutlined, SpeedOutlined } from '@mui/icons-material';
import { animate } from 'animejs';

const VehicleCard = ({ vehicle, index = 0 }) => {
    const { id, name, brand, image, pricePerDay, specs, category } = vehicle;
    const cardRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && cardRef.current) {
                        animate(cardRef.current, {
                            opacity: [0, 1],
                            translateY: [50, 0],
                            duration: 700,
                            delay: index * 100,
                            easing: 'easeOutCubic',
                        });
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );

        if (cardRef.current) {
            observer.observe(cardRef.current);
        }

        return () => observer.disconnect();
    }, [index]);

    const specItems = [
        { icon: PeopleOutline, value: `${specs.seats} Seats` },
        { icon: SettingsOutlined, value: specs.transmission },
        { icon: LocalGasStationOutlined, value: specs.fuel },
        { icon: SpeedOutlined, value: specs.power },
    ];

    return (
        <Card
            ref={cardRef}
            sx={{
                opacity: 0,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: 80,
                    height: 80,
                    background: 'linear-gradient(225deg, rgba(212, 175, 55, 0.1) 0%, transparent 50%)',
                    opacity: 0,
                    transition: 'opacity 0.4s ease',
                },
                '&:hover::before': {
                    opacity: 1,
                },
            }}
        >
            {/* Category Badge */}
            <Chip
                label={category}
                color="primary"
                variant="outlined"
                size="small"
                sx={{
                    position: 'absolute',
                    top: 16,
                    left: 16,
                    zIndex: 2,
                    fontSize: '0.7rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                }}
            />

            {/* Image */}
            <Box sx={{ position: 'relative', overflow: 'hidden' }}>
                <CardMedia
                    component="img"
                    height={220}
                    image={image}
                    alt={`${brand} ${name}`}
                    sx={{
                        transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                        '&:hover': {
                            transform: 'scale(1.08)',
                        },
                    }}
                />
                <Box
                    sx={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: 80,
                        background: 'linear-gradient(to top, #0A0A0A, transparent)',
                    }}
                />
            </Box>

            {/* Content */}
            <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 3 }}>
                {/* Title */}
                <Box sx={{ mb: 2 }}>
                    <Typography
                        variant="overline"
                        sx={{ color: 'primary.main', fontSize: '0.7rem' }}
                    >
                        {brand}
                    </Typography>
                    <Typography
                        variant="h5"
                        sx={{
                            fontWeight: 700,
                            transition: 'color 0.3s ease',
                            '&:hover': { color: 'primary.main' },
                        }}
                    >
                        {name}
                    </Typography>
                </Box>

                {/* Specs Grid */}
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gap: 1.5,
                        mb: 3,
                    }}
                >
                    {specItems.map((spec, idx) => (
                        <Box
                            key={idx}
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                color: 'text.secondary',
                                fontSize: '0.85rem',
                            }}
                        >
                            <spec.icon sx={{ fontSize: 18, color: 'primary.main', mr: 1 }} />
                            {spec.value}
                        </Box>
                    ))}
                </Box>

                {/* Price & CTA */}
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        mt: 'auto',
                        pt: 2,
                        borderTop: '1px solid rgba(255,255,255,0.05)',
                    }}
                >
                    <Box>
                        <Typography variant="caption" sx={{ color: 'text.secondary', letterSpacing: '0.1em' }}>
                            FROM
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
                            ${pricePerDay}
                            <Typography component="span" variant="body2" sx={{ color: 'text.secondary', ml: 0.5 }}>
                                /day
                            </Typography>
                        </Typography>
                    </Box>
                    <Button
                        component={Link}
                        to={`/fleet/${id}`}
                        variant="outlined"
                        color="primary"
                        size="small"
                        sx={{
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            px: 2.5,
                        }}
                    >
                        View Details
                    </Button>
                </Box>
            </CardContent>
        </Card>
    );
};

export default VehicleCard;

import { useParams, Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import {
    Box,
    Container,
    Grid,
    Typography,
    Button,
    Chip,
    Card,
} from '@mui/material';
import {
    ArrowBack,
    CheckCircle,
    PeopleOutline,
    LocalGasStationOutlined,
    SpeedOutlined,
    SettingsOutlined,
    BoltOutlined,
    DirectionsCar,
} from '@mui/icons-material';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Thumbs } from 'swiper/modules';
import { animate, createTimeline } from 'animejs';
import { getVehicleById } from '../data/vehicles';
import EnquiryForm from '../components/EnquiryForm';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/thumbs';

const VehicleDetails = () => {
    const { id } = useParams();
    const vehicle = getVehicleById(id);
    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    const detailsRef = useRef(null);

    useEffect(() => {
        if (detailsRef.current) {
            const tl = createTimeline({ easing: 'easeOutCubic' });
            tl.add('.gallery-animate', {
                opacity: [0, 1],
                translateX: [-40, 0],
                duration: 700,
            })
                .add('.details-animate', {
                    opacity: [0, 1],
                    translateX: [40, 0],
                    duration: 700,
                }, '-=500');
        }
    }, []);

    if (!vehicle) {
        return (
            <Box
                sx={{
                    minHeight: '100vh',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: 'background.default',
                }}
            >
                <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h4" sx={{ mb: 3 }}>
                        Vehicle Not Found
                    </Typography>
                    <Button component={Link} to="/fleet" variant="contained" color="primary">
                        Back to Fleet
                    </Button>
                </Box>
            </Box>
        );
    }

    const specIcons = {
        seats: PeopleOutline,
        transmission: SettingsOutlined,
        fuel: LocalGasStationOutlined,
        power: SpeedOutlined,
        engine: DirectionsCar,
        topSpeed: BoltOutlined,
        acceleration: BoltOutlined,
        drivetrain: DirectionsCar,
    };

    return (
        <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }} ref={detailsRef}>
            {/* Back Button */}
            <Container maxWidth="xl" sx={{ py: 3 }}>
                <Button
                    component={Link}
                    to="/fleet"
                    startIcon={<ArrowBack />}
                    sx={{
                        color: 'text.secondary',
                        '&:hover': { color: 'primary.main', bgcolor: 'transparent' },
                    }}
                >
                    Back to Fleet
                </Button>
            </Container>

            <Container maxWidth="xl" sx={{ pb: 12 }}>
                <Grid container spacing={6}>
                    {/* Gallery */}
                    <Grid size={{ xs: 12, lg: 6 }} className="gallery-animate" sx={{ opacity: 0 }}>
                        {/* Main Slider */}
                        <Box sx={{ borderRadius: 2, overflow: 'hidden', mb: 2 }}>
                            <Swiper
                                modules={[Navigation, Pagination, Thumbs]}
                                navigation
                                pagination={{ clickable: true }}
                                thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                                style={{
                                    '--swiper-navigation-color': '#D4AF37',
                                    '--swiper-pagination-color': '#D4AF37',
                                }}
                            >
                                {vehicle.gallery.map((image, index) => (
                                    <SwiperSlide key={index}>
                                        <Box
                                            sx={{
                                                aspectRatio: '16/10',
                                                bgcolor: 'background.paper',
                                            }}
                                        >
                                            <Box
                                                component="img"
                                                src={image}
                                                alt={`${vehicle.name} - View ${index + 1}`}
                                                sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                            />
                                        </Box>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </Box>

                        {/* Thumbnails */}
                        <Swiper
                            modules={[Thumbs]}
                            onSwiper={setThumbsSwiper}
                            slidesPerView={4}
                            spaceBetween={12}
                            watchSlidesProgress
                        >
                            {vehicle.gallery.map((image, index) => (
                                <SwiperSlide key={index}>
                                    <Box
                                        sx={{
                                            aspectRatio: '16/10',
                                            borderRadius: 1,
                                            overflow: 'hidden',
                                            cursor: 'pointer',
                                            opacity: 0.6,
                                            border: '2px solid transparent',
                                            transition: 'all 0.3s ease',
                                            '&:hover': {
                                                opacity: 1,
                                                borderColor: 'rgba(212, 175, 55, 0.5)',
                                            },
                                        }}
                                    >
                                        <Box
                                            component="img"
                                            src={image}
                                            alt={`Thumbnail ${index + 1}`}
                                            sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                    </Box>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </Grid>

                    {/* Details */}
                    <Grid size={{ xs: 12, lg: 6 }} className="details-animate" sx={{ opacity: 0 }}>
                        {/* Category */}
                        <Chip
                            label={vehicle.category}
                            color="primary"
                            variant="outlined"
                            size="small"
                            sx={{ mb: 2, letterSpacing: '0.1em', textTransform: 'uppercase' }}
                        />

                        {/* Title */}
                        <Typography
                            variant="overline"
                            sx={{ color: 'primary.main', display: 'block', mb: 0.5 }}
                        >
                            {vehicle.brand}
                        </Typography>
                        <Typography variant="h3" sx={{ fontWeight: 700, mb: 3 }}>
                            {vehicle.name}
                        </Typography>

                        {/* Price */}
                        <Box sx={{ display: 'flex', alignItems: 'baseline', mb: 4 }}>
                            <Typography
                                variant="h3"
                                sx={{
                                    fontWeight: 700,
                                    background: 'linear-gradient(135deg, #E5C76B 0%, #D4AF37 50%, #B8860B 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                            >
                                ${vehicle.pricePerDay}
                            </Typography>
                            <Typography variant="body1" sx={{ color: 'text.secondary', ml: 1 }}>
                                /day
                            </Typography>
                        </Box>

                        {/* Description */}
                        <Typography
                            variant="body1"
                            sx={{ color: 'text.secondary', lineHeight: 1.9, mb: 5 }}
                        >
                            {vehicle.description}
                        </Typography>

                        {/* Specifications */}
                        <Box sx={{ mb: 5 }}>
                            <Typography
                                variant="overline"
                                sx={{ color: 'text.primary', fontWeight: 600, display: 'block', mb: 2 }}
                            >
                                Specifications
                            </Typography>
                            <Grid container spacing={2}>
                                {Object.entries(vehicle.specs).map(([key, value]) => {
                                    const Icon = specIcons[key] || DirectionsCar;
                                    return (
                                        <Grid size={{ xs: 6 }} key={key}>
                                            <Card
                                                sx={{
                                                    p: 2,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    bgcolor: 'background.paper',
                                                }}
                                            >
                                                <Icon sx={{ color: 'primary.main', mr: 1.5, fontSize: 22 }} />
                                                <Box>
                                                    <Typography
                                                        variant="caption"
                                                        sx={{
                                                            color: 'text.disabled',
                                                            textTransform: 'uppercase',
                                                            letterSpacing: '0.1em',
                                                            display: 'block',
                                                        }}
                                                    >
                                                        {key.replace(/([A-Z])/g, ' $1').trim()}
                                                    </Typography>
                                                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                        {value}
                                                    </Typography>
                                                </Box>
                                            </Card>
                                        </Grid>
                                    );
                                })}
                            </Grid>
                        </Box>

                        {/* Features */}
                        <Box sx={{ mb: 5 }}>
                            <Typography
                                variant="overline"
                                sx={{ color: 'text.primary', fontWeight: 600, display: 'block', mb: 2 }}
                            >
                                Features
                            </Typography>
                            <Grid container spacing={1.5}>
                                {vehicle.features.map((feature, index) => (
                                    <Grid size={{ xs: 6 }} key={index}>
                                        <Box
                                            sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                color: 'text.secondary',
                                            }}
                                        >
                                            <CheckCircle sx={{ color: 'primary.main', fontSize: 18, mr: 1 }} />
                                            <Typography variant="body2">{feature}</Typography>
                                        </Box>
                                    </Grid>
                                ))}
                            </Grid>
                        </Box>

                        {/* CTA */}
                        <Box sx={{ display: 'flex', gap: 2 }}>
                            <Button
                                component={Link}
                                to="/contact"
                                variant="contained"
                                color="primary"
                                size="large"
                                sx={{
                                    flex: 1,
                                    py: 1.5,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.1em',
                                }}
                            >
                                Book This Vehicle
                            </Button>
                            <Button
                                component="a"
                                href="tel:+1234567890"
                                variant="outlined"
                                color="primary"
                                size="large"
                                sx={{
                                    py: 1.5,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.1em',
                                }}
                            >
                                Call Us
                            </Button>
                        </Box>
                    </Grid>
                </Grid>

                {/* Enquiry Form Section */}
                <Box sx={{ mt: 16 }}>
                    <Box sx={{ maxWidth: 800, mx: 'auto' }}>
                        <Box sx={{ textAlign: 'center', mb: 6 }}>
                            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
                                Interested in the{' '}
                                <Box
                                    component="span"
                                    sx={{
                                        background: 'linear-gradient(135deg, #E5C76B 0%, #D4AF37 50%, #B8860B 100%)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                    }}
                                >
                                    {vehicle.name}
                                </Box>
                                ?
                            </Typography>
                            <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                                Fill out the form below and our team will get back to you within 24 hours.
                            </Typography>
                        </Box>
                        <Card sx={{ p: { xs: 3, md: 5 } }}>
                            <EnquiryForm vehicleName={`${vehicle.brand} ${vehicle.name}`} />
                        </Card>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default VehicleDetails;

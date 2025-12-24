import { useState, useEffect, useRef } from 'react';
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    Slider,
    ToggleButtonGroup,
    ToggleButton,
    Chip,
} from '@mui/material';
import { GridView as GridIcon, ViewList as ListIcon, FilterList as FilterIcon } from '@mui/icons-material';
import { animate } from 'animejs';
import VehicleCard from '../components/VehicleCard';
import { vehicles, categories } from '../data/vehicles';

const Fleet = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [viewMode, setViewMode] = useState('grid');
    const [priceRange, setPriceRange] = useState([0, 1000]);
    const headerRef = useRef(null);

    useEffect(() => {
        if (headerRef.current) {
            animate(headerRef.current, {
                opacity: [0, 1],
                translateY: [30, 0],
                duration: 700,
                easing: 'easeOutCubic',
            });
        }
    }, []);

    const filteredVehicles = vehicles.filter(vehicle => {
        const categoryMatch = activeCategory === 'All' || vehicle.category === activeCategory;
        const priceMatch = vehicle.pricePerDay >= priceRange[0] && vehicle.pricePerDay <= priceRange[1];
        return categoryMatch && priceMatch;
    });

    return (
        <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
            {/* Header */}
            <Box
                ref={headerRef}
                sx={{
                    py: { xs: 6, md: 8 },
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                    opacity: 0,
                }}
            >
                <Container maxWidth="xl">
                    <Typography
                        variant="h2"
                        sx={{ fontWeight: 700, mb: 2 }}
                    >
                        Our{' '}
                        <Box
                            component="span"
                            sx={{
                                background: 'linear-gradient(135deg, #E5C76B 0%, #D4AF37 50%, #B8860B 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                            }}
                        >
                            Fleet
                        </Box>
                    </Typography>
                    <Typography
                        variant="body1"
                        sx={{ color: 'text.secondary', maxWidth: 600, lineHeight: 1.8 }}
                    >
                        Discover our exclusive collection of premium vehicles. Each car is meticulously
                        maintained and ready to deliver an unforgettable driving experience.
                    </Typography>
                </Container>
            </Box>

            <Container maxWidth="xl" sx={{ py: 6 }}>
                <Grid container spacing={4}>
                    {/* Sidebar Filters */}
                    <Grid size={{ xs: 12, lg: 3 }}>
                        <Card
                            sx={{
                                position: { lg: 'sticky' },
                                top: { lg: 100 },
                                p: 3,
                            }}
                        >
                            <CardContent sx={{ p: 0 }}>
                                {/* Filter Header */}
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                                    <FilterIcon sx={{ color: 'primary.main', mr: 1.5 }} />
                                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                        Filters
                                    </Typography>
                                </Box>

                                {/* Category Filter */}
                                <Box sx={{ mb: 5 }}>
                                    <Typography
                                        variant="overline"
                                        sx={{ color: 'text.secondary', display: 'block', mb: 2 }}
                                    >
                                        Category
                                    </Typography>
                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                        {categories.map((category) => (
                                            <Chip
                                                key={category}
                                                label={category}
                                                onClick={() => setActiveCategory(category)}
                                                variant={activeCategory === category ? 'filled' : 'outlined'}
                                                color="primary"
                                                sx={{
                                                    justifyContent: 'flex-start',
                                                    height: 40,
                                                    fontSize: '0.875rem',
                                                    transition: 'all 0.2s ease',
                                                }}
                                            />
                                        ))}
                                    </Box>
                                </Box>

                                {/* Price Range */}
                                <Box sx={{ mb: 5 }}>
                                    <Typography
                                        variant="overline"
                                        sx={{ color: 'text.secondary', display: 'block', mb: 2 }}
                                    >
                                        Price Range (per day)
                                    </Typography>
                                    <Slider
                                        value={priceRange[1]}
                                        onChange={(_, value) => setPriceRange([0, value])}
                                        min={0}
                                        max={1000}
                                        valueLabelDisplay="auto"
                                        valueLabelFormat={(value) => `$${value}`}
                                        sx={{
                                            color: 'primary.main',
                                            '& .MuiSlider-thumb': {
                                                '&:hover, &.Mui-focusVisible': {
                                                    boxShadow: '0 0 0 8px rgba(212, 175, 55, 0.16)',
                                                },
                                            },
                                        }}
                                    />
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                            $0
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600 }}>
                                            ${priceRange[1]}
                                        </Typography>
                                    </Box>
                                </Box>

                                {/* View Mode */}
                                <Box>
                                    <Typography
                                        variant="overline"
                                        sx={{ color: 'text.secondary', display: 'block', mb: 2 }}
                                    >
                                        View
                                    </Typography>
                                    <ToggleButtonGroup
                                        value={viewMode}
                                        exclusive
                                        onChange={(_, value) => value && setViewMode(value)}
                                        fullWidth
                                        sx={{
                                            '& .MuiToggleButton-root': {
                                                color: 'text.secondary',
                                                borderColor: 'divider',
                                                '&.Mui-selected': {
                                                    color: 'primary.main',
                                                    bgcolor: 'rgba(212, 175, 55, 0.08)',
                                                    borderColor: 'primary.main',
                                                },
                                            },
                                        }}
                                    >
                                        <ToggleButton value="grid">
                                            <GridIcon />
                                        </ToggleButton>
                                        <ToggleButton value="list">
                                            <ListIcon />
                                        </ToggleButton>
                                    </ToggleButtonGroup>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* Vehicle Grid */}
                    <Grid size={{ xs: 12, lg: 9 }}>
                        {/* Results Count */}
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4 }}>
                            <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                                Showing{' '}
                                <Box component="span" sx={{ color: 'text.primary', fontWeight: 600 }}>
                                    {filteredVehicles.length}
                                </Box>{' '}
                                vehicles
                            </Typography>
                        </Box>

                        {/* Grid */}
                        <Grid container spacing={3}>
                            {filteredVehicles.map((vehicle, index) => (
                                <Grid
                                    size={{
                                        xs: 12,
                                        sm: viewMode === 'grid' ? 6 : 12,
                                        md: viewMode === 'grid' ? 6 : 12,
                                        lg: viewMode === 'grid' ? 4 : 12,
                                    }}
                                    key={vehicle.id}
                                >
                                    <VehicleCard vehicle={vehicle} index={index} />
                                </Grid>
                            ))}
                        </Grid>

                        {/* No Results */}
                        {filteredVehicles.length === 0 && (
                            <Box sx={{ textAlign: 'center', py: 10 }}>
                                <Typography variant="h6" sx={{ color: 'text.secondary', mb: 2 }}>
                                    No vehicles match your criteria.
                                </Typography>
                                <Chip
                                    label="Reset Filters"
                                    onClick={() => {
                                        setActiveCategory('All');
                                        setPriceRange([0, 1000]);
                                    }}
                                    color="primary"
                                    sx={{ cursor: 'pointer' }}
                                />
                            </Box>
                        )}
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default Fleet;

import { useForm, Controller } from 'react-hook-form';
import { useState, useRef, useEffect } from 'react';
import {
    Box,
    TextField,
    Button,
    MenuItem,
    Typography,
    Grid,
} from '@mui/material';
import { Send as SendIcon, CheckCircle as CheckIcon } from '@mui/icons-material';
import { animate, stagger } from 'animejs';

const EnquiryForm = ({ vehicleName = null, compact = false }) => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const formRef = useRef(null);
    const successRef = useRef(null);

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: {
            name: '',
            email: '',
            phone: '',
            duration: '',
            pickupDate: '',
            message: '',
        },
    });

    useEffect(() => {
        if (formRef.current) {
            const fields = formRef.current.querySelectorAll('.form-field');
            animate(fields, {
                opacity: [0, 1],
                translateY: [20, 0],
                delay: stagger(50),
                duration: 500,
                easing: 'easeOutCubic',
            });
        }
    }, []);

    useEffect(() => {
        if (isSubmitted && successRef.current) {
            animate(successRef.current, {
                opacity: [0, 1],
                scale: [0.9, 1],
                duration: 500,
                easing: 'easeOutCubic',
            });
        }
    }, [isSubmitted]);

    const onSubmit = (data) => {
        console.log('Form submitted:', data);
        setIsSubmitted(true);
        setTimeout(() => {
            setIsSubmitted(false);
            reset();
        }, 4000);
    };

    const durations = [
        { value: '1-3', label: '1-3 Days' },
        { value: '4-7', label: '4-7 Days' },
        { value: '1-2-weeks', label: '1-2 Weeks' },
        { value: 'month+', label: '1 Month+' },
    ];

    if (isSubmitted) {
        return (
            <Box
                ref={successRef}
                sx={{
                    textAlign: 'center',
                    py: 8,
                    opacity: 0,
                }}
            >
                <CheckIcon sx={{ fontSize: 72, color: 'primary.main', mb: 3 }} />
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
                    Thank You!
                </Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                    We've received your enquiry and will contact you shortly.
                </Typography>
            </Box>
        );
    }

    return (
        <Box
            ref={formRef}
            component="form"
            onSubmit={handleSubmit(onSubmit)}
            sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}
        >
            {vehicleName && (
                <Box className="form-field" sx={{ pb: 2, borderBottom: '1px solid', borderColor: 'divider', opacity: 0 }}>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mb: 0.5 }}>
                        Enquiring about
                    </Typography>
                    <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 600 }}>
                        {vehicleName}
                    </Typography>
                </Box>
            )}

            <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: compact ? 12 : 6 }} className="form-field" sx={{ opacity: 0 }}>
                    <Controller
                        name="name"
                        control={control}
                        rules={{ required: 'Name is required' }}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Full Name"
                                placeholder="John Doe"
                                fullWidth
                                error={!!errors.name}
                                helperText={errors.name?.message}
                                InputLabelProps={{ sx: { color: 'text.secondary' } }}
                            />
                        )}
                    />
                </Grid>

                <Grid size={{ xs: 12, md: compact ? 12 : 6 }} className="form-field" sx={{ opacity: 0 }}>
                    <Controller
                        name="email"
                        control={control}
                        rules={{
                            required: 'Email is required',
                            pattern: {
                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: 'Invalid email address',
                            },
                        }}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Email Address"
                                placeholder="john@example.com"
                                type="email"
                                fullWidth
                                error={!!errors.email}
                                helperText={errors.email?.message}
                                InputLabelProps={{ sx: { color: 'text.secondary' } }}
                            />
                        )}
                    />
                </Grid>

                <Grid size={{ xs: 12, md: compact ? 12 : 6 }} className="form-field" sx={{ opacity: 0 }}>
                    <Controller
                        name="phone"
                        control={control}
                        rules={{ required: 'Phone number is required' }}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Phone Number"
                                placeholder="+1 (234) 567-890"
                                type="tel"
                                fullWidth
                                error={!!errors.phone}
                                helperText={errors.phone?.message}
                                InputLabelProps={{ sx: { color: 'text.secondary' } }}
                            />
                        )}
                    />
                </Grid>

                <Grid size={{ xs: 12, md: compact ? 12 : 6 }} className="form-field" sx={{ opacity: 0 }}>
                    <Controller
                        name="duration"
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Rental Duration"
                                select
                                fullWidth
                                InputLabelProps={{ sx: { color: 'text.secondary' } }}
                            >
                                <MenuItem value="">Select duration</MenuItem>
                                {durations.map((option) => (
                                    <MenuItem key={option.value} value={option.value}>
                                        {option.label}
                                    </MenuItem>
                                ))}
                            </TextField>
                        )}
                    />
                </Grid>

                <Grid size={{ xs: 12 }} className="form-field" sx={{ opacity: 0 }}>
                    <Controller
                        name="pickupDate"
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Preferred Pickup Date"
                                type="date"
                                fullWidth
                                InputLabelProps={{ shrink: true, sx: { color: 'text.secondary' } }}
                            />
                        )}
                    />
                </Grid>

                <Grid size={{ xs: 12 }} className="form-field" sx={{ opacity: 0 }}>
                    <Controller
                        name="message"
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Additional Message"
                                placeholder="Tell us about your requirements..."
                                multiline
                                rows={4}
                                fullWidth
                                InputLabelProps={{ sx: { color: 'text.secondary' } }}
                            />
                        )}
                    />
                </Grid>
            </Grid>

            <Box className="form-field" sx={{ opacity: 0 }}>
                <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    size="large"
                    fullWidth
                    startIcon={<SendIcon />}
                    sx={{
                        py: 1.5,
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                    }}
                >
                    Submit Enquiry
                </Button>
            </Box>

            <Typography
                variant="caption"
                sx={{ color: 'text.secondary', textAlign: 'center' }}
                className="form-field"
            >
                By submitting this form, you agree to our privacy policy and terms of service.
            </Typography>
        </Box>
    );
};

export default EnquiryForm;

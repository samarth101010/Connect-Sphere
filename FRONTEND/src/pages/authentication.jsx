import React, { useState, useContext } from 'react';
import {
    Box,
    Button,
    TextField,
    Typography,
    InputAdornment,
    IconButton,
    Alert,
    Snackbar,
    CircularProgress,
    Fade,
    Slide
} from '@mui/material';
import {
    Visibility,
    VisibilityOff,
    Person,
    Lock,
    Email,
    CheckCircle
} from '@mui/icons-material';
import { AuthContext } from '../contexts/AuthContext';
import '../styles/authentication.css';

export default function Authentication() {
    const [formState, setFormState] = useState('login'); // 'login' or 'register'
    const [formData, setFormData] = useState({
        name: '',
        username: '',
        password: '',
        confirmPassword: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

    const { handleRegister, handleLogin } = useContext(AuthContext);

    // Form validation
    const validateForm = () => {
        const newErrors = {};

        if (formState === 'register' && !formData.name.trim()) {
            newErrors.name = 'Full name is required';
        }

        if (!formData.username.trim()) {
            newErrors.username = 'Username is required';
        } else if (formData.username.length < 3) {
            newErrors.username = 'Username must be at least 3 characters';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        if (formState === 'register') {
            if (!formData.confirmPassword) {
                newErrors.confirmPassword = 'Please confirm your password';
            } else if (formData.password !== formData.confirmPassword) {
                newErrors.confirmPassword = 'Passwords do not match';
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleInputChange = (field) => (e) => {
        setFormData({ ...formData, [field]: e.target.value });
        // Clear error for this field when user starts typing
        if (errors[field]) {
            setErrors({ ...errors, [field]: '' });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        setLoading(true);

        try {
            if (formState === 'login') {
                await handleLogin(formData.username, formData.password);
                setSnackbar({
                    open: true,
                    message: 'Login successful! Redirecting...',
                    severity: 'success'
                });
            } else {
                const result = await handleRegister(formData.name, formData.username, formData.password);
                setSnackbar({
                    open: true,
                    message: result || 'Registration successful! Please login.',
                    severity: 'success'
                });
                // Switch to login after successful registration
                setTimeout(() => {
                    setFormState('login');
                    setFormData({ name: '', username: '', password: '', confirmPassword: '' });
                }, 1500);
            }
        } catch (err) {
            const errorMessage = err.response?.data?.message || 'An error occurred. Please try again.';
            setSnackbar({
                open: true,
                message: errorMessage,
                severity: 'error'
            });
        } finally {
            setLoading(false);
        }
    };

    const switchForm = (newState) => {
        setFormState(newState);
        setFormData({ name: '', username: '', password: '', confirmPassword: '' });
        setErrors({});
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSubmit(e);
        }
    };

    return (
        <div className="auth-container">
            {/* Animated Background */}
            <div className="auth-background">
                <div className="gradient-orb orb-1"></div>
                <div className="gradient-orb orb-2"></div>
                <div className="gradient-orb orb-3"></div>
            </div>

            {/* Left Side - Branding */}
            <div className="auth-branding">
                <Fade in timeout={800}>
                    <div className="branding-content">
                        <div className="logo-container">
                            <div className="logo-circle">
                                <span className="logo-text">CS</span>
                            </div>
                        </div>
                        <Typography variant="h2" className="brand-title">
                            ConnectSphere
                        </Typography>
                        <Typography variant="h6" className="brand-subtitle">
                            Connect Seamlessly, Collaborate Effortlessly
                        </Typography>
                        <div className="feature-list">
                            <div className="feature-item">
                                <CheckCircle className="feature-icon" />
                                <span>HD Video & Audio Calls</span>
                            </div>
                            <div className="feature-item">
                                <CheckCircle className="feature-icon" />
                                <span>Screen Sharing & Chat</span>
                            </div>
                            <div className="feature-item">
                                <CheckCircle className="feature-icon" />
                                <span>Secure & Private</span>
                            </div>
                        </div>
                    </div>
                </Fade>
            </div>

            {/* Right Side - Form */}
            <div className="auth-form-container">
                <Slide direction="left" in timeout={600}>
                    <Box className="auth-form-box">
                        {/* Form Toggle */}
                        <div className="form-toggle">
                            <button
                                className={`toggle-btn ${formState === 'login' ? 'active' : ''}`}
                                onClick={() => switchForm('login')}
                            >
                                Sign In
                            </button>
                            <button
                                className={`toggle-btn ${formState === 'register' ? 'active' : ''}`}
                                onClick={() => switchForm('register')}
                            >
                                Sign Up
                            </button>
                            <div className={`toggle-slider ${formState === 'register' ? 'right' : ''}`}></div>
                        </div>

                        {/* Form Title */}
                        <Typography variant="h4" className="form-title">
                            {formState === 'login' ? 'Welcome Back!' : 'Create Account'}
                        </Typography>
                        <Typography variant="body2" className="form-subtitle">
                            {formState === 'login'
                                ? 'Sign in to continue to ConnectSphere'
                                : 'Sign up to get started with ConnectSphere'}
                        </Typography>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="auth-form">
                            {formState === 'register' && (
                                <Fade in timeout={300}>
                                    <TextField
                                        fullWidth
                                        label="Full Name"
                                        value={formData.name}
                                        onChange={handleInputChange('name')}
                                        onKeyPress={handleKeyPress}
                                        error={!!errors.name}
                                        helperText={errors.name}
                                        InputProps={{
                                            startAdornment: (
                                                <InputAdornment position="start">
                                                    <Person className="input-icon" />
                                                </InputAdornment>
                                            ),
                                        }}
                                        className="form-input"
                                    />
                                </Fade>
                            )}

                            <TextField
                                fullWidth
                                label="Username"
                                value={formData.username}
                                onChange={handleInputChange('username')}
                                onKeyPress={handleKeyPress}
                                error={!!errors.username}
                                helperText={errors.username}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Email className="input-icon" />
                                        </InputAdornment>
                                    ),
                                }}
                                className="form-input"
                            />

                            <TextField
                                fullWidth
                                label="Password"
                                type={showPassword ? 'text' : 'password'}
                                value={formData.password}
                                onChange={handleInputChange('password')}
                                onKeyPress={handleKeyPress}
                                error={!!errors.password}
                                helperText={errors.password}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Lock className="input-icon" />
                                        </InputAdornment>
                                    ),
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                onClick={() => setShowPassword(!showPassword)}
                                                edge="end"
                                            >
                                                {showPassword ? <VisibilityOff /> : <Visibility />}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                                className="form-input"
                            />

                            {formState === 'register' && (
                                <Fade in timeout={300}>
                                    <TextField
                                        fullWidth
                                        label="Confirm Password"
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        value={formData.confirmPassword}
                                        onChange={handleInputChange('confirmPassword')}
                                        onKeyPress={handleKeyPress}
                                        error={!!errors.confirmPassword}
                                        helperText={errors.confirmPassword}
                                        InputProps={{
                                            startAdornment: (
                                                <InputAdornment position="start">
                                                    <Lock className="input-icon" />
                                                </InputAdornment>
                                            ),
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <IconButton
                                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                        edge="end"
                                                    >
                                                        {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                                                    </IconButton>
                                                </InputAdornment>
                                            ),
                                        }}
                                        className="form-input"
                                    />
                                </Fade>
                            )}

                            {formState === 'login' && (
                                <div className="forgot-password">
                                    <Typography variant="body2" className="forgot-link">
                                        Forgot password?
                                    </Typography>
                                </div>
                            )}

                            <Button
                                type="submit"
                                fullWidth
                                variant="contained"
                                disabled={loading}
                                className="submit-button"
                            >
                                {loading ? (
                                    <CircularProgress size={24} color="inherit" />
                                ) : formState === 'login' ? (
                                    'Sign In'
                                ) : (
                                    'Create Account'
                                )}
                            </Button>
                        </form>

                        {/* Additional Info */}
                        <Typography variant="body2" className="form-footer">
                            {formState === 'login' ? (
                                <>
                                    Don't have an account?{' '}
                                    <span className="link-text" onClick={() => switchForm('register')}>
                                        Sign up now
                                    </span>
                                </>
                            ) : (
                                <>
                                    Already have an account?{' '}
                                    <span className="link-text" onClick={() => switchForm('login')}>
                                        Sign in
                                    </span>
                                </>
                            )}
                        </Typography>
                    </Box>
                </Slide>
            </div>

            {/* Snackbar for notifications */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={4000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
                <Alert
                    onClose={() => setSnackbar({ ...snackbar, open: false })}
                    severity={snackbar.severity}
                    variant="filled"
                    sx={{ width: '100%' }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </div>
    );
}

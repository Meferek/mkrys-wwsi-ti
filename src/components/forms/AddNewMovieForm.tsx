'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { TextField, Button, Box, Alert, CircularProgress } from '@mui/material';
import { fetchDataPOST } from '@/lib/fetch/fetchDataPOST';
import { useSWRConfig } from 'swr';

interface MovieFormData {
    title: string;
    year: number;
}

const AddNewMovieForm = () => {

    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const { mutate } = useSWRConfig();

    const { register, handleSubmit, formState: { errors }, reset } = useForm<MovieFormData>();

    const onSubmit = async (data: MovieFormData) => {

        setLoading(true);
        setSuccessMessage('');
        setErrorMessage('');

        try {
            const response = await fetchDataPOST('/api/lab4/movies', data as unknown as Record<string, unknown>);

            if (response.status === 201) {
                setSuccessMessage('Film został dodany pomyślnie!');
                reset();
                mutate((key) => typeof key === 'string' && key.startsWith('/api/lab4/movies'));
            } else {
                setErrorMessage(response.error || 'Wystąpił błąd podczas dodawania filmu');
            }
        } catch (error) {
            console.error('Błąd:', error);
            setErrorMessage('Wystąpił błąd podczas dodawania filmu');
        } finally {
            setLoading(false);
        }

    };

    return (

        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
            {successMessage && <Alert severity="success" sx={{ mb: 2 }}>{successMessage}</Alert>}
            {errorMessage && <Alert severity="error" sx={{ mb: 2 }}>{errorMessage}</Alert>}

            <TextField
                label="Tytuł filmu *"
                fullWidth
                margin="normal"
                {...register('title', { required: 'Tytuł jest wymagany' })}
                error={!!errors.title}
                helperText={errors.title?.message}
                size='small'
            />

            <TextField
                label="Rok produkcji *"
                fullWidth
                margin="normal"
                type="number"
                {...register('year', { 
                    required: 'Rok jest wymagany',
                    min: { value: 1800, message: 'Rok musi być większy niż 1800' },
                    max: { value: new Date().getFullYear() + 5, message: 'Rok nie może być zbyt daleko w przyszłości' }
                })}
                error={!!errors.year}
                helperText={errors.year?.message}
                size='small'
            />

            <Button 
                type="submit" 
                variant="contained" 
                color="primary" 
                fullWidth 
                disabled={loading}
                sx={{ mt: 2 }}
            >
                {loading ? <CircularProgress size={24} /> : 'Dodaj film'}
            </Button>
        </Box>
        
    );
};

export default AddNewMovieForm;

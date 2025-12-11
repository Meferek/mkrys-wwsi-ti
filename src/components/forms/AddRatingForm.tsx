'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { TextField, Button, Box, Alert, CircularProgress, MenuItem } from '@mui/material';
import { fetchDataPOST } from '@/lib/fetch/fetchDataPOST';
import { useSWRConfig } from 'swr';

interface RatingFormData {
    movie_id: string;
    score: number;
}

interface AddRatingFormProps {
    movieId: string;
    movieTitle: string;
}

const AddRatingForm = ({ movieId, movieTitle }: AddRatingFormProps) => {

    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const { mutate } = useSWRConfig();

    const { register, handleSubmit, formState: { errors }, reset } = useForm<RatingFormData>({
        defaultValues: {
            movie_id: movieId,
            score: 5
        }
    });

    const onSubmit = async (data: RatingFormData) => {
        setLoading(true);
        setSuccessMessage('');
        setErrorMessage('');

        try {
            const response = await fetchDataPOST('/api/lab4/ratings', data as unknown as Record<string, unknown>);

            if (response.status === 201) {
                setSuccessMessage('Ocena została dodana pomyślnie!');
                reset({ movie_id: movieId, score: 5 });
                mutate((key) => typeof key === 'string' && key.startsWith('/api/lab4/movies'));
            } else {
                setErrorMessage(response.error || 'Wystąpił błąd podczas dodawania oceny');
            }
        } catch (error) {
            console.error('Błąd:', error);
            setErrorMessage('Wystąpił błąd podczas dodawania oceny');
        } finally {
            setLoading(false);
        }
    };

    return (

        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
            {successMessage && <Alert severity="success" sx={{ mb: 2 }}>{successMessage}</Alert>}
            {errorMessage && <Alert severity="error" sx={{ mb: 2 }}>{errorMessage}</Alert>}

            <TextField
                label="Film"
                fullWidth
                margin="normal"
                value={movieTitle}
                disabled
                size='small'
            />

            <input type="hidden" {...register('movie_id')} value={movieId} />

            <TextField
                label="Ocena (1-5) *"
                fullWidth
                margin="normal"
                select
                {...register('score', { 
                    required: 'Ocena jest wymagana',
                    min: { value: 1, message: 'Minimalna ocena to 1' },
                    max: { value: 5, message: 'Maksymalna ocena to 5' }
                })}
                error={!!errors.score}
                helperText={errors.score?.message}
                size='small'
                defaultValue={5}
            >
                <MenuItem value={1}>1 - Bardzo słaby</MenuItem>
                <MenuItem value={2}>2 - Słaby</MenuItem>
                <MenuItem value={3}>3 - Przeciętny</MenuItem>
                <MenuItem value={4}>4 - Dobry</MenuItem>
                <MenuItem value={5}>5 - Znakomity</MenuItem>
            </TextField>

            <Button 
                type="submit" 
                variant="contained" 
                color="primary" 
                fullWidth 
                disabled={loading}
                sx={{ mt: 2 }}
            >
                {loading ? <CircularProgress size={24} /> : 'Dodaj ocenę'}
            </Button>
        </Box>
        
    );
};

export default AddRatingForm;

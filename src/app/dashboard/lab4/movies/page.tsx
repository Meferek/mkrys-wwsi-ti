'use client';

import Card from "@/components/global/Card";
import Table from "@/components/global/Table";
import { GridColDef } from "@mui/x-data-grid";
import { Button, Dialog, DialogTitle, DialogContent, DialogActions, Rating, TextField, MenuItem } from "@mui/material";
import { useState } from "react";
import StarIcon from '@mui/icons-material/Star';
import AddRatingForm from "@/components/forms/AddRatingForm";

const MoviesPage = () => {
    
    const [openDialog, setOpenDialog] = useState(false);
    const [selectedMovie, setSelectedMovie] = useState<{ id: string; title: string } | null>(null);
    const [yearFilter, setYearFilter] = useState<string>('');

    const handleOpenDialog = (movieId: string, movieTitle: string) => {
        setSelectedMovie({ id: movieId, title: movieTitle });
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
        setSelectedMovie(null);
    };

    const columns: GridColDef[] = [
        { 
            field: 'title', 
            headerName: 'Tytuł filmu', 
            flex: 1, 
            minWidth: 300 
        },
        { 
            field: 'year', 
            headerName: 'Rok', 
            width: 100 
        },
        {
            field: 'avg_score',
            headerName: 'Średnia ocena',
            width: 180,
            renderCell: (params) => (
                <div className="flex items-center gap-2">
                    <Rating 
                        value={params.value || 0} 
                        readOnly 
                        precision={0.1}
                        size="small"
                        emptyIcon={<StarIcon style={{ opacity: 0.3 }} fontSize="inherit" />}
                    />
                    <span className="font-bold">{params.value ? params.value.toFixed(2) : '0.00'}</span>
                </div>
            )
        },
        {
            field: 'votes',
            headerName: 'Liczba głosów',
            width: 150,
            renderCell: (params) => (
                <span>{params.value || 0} głosów</span>
            )
        },
        {
            field: 'actions',
            headerName: 'Akcje',
            width: 150,
            sortable: false,
            filterable: false,
            renderCell: (params) => (
                <Button 
                    variant="outlined" 
                    size="small"
                    onClick={() => handleOpenDialog(params.row.id, params.row.title)}
                >
                    Oceń film
                </Button>
            )
        }
    ];

    return (
        <>
            <Card title="Ranking filmów" subtitle="Lista wszystkich filmów z ocenami">
                <div className="mb-4">
                    <TextField
                        select
                        label="Filtruj po roku"
                        value={yearFilter}
                        onChange={(e) => setYearFilter(e.target.value)}
                        size="small"
                        sx={{ minWidth: 200 }}
                    >
                        <MenuItem value="">Wszystkie lata</MenuItem>
                        <MenuItem value="2024">2024</MenuItem>
                        <MenuItem value="2023">2023</MenuItem>
                        <MenuItem value="2022">2022</MenuItem>
                        <MenuItem value="2021">2021</MenuItem>
                        <MenuItem value="2020">2020</MenuItem>
                        <MenuItem value="2019">2019</MenuItem>
                        <MenuItem value="2018">2018</MenuItem>
                        <MenuItem value="2017">2017</MenuItem>
                        <MenuItem value="2016">2016</MenuItem>
                        <MenuItem value="2015">2015</MenuItem>
                        <MenuItem value="2014">2014</MenuItem>
                    </TextField>
                </div>
            </Card>

            <Table 
                fetchURL={yearFilter ? `/api/lab4/movies?year=${yearFilter}` : "/api/lab4/movies"}
                columns={columns}
            />

            <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
                <DialogTitle>Dodaj ocenę</DialogTitle>
                <DialogContent>
                    {selectedMovie && (
                        <AddRatingForm 
                            movieId={selectedMovie.id}
                            movieTitle={selectedMovie.title}
                        />
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDialog}>Anuluj</Button>
                </DialogActions>
            </Dialog>
        </>
    );
}

export default MoviesPage;

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {

    await prisma.ratings.deleteMany({});
    await prisma.movies.deleteMany({});

    const movies = [
        { title: 'Skazani na Shawshank', year: 1994 },
        { title: 'Ojciec chrzestny', year: 1972 },
        { title: 'Mroczny Rycerz', year: 2008 },
        { title: 'Ojciec chrzestny II', year: 1974 },
        { title: '12 gniewnych ludzi', year: 1957 },
        { title: 'Lista Schindlera', year: 1993 },
        { title: 'Władca Pierścieni: Powrót króla', year: 2003 },
        { title: 'Pulp Fiction', year: 1994 },
        { title: 'Władca Pierścieni: Drużyna Pierścienia', year: 2001 },
        { title: 'Forrest Gump', year: 1994 },
        { title: 'Incepcja', year: 2010 },
        { title: 'Matrix', year: 1999 },
        { title: 'Milczenie owiec', year: 1991 },
        { title: 'Siedem', year: 1995 },
        { title: 'Życie jest piękne', year: 1997 },
        { title: 'Interstellar', year: 2014 },
        { title: 'Parasite', year: 2019 },
        { title: 'Django', year: 2012 },
        { title: 'Gladiator', year: 2000 },
        { title: 'Avengers: Koniec gry', year: 2019 },
    ];

    const createdMovies = [];
    for (const movie of movies) {
        const created = await prisma.movies.create({
            data: movie
        });
        createdMovies.push(created);
    }

    const ratingsData = [];
    
    for (const movie of createdMovies) {

        const numberOfRatings = Math.floor(Math.random() * 16) + 5;
        
        for (let i = 0; i < numberOfRatings; i++) {

            const baseScore = createdMovies.indexOf(movie) < 10 ? 4 : 3; // Pierwsze 10 filmów ma wyższe oceny
            const randomVariation = Math.random() > 0.5 ? 1 : 0;
            const score = Math.min(5, Math.max(1, baseScore + randomVariation));
            
            ratingsData.push({
                movieId: movie.id,
                score: score
            });

        }
    }

    for (const rating of ratingsData) {
        await prisma.ratings.create({
            data: rating
        });
    }

    console.log(`✅ Dodano ${ratingsData.length} ocen`);
    
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });

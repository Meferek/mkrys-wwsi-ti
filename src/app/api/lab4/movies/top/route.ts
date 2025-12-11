import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {

    try {

        const { searchParams } = new URL(request.url);
        const year = searchParams.get("year");
        const limit = searchParams.get("limit") || "5";

        const whereClause = year ? { year: parseInt(year) } : {};
        
        const movies = await prisma.movies.findMany({
            where: whereClause,
            include: {
                ratings: {
                    select: {
                        score: true,
                    }
                }
            }
        });

        const moviesWithStats = movies.map(movie => {
            const votes = movie.ratings.length;
            const avg_score = votes > 0 
                ? parseFloat((movie.ratings.reduce((sum, r) => sum + r.score, 0) / votes).toFixed(2))
                : 0;

            return {
                id: movie.id,
                title: movie.title,
                year: movie.year,
                avg_score,
                votes,
            };
        });

        const topMovies = moviesWithStats
            .sort((a, b) => b.avg_score - a.avg_score)
            .slice(0, parseInt(limit));

        return NextResponse.json(topMovies, { status: 200 });
        
    } catch (error) {

        console.error("Error fetching top movies:", error);
        return NextResponse.json(
            { error: "Failed to fetch top movies" },
            { status: 500 }
        );
        
    }
    
}

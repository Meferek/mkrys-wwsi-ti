import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {

    try {
        
        const { searchParams } = new URL(request.url);
        const year = searchParams.get("year");
        const limit = searchParams.get("limit");
        const page = parseInt(searchParams.get("page") || "0");
        const pageSize = parseInt(searchParams.get("pageSize") || "10");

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

        const sortedMovies = moviesWithStats.sort((a, b) => b.avg_score - a.avg_score);

        let result = limit ? sortedMovies.slice(0, parseInt(limit)) : sortedMovies;

        const totalCount = result.length;
        const startIndex = page * pageSize;
        const endIndex = startIndex + pageSize;
        result = result.slice(startIndex, endIndex);

        return NextResponse.json({ 
            data: result, 
            totalCount 
        }, { status: 200 });

    } catch (error) {

        console.error("Error fetching movies:", error);
        return NextResponse.json(
            { error: "Failed to fetch movies" },
            { status: 500 }
        );

    }
}

export async function POST(request: NextRequest) {

    try {

        const body = await request.json();
        const { title, year } = body;

        if (!title || !year) {
            return NextResponse.json(
                { error: "Title and year are required" },
                { status: 400 }
            );
        }

        const yearInt = parseInt(year);
        if (isNaN(yearInt)) {
            return NextResponse.json(
                { error: "Year must be a valid number" },
                { status: 400 }
            );
        }

        const movie = await prisma.movies.create({
            data: {
                title,
                year: yearInt,
            }
        });

        return NextResponse.json(movie, { status: 201 });

    } catch (error) {

        console.error("Error creating movie:", error);
        return NextResponse.json(
            { error: "Failed to create movie" },
            { status: 500 }
        );

    }

}

import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {

    try {

        const body = await request.json();
        const { movie_id, score } = body;

        if (!movie_id || score === undefined) {
            return NextResponse.json(
                { error: "movie_id and score are required" },
                { status: 400 }
            );
        }

        const scoreInt = parseInt(score);
        
        if (isNaN(scoreInt) || scoreInt < 1 || scoreInt > 5) {
            return NextResponse.json(
                { error: "Score must be between 1 and 5" },
                { status: 400 }
            );
        }

        const movie = await prisma.movies.findUnique({
            where: { id: movie_id }
        });

        if (!movie) {
            return NextResponse.json(
                { error: "Movie not found" },
                { status: 404 }
            );
        }

        const rating = await prisma.ratings.create({
            data: {
                movieId: movie_id,
                score: scoreInt,
            }
        });

        return NextResponse.json(rating, { status: 201 });

    } catch (error) {

        console.error("Error creating rating:", error);
        return NextResponse.json(
            { error: "Failed to create rating" },
            { status: 500 }
        );

    }
    
}

import { Button } from "@mui/material";
import ArrowForwardIosOutlinedIcon from '@mui/icons-material/ArrowForwardIosOutlined';
import Link from "next/link";

export default function Page() {
    return (
        <div className="flex flex-col h-screen justify-center items-center gap-2">
            <Link href="/dashboard/lab4/movies">
                <Button className="w-[320px]" variant="outlined" color="primary" endIcon={<ArrowForwardIosOutlinedIcon className="text-xs" />}>
                    Ranking filmów
                </Button>
            </Link>
            <Link href="/dashboard/lab4/add-movie">
                <Button className="w-[320px]" variant="outlined" color="primary" endIcon={<ArrowForwardIosOutlinedIcon className="text-xs" />}>
                    Dodaj nowy film
                </Button>
            </Link>
        </div>
    );
}

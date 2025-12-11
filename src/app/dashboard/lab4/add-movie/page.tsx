import Card from "@/components/global/Card";
import AddNewMovieForm from "@/components/forms/AddNewMovieForm";

export default function Page() {
    return (
        <div className="flex flex-col gap-4">
            <Card>
                <h1 className="text-2xl font-bold text-royal-blue-700 mb-4">Dodaj nowy film</h1>
                <AddNewMovieForm />
            </Card>
        </div>
    );
}

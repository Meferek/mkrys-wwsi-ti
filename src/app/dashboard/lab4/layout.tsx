import NavbarLab4 from "@/components/global/NavbarLab4";
import { TableDataProvider } from "@/contexts/TableDataContext";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "MKRYS - WWSI TI - Lab 4",
    description: "Filmy i oceny - Mateusz Krysiak",
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode; }>) {
    return (
        <TableDataProvider>
            <div className="flex w-screen h-screen bg-royal-blue-50/50 gap-4">
                
                <NavbarLab4 />

                <div className="flex flex-col gap-4 flex-1 my-4 mr-4 rounded-2xl overflow-auto scrollbar-hide">
                    { children }
                </div>

            </div>
        </TableDataProvider>
    );
}

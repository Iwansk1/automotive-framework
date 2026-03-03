"use client";

import { VehicleProvider } from "@automotive/react";
import { vehicles } from "../data/vehicles";

export function Providers({ children }: { children: React.ReactNode }) {
    return <VehicleProvider vehicles={vehicles}>{children}</VehicleProvider>;
}

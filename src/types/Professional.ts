export interface Professional {
    id: number
    name: string
    specialty: string
    city: string
    available: "available" | "unavailable";
    company?: string
}
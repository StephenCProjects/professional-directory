import { Dentist } from "../types/Dentist";

export const dentists: Dentist[] = [
    { id: 1, name: "Marissa Scott", specialty: "General Dentist", city: "Chicago", acceptingPatients: true },
    { id: 2, name: "Cecil Godfrey", specialty: "Orthodontist", city: "Evanston", acceptingPatients: true },
    { id: 3, name: "Megan Adkins", specialty: "Pediatric Dentist (Pedodontist)", city: "Aurora", acceptingPatients: false },
    { id: 4, name: "Raymond Gray", specialty: "Periodontist", city: "Joliet", acceptingPatients: true, company: "Heartland Dental" },
    { id: 5, name: "Anna Oshiro", specialty: "Prosthodontist", city: "Schaumburg", acceptingPatients: true, company: "Heartland Dental" },
    { id: 6, name: "Mihiro Arai", specialty: "Dental Public Health Specialist", city: "Naperville", acceptingPatients: false },
    { id: 7, name: "Bianca Ibañez", specialty: "Oral Pathologist/Radiologist", city: "Oak Park", acceptingPatients: true }
]
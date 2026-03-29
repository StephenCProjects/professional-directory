import React, { useState } from "react";
import ProfessionalList from "./components/ProfessionalList";
import { professionals as professionalData } from "./data/professionals";

function App() {
    const [searchTerm, setSearchTerm] = useState("");

    // Filter professionals by name, specialty, company or city
    const filteredProfessionals = professionalData.filter((professional) => {
        const term = searchTerm.toLocaleLowerCase();

        return (
            professional.name.toLowerCase().includes(term) ||
            professional.specialty.toLowerCase().includes(term) ||
            professional.city.toLowerCase().includes(term) ||
            professional.company?.toLowerCase().includes(term)
        );
    });
    
    return (
        <div className="container">
            <h1>Professional Directory</h1>
            {/* <p>React + Typescript project running successfully.</p> */}

            <input
                type="text"
                placeholder="Search by name, specialty, company or city..."
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
            />

            {/* Professional List */}
            <ProfessionalList professionals={filteredProfessionals} />
        </div>
    );
}

export default App;
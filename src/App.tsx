import React, { useState } from "react";
import DentistList from "./components/DentistList";
import { dentists as dentistData } from "./data/dentists";

function App() {
    const [searchTerm, setSearchTerm] = useState("");
    const [companyName, setCompanyName] = useState("");

    // Filter dentists by name or city
    const filteredDentists = dentistData.filter((dentist) => {
        const matchesSearch =
            dentist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            dentist.city.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesCompany =
            companyName.trim() === "" || dentist.company?.toLowerCase().includes(companyName.toLowerCase());

        return matchesSearch && matchesCompany;
    });
    
    return (
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
            <h1>Dental Practice Directory</h1>
            {/* <p>React + Typescript project running successfully.</p> */}

            <input
                type="text"
                placeholder="Search by name or city..."
                onChange={(e) => setCompanyName(e.target.value)}
                style={{
                    padding: "8px",
                    width: "100%",
                    marginBottom: "20px",
                    fontSize: "16px",
                    borderRadius: "5px",
                    border: "1px solid #ccc"
                }}
            />

            {/* Dentist List */}
            <DentistList dentists={filteredDentists} />
        </div>
    );
}

export default App;
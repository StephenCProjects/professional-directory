import React from "react";
import { Professional } from "../types/Professional";

interface ProfessionalListProps {
    professionals: Professional[];
}

const ProfessionalList: React.FC<ProfessionalListProps> = ({ professionals }) => {
    return (
        <div>
            {professionals.map((professional) => (
                <div
                    key={professional.id}
                    style={{
                        border: "1px solid #ccc",
                        padding: "10px",
                        marginBottom: "10px",
                        borderRadius: "5px"
                    }}
                >
                    <h2>{professional.name}</h2>
                    <p><span className="category">Speciality:</span> {professional.specialty}</p>
                    <p><span className="category">City:</span> {professional.city}</p>
                    <p><span className="category">Company:</span> {professional.company}</p>
                    <p>
                        <span className={`status ${professional.available}`}>
                            {professional.available === "available" 
                                ? "Accepting Clients"
                                : "Not Accepting Clients"}
                        </span>
                    </p>
                </div>
            ))}
        </div>
    );
};

export default ProfessionalList;
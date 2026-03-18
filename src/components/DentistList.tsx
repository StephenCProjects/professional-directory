import React from "react";
import { Dentist } from "../types/Dentist";

interface DentistListProps {
    dentists: Dentist[];
}

const DentistList: React.FC<DentistListProps> = ({ dentists }) => {
    return (
        <div>
            {dentists.map((dentist) => (
                <div
                    key={dentist.id}
                    style={{
                        border: "1px solid #ccc",
                        padding: "10px",
                        marginBottom: "10px",
                        borderRadius: "5px"
                    }}
                >
                    <h2>{dentist.name}</h2>
                    <p>Speciality: {dentist.specialty}</p>
                    <p>City: {dentist.city}</p>
                    <p>
                        {dentist.acceptingPatients ? (
                            <span style={{ color: "green" }}>Accepting Patients</span>
                        ) : (
                            <span style={{ color: "red" }}>Not Accepting Patients</span>
                        )}
                    </p>
                </div>
            ))}
        </div>
    );
};

export default DentistList;
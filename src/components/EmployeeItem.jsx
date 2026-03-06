import React from "react";

const EmployeeItem = ({ employee, onDelete, onEdit }) => {
    return (
        <div className="employee-item">
            <div className="employee-info">
                <h3>
                    {employee.first_name} {employee.last_name}
                </h3>

                <p>
                    <strong>Correo:</strong> {employee.email}
                </p>

                <p>
                    <strong>Puesto:</strong> {employee.position || "No especificado"}
                </p>

                <p>
                    <strong>Salario:</strong>{" "}
                    {employee.salary ? `$${employee.salary}` : "No especificado"}
                </p>

                <p>
                    <strong>ID del país:</strong> {employee.country_id || "No asignado"}
                </p>

                <p>
                    <strong>País:</strong> {employee.country_name || "No asignado"}
                </p>

                <p>
                    <strong>Fecha de contratación:</strong>{" "}
                    {employee.hire_date
                        ? new Date(employee.hire_date).toLocaleDateString()
                        : "No especificada"}
                </p>
            </div>

            <div className="employee-actions">
                <button onClick={onEdit} className="edit-btn">
                    Editar
                </button>
                <button onClick={onDelete} className="delete-btn">
                    Eliminar
                </button>
            </div>
        </div>
    );
};

export default EmployeeItem;
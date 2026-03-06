import React, { useEffect, useState } from "react";
import { createEmployee, updateEmployee } from "../services/api";

const EmployeeForm = ({ employee, onSubmitSuccess, onCancel }) => {
    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        position: "",
        salary: "",
        country_id: "",
        hire_date: "",
    });

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);

    // Si se está editando un empleado, cargar sus datos
    useEffect(() => {
        if (employee) {
            setFormData({
                first_name: employee.first_name || "",
                last_name: employee.last_name || "",
                email: employee.email || "",
                position: employee.position || "",
                salary: employee.salary || "",
                country_id: employee.country_id || "",
                hire_date: employee.hire_date
                    ? employee.hire_date.split("T")[0]
                    : "",
            });
        }
    }, [employee]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
            !formData.first_name.trim() ||
            !formData.last_name.trim() ||
            !formData.email.trim()
        ) {
            setError("Nombre, apellido y correo son obligatorios");
            return;
        }

        setSubmitting(true);
        setError(null);

        try {
            const dataToSend = {
                ...formData,
                salary: formData.salary ? Number(formData.salary) : null,
                country_id: formData.country_id ? Number(formData.country_id) : null,
                hire_date: formData.hire_date || null,
            };

            if (employee) {
                await updateEmployee(employee.id, dataToSend);
            } else {
                await createEmployee(dataToSend);
            }

            // limpiar formulario
            setFormData({
                first_name: "",
                last_name: "",
                email: "",
                position: "",
                salary: "",
                country_id: "",
                hire_date: "",
            });

            if (onSubmitSuccess) onSubmitSuccess();
        } catch (err) {
            console.error(err);
            setError("Error al guardar el empleado");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="employee-form">

            {error && <div className="error">{error}</div>}

            <div className="form-group">
                <label>Nombre*</label>
                <input
                    type="text"
                    name="first_name"
                    value={formData.first_name}
                    onChange={handleChange}
                    disabled={submitting}
                    required
                />
            </div>

            <div className="form-group">
                <label>Apellido*</label>
                <input
                    type="text"
                    name="last_name"
                    value={formData.last_name}
                    onChange={handleChange}
                    disabled={submitting}
                    required
                />
            </div>

            <div className="form-group">
                <label>Email*</label>
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={submitting}
                    required
                />
            </div>

            <div className="form-group">
                <label>Puesto</label>
                <input
                    type="text"
                    name="position"
                    value={formData.position}
                    onChange={handleChange}
                    disabled={submitting}
                />
            </div>

            <div className="form-group">
                <label>Salario</label>
                <input
                    type="number"
                    name="salary"
                    value={formData.salary}
                    onChange={handleChange}
                    disabled={submitting}
                />
            </div>

            <div className="form-group">
                <label>ID País</label>
                <input
                    type="number"
                    name="country_id"
                    value={formData.country_id}
                    onChange={handleChange}
                    disabled={submitting}
                />
            </div>

            <div className="form-group">
                <label>Fecha de contratación</label>
                <input
                    type="date"
                    name="hire_date"
                    value={formData.hire_date}
                    onChange={handleChange}
                    disabled={submitting}
                />
            </div>

            <div className="form-actions">
                <button type="submit" disabled={submitting}>
                    {submitting
                        ? "Guardando..."
                        : employee
                            ? "Actualizar"
                            : "Crear"}
                </button>

                {onCancel && (
                    <button type="button" onClick={onCancel}>
                        Cancelar
                    </button>
                )}
            </div>

        </form>
    );
};

export default EmployeeForm;
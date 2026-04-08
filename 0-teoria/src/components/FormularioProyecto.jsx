import { useState } from "react"

export const FormularioProyecto = ({ onCrear, onCancelar }) => {
    const [nombre, setNombre] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (nombre.trim()) {
            onCrear(nombre.trim());
            setNombre("");
        }
    };

    return (
        <form className="formulario-proyecto" onSubmit={handleSubmit}>
            <input 
                type="text"
                className="input-nombre-proyecto"
                placeholder="Nombre del proyecto (ej: Bufanda Azul)"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                autoFocus
                maxLength={50}
            />
            
            <div className="formulario-botones">
                <button 
                    type="submit"
                    className="btn btn-confirmar"
                    disabled={!nombre.trim()}
                >
                    Crear
                </button>
                <button 
                    type="button"
                    className="btn btn-cancelar"
                    onClick={onCancelar}
                >
                    Cancelar
                </button>
            </div>
        </form>
    );
}

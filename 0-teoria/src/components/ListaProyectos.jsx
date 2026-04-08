import { useState } from "react"
import { FormularioProyecto } from "./FormularioProyecto"

export const ListaProyectos = ({ proyectos, onSelectProject, onCreateProject, onDeleteProject }) => {
    const [mostrarFormulario, setMostrarFormulario] = useState(false);

    const handleCrear = (nombre) => {
        onCreateProject(nombre);
        setMostrarFormulario(false);
    };

    const limpiarTodos = () => {
        if (window.confirm("¿Estás seguro de que quieres eliminar TODOS los proyectos? Esta acción no se puede deshacer.")) {
            localStorage.clear();
            window.location.reload();
        }
    };

    return (
        <div className="lista-proyectos-container">
            <div className="lista-proyectos-card">
                <div className="lista-header">
                    <h1 className="lista-titulo">🧶 Mis Proyectos de Tejido</h1>
                    <button 
                        className="btn-limpiar"
                        onClick={limpiarTodos}
                        title="Limpiar todos los datos"
                    >
                        🗑️
                    </button>
                </div>
                
                {proyectos.length === 0 ? (
                    <div className="sin-proyectos">
                        <p>No tienes proyectos aún</p>
                        <p className="sin-proyectos-subtitulo">¡Crea tu primer proyecto para comenzar!</p>
                    </div>
                ) : (
                    <div className="proyectos-grid">
                        {proyectos.map((proyecto) => (
                            <div key={proyecto.id} className="proyecto-card">
                                <div className="proyecto-header">
                                    <h3 className="proyecto-nombre">{proyecto.nombre}</h3>
                                    <button 
                                        className="btn-eliminar"
                                        onClick={() => onDeleteProject(proyecto.id)}
                                        title="Eliminar proyecto"
                                    >
                                        ✕
                                    </button>
                                </div>
                                
                                <div className="proyecto-stats">
                                    <div className="stat">
                                        <span className="stat-label">Total Vueltas</span>
                                        <span className="stat-valor">{proyecto.totalVueltas}</span>
                                    </div>
                                    <div className="stat">
                                        <span className="stat-label">Racha Máxima</span>
                                        <span className="stat-valor">{proyecto.rachaMaxima}</span>
                                    </div>
                                    <div className="stat">
                                        <span className="stat-label">Sesiones</span>
                                        <span className="stat-valor">{proyecto.sesiones}</span>
                                    </div>
                                </div>

                                <button 
                                    className="btn btn-proyecto"
                                    onClick={() => onSelectProject(proyecto.id)}
                                >
                                    ✏️ Continuar Tejiendo
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                <div className="crear-proyecto-section">
                    {!mostrarFormulario ? (
                        <button 
                            className="btn btn-crear-proyecto"
                            onClick={() => setMostrarFormulario(true)}
                        >
                            + Crear Nuevo Proyecto
                        </button>
                    ) : (
                        <FormularioProyecto 
                            onCrear={handleCrear}
                            onCancelar={() => setMostrarFormulario(false)}
                        />
                    )}
                </div>
            </div>
        </div>
    );
}

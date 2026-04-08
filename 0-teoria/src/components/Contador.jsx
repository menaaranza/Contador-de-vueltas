import { useState, useCallback } from "react"
import { Estadisticas } from "./Estadisticas"

export const Contador = ({ proyecto, onVolver, onActualizarProyecto }) => {
    const [vueltas, setVueltas] = useState(proyecto.vueltasActuales);

    const incrementar = () => setVueltas(vueltas + 1);
    const decrementar = () => {
        if (vueltas > 0) setVueltas(vueltas - 1);
    };
    const reiniciar = () => setVueltas(0);

    const handleGuardarSesion = useCallback(() => {
        const nuevoProyecto = {
            ...proyecto,
            totalVueltas: proyecto.totalVueltas + vueltas,
            rachaMaxima: Math.max(proyecto.rachaMaxima, vueltas),
            sesiones: proyecto.sesiones + 1,
            vueltasActuales: vueltas
        };
        onActualizarProyecto(nuevoProyecto);
    }, [proyecto, vueltas, onActualizarProyecto]);

    return(
        <div className="contador-container">
            <div className="contador-card">
                <div className="contador-header">
                    <h1 className="contador-titulo">{proyecto.nombre}</h1>
                    <button 
                        className="btn-volver"
                        onClick={onVolver}
                        title="Volver a proyectos"
                    >
                        ← Volver
                    </button>
                </div>

                <p className="contador-subtitulo">🧶 Para tu Tejido 🧶</p>
                
                <div className="contador-display">
                    <div className="contador-controles">
                        <button 
                            className="btn-circular btn-circular-menos"
                            onClick={decrementar}
                            disabled={vueltas === 0}
                            title="Retroceder una vuelta"
                        >
                            −
                        </button>
                        
                        <span className="contador-numero">{vueltas}</span>
                        
                        <button 
                            className="btn-circular btn-circular-mas"
                            onClick={incrementar}
                            title="Avanzar una vuelta"
                        >
                            +
                        </button>
                    </div>
                </div>

                <div className="contador-botones-extras">
                    <button 
                        className="btn btn-reiniciar"
                        onClick={reiniciar}
                    >
                        ↻ Reiniciar Sesión
                    </button>
                    <button 
                        className="btn btn-guardar"
                        onClick={handleGuardarSesion}
                        disabled={vueltas === 0}
                    >
                        💾 Guardar Sesión
                    </button>
                </div>

                <Estadisticas proyecto={proyecto} />
            </div>
        </div>
    )
}
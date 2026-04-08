import { useState, useEffect, useCallback } from "react";
import { Contador } from "./components/Contador";
import { ListaProyectos } from "./components/ListaProyectos";
import { SelectorTemas, PALETAS } from "./components/SelectorTemas";

function App(){
  const [proyectos, setProyectos] = useState([]);
  const [proyectoActivo, setProyectoActivo] = useState(null);
  const [temaActual, setTemaActual] = useState("pastel");

  // Cargar proyectos del localStorage
  useEffect(() => {
    const proyectosGuardados = localStorage.getItem("proyectos");
    if (proyectosGuardados) {
      setProyectos(JSON.parse(proyectosGuardados));
    }
    
    const temaGuardado = localStorage.getItem("tema");
    if (temaGuardado) {
      setTemaActual(temaGuardado);
    }
  }, []);

  // Guardar proyectos en localStorage cuando cambian
  useEffect(() => {
    localStorage.setItem("proyectos", JSON.stringify(proyectos));
  }, [proyectos]);

  // Aplicar tema cuando cambia
  useEffect(() => {
    const paleta = PALETAS[temaActual];
    const root = document.documentElement;
    
    Object.entries(paleta.colores).forEach(([clave, valor]) => {
      root.style.setProperty(`--${clave.replace(/([A-Z])/g, '-$1').toLowerCase()}`, valor);
    });
    
    // Aplicar gradiente
    if (paleta.gradiente) {
      root.style.setProperty('--gradient-principal', paleta.gradiente);
    }
    
    localStorage.setItem("tema", temaActual);
  }, [temaActual]);

  const cambiarTema = useCallback((nuevoTema) => {
    setTemaActual(nuevoTema);
  }, []);

  const crearProyecto = useCallback((nombre) => {
    const nuevoProyecto = {
      id: Date.now(),
      nombre: nombre,
      totalVueltas: 0,
      vueltasActuales: 0,
      rachaMaxima: 0,
      sesiones: 0,
      fechaCreacion: new Date().toLocaleDateString()
    };
    setProyectos(prev => [...prev, nuevoProyecto]);
  }, []);

  const eliminarProyecto = useCallback((id) => {
    if (window.confirm("¿Estás seguro de que quieres eliminar este proyecto?")) {
      setProyectos(prev => prev.filter(p => p.id !== id));
      setProyectoActivo(prev => prev?.id === id ? null : prev);
    }
  }, []);

  const seleccionarProyecto = useCallback((id) => {
    const proyecto = proyectos.find(p => p.id === id);
    if (proyecto) {
      setProyectoActivo(proyecto);
    }
  }, [proyectos]);

  const actualizarProyecto = useCallback((proyectoActualizado) => {
    setProyectos(prev => prev.map(p => 
      p.id === proyectoActualizado.id ? proyectoActualizado : p
    ));
    setProyectoActivo(proyectoActualizado);
  }, []);

  const volverAProyectos = useCallback(() => {
    setProyectoActivo(null);
  }, []);

  return(
    <div className="app-main">
      <SelectorTemas temaActual={temaActual} onCambiarTema={cambiarTema} />
      {proyectoActivo ? (
        <Contador 
          proyecto={proyectoActivo}
          onVolver={volverAProyectos}
          onActualizarProyecto={actualizarProyecto}
        />
      ) : (
        <ListaProyectos 
          proyectos={proyectos}
          onSelectProject={seleccionarProyecto}
          onCreateProject={crearProyecto}
          onDeleteProject={eliminarProyecto}
        />
      )}
    </div>
  )
}

export default App;

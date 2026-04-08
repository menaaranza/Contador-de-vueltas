import { IconoPastel, IconoVibrante, IconoNocturno, IconoNatura, IconoRosa, IconoOceano } from './IconosTema';

const PALETAS = {
  pastel: {
    nombre: "Pastel Original",
    emoji: "🟡",
    icono: IconoPastel,
    colores: {
      amarilloPastel: "#FFF5CC",
      cafePastel: "#E8D4C4",
      cafeOscuro: "#D4A574",
      blancoCrema: "#FFFBF0",
      cafeClaro: "#F5E6D3",
      botonesPrimario: "#D4A574",
      botonesSecundario: "#E8D4C4"
    },
    gradiente: "linear-gradient(135deg, #FFF5CC 0%, #E8D4C4 100%)"
  },
  vibrante: {
    nombre: "Vibrante",
    emoji: "🌅",
    icono: IconoVibrante,
    colores: {
      amarilloPastel: "#FFD700",
      cafePastel: "#FF6B35",
      cafeOscuro: "#004E89",
      blancoCrema: "#F7F7F7",
      cafeClaro: "#FFB703",
      botonesPrimario: "#004E89",
      botonesSecundario: "#FF6B35"
    },
    gradiente: "linear-gradient(135deg, #FFD700 0%, #FF6B35 100%)"
  },
  nocturno: {
    nombre: "Nocturno",
    emoji: "🌙",
    icono: IconoNocturno,
    colores: {
      amarilloPastel: "#C4A8D4",
      cafePastel: "#4A4463",
      cafeOscuro: "#5A3E7D",
      blancoCrema: "#2A243A",
      cafeClaro: "#3D3650",
      botonesPrimario: "#9D84B7",
      botonesSecundario: "#7C3AED",
      textoPrimario: "#1A1A1A",
      textoSecundario: "#333333"
    },
    gradiente: "linear-gradient(135deg, #9D84B7 0%, #7C3AED 100%)"
  },
  natura: {
    nombre: "Natura",
    emoji: "🌿",
    icono: IconoNatura,
    colores: {
      amarilloPastel: "#C9956E",
      cafePastel: "#38622A",
      cafeOscuro: "#5A8C4C",
      blancoCrema: "#F5F2ED",
      cafeClaro: "#B8A88E",
      botonesPrimario: "#5A8C4C",
      botonesSecundario: "#38622A"
    },
    gradiente: "linear-gradient(135deg, #5A8C4C 0%, #38622A 100%)"
  },
  rosa: {
    nombre: "Rosas",
    emoji: "🌸",
    icono: IconoRosa,
    colores: {
      amarilloPastel: "#FFC0CB",
      cafePastel: "#FFB6D9",
      cafeOscuro: "#FF69B4",
      blancoCrema: "#FFF0F5",
      cafeClaro: "#FFD1E8",
      botonesPrimario: "#FF69B4",
      botonesSecundario: "#FF1493"
    },
    gradiente: "linear-gradient(135deg, #FFB6D9 0%, #FF69B4 100%)"
  },
  oceano: {
    nombre: "Océano",
    emoji: "🌊",
    icono: IconoOceano,
    colores: {
      amarilloPastel: "#ADD8E6",
      cafePastel: "#87CEEB",
      cafeOscuro: "#0077BE",
      blancoCrema: "#E0F6FF",
      cafeClaro: "#5DADE2",
      botonesPrimario: "#0077BE",
      botonesSecundario: "#00A8E8"
    },
    gradiente: "linear-gradient(135deg, #0077BE 0%, #00A8E8 100%)"
  }
};

export function SelectorTemas({ temaActual, onCambiarTema }) {
  const temas = Object.entries(PALETAS);

  return (
    <div className="selector-temas">
      <div className="selector-header">
        <span className="selector-titulo">🎨</span>
      </div>
      <div className="selector-botones">
        {temas.map(([id, tema]) => {
          const Icono = tema.icono;
          return (
            <button
              key={id}
              className={`btn-tema ${temaActual === id ? 'activo' : ''}`}
              onClick={() => onCambiarTema(id)}
              title={tema.nombre}
              style={{
                backgroundColor: tema.colores.blancoCrema,
                borderColor: tema.colores.cafeOscuro,
                color: tema.colores.cafeOscuro
              }}
            >
              <Icono />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export { PALETAS };

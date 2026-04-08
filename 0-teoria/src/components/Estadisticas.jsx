export const Estadisticas = ({ proyecto }) => {
    const promedio = proyecto.sesiones > 0 
        ? Math.round(proyecto.totalVueltas / proyecto.sesiones) 
        : 0;

    return (
        <div className="estadisticas">
            <h3 className="estadisticas-titulo">📊 Estadísticas</h3>
            
            <div className="estadisticas-grid">
                <div className="stat-card">
                    <span className="stat-icon">🧶</span>
                    <div className="stat-content">
                        <p className="stat-label">Total de Vueltas</p>
                        <p className="stat-numero">{proyecto.totalVueltas}</p>
                    </div>
                </div>
                
                <div className="stat-card">
                    <span className="stat-icon">🔥</span>
                    <div className="stat-content">
                        <p className="stat-label">Racha Máxima</p>
                        <p className="stat-numero">{proyecto.rachaMaxima}</p>
                    </div>
                </div>
                
                <div className="stat-card">
                    <span className="stat-icon">📈</span>
                    <div className="stat-content">
                        <p className="stat-label">Promedio por Sesión</p>
                        <p className="stat-numero">{promedio}</p>
                    </div>
                </div>
                
                <div className="stat-card">
                    <span className="stat-icon">⏱️</span>
                    <div className="stat-content">
                        <p className="stat-label">Total Sesiones</p>
                        <p className="stat-numero">{proyecto.sesiones}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

import { Link } from 'react-router-dom';
import Song from '../Song/song';
import './searchResult.css';

const SearchResults = ({ canciones, agregarALibrary }) => {
  return (
    <section className="resultadosBusqueda">
      <h2>Resultados de Búsqueda</h2>
      {canciones.map((cancion) => (
        <div key={cancion.id} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Link to={`/song/${cancion.id}/${cancion.albumId}`} style={{ textDecoration: 'none', flex: 1 }}>
            <Song cancion={cancion} isLibrary={false} hideButton={true} />
          </Link>
          <button className="btn-add" onClick={() => agregarALibrary(cancion)}>
            Agregar
          </button>
        </div>
      ))}
    </section>
  );
};

export default SearchResults;

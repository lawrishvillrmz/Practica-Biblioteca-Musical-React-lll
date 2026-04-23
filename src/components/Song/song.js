import './song.css'; 

const Song = ({ cancion, onAdd, isLibrary, hideButton }) => {
  const { titulo, artista, album, duracion } = cancion;

  return (
    <section className={`song-card ${isLibrary ? 'in-library' : ''}`}>
      <article className="song-info">
        <h3>{titulo}</h3>
        <p>{artista} • {album} ({duracion})</p>
      </article>
      
      {!isLibrary && !hideButton && (
        <button className="btn-add" onClick={() => onAdd(cancion)}>
          Agregar
        </button>
      )}
    </section>
  );
};

export default Song;
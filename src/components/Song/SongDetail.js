import { useParams, Link } from 'react-router-dom';
import useFetch from '../../hooks/useFetch';

const SongDetail = ({ agregarALibrary }) => {
  const { trackId, albumId } = useParams();

  const { data: albumData, loading: loadingAlbum, error } = useFetch(
    `https://theaudiodb.com/api/v1/json/2/album.php?m=${albumId}`
  );

  const { data: trackData, loading: loadingTracks } = useFetch(
    `https://theaudiodb.com/api/v1/json/2/track.php?m=${albumId}`
  );

  const album = albumData?.album?.[0];
  const cancion = trackData?.track?.find((t) => t.idTrack === trackId);

  if (loadingAlbum || loadingTracks) return <p>Cargando...</p>;
  if (error) return <p>Error al cargar. Intenta nuevamente.</p>;
  if (!cancion) return <p>No se encontró la canción.</p>;

  return (
    <section style={{ padding: '2rem', maxWidth: '600px' }}>
      <Link to="/">Inicio</Link>

      <h2 style={{ marginTop: '1rem' }}>{cancion.strTrack}</h2>

      <p><strong>Artista:</strong> {cancion.strArtist}</p>
      <p><strong>Álbum:</strong> {cancion.strAlbum}</p>

      {cancion.intDuration > 0 && (
        <p>
          <strong>Duración:</strong>{' '}
          {Math.floor(cancion.intDuration / 60000)}:
          {String(Math.floor((cancion.intDuration % 60000) / 1000)).padStart(2, '0')}
        </p>
      )}

      {cancion.intTrackNumber && (
        <p><strong>Número en el álbum:</strong> {cancion.intTrackNumber}</p>
      )}

      {album?.intYearReleased && (
        <p><strong>Año:</strong> {album.intYearReleased}</p>
      )}

      {album?.strGenre && (
        <p><strong>Género:</strong> {album.strGenre}</p>
      )}

      {album?.strAlbumThumb && (
        <img
          src={album.strAlbumThumb}
          alt={album.strAlbum}
          style={{ width: '200px', borderRadius: '8px', marginTop: '1rem', display: 'block' }}
        />
      )}

      <button class="btn-add"
        style={{ marginTop: '1.5rem' }}
        onClick={() => agregarALibrary({
          id: cancion.idTrack,
          albumId: cancion.idAlbum,
          titulo: cancion.strTrack,
          artista: cancion.strArtist,
          album: cancion.strAlbum,
          duracion: cancion.intDuration > 0
            ? `${Math.floor(cancion.intDuration / 60000)}:${String(
                Math.floor((cancion.intDuration % 60000) / 1000)
              ).padStart(2, '0')}`
            : '—',
        })}
      >
        + Agregar a favoritos
      </button>
    </section>
  );
};

export default SongDetail;
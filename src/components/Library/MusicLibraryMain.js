import { useState, useEffect } from 'react';
import SearchResults from '../SearchResults/searchresult';
import Song from '../Song/song';
import useFetch from '../../hooks/useFetch';
import './MusicLibraryMain.css';

function MusicLibraryMain({ url, biblioteca, agregarALibrary }) {
  const [trackUrl, setTrackUrl] = useState('');

  const { data, loading, error } = useFetch(url);
  const { data: trackData, loading: loadingTracks } = useFetch(trackUrl);

  useEffect(() => {
    if (data?.album && data.album.length > 0) {
      const primerAlbum = data.album[0];
      setTrackUrl(
        `https://theaudiodb.com/api/v1/json/2/track.php?m=${primerAlbum.idAlbum}`
      );
    }
  }, [data]);

  const canciones = trackData?.track
    ? trackData.track.map((track) => ({
        id: track.idTrack,
        albumId: track.idAlbum,
        titulo: track.strTrack,
        artista: track.strArtist,
        album: track.strAlbum,
        duracion: track.intDuration && track.intDuration > 0
          ? `${Math.floor(track.intDuration / 60000)}:${String(
              Math.floor((track.intDuration % 60000) / 1000)
            ).padStart(2, '0')}`
          : '—',
      }))
    : [];

  return (
    <section className="main-content">
      {(loading || loadingTracks) && <p>Cargando...</p>}
      {error && (
        <div>
          <p>Hubo un problema al cargar los datos. Intenta nuevamente.</p>
          <button onClick={() => window.location.reload()}>Reintentar</button>
        </div>
      )}

      {!loading && !loadingTracks && !error && canciones.length > 0 && (
        <SearchResults canciones={canciones} agregarALibrary={agregarALibrary} />
      )}

      <hr />

      <article className="library-container">
        <h2>Mis Favoritos</h2>
        {biblioteca.length === 0 ? (
          <p>Aún no has agregado canciones.</p>
        ) : (
          biblioteca.map((cancion) => (
            <Song key={cancion.id} cancion={cancion} isLibrary={true} />
          ))
        )}
      </article>
    </section>
  );
}

export default MusicLibraryMain;
import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import MusicLibraryMain from './components/Library/MusicLibraryMain';
import SongDetail from './components/Song/SongDetail';

function App() {
  const [busqueda, setBusqueda] = useState('');
  const [url, setUrl] = useState('');
  const [biblioteca, setBiblioteca] = useState([]);

  const handleBuscar = () => {
    if (!busqueda.trim()) return;
    setUrl(`https://theaudiodb.com/api/v1/json/2/searchalbum.php?s=${busqueda}`);
  };

  const agregarALibrary = (cancion) => {
    if (!biblioteca.find((item) => item.id === cancion.id)) {
      setBiblioteca([...biblioteca, cancion]);
    }
  };

  return (
    <BrowserRouter>
      <Header onBuscar={handleBuscar} busqueda={busqueda} setBusqueda={setBusqueda} />
      <Routes>
        <Route path="/" element={
          <MusicLibraryMain url={url} biblioteca={biblioteca} agregarALibrary={agregarALibrary} />
        } />
        <Route path="/song/:trackId/:albumId" element={<SongDetail agregarALibrary={agregarALibrary} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
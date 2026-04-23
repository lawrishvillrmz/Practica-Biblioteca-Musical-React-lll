import './styles.css';

const Header = ({ onBuscar, busqueda, setBusqueda }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onBuscar();
  };

  return (
    <header className="header">
      <h1>Sonoro Music</h1>
      <form onSubmit={handleSubmit} style={{  }}>
        <input
          type="text"
          placeholder="Buscar artista..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
        <button class="btn-add" type="submit">Buscar</button>
      </form>
    </header>
  );
};

export default Header;
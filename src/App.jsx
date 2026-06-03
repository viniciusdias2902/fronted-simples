import { useEffect, useState } from 'react';
import './App.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function App() {
  const [alimentos, setAlimentos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/alimentos`)
      .then((res) => {
        if (!res.ok) throw new Error('Falha ao buscar alimentos');
        return res.json();
      })
      .then((dados) => {
        setAlimentos(dados);
        setCarregando(false);
      })
      .catch((err) => {
        setErro(err.message);
        setCarregando(false);
      });
  }, []);

  return (
    <div>
      <h1>Lista de Alimentos</h1>
      {carregando && <p>Carregando...</p>}
      {erro && <p>Erro: {erro}</p>}
      <ul>
        {alimentos.map((a) => (
          <li key={a.id}>
            {a.nome} - <em>{a.categoria}</em>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

// src/components/Lista.jsx
import { useState } from "react";

function Lista() {
  const [name, setName] = useState('');
  const [ano, setAno] = useState('');
  const [filmes, setFilmes] = useState([]); // estado para a lista de filmes

  function cadastrarFilme(event) {
    event.preventDefault();

    if (!name || !ano) {
      alert("Preencha todos os campos!");
      return;
    }

    const novoFilme = { nome: name, ano: ano };
    setFilmes([...filmes, novoFilme]); // adiciona novo filme à lista

    // limpa os campos
    setName('');
    setAno('');
  }

  // Função para excluir filme
  function excluirFilme(index) {
    const filmesAtualizados = filmes.filter((_, i) => i !== index);
    setFilmes(filmesAtualizados); // atualiza o estado sem o filme excluído
  }

  return (
    <div>
      <form onSubmit={cadastrarFilme}>
        <div className="form">
          <label htmlFor="name">Nome do Filme: </label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Digite o nome do Filme!"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>

        <div className="form">
          <label htmlFor="ano">Ano do filme: </label>
          <input
            type="date"
            id="ano"
            name="ano"
            placeholder="Digite o ano de lançamento"
            value={ano}
            onChange={(event) => setAno(event.target.value)}
          />
        </div>

        <div className="formInput">
          <input id="input" type="submit" value="Cadastrar Filme" />
        </div>
      </form>

      <h2>Lista de Filmes:</h2>
      {filmes.length > 0 ? (
        <ul>
          {filmes.map((item, index) => (
            <li key={index}>
              {item.nome} - {item.ano}
              {/* Botão de exclusão */}
              <button onClick={() => excluirFilme(index)} style={{ marginLeft: '10px', backgroundColor: '#ff6666', color: 'white', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}>
                Excluir
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p>Nenhum filme cadastrado ainda</p>
      )}
    </div>
  );
}

export default Lista;

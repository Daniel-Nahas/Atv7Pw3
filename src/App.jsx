// App.jsx
import './App.css';
import Lista from './components/Lista';

function App() {

  const meusFilmes = []

  return (
    <div className='App'>
      
      <h1>CRIE SUA LISTA DE FILMES PREFERIDOS</h1>

      <Lista itens = {meusFilmes}/>

    </div>
  )
}

export default App;

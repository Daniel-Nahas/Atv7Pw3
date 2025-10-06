// components/Lista.jsx
import { useState } from "react";

function Lista({itens}){

    const [name, setName] = useState('');
    const [ano, setAno] = useState('');

    function cadastrarFilme(event) {
        event.preventDefault();
        alert(`Filme ${name} lançamento ${ano} foi cadastrado com sucesso!`);
      }

    return(

        <div>
        
            <form onSubmit={cadastrarFilme}>

                <div className="form">
                
                <label htmlFor="name">Nome do Filme: </label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Digite o nome do Filme!"
                    onChange={(event) => setName(event.target.value)}
                />
                </div>

                <div className="form">
                <label htmlFor="date">Ano do filme: </label>
                <input
                    type="date"
                    id="ano"
                    name="ano"
                    placeholder="Digite ano de LANÇAMENTO do Filme:"
                    onChange={(event) => setAno(event.target.value)}
                />
                </div>

                <div className="formInput">
                <input id="input" type="submit" value="Cadastrar Filme" />
                
                </div>
            </form>

            <h2>Lista de Filmes:</h2>
            {itens.length > 0 ?(
            itens.map((item, index)=>(
                <p key={index}>{item}</p>
            ))):(
                <p>{name} {ano}</p>
            )}

        </div>

    )

}
export default Lista
const pokemonList = document.getElementById('pokemonList')
const loadMoreButton = document.getElementById('loadMoreButton')
const maxRecords = 151
const limit = 16
let offset = 0





function loadPokemonItens(offset, limit){


    pokeApi.getPokemons(offset, limit).then((pokemons =[]) => {
        const newHtml = pokemons.map((pokemon) => 
            ` <li class="pokemon ${pokemon.type}">
                <span class="number">#${pokemon.number}</span>
                <span class="name">${pokemon.name}</span>

                <div class="detail">
                    <ol class="types">
                        ${pokemon.types.map((type) => `<li class="type ${type}" >${type}</li>`).join('')}
                    </ol>
                    <img src="${pokemon.photo}"></div>
            </li>
            `).join('')
        pokemonList.innerHTML += newHtml
   



  /*   
  FAZ A MESMA COISA QUE A LINHA DE CIMA

    const newList = pokemons.map((pokemon) => convertPokemonToLi(pokemon))
  
        const newHtml = newList.join('')

        pokemonList.innerHTML += newHtml



 FAZ AMESMA COISA QUE O MAP

        const listItems = []

        
        for(let i = 0; i<pokemons.length; i++ ){
            const pokemon = pokemons[i]
            convertPokemonToLi(pokemon)
            listItems.push(convertPokemonToLi(pokemon))
        }
 */
    })

    .catch((error) => console.log(error))
    .finally((response) => console.log('Requisição concluida'))
   
}


loadPokemonItens(offset, limit)

loadMoreButton.addEventListener('click', () =>{
    offset +=limit
    const qtdRecordNextPage = offset + limit

    if(qtdRecordNextPage >= maxRecords){
        
        const newLimit = maxRecords - offset
        loadPokemonItens(offset, limit)

        loadMoreButton.parentElement.removeChild(loadMoreButton)
    }
    else{
        loadPokemonItens(offset, limit)
    }

    
})
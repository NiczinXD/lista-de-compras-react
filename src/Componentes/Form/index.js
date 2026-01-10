import './estilo.css'

function Form () {
    return (
    <form>
        <input className="input-item" id="input-item" type="text" placeholder="Digite o item que deseja adicionar"></input>
        <button className="button-item" id="adicionar-item">Salvar item</button>
    </form>
    )
}

export default Form
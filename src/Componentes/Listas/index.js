import ListaCompras from "../ListaCompras"
import ListaComprados from "../ListaComprados"
import './estilo.css'

function Listas () {
    return (
        <div className="container-lista">
            <ListaCompras/>
            <ListaComprados/>
        </div>
    )
}

export default Listas
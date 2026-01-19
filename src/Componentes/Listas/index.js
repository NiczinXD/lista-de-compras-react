import ListaCompras from "../ListaCompras"
import ListaComprados from "../ListaComprados"
import styled from "styled-components"

const Container = styled.div`
    width: 100%;
`

function Listas () {
    return (
        <Container className="container-lista">
            <ListaCompras/>
            <ListaComprados/>
        </Container>
    )
}

export default Listas
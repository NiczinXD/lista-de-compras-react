import styled from "styled-components"

const HR = styled.hr`
    border: none;
    border-bottom: 3px dotted #F55B64;
    margin-bottom: 24px;
`

const H2 = styled.h2`
  font-family: "Krona One", sans-serif;
  color: #F55B64;
  font-size: 25px;
  font-weight: 400;
  line-height: 32px;
`

const Lista = styled.ul`
    list-style-type: none;
`

function ListaComprados () {
    return (
        <div id="container-lista-comprados">
            <H2>Comprado</H2>
            <HR />
            <Lista id="lista-comprados">

            </Lista>
        </div>
    )
}

export default ListaComprados
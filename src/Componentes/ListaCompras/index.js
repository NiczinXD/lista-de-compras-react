import styled from "styled-components"

const HR = styled.hr`
    border: none;
    border-bottom: 3px dotted #F55B64;
    margin-bottom: 4px;
`

const H2 = styled.h2`
  font-family: "Krona One", sans-serif;
  color: #F55B64;
  font-size: 25px;
  font-weight: 400;
  line-height: 32px;
`

const Paragrafo = styled.p`
  font-family: var(--fonte-texto);
  font-size: 18px;
  font-weight: 400;
  line-height: 24px;
  text-align: left;
`

const Lista = styled.ul`
    list-style-type: none;
`

function ListaCompras () {
    return (
        <div>
        <H2>Lista de compras</H2>
            <HR/>

            <Lista id="lista-de-compras">
                <Paragrafo id="mensagem-lista-vazia">Sua lista está vazia. Adicione itens a ela para não esquecer nada na próxima compra!</Paragrafo>
            </Lista>
        </div>
    )
}

export default ListaCompras
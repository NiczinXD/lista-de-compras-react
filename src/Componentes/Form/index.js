import styled from 'styled-components'

const Formulario = styled.form`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
`

const Input = styled.input`
    display: block;
    padding: 12px 16px;
    border-radius: 24px;
    border: 1px solid #131730;
    width: 307px;
`

const Botao = styled.form`
    padding: 12px 16px;
    border-radius: 24px;
    background-color: #F55B64;
    color: #F9F9F9;
    font-family: 'Numans', sans-serif;
    font-size: 18px;
    font-weight: 400;
    line-height: 24px;
    border: none;
`

function Form () {
    return (
        <Formulario>
            <Input id="input-item" type="text" placeholder="Digite o item que deseja adicionar"></Input>
            <Botao id="adicionar-item">Salvar item</Botao>
        </Formulario>
    )
}

export default Form
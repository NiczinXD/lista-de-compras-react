//import './App.css';
import Header from './Componentes/Header';
import Form from './Componentes/Form';
import Listas from './Componentes/Listas';
import styled from 'styled-components';

const Body = styled.div`
  background: linear-gradient(180deg, #000000 0%, #26327F 100%);
  background-repeat: no-repeat;
  height: 100vh;

  display: flex;
  flex-direction: column;
  align-items: center;
`

const Main = styled.main`
  background-color: #F9F9F9;
  margin-top: 64px;

  display: flex;
  flex-direction: column;
  gap: 24px;

  width: 400px;
  padding: 56px;

  align-items: center;
  border-radius: 16px;
`

function App() {
  return (
    <Body>
      <Main>
        <Header/>
        <Form />
        <Listas/>
      </Main>
    </Body>
  );
}

export default App;
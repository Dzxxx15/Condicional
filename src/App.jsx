import './App.css'
import Banana from './componentes/Banana'
import Carro from './componentes/Carro'
import Condicional from './componentes/Condicional'
import Evento from './componentes/Evento'
import Moto from './componentes/Moto'
import Bike from './componentes/Bike'

function App() {
  return (
    <div className='app'>
      <h1>Renderização de Condição</h1>
      <Condicional/>
      <Evento/>
      <Moto/>
      <Carro/>
      <Bike/>
      <Banana/>
    </div>
  )
}

export default App

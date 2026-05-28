import { useContext } from 'react'
import Navbar from '../components/Navbar'
import { GlobalContext } from '../contexts/GlobalContext'
import { useNavigate } from 'react-router-dom'


function Home() {
    const{ usuario, anoDaCopa, jogadorDoDia, setJogadorDoDia } = useContext(GlobalContext)
    const navigate = useNavigate()


  return (
    <div className='container-home'>
        <Navbar />
        <h1>Copa do Mundo</h1>
        <p>Usuário: {usuario}</p>
        <p>Copa do Mundo {anoDaCopa}</p>
    </div>
    
    
  )
  }

export default Home
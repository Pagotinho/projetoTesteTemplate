import { createBrowserRouter } from "react-router-dom"; 
import Home from "../pages/Home";
import Jogadores from "../pages/Jogadores";
import Jogos from "../pages/Jogos";
import Selecoes from "../pages/Selecoes";
import Estadios from "../pages/Estadios";


const router = createBrowserRouter([
    {path: "/", element: <Home />},
    {path: "/Jogadores", element: <Jogadores />},
    {path: "/Jogos", element: <Jogos />},
    {path: "/Selecoes", element: <Selecoes />},
    {path: "/Estadios", element: <Estadios />},
])

export default router;

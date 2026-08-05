
import './App.css';
import{BrowserRouter,Routes,Route} from 'react-router-dom';
import Home from './Pages/Home.js';
import EditorPage from './Pages/EditorPage.js';
import { Toaster } from 'react-hot-toast';
function App() {
  return (
    <>
    <Toaster
    position='top-right'
    toastOptions={
      {
        success:{
         theme:{
          primary:'#4aed88'
         }
        },
      }
    }
    ></Toaster>
  <BrowserRouter>
  <Routes>
    <Route path='/' element={<Home/>}> </Route>
    <Route path='/editor/:roomId' element={<EditorPage/>}></Route>
  </Routes>
  </BrowserRouter>
    </>
  );
}

export default App;

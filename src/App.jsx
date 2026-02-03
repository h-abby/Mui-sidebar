
import Page1 from "./pages/Page1"
import Page2 from "./pages/Page2"
import Page3 from "./pages/Page3"
import Layout from "./Layout"
import {Routes, Route} from 'react-router'


function App() {

  return (
    <Routes>
     <Route  element={<Layout/>}>
     <Route index path='/' element={<Page1/>}/>
     <Route path='/page2' element={<Page2/>}/>
     <Route path='/page3' element={<Page3/>}/>
     </Route>
    </Routes>
  )
}

export default App

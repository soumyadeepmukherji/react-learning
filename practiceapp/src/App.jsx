import './App.css'
import { Link, Route, Routes } from 'react-router-dom'
import EnquireForm from './pages/enquireForm'
import EnquireList from './pages/enquireList'
import CatagoryMaster from './pages/catagoryMaster'
import StatusMaster from './pages/statusMaster'

function App() {


  return (
    <>

    <nav>
      <Link to={''}>Home</Link>
      <Link to={'/enquire-list'}>List</Link>
      <Link to={'enquire-catagory'}>Catagory</Link>
      <Link to={'enquire-status'}>Status</Link>
    </nav>

    <Routes>
      <Route path='' element={<EnquireForm/>} />
      <Route path='enquire-list' element={<EnquireList />} />
      <Route path='enquire-catagory' element={<CatagoryMaster />} />
      <Route path='enquire-status' element={<StatusMaster />} />
    </Routes>


    </>
  )
}

export default App

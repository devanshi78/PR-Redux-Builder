import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Header from './components/Header'
import AddEmployee from './pages/AddEmployee'
import ViewEMployee from './pages/ViewEMployee'
import AddTask from './pages/AddTask'
import { useSelector } from 'react-redux'
import Login from './pages/Login'

const App = () => {

  const {isLogin} = useSelector(state => state.user);

  if(!isLogin) return <Login/>
  
  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/add-employee' element={<AddEmployee />}/>
        <Route path='/view-employee' element={<ViewEMployee />}/>
        <Route path='/add-task' element={<AddTask />}/>
      </Routes>
    </>
  )
}

export default App

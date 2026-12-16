import Header from './components/Header'
import  ProjectPresentation  from './components/ProjectPresentation'
import AssetsPresentation from './components/AssetsPresentation'
import AssetsDetails from './components/AssetsDetails'
import TeamPresentation from './components/TeamPresentation'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './style.css'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <ProjectPresentation />
              <AssetsPresentation />
              <TeamPresentation />
            </>
          }
        />
        <Route path="/assetsDetails/:assetId" element={<AssetsDetails />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

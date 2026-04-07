import { RouterProvider } from "react-router"
import './App.css'
import { Toaster } from "./components/ui/sonner"
import { router } from "./routes"

function App() {

  return (
    <>
      <RouterProvider router={router} />
      <Toaster />
    </>
  )
}

export default App

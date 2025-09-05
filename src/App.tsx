import Navbar from "./components/layout/Navbar";
import { Outlet } from "react-router";
import Footer from "./components/layout/Footer";

function App() {
  return (
    <>
      <div>
        <Navbar></Navbar>
        <Outlet />
        <Footer></Footer>
      </div>
    </>
  );
}

export default App;

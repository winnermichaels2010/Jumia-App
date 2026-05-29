
import {Routes,Route} from "react-router"
import {useState,useEffect} from "react"
import HomePage from "./pages/HomePage"
import RootLayout from "./layout/RootLayout";
import AccountPage from "./pages/AccountPage";
import HelpPage from "./pages/HelpPage";
import CartPage from "./pages/CartPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";

function App() {

  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/account" element={<AccountPage/>}/>
        <Route path="/help" element={<HelpPage/>}/>
        <Route path="/cart" element={<CartPage/>}/>
        <Route path="/Login" element={<LoginPage/>}/>
        <Route path="/Sign" element={<SignupPage/>}/>
      </Route>
    </Routes>
  )
}

export default App
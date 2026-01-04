import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Header from "./Components/Header"
import Home from "./Components/Home"
import TopHeader from "./Components/TopHeader";
import AddPost from "./Components/AddPost";
import UserProfile from "./Components/UserProfile";
import Searchbar from "./Components/Seachbar";
import NotificationPage from "./Components/NotificatonPage";
import Messages from "./Messages";


function App() {
 
  return (
    <>
    <Router>
      <TopHeader></TopHeader>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/addpost" element={<AddPost/>}></Route>
         <Route path="/userprofile" element={<UserProfile/>}></Route>
        <Route path="/searchbar" element={<Searchbar/>}></Route>
          <Route path="/notifications" element={<NotificationPage/>}></Route>
     <Route path="/messages" element={<Messages/>}></Route>
        </Routes>
           <Header></Header>
        </Router>
    
    </>
  )
}

export default App

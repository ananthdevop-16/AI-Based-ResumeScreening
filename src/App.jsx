import axios from 'axios';
import { useState } from 'react';
import './App.css';
import NavBar from './Components/Navbar';
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import Home from './Components/Home';
import UploadResume from './Components/UploadResume'
import Result from './Components/Result'
import Footer from './Components/Footer';
import ScrollToTop from './Components/ScrollToTop';
import Features from './Components/Features';
import PrivacyPolicy from './Components/PrivacyPolicy';
; // Import the component
function App() {
  // let[userdata,setName]=useState({
  //   name:""
  // });
  // let[file,setfile]=useState(null);
  // let[listusers,setListUsers]=useState([]);
  // let[showUsers,setshowusers]=useState(false);
  // let handleChange=(e)=>{
  //   setName({
  //     ...userdata,
  //     [e.target.name]:e.target.value
  //   }
  //     ); 
  // }
  // let handleshowusers=async ()=>{
  //   setshowusers(true);
  //   try{
  //     let res=await axios.get("http://localhost:8080/resume/")
  //     console.log(res);
  //     setListUsers(res.data);
  //   }
  //   catch(error){
  //     alert(error.message+" in handle Show users")
  //   }
  // }
  // let handleaddName=async ()=>{
  //   const formdata=new FormData();
  //   formdata.append("name",userdata.name);
  //   formdata.append("file",file)
  //   try{
  //     let response=await axios.post("http://localhost:8080/resume/",formdata,{
  //       headers:{
  //         "Content-type":"multipart/form-data"
  //       }
  //     })

  //   }
  //   catch(error){
  //     alert(error.message+" in add name")
  //   }
  //   finally{
      
  //   }
  // }
  // let hideusers=()=>{
  //   setshowusers(false);
  // }
  
  return(
    <>
      
      <Router>
        <ScrollToTop/>
        <NavBar/>
        <Routes>
          <Route path="/" element={<Home/>}></Route>
          <Route path="/upload" element={<UploadResume/>}></Route>
          <Route path="/features" element={<Features/>}></Route>
          <Route path="/privacy" element={<PrivacyPolicy />} />
        </Routes>
        <Footer/>
      </Router>
      {/* <div className="container1">
        <input type="text" name="name" value={userdata.name} onChange={(e)=>handleChange(e)}></input>
        <button onClick={()=>handleaddName()}>Add Name</button>
        <button onClick={()=>handleshowusers()}>Show All users</button>
        <button onClick={()=>hideusers()}>Hide users</button>
      </div>
      <div className="container2" style={{marginTop:30}}>
        <input type='file' onChange={(e)=>setfile(e.target.files[0])}></input>
      </div>

      {
        !showUsers && listusers.length==0 && <p>Click to load user data</p>
      }
      <ul>
        {
          showUsers && 
          listusers.map((u)=>{
            return <li key={u.id}>{u.id} - {u.name} - u.pdf - {u.pdfName} - {u.pdfType}</li>
          })
        }
      </ul> */}
    </>
  )
}

export default App

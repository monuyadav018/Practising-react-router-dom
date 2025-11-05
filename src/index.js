import React, {  useState } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
// import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { useEffect } from "react";
import { BrowserRouter, Routes,Route , useParams ,NavLink} from "react-router-dom";

const root = ReactDOM.createRoot(document.getElementById("root"));
const Home=()=>{
  const [posts,setPosts]=useState([]);
  useEffect(()=>{
    fetch('https://jsonplaceholder.typicode.com/posts').then((data)=>data.json()).then((data)=>setPosts(data));
  },[]);
  return (
    <div className="post-container">
      {posts.map((post)=>(<NavLink style={{display:"block"}} to={`/post/${post.id}`}>{post.title}</NavLink>))}
    </div>
  );
};
const About=()=>{
  return (
    <div className="about">
      <h1>About page</h1>
    </div>
  );
};

const Profile=()=>{
  return (
    <div className="about">
      <h1>Profile image page</h1>
    </div>
  );
};
// const Setting=()=>{
//   return (
//     <div className="setting">
//       <h1>This is setting page</h1>
//     </div>
//   );
// };
const SayUser =()=>{
  const params= useParams();
  console.log("params",params);
  return (
    <div className="sayuser">
      {/* dynamically accessing the routes  */}
      <h1>my name is {params.userId} </h1>
    </div>
  )
};

const PostPage =()=>{
  const params= useParams();
  const [data,setData]= useState(null);
  console.log("params", params);
  
  useEffect(()=>{
    fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`).then(data=>data.json()).then(data=>setData(data));
  },[]);


console.log("daata",data);
if(data===null) return <p>Loading...</p>;
  

  return (
    <div className="post">
      <h1>{data.title}</h1>
      <p>{data.body}</p>
    </div>
  )
}
root.render(
  <React.StrictMode>
    <BrowserRouter>
      {/* <App /> */}
      <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/about" element={<About/>} />
      {/* <Route path="/account/profile" element={<Profile/>} />   */}
      {/* this is called multilevel routing */}
      to avoid this long routes 
      <Route path="account">
      <Route path="profile" element={<Profile/>} />
      {/* <Route path="setting" element={<Setting/>} /> */}
      </Route>
       <Route path="/user/:userId" element={<SayUser/>} />
       <Route path="/post/:postId" element={<PostPage/>} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

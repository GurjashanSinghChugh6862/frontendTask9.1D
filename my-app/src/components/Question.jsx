import React, { useState } from 'react'
import Post from './Post';
import { db } from '../config/firebase';
import { collection, addDoc } from 'firebase/firestore';
import ReactMarkdown from 'react-markdown'
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";



const Question = ({isPremium}) => {

  const [title, setTitle] = useState("")
  const [tags, setTags] = useState("")
  const [desc, setDesc] = useState("")
  const [code, setCode] = useState("");
  const [file, setFile] =useState(null)
  const [loading, setLoading] = useState(false)
  const [imageURL, setimageURL] = useState("")

  const dataRef = collection(db, "questions")
  const handleSubmit = async()=>{
    try{
      await addDoc(dataRef, {
        title,
        tags,
        desc,
        imageURL,
        date: new Date().toISOString().split('T')[0]
      })
      setTitle("")
      setTags("")
      setDesc("")
      setimageURL("")
      alert("Question Submetted successfully")
    }catch(e){
      console.log(e)
    }
  }

  const handleSubmitFileBtn = async()=>{
    if(!file){
      alert("Please select Image file")
      return;
    }
    setLoading(true)
    try{
      const data = new FormData()
      data.append("file", file)
      data.append("upload_preset", "8.1DTask")
      data.append("cloud_name", "dv9vofw9f")
      const res = await fetch("https://api.cloudinary.com/v1_1/dv9vofw9f/image/upload", {
        method:"POST",
        body:data
      })
      const uploadedImageUrl = await res.json()
      const imageLink = uploadedImageUrl.url
      setimageURL(imageLink)
    } catch(e){
      console.log(e)
    }finally{
      setLoading(false)
    }
  }


  return (
    <div className='postquestion'>

      <div className='title'>
        <ReactMarkdown>**Title**</ReactMarkdown>
        <input onChange={(e)=>setTitle(e.target.value)} type="text" placeholder="Start Your Question with how, what, why, etc." style={{width:'100%', height:'40px'}}/>
      </div>

      <div className='UploadFile'>
        <input onChange={(e)=>setFile(e.target.files[0])} type="file" name="" id="" />
        <button onClick={handleSubmitFileBtn}>{loading ? "Uploading..." : "Upload"}</button>
      </div>

      
      <div style={{ margin: '20px', fontWeight: '700' }}>
          <ReactMarkdown>*Describe Your Problem*</ReactMarkdown>
          <textarea onChange={(e)=>setDesc(e.target.value)} name="" id="" rows={12} style={{ width: "100%"}}></textarea>
      </div>

      <div className='title'>
        <ReactMarkdown>**Tags**</ReactMarkdown>
        <input onChange={(e)=>setTags(e.target.value)} type="text" placeholder="Please add up tp 3 tags to describe what your question is about e.g., Java" style={{width:'100%', height:'40px'}}/>
      </div>
      <div style={{ marginTop: "20px", paddingLeft:'20px' }}>
        <h3>Code Editor</h3>
        {
          isPremium ? (
            <CodeMirror
            value={code}
            height="200px"
            extensions={[javascript()]}
            onChange={(value) => setCode(value)}
          />
          ) : (
            <div className='nocodeprem'>Explore Premium for code Editor</div>
          )
        }
        
      </div>
      <Post onsubmit={handleSubmit}/>
    </div>
  )
}

export default Question

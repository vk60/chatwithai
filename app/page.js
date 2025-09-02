"use client"
 import { useState } from "react";

export default function Home() {
  const [message,setmessage]=useState('')
  const [response,setresponse]=useState("")
  const [streaming,setstreaming]=useState("")
  const [loading,setLoading]=useState("")
  const [streamResponse,setStreamResponse]=useState("")

  const handlesubmit=async()=>{
    setLoading(true)
    setresponse("")
    try {
      const res= await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({message})
      })
      const data=await res.json()
      setresponse(data.response)
    } catch (error) {
      setresponse("Error :"+error.message)
    }
    setLoading(false)
  }
  const handlestreamchat=async()=>{
    setstreaming(true)
    setStreamResponse("")
    try {
      const res=await fetch("/api/chat-stream",{method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify({message})
      })
      const reader=res.body.getReader()
      const decoder=new TextDecoder()

      
      while(true){
        const {done,value}=await reader.read()
        if(done) break;
        const chunk=decoder.decode(value)
        const lines=chunk.split("\n")
        for(const Line of lines){
          if(lines.startWith("data: ")){
            const data=JSON.parse(lines.slice(6))
            setStreamResponse((prev)=>prev+data.content)
          }
        }
      }
    } catch (error) {
      console.log(error)
      setLoading(false)
    }
  }
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <h1 className="text-center text-8xl">
      Hello AI
      </h1>
       
        <div>
          <textarea
            value={message}
            onChange={(e)=>setmessage(e.target.value)}
            placeholder="Enter your awsome message"
            rows={4}
             className="border-2px mb-100 p-4 border-white rounded-xl text-white"
          />

          
        </div>
        <div>
          <button 
            onClick={handlesubmit}
          className="bg-orange-300 p-2 mx-3 rounded-xl text-xl ">
            {loading?"Loading...":"Chat"}
          </button>
          <button 
            onClick={handlestreamchat}
          className="bg-green-300 p-2 rounded-xl text-xl  ">
            {loading?"Loading...":"Stream-Chat"}
          </button>
        </div>
        <div className="border-2px  p-10px whitespace-pre-wrap text-2xl">
          Normal chat
          {response}
        </div>
        <div className="border-2px  p-10px whitespace-pre-wrap text-2xl ">
          Stream chat 
          {streamResponse}
        </div>
    
    </div>
  );
}

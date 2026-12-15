import { Code2, FileText, Globe, ImageIcon, MessageSquare, Mic, Paperclip, Presentation, Send, Zap } from 'lucide-react'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import sendMessage from '../src/features/sendMessage.js'
import { setMessages } from '../src/redux/messageSlice'
import { createConversation } from '../src/features/createConversation.js'
import { addConversation, setConvTitle, setSelectedConversation } from '../src/redux/conversationSlice.js'
import { updateConversation } from '../src/features/updateConversation.js'

function ChatInput() {
  const [value, setValue] = useState("")
  const { selectedConversation } = useSelector(state => state.conversation)
  const [selectedAgent, setSelectedAgent] = useState("auto")
  const { messages } = useSelector(state => state.message)
  const dispatch = useDispatch()

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();

      if (value.trim()) {
        handleSendMessage();
      }
    }
  };
  const handleSendMessage = async () => {
    let conversation  = selectedConversation
    if(!conversation){
      const  conv = await createConversation()
      dispatch(setSelectedConversation(conv))
      dispatch(addConversation(conv))
      conversation= conv;
    }
    

    if(conversation.title == "New Chat"){
      await updateConversation({conversationId:conversation._id, title:value.trim()})
      dispatch(setConvTitle({conversationId:conversation._id, title:value.slice(0,40)}))
    }

    const prompt = value.trim()  
    if (!prompt || !conversation?._id) return
    const payload = {
      prompt,
      conversationId: conversation._id,
      ...(selectedAgent === "search" ? { agent: "search" } : {})
    }
    try {
      const response = await sendMessage(payload)
      console.log("AI response:", response)
      dispatch(setMessages([
        ...messages,
        { role: "user", content: prompt },
        { role: "assistant", content: response.answer , images:response.images},
      ]))
      setValue("")
    } catch (error) {
      console.error("Failed to get AI response:", error.response?.data || error.message)
    }
  }

  const agents = [
    {
      id:"auto",
      icon:Zap,
      label:"Auto"
    },
    {
      id:"chat",
      icon:MessageSquare,
      label:"Chat"
    },
    {
      id:"coding",
      icon:Code2,
      label:"Coding"
    },
    {
      id:"pdf",
      icon:FileText,
      label:"PDF"
    },
    {
      id:"ppt",
      icon:Presentation,
      label:"PPT"
    },
    {
      id:"image",
      icon:ImageIcon,
      label:"Image"
    },
    {
      id:"search",
      icon:Globe,
      label:"Search"
    }

  ]
  return (
    <div className='w-full overflow-hidden px-3 md:px-5 py-4 border-t border-white/[0.06] bg-[#0d0f14]'>

      <div className='flex flex-col gap-2 bg-white/[0.03] border border-white/[0.07] rounded-2xl px-4 pt-3.5 pb-3'>
 

      <div className='flex w-[80%] gap-2 pr-2 flex-wrap'>
        {agents.map((agent)=>{
          const isActive=selectedAgent===agent.id
          const Icon = agent.icon
          return(
            <button
              key={agent.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setSelectedAgent(agent.id)}
              className={`flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/60
            
              ${
                isActive
                ?"bg-gradient-to-r from-indigo-500 to-violet-600 text-white border-transparent shadow-[0_1px_8px_rgba(99,102,241,.35)]"
                :"bg-white/[0.03] text-slate-400 border-white/[0.06] hover:bg-white/[0.07] "
              }

            `}>

              <Icon size={14}
                className={
                  isActive
                  ?"text-white"
                  :"text-slate-500"
                }
              />
              {agent.label}

            </button>
          )
        })

        }
      </div>

        <textarea
          className='w-full bg-transparent outline-none resize-none text-slate-200 placeholder:text-slate-600 leading-relaxed [scrollbar-width:none] [&::-webkit-scrollbar]:hidden disabled:opacity-50'
          placeholder='Ask anything...'
          onChange={(e) => setValue(e.target.value)}
          value={value}
          onKeyDown={handleKeyDown}
        />

        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-1 '>
            <button className='flex items-center justify-center w-8 h-8 rounded-lg text-slate-600 hover:text-slate-400 hover:bg-white/[0.05] border border-transperent hover:border-white/[0.06] transition-all duration-150 bg-transperent cursor-pointer '><Paperclip size={16} /></button>
            <button className='flex items-center justify-center w-8 h-8 rounded-lg text-slate-600 hover:text-slate-400 hover:bg-white/[0.05] border border-transperent hover:border-white/[0.06] transition-all duration-150 bg-transperent cursor-pointer '><Mic size={16} /></button>
          </div>

          <button type="button"
            onClick={handleSendMessage}
            disabled={!value.trim()}
            className={`flex items-center justify-center w-8 h-8 rounded-lg border-none cursor-pointer transition-all duration-150 ${value.trim() ? "bg-linear-to-br from-indigo-500 to-violet-700 hover:opacity-90 text-white" : "bg-white/[0.05] text-slate-600 cursor-not-allowed"}`}>
            <Send size={15} />
          </button>
        </div>

      </div>
    </div>
  )
}

export default ChatInput

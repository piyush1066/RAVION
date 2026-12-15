import React, { useEffect, useState } from 'react'
import { Coins, LogOut, MessageSquare, PanelLeft, PenBoxIcon, Plus, User } from "lucide-react"
import { getConversation } from '../src/features/getConversations'
import { useDispatch, useSelector } from "react-redux"
import { addConversation, setConversations, setSelectedConversation } from '../src/redux/conversationSlice'
import { createConversation } from '../src/features/createConversation.js'
import logout from '../src/features/logout.js'
import { setUserData } from '../src/redux/userSlice.js'

function SideBar() {
  const [collapsed, setCollapsed] = useState(false)
  const [imageError, setImageError] = useState(false)
  const dispatch = useDispatch()

  const { conversations, selectedConversation } = useSelector(
    state => state.conversation
  )
  const { userData } = useSelector(state => state.user)
  const userId = userData?._id || userData?.userId

  useEffect(() => {
    let cancelled = false

    dispatch(setSelectedConversation(null))
    dispatch(setConversations([]))

    if (!userId) {
      return () => {
        cancelled = true
      }
    }

    const getCon = async () => {
      try {
        const data = await getConversation();
        if (!cancelled) dispatch(setConversations(data));
      }catch (error) {
        if (!cancelled) console.error(error);
      }
    };

    getCon();
    return () => {
      cancelled = true
    }
  }, [dispatch, userId]);

  const handleCreateConversation = async () => {
    try {
      const data = await createConversation()
      dispatch(addConversation(data))
      dispatch(setSelectedConversation(data))
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div className={`fixed lg:static inset-y-0 left-0 z-50 ${collapsed ? "w-[68px]" : "w-[270px]"} h-screen shrink-0 bg-[#0d0f14] border-r border-white/[0.06] transition-[width] duration-200`}>
      <div className="flex flex-col h-full">
        {/* //HeaderDiv */}
        <div className={`flex items-center gap-2.5 ${collapsed ? "justify-center px-2" : "px-4"} py-4 border-b border-white/[0.06]`}>
          <button
            type="button"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="flex shrink-0 items-center justify-center w-7 h-7 rounded-lg text-slate-500 border-none cursor-pointer hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent"
            onClick={() => setCollapsed(value => !value)}
          >
            <PanelLeft size={17} />
          </button>
          {!collapsed && <>
            <span className='text-[16px] font-semibold text-slate-100 tracking-tight flex-1'>RAVION</span>
            <span className='text-[10px] font-medium text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full tracking-wide'>free</span>
          </>}
          {!collapsed && <button className='hidden lg:flex items-center justify-center w-7 h-7 rounded-lg text-slate-500 border-none cursor-pointer hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent'
            onClick={() => {
              dispatch(setSelectedConversation(null)) ;
            }}
          ><PenBoxIcon size={14} /></button>}


        </div>

        {/* new chat */}
        <div className={`${collapsed ? "px-2" : "px-4"} pt-4 pb-1`}>
          <button title="New Chat" aria-label="New Chat" className={`w-full flex items-center justify-center ${collapsed ? "px-0" : "gap-2"} text-sm font-medium text-white bg-gradient-to-br from-indigo-500 to-violet-700 rounded-xl py-[10px] border-none cursor-pointer hover:opacity-90 transition-opacity duration-150`}
            onClick={() => dispatch(setSelectedConversation(null))}>
            <Plus size={15} />{!collapsed && "New Chat"}
          </button>

        </div>

        {/* conversations */}
        {!collapsed && (conversations.length === 0 ?
          <div className="px-5 pt-4 pb-1.5 text-[10.5px] font-semibold uppercase tracking-widest text-slate-600">
            No Recent Conversations
          </div>
          :
          (
            <div className="px-5 pt-4 pb-1.5 text-[10.5px] font-semibold uppercase tracking-widest text-slate-600">Recents</div>
          ))}

        <div className={`flex-1 overflow-y-auto ${collapsed ? "px-2" : "px-2.5"} pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}>

          {
            conversations.map((conv, i) => {
              const isActive =
                selectedConversation?._id &&
                conv?._id &&
                selectedConversation._id === conv._id;
              return (
                <button
                  type="button"
                  onClick={() => dispatch(setSelectedConversation(conv))}
                  key={conv._id}
                  aria-current={isActive ? "page" : undefined}
                  title={collapsed ? (conv?.title || "New Chat") : undefined}
                  className={`group w-full flex items-center ${collapsed ? "justify-center px-0" : "gap-2.5 px-3"} text-left cursor-pointer mb-0.5 py-2.5 rounded-[10px] border transition-all duration-200 ease-out hover:-translate-y-px hover:bg-white/[0.06] hover:border-white/[0.08] hover:shadow-[0_4px_14px_rgba(0,0,0,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/50 ${isActive
                    ? "bg-indigo-500/15 border-indigo-400/20 text-indigo-300 hover:bg-indigo-500/20 hover:border-indigo-400/30"
                    : "bg-transparent border-transparent text-slate-500"
                    }`}
                >
                  <MessageSquare size={16} className={`shrink-0 transition-colors duration-200 ${isActive ? "text-indigo-300" : "text-slate-500 group-hover:text-indigo-300"}`} />
                  {!collapsed && <span className={
                    `text-[13px] font-medium truncate transition-colors duration-200 ${isActive ? "text-slate-100" : "text-slate-300 group-hover:text-white"}`
                  }>{conv?.title || "New Chat"}</span>}
                </button>
              );
            })
          }

        </div>

        <div className='mx-2.5 h-px bg-white/[0.06]' />
        <div className={`${collapsed ? "px-2" : "px-3.5"} py-3.5`}>
          {userData ? (
            <div className={`flex items-center ${collapsed ? "flex-col gap-2" : "gap-2.5 px-3"} cursor-pointer rounded-xl py-2.5 hover:bg-white/[0.05] transition-colors duration-150`}>
              <div className='relative shrink-0'>
                {
                  (userData?.avatar || !imageError)
                  ?
                  <img 
                  className='w-9 h-9 rounded-[10px] object-cover border-2 border-indigo-500/25'
                   src={userData?.avatar} alt="image" onError={()=> setImageError(true)} />
                  :
                  <div className='w-9 h-9 rounded-[10px] bg-white/[0.06] flex items-center justify-center'>
                    <User size={15 } className='text-slate-400'/>
                  </div>
                }

              </div>

              {!collapsed && <div className='flex-1 min-w-0'>
                <p className='text-[13.5px] font-semibold text-slate-100 truncate'>{userData?.name || "User"}</p>
                <p className='text-[11px] text-slate-600 mt-px'>{"Free Plan"}</p>
              </div>}

              <div className='flex gap-1'>
                {!collapsed && <button aria-label="Credits" className='flex items-center justify-center w-7 h-7 rounded-[7px] border-none bg-transparent text-yellow-600 cursor-pointer hover:bg-white/[0.08] hover:text-slate-400 transition-all duration-150 '>
                  <Coins size={16}/>
                </button>}
                <button aria-label="Log out" title="Log out" className='flex items-center justify-center w-7 h-7 rounded-[7px] border-none bg-transparent text-slate-600 cursor-pointer hover:bg-white/[0.08] hover:text-slate-400 transition-all duration-150'
                onClick={()=>{
                  logout();
                  dispatch(setUserData(null)) 
                  
                }}
                >
                  <LogOut size={16}/>
                </button>
              </div>


 
            </div>
          ) : <button className='flex items-center justify-center w-7 h-7 rounded-[7px] border-none  bg-transperent text-slate-600 cursor-pointer hover:bg-white/[0.08] hover:text-slate-400 transition-all duration-150'>Login</button>}
        </div>
      </div>
    </div>
  )

  

}

export default SideBar

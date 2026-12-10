import { Mic, Paperclip } from 'lucide-react'
import React from 'react'

function ChatInput() {
  return (
    <div className='w-full overflow-hidden px-3 md:px-5 py-4 border-t border-white/[0.06] bg-[#0d0f14]'>

  <div className='flex flex-col gap-2 bg-white/[0.03] border border-white/[0.07] rounded-2xl px-4 pt-3.5 pb-3'>

    <textarea
      className='w-full bg-transparent outline-none resize-none text-slate-200 placeholder:text-slate-600 leading-relaxed [scrollbar-width:none] [&::-webkit-scrollbar]:hidden disabled:opacity-50'
      placeholder='Ask anything...'
    />

    <div className='flex items-center justify-between'>
        <div className='flex items-center gap-1 '>
            <button className='flex items-center justify-center w-8 h-8 rounded-lg text-slate-600 hover:text-slate-400 hover:bg-white/[0.05] border border-transperent hover:border-white/[0.06] transition-all duration-150 bg-transperent cursor-pointer '><Paperclip size={16}/></button>
            <button className='flex items-center justify-center w-8 h-8 rounded-lg text-slate-600 hover:text-slate-400 hover:bg-white/[0.05] border border-transperent hover:border-white/[0.06] transition-all duration-150 bg-transperent cursor-pointer '><Mic size={16}/></button>
        </div>
        <div>

        </div>
    </div>

  </div>
</div>
  )
}

export default ChatInput

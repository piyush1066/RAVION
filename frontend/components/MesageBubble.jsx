import React from 'react'
import Markdown from 'react-markdown'

function MesageBubble({role, content}) {
  return (
    <div className={`flex ${role === "user" ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-relaxed ${role === "user" ? "bg-indigo-500/20 text-slate-100" : "bg-white/[0.05] text-slate-200"}`}>
        <Markdown>
          {content}
        </Markdown>
      </div>
    </div>
  )
}

export default MesageBubble

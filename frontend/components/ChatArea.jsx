import React, { useEffect } from 'react'
import MessageList from './MessageList'
import Nav from './Nav'
import ChatInput from './ChatInput'
import { useDispatch, useSelector } from 'react-redux'
import getMessages from '../src/features/getMessages'
import { setSelectedConversation } from '../src/redux/conversationSlice'
import { setMessages } from '../src/redux/messageSlice'

function ChatArea() {
  const { selectedConversation } = useSelector(state => state.conversation)
  const dispatch = useDispatch()

  useEffect(() => {
    const getMesg = async () => {
      if (!selectedConversation?._id) {
        dispatch(setMessages([]))
        return
      }

      try {
        if(selectedConversation){
          if(selectedConversation.title=="New Chat")return;
          const data = await getMessages(selectedConversation._id)
        dispatch(setMessages(data))
        }
      } catch (error) {
        console.error("Failed to load conversation messages:", error)
      }
    }
    getMesg()
  }, [dispatch, selectedConversation?._id])
  return (
    <div className='flex-1 flex flex-col min-w-0'>
      <Nav />
      <MessageList />
      <ChatInput />
    </div>
  )
}

export default ChatArea

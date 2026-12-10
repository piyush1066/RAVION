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
      if (selectedConversation) {
        const data = await getMessages(setSelectedConversation._id)
        dispatch(setMessages(data))
      }
    }
    getMesg()
  }, [selectedConversation])
  return (
    <div className='flex-1 flex flex-col'>
      <Nav />
      <MessageList />
      <ChatInput />
    </div>
  )
}

export default ChatArea

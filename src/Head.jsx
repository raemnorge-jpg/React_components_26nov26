import { PhoneCall } from 'lucide-react'
import { MessageCircleText } from 'lucide-react'
import React from 'react'
import './Head.css'

const Head = () => {
  return (
    <>
      <header>
        <div>
          <PhoneCall color="#00e3ff" />
          <MessageCircleText color="#00e3ff" />
          <h1></h1>
        </div>
      </header>
    </>
  )
}

export default Head

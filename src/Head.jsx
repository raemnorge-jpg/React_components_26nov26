import { PhoneCall } from 'lucide-react'
import { MessageCircleText } from 'lucide-react'
import React from 'react'
import './Head.css'
import imgLogo from './assets/logo.svg'

const Head = () => {
  return (
    <>
      <header>
        <div>
          <PhoneCall color="#00e3ff" />
          <MessageCircleText color="#a600ffff" />
          <img src={imgLogo} alt="Logo" />
        </div>
      </header>
    </>
  )
}

export default Head

import { PhoneCall, Search, MessageCircleText, UserRound, Handbag} from 'lucide-react'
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
        </div>
          <img src={imgLogo} className="Logo" alt="Logo" />
        <div>
          <Search color="#0051ff" />
          <UserRound color="#ff8c00" />
          <Handbag color="#00ff00" />
        </div>
      </header>
    </>
  )
}

export default Head

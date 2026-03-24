import { useEffect, useState } from 'react'
import MailCard from './components/Mailcard'

export interface Mail {
  id: string,
		from: string,
		address: string,
		time: string,
		message: string
		subject: string,
		tag: string,
		read: string
}

function App() {
  const [mails, setMails] = useState<Mail[]>([])
  const [openEmail, setOpenEmail] =useState<Mail | null>(null)

  const fetchAllEmails=async()=>{
    try{
      const response =  await fetch('https://gist.githubusercontent.com/barbinbrad/13609dd592e31d8307dec955889e174d/raw/d9a29d9ff4053e5539e57bdd9e75c9fe527a0096/inbox.json')

      if(response.ok){
        const data = await response.json()
        console.log(data)
        setMails(data)
        return data
      }else{
        throw Error('HTTP fetch error')
      }
    }catch(error){
      console.error(error)
    }
  }

  useEffect(()=>{
    fetchAllEmails()
  },[])

  return (
    <div className='flex flex-container'>
      <div className='flex-1 gap-4 p-4'> 
        {mails.map((email)=> <MailCard mail={email} setOpenEmail={setOpenEmail} mails={mails} setMails={setMails}/>)}
      </div>
      <div className='flex-1'>
        {openEmail? 
        
        <div className='m-4 bg-gray-50 shadow-amber-50'>
          <hr/>
          <h2>Subject: {openEmail.subject}</h2>
          <p>From: {openEmail.from}</p>
          <p>Mailid: {openEmail.address}</p>
          <hr/>
          <p>Message: {openEmail.message}</p>
        </div>
        :<div className='m-4 flex justify-center text-center h-screen'>Click on an email to see email details</div>}
      </div>
    </div>
  )
}

export default App

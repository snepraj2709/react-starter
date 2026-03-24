
import type { Mail } from '../App'

interface MailCardProps {
  mail: Mail,
  setOpenEmail: (mail: Mail) => void,
  mails:Mail[]
  setMails:(mail:Mail[]) =>void
}

function Mailcard({ mail, setOpenEmail ,mails, setMails}: MailCardProps) {
    const { id, read,from, subject, time} = mail

  return (
    <div className={read ==='true'? "bg-gray-400 rounded-b-md shadow-2xl m-4": "bg-white rounded-b-md shadow-2xl m-4"} 
    onClick={()=>{
        setOpenEmail(mail)
    if (read === 'false') {
        const updatedMails = mails.map((mail) => {
            if (mail.id === id) {
                return { ...mail, read: 'true' }
            }
            return mail
        })
        setMails(updatedMails)
    }
   }
    }>
        <div>Subject :{subject}</div>
        <div>Sender : {from}</div>
        <div>Date: {time}</div>
    </div>
  )
}

export default Mailcard
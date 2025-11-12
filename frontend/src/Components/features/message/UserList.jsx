import { useConversation } from '../../../context/ConversationContext'
import { useNavigate } from 'react-router-dom'
import { useMessages } from '../../../context/MessageContext'

const UserList = ({ data, search, setIsSearching }) => {
  const { createConversation, createdConversationId } = useConversation()
  const {setConversationExist} = useMessages()
  const {
    setConversationID,
    conversationID,
    setReciverName,
    SelectRecieverName
  } = useMessages()
  const navigate = useNavigate()

  const handleChange = async reciever_id => {
    const conversationId = await createConversation(reciever_id)
    setConversationID(conversationId)
    setIsSearching(false)
    search.setSearch('')
    if (conversationId) {
      navigate(`/message/${conversationId}`)
      setConversationExist(true)
    }
  }

  return (
    <div className='w-full h-full overflow-y-scroll'>
      <div className='flex flex-col gap-4 '>
        {search.search.length > 0 ? (
          data.length > 0 ? (
            data.map(Data => (
              <div
                key={Data.user_Id}
                className='flex flex-col gap-4'
                onClick={() => handleChange(Data.user_Id)}
              >
                <div className='w-full h-16 flex gap-4 items-center bg-[rgba(0,0,0,.15)]'>
                  <div className='w-12 h-12 rounded-full'>
                    <img
                      className='w-full h-full rounded-full'
                      src='/vite.svg'
                      alt=''
                    />
                  </div>
                  <div>
                    <h1 className='text-white'>
                      {Data.first_name + ' ' + Data.last_name}
                    </h1>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p>No user Found</p>
          )
        ) : (
          ''
        )}
      </div>
    </div>
  )
}

export default UserList

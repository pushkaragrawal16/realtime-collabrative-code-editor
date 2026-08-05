import React, { useState } from 'react'
import{v4 as uuidv4} from 'uuid';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
const Home = () => {
  const [roomId, setroomId] = useState('');
  const [username, setusername] = useState('');
  const navigate=useNavigate();
 const createnewroom=(e)=>{
e.preventDefault();
const id=uuidv4();
setroomId(id);
toast.success('Created A new Room');
console.log(id);

  }
  const joinroom=()=>{
if(!roomId || !username){
  toast.error('roomId and username is required');
  return ;
}
navigate(`/editor/${roomId}`,{
  state:{
    username,
  },
  preventScrollReset:true,
});

  }
  const handleinputkey=(e)=>{
  if(e.code==='Enter')joinroom();
  }
  return (
    <div className='HomePagewrapper' style={{height:'100vh'}}>
      <div className='formpageWrapper'>
      <img src="/constellate.png" alt="constellate-image" style={{width:'50%',maxWidth:'400px',height:'50%'}}/>
      <h4 className='mainlabel'>Paste Invitation Room</h4>
      <div className='inputgroup'>
      <input type="text" className='inputbox' placeholder='Room-Id' onChange={(e)=>setroomId(e.target.value) } value={roomId} onKeyUp={handleinputkey}/>
      <input type="text" className='inputbox' placeholder='Username' onChange={(e)=>setusername(e.target.value)} value={username} onKeyUp={handleinputkey}/>
      <button className='btn joinbtn' onClick={joinroom}>Join</button>
      <div className='createinfo'> create new room &nbsp;
        <a href="/" className='createnewbtn' style={{color:'green'}} onClick={createnewroom}>new Room</a>

      </div>
      </div>
      </div>
    </div>
  )
}

export default Home
import { useState, useEffect } from 'react';
const Memos = ({ state }) => {
     const[memos, setMemos]=useState([]);
    const{contract} = state; 
    
    useEffect(()=>{
        const memosMessage= async()=>{
            const memos= await contract.getMemos();
            setMemos(memos); 
        }
        
        contract && memosMessage();
    }, [contract] );

return<>
<div class="container text-center">
    <div  class="row justify-content-start">
<h1>Messages</h1>
{ memos.map((memo)=>(

    <div class="row">
    <div class="col-6">
    <table class="table-striped">
      <thead>
    <tr>
      <th scope="col">Name</th>
      <th scope="col">Message</th>
      <th scope="col">Time</th>
      <th scope="col">From</th>
    </tr>
  </thead>   
        <tbody>
            <tr>
                <td>{memo.name}</td>
                <td>{memo.message}</td>
                <td>{memo.timestamp}</td>
                <td>{memo.from}</td>
            </tr>
        </tbody>
    </table>
</div></div> 


))}
</div></div>
</>
}
export default Memos
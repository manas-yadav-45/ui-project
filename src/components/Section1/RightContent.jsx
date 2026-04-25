import React from 'react'
import Rightcard from './Rightcard'

const RightContent = (props) => {
  return (
    <div className='h-full flex flex-nowrap overflow-x-auto gap-10 w-2/3 p-6'>
        {props.users.map(function(elem,idx){
            
            return <Rightcard key={idx} id={idx} img={elem.img} tag={elem.tag} intro={elem.intro}/>
        })}
    </div>
  )
}

export default RightContent 

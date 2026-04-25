import React from 'react'
import RightcardContent from './RightcardContent'

const Rightcard = (props) => {
    return (
        <div className='h-full w-80 shrink-0 rounded-4xl relative overflow-hidden'>
            <img className='h-full w-full object-cover' src={props.img} alt="" />
            <RightcardContent id={props.id} tag={props.tag}/>
        </div>
    )
}

export default Rightcard

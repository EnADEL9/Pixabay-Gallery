import React, {useState} from 'react'

const ImageSearch = ({searchText}) => {

    const [text, setText] = useState('')


    const onSubmit = (e) => {
        e.preventDefault();
         
        searchText(text)
    }
  return (
    <div className='max-w-sm overflow-hidden my-10 mx-auto rounded'>
        <form onSubmit={onSubmit} className='w-full max-w-sm'>
            <div className='flex items-center border-b border-b-2 border-teal-500 py-2'>
                <input onChange={e => setText(e.target.value)} className='py-1 px-2 text-gray-700 appearance-none leading-tight bg-transparent w-full focus:outline-none border-none mr-3' type='text' placeholder='Search Image Term..'/>
                    <button className='flex-shrink-0 bg-teal-500 hover:bg-teal-700 border-teal-500 hover:border-teal-700 py-1 px-2 rounded text-white border-4' type='submit'>Search</button>
            </div>
        </form>
      
    </div>
  )
}

export default ImageSearch

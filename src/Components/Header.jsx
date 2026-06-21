import React from 'react'
import logo from '../assets/logo.png'

export default function Header() {
  return (
      <>
    <div>

       <ul className='flex justify- gap-4 p-4'>
        <li>
            <img src={logo} alt="Logo" />
        </li>
        <li>

        my location

        </li>

        <li>
            <input
            value = "search"
            className='border-2 border-gray-300 rounded-md px-2 py-2
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
            />
        </li>
        

        <li>
            <button className='bg-blue-500 text-white px-4 py-2 rounded-md
            hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500' >
                Login
            </button>
        </li>
        

            <li>
                <button className='bg-green-500 text-white px-4 py-2 rounded-md
                hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500' >
                 My Cart
                </button>
            
        </li>
        

           

       </ul>

    </div>
    </>
  )
}

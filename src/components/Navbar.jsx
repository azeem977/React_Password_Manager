import React from 'react' 


const Navbar = () => {
  return (
    <nav className='bg-slate-800 text-white '> 
    <div className="flex justify-around  items-center px-4 h-16  ">
     <div className="logo font-bold text-2xl text-white">
      <span className='text-green-700'>&lt;</span>
      <span>pass</span><span className='text-green-700'>op/&gt;</span>
      
     </div>
    {/* <ul>
        <li className='flex  gap-6'>
            <a className='hover:font-bold' href="/">Home</a>
            <a className='hover:font-bold' href="/">About</a>
            <a className='hover:font-bold' href="/">Contact</a>


        </li>
    </ul> */}
    <button className='text-white bg-cyan-800 my-5 rounded-full flex justify-between  items-center ring-white ring-1'>
      <img  className='w-12 invert p-1 px-1.5'  src="git.svg" alt="github img" />
      <span className="font-bold px-2">Github</span>
    </button>

    </div>

    </nav>
  )
}

export default Navbar
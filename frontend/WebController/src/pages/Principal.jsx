import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { PiHouseBold, PiUserFill } from "react-icons/pi";
import { MdSettings, MdMenu, MdClose } from "react-icons/md";
import TelaLED from './TelaLED';
import BoiaStatus from './BoiaStatus';

export default function Principal() {
    const [menuAberto, setMenuAberto] = useState(false);

    return (
        <div className='flex h-screen font-sans'>
            {/* Sidebar responsivo */}
            <section className={`fixed z-30 inset-y-0 left-0 transform w-64 bg-gray-900 text-white
                p-4 transition-transform duration-300 ease-in-out md:relative md:translate-x-0
                ${menuAberto ? 'translate-x-0' : '-translate-x-full'}`} >
                <div className='flex items-center justify-between mb-6'>
                    <span className='text-xl font-bold'>Menu</span>
                    <button className='md:hidden' onClick={() => setMenuAberto(false)}> <MdClose className='w-5 h-5'/> </button>
                </div>

                <nav className='space-y-4'>
                    <Link to="/telaled" onClick={() => setMenuAberto(false)} className='flex items-center gap-4 p-2 rounded text-gray-300 hover:bg-gray-700'>
                        <PiHouseBold className='w-5 h-5' />
                        <span>Tela LED</span>
                    </Link>
                    <Link to="/BoiaStatus" onClick={() => setMenuAberto(false)} className='flex items-center gap-4 p-2 rounded text-gray-300 hover:bg-gray-700'>
                        <PiHouseBold className='w-5 h-5' />
                        <span>Status Boia</span>
                    </Link>
                </nav>
            </section>

            <section className='flex-1 p-6 bg-gray-100 text-black w-full overflow-auto'>
                <header className='flex items-center justify-between mb-6'>
                    <button className='text-gray-900 md:hidden' onClick={() => setMenuAberto(true)}>
                        <MdMenu className='w-6 h-6'/>
                    </button>
                </header>
                <main>
                    <Routes>
                        <Route path='/*' element={<TelaLED />} />
                        <Route path="/telaled" element={<TelaLED />} />
                        <Route path="/BoiaStatus" element={<BoiaStatus/>} />
                    </Routes>
                </main>
            </section>
        </div>
    )
}
import React from 'react';
import navLogo from '../assets/logo.png'

const Navbar = ({avaliableBalance}) => {
    return (
        <section className='px-20 flex items-center justify-between py-5'>
            <div>
                <img src={navLogo} alt="" />
            </div>

            <div className='flex items-center gap-10'>
                <a className='text-xl text-gray-500' href="##">Home</a>
                <a className='text-xl text-gray-500' href="##">Fixture</a>
                <a className='text-xl text-gray-500' href="##">Teams</a>
                <a className='text-xl text-gray-500' href="##">Schedules</a>

                <button className='border border-amber-500 px-5 py-2 flex items-center gap-2 text-blue-500 font-bold cursor-pointer bg-gray-50'><span className='text-orange-500 font-bold text-xl'>{avaliableBalance}</span>Taka</button>
            </div>
            
        </section>
    );
};

export default Navbar;
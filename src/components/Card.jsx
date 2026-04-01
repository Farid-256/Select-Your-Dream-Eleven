import React, { useState } from 'react';
import man from '../assets/Group.png'
import flag from '../assets/Group-2.png'

const Card = ({ player, setAvaliableBalance, avaliableBalance, purchasedPlayer, setPurchasedPlayer }) => {

    const [isSelected, setIsSelected] = useState(false)

    const handleSelected = (playerData) => {
        if (purchasedPlayer.length === 6) {
            alert('6 player already selected')
            return
        }
        
        if (avaliableBalance < playerData.price) {
            alert('Not Enough Money')
            return
        }
        else {
            setIsSelected(true)
            setAvaliableBalance(avaliableBalance - playerData.price)
            setPurchasedPlayer([...purchasedPlayer, playerData])
        }

    }
    return (
        <section className='border border-gray-100 p-2 rounded-xl space-y-2 bg-amber-50 hover:bg-blue-50'>
            <div>
                <img className='w-[420px] h-[450px] object-cover rounded-md' src={player.image} alt="" />
            </div>

            <div className='flex gap-2'>
                <img src={man} alt="" />
                <h3>{player.name}</h3>
            </div>

            <div className='flex items-center justify-between'>
                <div className='flex gap-2 items-center'>
                    <img src={flag} alt="" />
                    <h3>{player.country}</h3>
                </div>
                <h3 className='border border-gray-200 rounded-md px-5 py-2'>{player.role}</h3>
            </div>
            <hr className='text-gray-200'></hr>

            <div>
                <h3>Rating: {player.rating}</h3>
            </div>

            <div className='flex justify-between items-center'>
                <h3>{player.battingStyle}</h3>
                <h3>{player.bowlingStyle}</h3>
            </div>

            <div className='flex items-center justify-between'>
                <h3>Price: {player.price}</h3>
                <button onClick={() => handleSelected(player)} disabled={isSelected} className='px-5 py-2 border border-amber-500 rounded-md cursor-pointer hover:bg-amber-300 hover:text-blue-500'>{isSelected === true ? 'Selected' : 'Choose Player'}</button>
            </div>
        </section>
    );
};

export default Card;
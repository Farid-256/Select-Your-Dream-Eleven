import React from 'react';

const SelectedPlayers = ({ purchasedPlayer, removePlayer }) => {
    console.log(purchasedPlayer)


    return (
        <section className='w-[90%] mx-auto '>

            {
                purchasedPlayer.map((player)=> <div className='flex items-center justify-between border border-yellow-200 rounded-md p-2 mt-2'>
                    <div className='flex items-center gap-5'>
                        <div key={player.id}>
                            <img width={70} height={40} src={player.image} alt="img" />
                        </div>

                        <div>
                            <h3 className='text-xl font-bold'>{player.name}</h3>
                            <h6 className=' text-gray-400'>{player.role}</h6>
                        </div>
                    </div>

                    <div>
                        <button onClick={() => removePlayer(player)} className='px-6 py-2 bg-yellow-300 rounded-sm text-red-600 font-bold cursor-pointer hover:bg-yellow-200 hover:text-red-900'>Delete</button>
                    </div>
                </div>)
            }


        </section>
    );
};

export default SelectedPlayers;
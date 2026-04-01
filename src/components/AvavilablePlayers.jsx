import React, { use } from 'react';

import Card from './Card';

const AvavilablePlayers = ({ playersPromise, setAvaliableBalance, avaliableBalance, purchasedPlayer, setPurchasedPlayer }) => {
    const playerData = use(playersPromise)

    return (
        <section className='w-[90%] mx-auto grid grid-cols-3 gap-5 py-10'>
            {
                playerData.map(player => <Card setPurchasedPlayer = {setPurchasedPlayer} purchasedPlayer = {purchasedPlayer} avaliableBalance = {avaliableBalance} setAvaliableBalance = {setAvaliableBalance} player={player}></Card>)
            }


            
        </section>
    );
};

export default AvavilablePlayers;
import React from 'react';
import { FaFlag, FaUserAlt } from 'react-icons/fa';
import CardDesign from '../../ui/CardDesign';

const AvailablePlayers = ({players,coin, setCoin, setSelectedPlayers, selectedPlayers}) => {
    //console.log(players)
    return (
     
         <div className='container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'>


        {players.map((player, index) => {
            return <CardDesign key={index} player={player} setCoin={setCoin} coin={coin} selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers}></CardDesign>})
        }

        
    </div>
    );
};

export default AvailablePlayers;
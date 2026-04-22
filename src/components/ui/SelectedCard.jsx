import React from 'react';
import { FaUser } from 'react-icons/fa';
import { MdDelete } from 'react-icons/md';

const SelectedCard = ({player, deleteSelectedPlayer}) => {
    return (
        <div>
            <div className='flex items-center gap-6 justify-between p-5 rounded-2xl border'> 
                    <div className='flex items-center gap-8'>
                        <img className='h-20 w-auto' src={player.playerImage} alt="" />
                        <div>
                            <h2 className='flex items-center gap-2 font-semibold text-xl'><FaUser></FaUser> {player.playerName}</h2>
                            <p>{player.playerType}</p>
                        </div>
                    </div>
                <button className='btn text-red-500' onClick={() => deleteSelectedPlayer(player)}><MdDelete></MdDelete></button>
                </div>
        </div>
    );
};

export default SelectedCard;
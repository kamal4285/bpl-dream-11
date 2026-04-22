import React from 'react';
import SelectedCard from '../../ui/SelectedCard';

const SelectedPlayers = ({selectedPlayers, setSelectedPlayers, coin, setCoin}) => {
    //console.log(selectedPlayers, "selectedPlayers")
    const deleteSelectedPlayer = (player) => {
    //console.log(player);
        const filteredPlayers = selectedPlayers.filter(selectedPlayer => selectedPlayer.playerName != player.playerName)
        console.log(filteredPlayers)
        setSelectedPlayers(filteredPlayers)
        setCoin(coin + player.price)
    }

    return (
        <div className='space-y-5'>
            {selectedPlayers.length === 0 ? 
            <div className='h-400px flex flex-col items-center justify-center'>
                <h2 className='font-semibold text-xl'>No data selected yet</h2>
                <p>Go to available tab to select player</p>
            </div> 
            : selectedPlayers.map((player, index) => {
                return (
                    <SelectedCard key={index} player={player} deleteSelectedPlayer={deleteSelectedPlayer}></SelectedCard>
                );
            })}
        </div>
    );
};

export default SelectedPlayers;
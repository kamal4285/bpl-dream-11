import React, { use, useState } from 'react';
import AvailablePlayers from '../homepage/availablePlayers/AvailablePlayers';
import SelectedPlayers from './selectedPlayers/SelectedPlayers';

const Players = ({playerPromise,coin, setCoin}) => {
    const players = use(playerPromise);
    //console.log(players);
//change state
    const [selectedType, setSelected] = useState('available');

    const [selectedPlayers, setSelectedPlayers] = useState([]);
    

    return (
        <div className='container mx-auto my-14'>
            
        <div className='flex justify-between gap-4 items-center mb-5'>
            {selectedType === 'available' ? <h2 className='font-bold text-xl'>Available Players ({players.length-selectedPlayers.length})</h2> : <h2 className='font-bold text-xl'>Selected Players ({selectedPlayers.length}/{players.length})</h2>}
            <div className=''>
                <button onClick={() => setSelected('available')} className={`btn ${selectedType === "available" ? "btn-primary" : "btn"} rounded-r-none rounded-lg`}>Available</button>
                <button onClick={() => setSelected('selected')} className={`btn ${selectedType === "selected" ? "btn-primary" : "btn"} rounded-l-none rounded-lg`}>Selected ({selectedPlayers.length})</button>

            </div>
        </div>

        {selectedType === 'available' ?<AvailablePlayers players={players} setCoin={setCoin} coin={coin} setSelectedPlayers={setSelectedPlayers} selectedPlayers={selectedPlayers}></AvailablePlayers> : <SelectedPlayers selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers} setCoin={setCoin} coin={coin}></SelectedPlayers>}
        </div>
    );
};

export default Players;
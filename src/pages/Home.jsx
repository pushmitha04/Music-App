import React, { useContext } from 'react'
import { AlbumContextAPI } from '../context/AlbumContext'
import Siderbar from '../components/home/Siderbar';
import { Outlet } from 'react-router-dom';
import CustomAudioPlayer from 'react-pro-audio-player';

const Home = () => {
      let {songs,setSongs,isPlaying,setIsPlaying,currentSongIndex,setCurrentSongIndex}=useContext(AlbumContextAPI)
  
  
  return (
    <>
    <div className="flex bg-slate-800 min-h-[calc(100vh-70px)]">
      <Siderbar/>
      <Outlet/>
    </div>
    {currentSongIndex !== null && (
    <div className='fixed bottom-0 w-full'>
        <CustomAudioPlayer
        songs={songs}
        isPlaying={isPlaying}
        currentSongIndex={currentSongIndex}
        onPlayPauseChange={setIsPlaying}
        onSongChange={setCurrentSongIndex}
        songUrlKey="songURL"
        songNameKey="songName"
        songThumbnailKey="songThumbnailURL" 
        songSingerKey="songSinger"
      />
    </div>
    )}
    </>
  )
}

export default Home
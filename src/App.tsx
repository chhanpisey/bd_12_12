import { useState, useRef, useEffect } from 'react'
import './App.css'

// Import videos
import rotateVideo from './assets/rotate.mp4'
import introVideo from './assets/intro.mp4'
import bgVideo from './assets/bg.mp4'
import sadVideo from './assets/sad.mp4'

// Import images
import pfImg from './assets/1.jpg'
import img2 from './assets/2.jpg'
import img3 from './assets/3.jpg'
import img4 from './assets/4.jpg'
import img5 from './assets/5.jpg'
import img6 from './assets/6.jpg'
import img7 from './assets/7.jpg'
import messageBg from './assets/8.jpg'
import giftImg from './assets/9.jpg'
import womanImg from './assets/woman.png'
import appleImg from './assets/apple.png'
import messageImg from './assets/message.png'
import giftIcon from './assets/gift.png'

// Import GIF
import cakeGif from './assets/birthday-cake.gif'

// Import audio
import songAudio from './assets/song.mp3'

function App() {
  const [showRotate, setShowRotate] = useState(true)
  const [ended, setEnded] = useState(false)
  const [loading, setLoading] = useState(false)
  const [showSecondPage, setShowSecondPage] = useState(false)
  const [showNoPage, setShowNoPage] = useState(false)
  const [showYesPage, setShowYesPage] = useState(false)
  const [showPfPage, setShowPfPage] = useState(false)
  const [showImgpage, setShowImgpage] = useState(false)
  const [showMessagePage, setShowMessagePage] = useState(false)
  const [showGiftPage, setShowGiftPage] = useState(false)

  const rotateRef = useRef<HTMLVideoElement>(null)
  const introRef = useRef<HTMLVideoElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)

  // Play rotate video
  useEffect(() => {
    rotateRef.current?.play().catch(() => {})
  }, [])

  // Play background audio only on Gift Page
  useEffect(() => {
    if (!audioRef.current) return

    if (showGiftPage) {
      audioRef.current.play().catch(() => {})
    } else {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
  }, [showGiftPage])

  const handleRotateEnd = () => {
    setShowRotate(false)
    if (introRef.current) {
      introRef.current.load()
      introRef.current.play().catch(() => {})
    }
  }

  const handleIntroEnd = () => setEnded(true)

  const handleClick = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setShowSecondPage(true)
    }, 2000)
  }

  const handleNo = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setShowNoPage(true)
    }, 2000)
  }

  const handleYes = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setShowYesPage(true)
    }, 2000)
  }

  const handlePf = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setShowYesPage(false)
      setShowPfPage(true)
    }, 2000)
  }

  const handleImg = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setShowYesPage(false)
      setShowImgpage(true)
    }, 2000)
  }

  const handleMessage = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setShowYesPage(false)
      setShowMessagePage(true)
    }, 2000)
  }

  const handleGift = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setShowYesPage(false)
      setShowGiftPage(true)
    }, 2000)
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* Rotate video */}
      {showRotate && (
        <video
          ref={rotateRef}
          autoPlay
          muted
          className="absolute inset-0 w-full h-full object-cover"
          onEnded={handleRotateEnd}
        >
          <source src={rotateVideo} type="video/mp4" />
        </video>
      )}

      {/* Intro video */}
      {!showRotate && !showSecondPage && !showNoPage && !showYesPage && !showPfPage && (
        <div className="video-wrapper w-full h-full">
          <video
            ref={introRef}
            autoPlay
            muted
            className="w-full h-full object-cover"
            onEnded={handleIntroEnd}
          >
            <source src={introVideo} type="video/mp4" />
          </video>

          {/* Blur + button */}
          {ended && !loading && (
            <>
              <div className="absolute inset-0 backdrop-blur-md bg-black/20"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  className="bg-blue-800 text-white px-4 py-2 rounded-md shadow-lg"
                  onClick={handleClick}
                >
                  Click Me
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-white">
          <img src={cakeGif} alt="Loading..." className="w-40 h-40" />
        </div>
      )}

      {/* Second page */}
      {showSecondPage && !showNoPage && !showYesPage && !loading && !showPfPage && !showImgpage && !showMessagePage && !showGiftPage && (
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <video
            autoPlay
            muted
            loop
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={bgVideo} type="video/mp4" />
          </video>

          <div className="absolute p-4 text-white text-center inset-0 flex flex-col items-center justify-center backdrop-blur-xs bg-black/10">
            <h1 className="text-5xl font-bold shadow-lg">Happy Birthday to you!</h1>
            <p className='text-lg mt-4'>Do you want to see more ?</p>

            <div className='mt-20 flex justify-between items-center'>
              <button 
                className="bg-green-600 text-white px-4 py-2 rounded-md shadow-lg mr-10"
                onClick={handleYes}
              >
                Yes
              </button>
              <button 
                className="bg-red-600 text-white px-4 py-2 rounded-md shadow-lg"
                onClick={handleNo}
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}

      {/* No page */}
      {showNoPage && !showYesPage && !loading && !showPfPage && !showImgpage && !showMessagePage && !showGiftPage && (
        <div className="w-full h-full flex flex-col bg-black items-center justify-center p-4 text-center text-white">
          <video
            autoPlay 
            muted
            loop
            className="object-cover mb-8 w-45 h-45"
          >
            <source src={sadVideo} type="video/mp4" />
          </video>
          
          <h1 className="text-4xl font-bold mb-4">Aww!</h1>
          <p className="text-lg">lets try again to click on yes button</p>

          <button className='mt-10 bg-blue-800 text-white px-4 py-2 rounded-md shadow-lg' 
            onClick={() => {
              setShowNoPage(false)
              setShowSecondPage(true)
            }}
          >
            Try Again
          </button>
        </div>
      )}

      {/* Yes page */}
      {showYesPage && !loading && (
        <div className="w-full h-full flex flex-col items-center justify-center text-center text-black">
          <h1 className="text-4xl font-bold mb-8">These are for you !</h1>
          <div className='flex justify-between items-center space-x-10'>
            <img src={womanImg} alt="pf" className='w-15 h-15 hover:scale-105' onClick={handlePf}/>
            <img src={appleImg} alt="photo" className='w-15 h-15 hover:scale-105' onClick={handleImg}/>
            <img src={messageImg} alt="wish" className='w-15 h-15 hover:scale-105' onClick={handleMessage}/>
            <img src={giftIcon} alt="gift" className='w-12 h-12 hover:scale-105' onClick={handleGift}/>
          </div>
          <button
            className='mt-20 bg-black text-white px-4 py-2 rounded-md shadow-lg' 
            onClick={() => {
              setShowYesPage(false)
              setShowSecondPage(true)
            }}
          >
            Home
          </button>
        </div>
      )}

      {/* Profile page */}
      {showPfPage && !loading && (
        <div className="w-full h-full flex flex-col items-center justify-center 
                        text-center text-black p-4 bg-linear-to-b from-white to-black"
        >
          <h1 className="text-4xl font-bold mb-4">Happy Birthday!</h1>
          <p className="text-md mb-6">Here is a little about you</p>
          <img src={pfImg} alt="Profile" className='w-60 h-70 rounded-md mb-8 object-cover border-2 border-gray-300'/>
          <p className="text-xl mb-2 font-bold text-white">Chorn Sreyroth</p>
          <p className="text-md mb-4 text-justify indent-10 text-white">
            Bold, confident, and independent — 
            always stands up for what she believes in, 
            approaches life with determination, and radiates inner strength.
          </p>
          <button
            className='mt-10 bg-white px-4 py-2 rounded-md shadow-lg' 
            onClick={() => {
              setShowPfPage(false)
              setShowYesPage(true)
            }}
          >
            Back
          </button>
        </div>
      )}

      {/* Image page */}
      {showImgpage && !loading && (
        <div className="w-full h-full flex flex-col items-center justify-center 
                        text-center text-black p-4 bg-linear-to-b from-white to-black"
        >
          <p className="text-lg mb-4">This is your memories</p>
          <div className='grid grid-cols-2 gap-2 p-2 rounded-md bg-white/10 border-2 border-white/20 backdrop-blur-md'>
            {[img2, img3, img4, img5, img6, img7].map((img, i) => (
              <img key={i} src={img} alt={`img${i+2}`} className='w-40 h-40 object-cover rounded-md'/>
            ))}
          </div>
          <button
            className='mt-10 bg-white px-4 py-2 rounded-md shadow-lg'
            onClick={() => {
              setShowImgpage(false)
              setShowYesPage(true)
            }}
          >
            Back
          </button>
        </div>
      )}

      {/* Message Page */}
      {showMessagePage && !loading && (
        <div
          className="w-full min-h-screen flex flex-col items-center justify-center text-center text-white p-4"
          style={{ backgroundImage: `url(${messageBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
          <h1 className="text-4xl font-bold mb-4">Happy Birthday!</h1>
          <p className="text-md mb-6 text-justify indent-10 p-4">
            Wishing you a day filled with love, joy, and unforgettable moments.
            May this year bring you closer to your dreams and surround you with happiness.
            Cheers to another year of amazing adventures ahead!
            
            May you be blessed with good health, boundless energy, and the courage
            to chase new opportunities. May laughter light up your days and calm
            moments restore your spirit.

            I hope you find success in your passions, warm friendships that uplift you,
            and small surprises that make each day special. Keep shining — the world
            is better with you in it.
          </p>
          <button
            className="mt-8 bg-white text-black px-4 py-2 rounded-md shadow-lg"
            onClick={() => {
              setShowMessagePage(false);
              setShowYesPage(true);
            }}
          >
            Back
          </button>
        </div>
      )}

      {/* Gift Page */}
      {showGiftPage && !loading && (
        <div className="w-full h-full flex flex-col items-center justify-center text-center text-black p-4">
          <img src={giftImg} alt="Gift" className='w-60 h-100 mb-8 object-cover animate-bounce'/>
          <button
            className='mt-10 bg-white px-4 py-2 rounded-md shadow-lg' 
            onClick={() => {
              setShowGiftPage(false)
              setShowYesPage(true)
            }}
          >
            Back
          </button>
        </div>
      )}

      {/* Hidden Audio */}
      <audio ref={audioRef} src={songAudio} loop></audio>
    </div>
  )
}

export default App

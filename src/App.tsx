import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export default function App() {
  const [stage, setStage] = useState('intro')
  const [countdown, setCountdown] = useState(3)
  const [page, setPage] = useState(0)

  const [noPosition, setNoPosition] = useState({
    x: 0,
    y: 0,
  })

  const [cursor, setCursor] = useState({
    x: 0,
    y: 0,
  })

  const [sparks, setSparks] = useState<
    { id: number; x: number; y: number }[]
  >([])

  const audioRef = useRef<HTMLAudioElement | null>(null)

  const photos = [
    '/photos/foto1.jpeg',
    '/photos/foto2.jpeg',
    '/photos/foto3.jpeg',
    '/photos/foto4.jpeg',
  ]

  const captions = [
    'aku masih nyimpen versi kita yang ini',
    'hari itu kamu ketawa sampai lupa pulang',
    'dan semesta terasa lebih ringan',
    'mungkin ini alasanku sulit lupa',
  ]

  useEffect(() => {
    if (stage === 'intro') {
      const timer = setTimeout(() => {
        setStage('question')
      }, 6000)

      return () => clearTimeout(timer)
    }
  }, [stage])

  useEffect(() => {
    if (stage === 'countdown' && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown((prev) => prev - 1)
      }, 1000)

      return () => clearTimeout(timer)
    }

    if (countdown === 0 && stage === 'countdown') {
      setStage('waterfall')
    }
  }, [countdown, stage])

  useEffect(() => {
    if (stage === 'waterfall') {
      const timer = setTimeout(() => {
        setStage('gallery')
      }, 3500)

      return () => clearTimeout(timer)
    }
  }, [stage])

  const moveButton = () => {
    setNoPosition({
      x: Math.random() * 300 - 150,
      y: Math.random() * 200 - 100,
    })
  }

  const startExperience = async () => {
    setStage('countdown')

    try {
      if (audioRef.current) {
        audioRef.current.volume = 0.4
        await audioRef.current.play()
      }
    } catch (err) {
      console.log(err)
    }
  }

  const createSpark = (e: React.MouseEvent<HTMLDivElement>) => {
    const newSpark = {
      id: Date.now(),
      x: e.clientX,
      y: e.clientY,
    }

    setSparks((prev) => [...prev, newSpark])

    setTimeout(() => {
      setSparks((prev) =>
        prev.filter((spark) => spark.id !== newSpark.id)
      )
    }, 1200)
  }

  return (
    <div
      onClick={createSpark}
      onMouseMove={(e) =>
        setCursor({
          x: e.clientX,
          y: e.clientY,
        })
      }
      className="relative min-h-screen overflow-hidden bg-[#050507] text-white flex items-center justify-center"
    >

      {/* MUSIC */}
      <audio
        ref={audioRef}
        loop
        src="/music/bg-music.mp3"
      />

      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,105,180,0.15),transparent_30%),radial-gradient(circle_at_bottom,rgba(168,85,247,0.12),transparent_35%)]" />

      {/* DEPTH */}
      <div className="absolute w-[900px] h-[900px] rounded-full bg-fuchsia-500/10 blur-[180px]" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-pink-400/10 blur-[140px]" />

      {/* GLOW */}
      <motion.div
        animate={{
          opacity: [0.4, 0.7, 0.4],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,105,180,0.08),transparent_50%)] blur-3xl"
      />

      {/* CURSOR TRAIL */}
      <motion.div
        animate={{
          x: cursor.x - 10,
          y: cursor.y - 10,
        }}
        transition={{
          type: 'spring',
          damping: 20,
          stiffness: 200,
        }}
        className="
          fixed
          z-[9999]
          w-5
          h-5
          rounded-full
          bg-pink-300/40
          blur-md
          pointer-events-none
        "
      />

      {/* STARS */}
      {[...Array(40)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [1, 1.4, 1],
          }}
          transition={{
            duration: 2 + Math.random() * 4,
            repeat: Infinity,
          }}
          className="absolute bg-white rounded-full"
          style={{
            width: `${Math.random() * 3 + 1}px`,
            height: `${Math.random() * 3 + 1}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}

      {/* FIREWORKS */}
      {sparks.map((spark) => (
        <div key={spark.id}>
          {[...Array(12)].map((_, i) => {
            const angle = (i / 12) * Math.PI * 2
            const distance = 80

            return (
              <motion.div
                key={i}
                initial={{
                  x: spark.x,
                  y: spark.y,
                  opacity: 1,
                  scale: 1,
                }}
                animate={{
                  x: spark.x + Math.cos(angle) * distance,
                  y: spark.y + Math.sin(angle) * distance,
                  opacity: 0,
                  scale: 0,
                }}
                transition={{
                  duration: 1,
                  ease: 'easeOut',
                }}
                className="fixed z-[9999] pointer-events-none"
              >
                <div className="relative">
                  <div className="w-3 h-3 rounded-full bg-pink-300 shadow-[0_0_20px_rgba(255,105,180,0.9)]" />

                  <div className="absolute inset-0 animate-ping rounded-full bg-pink-400 opacity-40" />
                </div>
              </motion.div>
            )
          })}
        </div>
      ))}

      <AnimatePresence mode="wait">

        {/* INTRO */}
        {stage === 'intro' && (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
          >

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-pink-100/40 tracking-[0.3em] uppercase text-xs mb-6"
            >
              a little thing for you
            </motion.p>

            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="
                text-3xl
                sm:text-5xl
                md:text-7xl
                font-black
                tracking-[-0.08em]
                leading-[0.95]
                bg-gradient-to-b
                from-pink-50
                via-pink-200
                to-pink-500
                bg-clip-text
                text-transparent
              "
            >
              some people
              <br />
              still feel like home
              <br />
              even after becoming
              <br />
              a memory
            </motion.h1>

          </motion.div>
        )}

        {/* QUESTION */}
        {stage === 'question' && (
          <motion.div
            key="question"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10 text-center px-6"
          >

            <h1 className="text-5xl sm:text-6xl md:text-8xl font-black tracking-[-0.08em] leading-[0.85] bg-gradient-to-b from-pink-100 via-pink-300 to-pink-500 bg-clip-text text-transparent">
              masih ada aku
              <br />
              di hati kamu?
            </h1>

            <p className="mt-8 text-pink-100/60 max-w-xl mx-auto leading-[1.8]">
              walaupun semuanya berubah,
              sebagian dari aku masih tinggal di kamu.
            </p>

            <div className="relative flex items-center justify-center gap-5 mt-14 h-32">

              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                onClick={startExperience}
                className="px-10 py-4 rounded-full bg-gradient-to-b from-pink-100 to-pink-300 text-black font-semibold tracking-[0.2em] shadow-[0_10px_30px_rgba(255,105,180,0.3)]"
              >
                YES
              </motion.button>

              <motion.button
                animate={{
                  x: noPosition.x,
                  y: noPosition.y,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 300,
                }}
                onMouseEnter={moveButton}
                onClick={moveButton}
                className="absolute px-10 py-4 rounded-full bg-pink-950/20 backdrop-blur-xl border border-pink-200/10 text-pink-100/70"
              >
                NO
              </motion.button>

            </div>
          </motion.div>
        )}

        {/* COUNTDOWN */}
        {stage === 'countdown' && (
          <motion.div
            key="countdown"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <motion.h1
              key={countdown}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.5, opacity: 0 }}
              className="text-[7rem] md:text-[14rem] font-black tracking-[-0.08em] bg-gradient-to-b from-pink-100 to-pink-500 bg-clip-text text-transparent"
            >
              {countdown}
            </motion.h1>
          </motion.div>
        )}

        {/* WATERFALL */}
        {stage === 'waterfall' && (
          <motion.div
            key="waterfall"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 overflow-hidden"
          >

            {[...Array(80)].map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  y: -200,
                  opacity: 0,
                }}
                animate={{
                  y: '120vh',
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 1.5 + Math.random(),
                  repeat: Infinity,
                  delay: Math.random() * 2,
                  ease: 'linear',
                }}
                className="absolute rounded-full blur-sm"
                style={{
                  left: `${Math.random() * 100}%`,
                  width: `${Math.random() * 4 + 2}px`,
                  height: `${Math.random() * 100 + 50}px`,
                  background:
                    'linear-gradient(to bottom, rgba(255,192,203,0.9), rgba(255,255,255,0.05))',
                }}
              />
            ))}

            <div className="absolute inset-0 flex items-center justify-center">
              <h1 className="text-4xl md:text-7xl font-black text-center tracking-[-0.08em] bg-gradient-to-b from-pink-100 to-pink-500 bg-clip-text text-transparent">
                every memory
                <br />
                still glows
              </h1>
            </div>

          </motion.div>
        )}

        {/* GALLERY */}
        {stage === 'gallery' && (
          <motion.div
            key="gallery"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10 flex flex-col items-center justify-center px-6"
          >

            <motion.div
              key={page}
              drag="x"
              dragConstraints={{
                left: 0,
                right: 0,
              }}
              whileTap={{
                cursor: 'grabbing',
              }}
              onDragEnd={(e, info) => {

                if (info.offset.x < -80) {
                  if (page < photos.length - 1) {
                    setPage((prev) => prev + 1)
                  } else {
                    setStage('ending')
                  }
                }

                if (info.offset.x > 80) {
                  if (page > 0) {
                    setPage((prev) => prev - 1)
                  }
                }
              }}
              initial={{
                opacity: 0,
                scale: 0.9,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 0.5,
              }}
              className="
                relative
                w-[320px]
                sm:w-[360px]
                md:w-[420px]
                h-[520px]
                md:h-[620px]
                rounded-[2.5rem]
                overflow-hidden
                cursor-grab
                border
                border-pink-200/10
                shadow-[0_20px_100px_rgba(255,105,180,0.18)]
                bg-black/40
                backdrop-blur-xl
              "
            >

              <img
                src={photos[page]}
                alt="memory"
                draggable={false}
                className="w-full h-full object-cover select-none"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-8">

                <h2 className="text-3xl font-black tracking-[-0.05em] bg-gradient-to-b from-pink-100 to-pink-400 bg-clip-text text-transparent">
                  our memories
                </h2>

                <p className="text-pink-100/70 mt-3 leading-[1.8] text-sm">
                  {captions[page]}
                </p>

                <p className="text-pink-100/50 mt-3 text-sm">
                  swipe left or right ✨
                </p>

              </div>

            </motion.div>

            <div className="flex gap-2 mt-6">
              {photos.map((_, index) => (
                <div
                  key={index}
                  className={`
                    h-2 rounded-full transition-all duration-300
                    ${page === index
                      ? 'w-10 bg-pink-300'
                      : 'w-2 bg-pink-300/30'
                    }
                  `}
                />
              ))}
            </div>

          </motion.div>
        )}

                {/* ENDING */}
        {stage === 'ending' && (
          <motion.div
            key="ending"
            initial={{
              opacity: 0,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              scale: [1, 1.02, 1],
            }}
            transition={{
              opacity: {
                duration: 1.2,
              },
              scale: {
                duration: 10,
                repeat: Infinity,
              },
            }}
            className="relative w-full min-h-screen overflow-hidden flex items-center justify-center px-6"
          >

            {/* DREAMY BACKGROUND */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,105,180,0.12),transparent_30%),radial-gradient(circle_at_bottom,rgba(168,85,247,0.1),transparent_35%)]" />

            {/* BIG GLOW */}
            <div className="absolute w-[700px] h-[700px] rounded-full bg-pink-500/10 blur-[140px]" />

            {/* FLOATING LIGHT */}
            {[...Array(25)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.2, 1, 0.2],
                }}
                transition={{
                  duration: 3 + Math.random() * 4,
                  repeat: Infinity,
                }}
                className="absolute rounded-full bg-pink-200"
                style={{
                  width: `${Math.random() * 4 + 2}px`,
                  height: `${Math.random() * 4 + 2}px`,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  opacity: 0.5,
                }}
              />
            ))}

            {/* FLOATING PHOTOS */}
            {[
              { x: '18%', y: '22%', rotate: -8 },
              { x: '78%', y: '18%', rotate: 6 },
              { x: '12%', y: '65%', rotate: -10 },
              { x: '82%', y: '70%', rotate: 8 },
              { x: '28%', y: '82%', rotate: -5 },
              { x: '72%', y: '82%', rotate: 5 },
            ].map((pos, i) => (

              <motion.img
                key={i}
                src={photos[i % photos.length]}
                initial={{
                  opacity: 0,
                  scale: 0.6,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: [0, -10, 0],
                }}
                transition={{
                  delay: i * 0.2,
                  duration: 4,
                  repeat: Infinity,
                }}
                className="
                  absolute
                  w-28
                  h-36
                  md:w-40
                  md:h-52
                  object-cover
                  rounded-[2rem]
                  border
                  border-white/10
                  shadow-[0_20px_60px_rgba(255,105,180,0.18)]
                "
                style={{
                  left: pos.x,
                  top: pos.y,
                  rotate: `${pos.rotate}deg`,
                }}
              />

            ))}

            {/* CENTER TEXT */}
            <div className="relative z-10 text-center max-w-4xl">

              <motion.p
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.3,
                }}
                className="text-pink-200/70 tracking-[0.4em] uppercase text-sm mb-6"
              >
                for you, always
              </motion.p>

              <motion.h1
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.6,
                }}
                className="
                  text-5xl
                  sm:text-6xl
                  md:text-8xl
                  font-black
                  tracking-[-0.08em]
                  leading-[0.85]
                  bg-gradient-to-b
                  from-pink-50
                  via-pink-200
                  to-pink-500
                  bg-clip-text
                  text-transparent
                  drop-shadow-[0_0_40px_rgba(255,105,180,0.2)]
                "
              >
                you are still
                <br />
                my favorite place
              </motion.h1>

              <motion.p
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                transition={{
                  delay: 1,
                }}
                className="
                  mt-10
                  text-pink-100/60
                  max-w-2xl
                  mx-auto
                  leading-[2]
                  text-sm
                  md:text-lg
                "
              >
                and if someday
                you forget about me,
                <br /><br />
                i hope at least
                this little website
                reminds you
                that someone once
                loved you completely.
              </motion.p>

            </div>

          </motion.div>
        )}  

      </AnimatePresence>

    </div>
  )
}
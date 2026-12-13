import { useEffect } from 'react'
import { env } from './config'
// import { env } from './config'


function App() {
  useEffect(() => {
    // async function start() {
    //   try {
    //     console.log("backendUrl", env.backendUrl);
    //     if (typeof (env.backendUrl) == "string") {

    //       const res = await fetch(env.backendUrl)
    //       if (res) {

    //         console.log("res", res)
    //       } else {
    //         console.log("res empty");
    //       }
    //     }
    //   } catch (error) {
    //     console.error("Error fetch backend url ", error);
    //   }
    // }
    // start()
    console.log("env",env);
  }, [])

  return (
    <>
      <section id="center">
        <p>Finaly it is on cloudanary</p>
      </section>
    </>
  )
}

export default App

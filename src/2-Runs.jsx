import { useState } from "react"


export default function Bangladesh(){
    const [runs, countRuns] = useState(0)
    const [sixes, setSixes] = useState(0)
    const [fours, setFours] = useState(0)


    const oneRunHandle = () =>{
        const runUpdated = runs + 1;
        countRuns(runUpdated)
    }
    const twoRunHandle = () =>{
        const runUpdated = runs + 2;
        countRuns(runUpdated)
    }
    const fourRunHandle = () =>{
        const runUpdated = runs + 4;
        const foursUpdated = fours + 1;
        setFours(foursUpdated)
        countRuns(runUpdated)
    }
    const sixRunHandle = () =>{
        const runUpdated = runs + 6;
        const updatedSixes = sixes + 1;
        setSixes(updatedSixes)
        countRuns(runUpdated)
    }


    return( 
        <div> 
            <h3>Team: Bangladesh</h3>
            <h2>Batsman: Tamim Iqbal</h2>
            {
                runs >= 50 && <p>Your score is 50 & You did Half century.</p>
            }
            {
                runs >= 100 && <p>Congratulation, Your score is 100.YEAH! You did Century......</p>
            }
            <p><small>Six's count: {sixes}</small></p>
            <p><small>Fours count: {fours}</small></p>
            <h1>Score: {runs}</h1>
            <button onClick={oneRunHandle}>1 Run</button>
            <button onClick={twoRunHandle}>2 Run</button>
            <button onClick={fourRunHandle}>4 Run</button>
            <button onClick={sixRunHandle}>6 Run</button>
        </div>
    )
}
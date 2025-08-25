import React, { useState } from 'react'
import { useEffect } from 'react';

function Music() {
    const [music, setMusic] = useState([])

    const getMusic = async () => {
        try {
            const url = "https://api.restful-api.dev/objects";

            const response = await axios.get(url, {
                headers: {
                    "content-type": "application/json",
                    "access-control-allow-origin": "http://localhost:5173/"
                }
            });
            setMusic(response.data)
        } catch (error) {
            console.log("could not fetch music")
        }
    }
    useEffect(() => {
        getMusic();
    }, [])

    console.log(music)

    return (
        <div>
            <h1>Electronics List</h1>
            <div className='grid grid-cols-12'>
                {music.map((item) => (
                    <div key={item.id} ClassName='col-span-4  bg-amber-200 gap-2'>
                        <div>{item.name}</div>
                    <div>
                          
                        {item.data ? (
                            <div>
                                {Object.entries(item.data).map(([key, value]) => (
                                    <div key={key}>
                                        {key}:  {value}
                                    </div>
                                      
                                    ))}
                            </div>
                        ) : (
                            <div>No extra </div>
                        )
                        }
                        </div>
                    </div>
                ))}
            </div>
        </div>
     )             
}
 export default Music

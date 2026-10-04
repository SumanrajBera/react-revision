import React, { useEffect, useRef, useState } from 'react'
import './CounterPract.css'

export const CounterPract = () => {
    const [count, setCount] = useState(0)
    const firstRender = useRef(true)

    function add() {
        setCount((prev) => prev + 1)
    }

    function sub() {
        setCount((prev) => prev - 1)
    }

    useEffect(() => {
        if (firstRender.current) {
            firstRender.current = false
            return
        }

        console.log("Count value changed")
    }, [count])

    return (
        <>
            <div className='counter'>
                <p>Count: {count}</p>
                <div className="btns">
                    <button onClick={add}>+</button>
                    <button onClick={sub}>-</button>
                </div>
            </div>
        </>
    )
}

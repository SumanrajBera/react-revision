import React, { useState } from 'react'
import { createContext } from 'react'

export const UserContext = createContext();

const ContextProvider = ({ children }) => {
    const [name, setName] = useState("")
    const [age, setAge] = useState("")

    return (
        <UserContext.Provider value={{ name, setName, age, setAge }}>
            {children}
        </UserContext.Provider>
    )
}

export default ContextProvider
import React, { useContext } from 'react'
import "./Home.css"
import { UserContext } from '../layout/ContextProvider';

const Home = () => {

    const { name, setName, age, setAge } = useContext(UserContext);

    const formHandler = (e) => {
        e.preventDefault()

        console.log(name, age)
        alert(`Details: ${name} ${age}`)
        setName("")
        setAge("")
    }

    return (
        <div className='home-page'>
            <form onSubmit={formHandler}>
                <input type="text" id='name' placeholder='Name' value={name} required onChange={(e) => { setName(e.target.value) }} />
                <br />
                <input type="number" id='age' placeholder='Age' value={age} required onChange={(e) => { setAge(e.target.value) }} />
                <br />
                <button>Submit</button>
            </form>

            <h2>Hello I am {name.trim() == "" ? "anonymous" : name} and my age is {age <= 0 ? 0 : age}</h2>
        </div>
    )
}

export default Home
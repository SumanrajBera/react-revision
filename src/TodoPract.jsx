import React, { useState } from 'react'

const TodoPract = () => {
    const [list, setList] = useState(["first", "second"])
    const [entry, setEntry] = useState("")
    const handleSubmit = (e) => {
        e.preventDefault()

        setList((prev) => [...prev, entry])
        setEntry("")
    }

    const del = (idx) => {
        setList((prev) => {
            return prev.filter((el, id) => id != idx)
        })
    }

    const [form, setForm] = useState({
        name: "",
        age: 0
    })

    const setFormData = (e) => {
        setForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const handleSubmit2 = (e) => {
        e.preventDefault()

        alert(`Name is ${form.name} and Age is ${form.age}`)

        setForm({
            name: "",
            age: 0
        })
    }

    return (
        <div>
            <h2>TodoPract</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" name='entry' value={entry} placeholder='Enter Todo' onChange={(e) => setEntry(e.target.value)} />
                <button>Add</button>
            </form>
            <div>
                <h3>List</h3>
                <ol>
                    {
                        list.map((el, idx) => {
                            return <li key={idx}>{el} <button onClick={() => del(idx)}>del</button></li>
                        })
                    }
                </ol>
            </div>

            <div>
                <h3>Another Form</h3>
                <form onSubmit={handleSubmit2}>
                    <input type="text" name='name' value={form.name} placeholder='Enter Name' onChange={setFormData} />
                    <input type="text" name='age' value={form.age} placeholder='Enter age' onChange={setFormData} />
                    <button>Submit</button>
                </form>
            </div>
        </div>

    )
}

export default TodoPract
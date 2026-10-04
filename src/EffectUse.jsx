import React, { useEffect, useState } from 'react'

const EffectUse = () => {
    const [isDark, setIsDark] = useState(false)

    useEffect(() => {
        if (!isDark) {
            document.title = "Light Theme"
        } else {
            document.title = "Dark Theme"
        }
    }, [isDark])
    return (
        <button onClick={() => setIsDark(prev => !prev)}>Set Title</button>
    )
}

export default EffectUse
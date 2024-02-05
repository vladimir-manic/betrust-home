import { useEffect } from 'react'
import store from '../../store/store'

const HowToUse = () => {
    useEffect(() => {
        store.setFilterReset()
    }, [])

    return <div>HowToUse</div>
}

export default HowToUse

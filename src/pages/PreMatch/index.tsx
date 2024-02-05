import { useEffect } from 'react'
import store from '../../store/store'

const PreMatch = () => {
    useEffect(() => {
        store.setFilterReset()
    }, [])

    return <div>PreMatch</div>
}

export default PreMatch

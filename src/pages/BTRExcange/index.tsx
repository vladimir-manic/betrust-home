import { useEffect } from 'react'
import store from '../../store/store'

const BTRExcange = () => {
    useEffect(() => {
        store.setFilterReset()
    }, [])

    return <div>BTRExcange</div>
}

export default BTRExcange

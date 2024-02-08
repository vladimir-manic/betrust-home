import { useEffect } from 'react'
import store from '../../store/store'

const Page404 = () => {
    useEffect(() => {
        store.setFilterReset()
    }, [])

    return <div>Page404</div>
}

export default Page404

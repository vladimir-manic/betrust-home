import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { observer } from 'mobx-react'
import store from '../../store/store'

import Title from '../../components/Reusable/Title'
import Breadcrumb from '../../components/Reusable/Breadcrumb'
import Competition from '../../components/Single/Competition'
import ModalBetslip from '../../components/Reusable/ModalBetslip'

import { SingleCompetitionWrap } from './style'

const SingleCompetition = () => {
    //Get URL
    const { regionName, competitionName } = useParams()
    const currentCompetition = store.competitionFiltered

    useEffect(() => {
        store.setFilteredCompetitionObj()
    }, [])

    return (
        <SingleCompetitionWrap>
            <Title />
            <Breadcrumb
                regionName={regionName}
                competitionName={competitionName}
            />
            <Competition
                regionName={regionName}
                competitionName={competitionName}
                competition={currentCompetition}
            />
            <ModalBetslip />
        </SingleCompetitionWrap>
    )
}

export default observer(SingleCompetition)

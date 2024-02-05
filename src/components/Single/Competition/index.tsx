import { observer } from 'mobx-react'
import store from '../../../store/store'

import League from '../../../components/Reusable/League'
import EmptySingle from '../../../components/Reusable/EmptySingle'

import { CompetitionObj } from '../../../types/interfaces'
interface Props {
    regionName: string | undefined
    competitionName: string | undefined
    competition: CompetitionObj
}

const Competition = ({ regionName, competitionName, competition }: Props) => {
    const currentRegion = store.regionName

    return (
        <>
            {currentRegion === regionName ? (
                competition.name === competitionName ? (
                    <League
                        singleCompetition={competition}
                        regionName={regionName}
                    />
                ) : (
                    <EmptySingle text={'Competition'} />
                )
            ) : (
                <EmptySingle text={'Region'} />
            )}
        </>
    )
}

export default observer(Competition)

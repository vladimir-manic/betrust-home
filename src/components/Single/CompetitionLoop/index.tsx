import { observer } from 'mobx-react'
import store from '../../../store/store'
import { orderBy } from 'lodash'

import League from '../../../components/Reusable/League'
import EmptySingle from '../../../components/Reusable/EmptySingle'

import { CompetitionObj } from '../../../types/interfaces'

interface Props {
    regionName: string | undefined
}

const CompetitionLoop = ({ regionName }: Props) => {
    const currentRegion = store.regionFiltered
    const competitionsSorted = orderBy(currentRegion.competition, ['order'])

    return (
        <>
            {currentRegion.name === regionName ? (
                competitionsSorted.map((singleCompetition: CompetitionObj) => (
                    <League
                        key={singleCompetition.name}
                        singleCompetition={singleCompetition}
                        regionName={currentRegion.name}
                    />
                ))
            ) : (
                <EmptySingle text={'Region'} />
            )}
        </>
    )
}

export default observer(CompetitionLoop)

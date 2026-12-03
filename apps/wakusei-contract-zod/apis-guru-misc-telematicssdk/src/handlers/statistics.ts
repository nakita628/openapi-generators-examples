import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStatisticsV1ScoringsConsolidated = os.getStatisticsV1ScoringsConsolidated.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStatisticsV1ScoringsConsolidatedDaily =
  os.getStatisticsV1ScoringsConsolidatedDaily.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatisticsV1ScoringsIndividual = os.getStatisticsV1ScoringsIndividual.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStatisticsV1ScoringsIndividualDaily =
  os.getStatisticsV1ScoringsIndividualDaily.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatisticsV1StatisticsConsolidated =
  os.getStatisticsV1StatisticsConsolidated.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatisticsV1StatisticsConsolidatedDaily =
  os.getStatisticsV1StatisticsConsolidatedDaily.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatisticsV1StatisticsIndividual = os.getStatisticsV1StatisticsIndividual.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStatisticsV1StatisticsIndividualDaily =
  os.getStatisticsV1StatisticsIndividualDaily.handler(async ({ input }) => { throw new Error('Not implemented') })

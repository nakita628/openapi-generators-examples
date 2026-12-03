import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postStatisticsQuery = os.postStatisticsQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatisticsDatabases = os.getStatisticsDatabases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatisticsMeasurements = os.getStatisticsMeasurements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStatisticsMetrics = os.getStatisticsMetrics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatisticsTags = os.getStatisticsTags.handler(async ({ input }) => { throw new Error('Not implemented') })

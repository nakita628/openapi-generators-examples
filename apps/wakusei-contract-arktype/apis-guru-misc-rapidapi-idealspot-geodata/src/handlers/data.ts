import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDataInsights = os.getDataInsights.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDataInsightsInsightId = os.getDataInsightsInsightId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDataInsightsInsightIdQuery = os.getDataInsightsInsightIdQuery.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

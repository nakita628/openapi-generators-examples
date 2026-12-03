import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postInsights = os.postInsights.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteInsightsInsightArn = os.deleteInsightsInsightArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchInsightsInsightArn = os.patchInsightsInsightArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInsightsResultsInsightArn = os.getInsightsResultsInsightArn.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInsightsGet = os.postInsightsGet.handler(async ({ input }) => { throw new Error('Not implemented') })

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInsightsId = os.getInsightsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteInsightsId = os.deleteInsightsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInsights = os.postInsights.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInsightsSearch = os.postInsightsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })

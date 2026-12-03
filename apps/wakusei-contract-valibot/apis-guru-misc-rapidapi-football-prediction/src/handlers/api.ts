import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiV2ListFederations = os.getApiV2ListFederations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2ListMarkets = os.getApiV2ListMarkets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2PerformanceStats = os.getApiV2PerformanceStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2Predictions = os.getApiV2Predictions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV2PredictionsId = os.getApiV2PredictionsId.handler(async ({ input }) => { throw new Error('Not implemented') })

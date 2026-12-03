import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGsiBestHour = os.getGsiBestHour.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGsiDispatch = os.getGsiDispatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGsiMarketdata = os.getGsiMarketdata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGsiPrediction = os.getGsiPrediction.handler(async ({ input }) => { throw new Error('Not implemented') })

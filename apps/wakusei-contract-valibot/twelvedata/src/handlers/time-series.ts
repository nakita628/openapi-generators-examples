import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTimeSeries = os.getTimeSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTimeSeriesCross = os.getTimeSeriesCross.handler(async ({ input }) => { throw new Error('Not implemented') })

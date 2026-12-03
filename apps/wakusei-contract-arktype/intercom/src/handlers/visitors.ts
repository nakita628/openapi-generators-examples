import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVisitors = os.getVisitors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putVisitors = os.putVisitors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVisitorsConvert = os.postVisitorsConvert.handler(async ({ input }) => { throw new Error('Not implemented') })

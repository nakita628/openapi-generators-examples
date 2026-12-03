import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFeedDataSeries = os.getFeedDataSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFeedDetails = os.getFeedDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFeedList = os.getFeedList.handler(async ({ input }) => { throw new Error('Not implemented') })

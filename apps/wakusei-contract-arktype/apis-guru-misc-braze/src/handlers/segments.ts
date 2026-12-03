import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSegmentsDataSeries = os.getSegmentsDataSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSegmentsDetails = os.getSegmentsDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSegmentsList = os.getSegmentsList.handler(async ({ input }) => { throw new Error('Not implemented') })

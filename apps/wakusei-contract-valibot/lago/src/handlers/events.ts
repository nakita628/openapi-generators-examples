import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEvents = os.getEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEvents = os.postEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEventsBatch = os.postEventsBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEventsEstimateFees = os.postEventsEstimateFees.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEventsEstimateInstantFees = os.postEventsEstimateInstantFees.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEventsBatchEstimateInstantFees = os.postEventsBatchEstimateInstantFees.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEventsTransactionId = os.getEventsTransactionId.handler(async ({ input }) => { throw new Error('Not implemented') })

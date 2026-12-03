import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postEventsubscriptions = os.postEventsubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEventsubscriptions = os.deleteEventsubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventsubscriptionsSubscriptionId = os.getEventsubscriptionsSubscriptionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

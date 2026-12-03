import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postBusV1Events = os.postBusV1Events.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBusV1SubscriptionsSubscriptionId = os.putBusV1SubscriptionsSubscriptionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBusV1SubscriptionsSubscriptionIdEvents =
  os.getBusV1SubscriptionsSubscriptionIdEvents.handler(async ({ input }) => { throw new Error('Not implemented') })

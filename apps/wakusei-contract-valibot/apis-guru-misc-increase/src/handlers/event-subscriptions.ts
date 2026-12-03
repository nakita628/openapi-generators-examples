import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEventSubscriptions = os.getEventSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEventSubscriptions = os.postEventSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventSubscriptionsEventSubscriptionId =
  os.getEventSubscriptionsEventSubscriptionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchEventSubscriptionsEventSubscriptionId =
  os.patchEventSubscriptionsEventSubscriptionId.handler(async ({ input }) => { throw new Error('Not implemented') })

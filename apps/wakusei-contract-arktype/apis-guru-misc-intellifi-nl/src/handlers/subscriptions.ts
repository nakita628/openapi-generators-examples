import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSubscriptions = os.getSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSubscriptions = os.postSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsId = os.getSubscriptionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSubscriptionsId = os.putSubscriptionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSubscriptionsId = os.deleteSubscriptionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsIdEvents = os.getSubscriptionsIdEvents.handler(async ({ input }) => { throw new Error('Not implemented') })

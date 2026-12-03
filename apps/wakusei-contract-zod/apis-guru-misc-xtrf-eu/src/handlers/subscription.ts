import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSubscription = os.getSubscription.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSubscription = os.postSubscription.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionSupports = os.getSubscriptionSupports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSubscriptionSubscriptionId = os.deleteSubscriptionSubscriptionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

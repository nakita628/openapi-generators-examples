import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSubscriptionReactivations = os.getSubscriptionReactivations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSubscriptionReactivations = os.postSubscriptionReactivations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSubscriptionReactivationsId = os.getSubscriptionReactivationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

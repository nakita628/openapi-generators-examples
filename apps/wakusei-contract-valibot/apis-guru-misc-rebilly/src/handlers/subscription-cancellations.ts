import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSubscriptionCancellations = os.getSubscriptionCancellations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSubscriptionCancellations = os.postSubscriptionCancellations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSubscriptionCancellationsId = os.getSubscriptionCancellationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSubscriptionCancellationsId = os.putSubscriptionCancellationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSubscriptionCancellationsId = os.deleteSubscriptionCancellationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

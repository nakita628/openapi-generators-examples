import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetSubscriptionAttributes = os.getActionGetSubscriptionAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetSubscriptionAttributes = os.postActionGetSubscriptionAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateEventSubscription = os.getActionCreateEventSubscription.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateEventSubscription = os.postActionCreateEventSubscription.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

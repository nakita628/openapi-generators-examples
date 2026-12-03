import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteEventSubscription = os.getActionDeleteEventSubscription.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteEventSubscription = os.postActionDeleteEventSubscription.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

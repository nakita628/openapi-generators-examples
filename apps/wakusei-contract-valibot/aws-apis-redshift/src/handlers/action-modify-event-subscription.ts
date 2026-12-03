import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyEventSubscription = os.getActionModifyEventSubscription.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyEventSubscription = os.postActionModifyEventSubscription.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

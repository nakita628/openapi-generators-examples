import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionConfirmSubscription = os.getActionConfirmSubscription.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionConfirmSubscription = os.postActionConfirmSubscription.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

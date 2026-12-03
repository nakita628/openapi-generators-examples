import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetAccountSendingEnabled = os.getActionGetAccountSendingEnabled.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetAccountSendingEnabled = os.postActionGetAccountSendingEnabled.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

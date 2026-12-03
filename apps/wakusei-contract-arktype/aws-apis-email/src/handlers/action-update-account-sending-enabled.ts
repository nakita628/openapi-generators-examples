import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateAccountSendingEnabled = os.getActionUpdateAccountSendingEnabled.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUpdateAccountSendingEnabled =
  os.postActionUpdateAccountSendingEnabled.handler(async ({ input }) => { throw new Error('Not implemented') })

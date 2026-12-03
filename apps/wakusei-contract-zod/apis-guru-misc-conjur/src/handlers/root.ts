import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const patchAuthenticatorAccount = os.patchAuthenticatorAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAuthenticatorServiceIdAccount = os.patchAuthenticatorServiceIdAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAuthenticatorServiceIdAccountStatus =
  os.getAuthenticatorServiceIdAccountStatus.handler(async ({ input }) => { throw new Error('Not implemented') })

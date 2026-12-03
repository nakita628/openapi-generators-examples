import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getExternalAccounts = os.getExternalAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExternalAccounts = os.postExternalAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExternalAccountsExternalAccountId = os.getExternalAccountsExternalAccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchExternalAccountsExternalAccountId =
  os.patchExternalAccountsExternalAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })

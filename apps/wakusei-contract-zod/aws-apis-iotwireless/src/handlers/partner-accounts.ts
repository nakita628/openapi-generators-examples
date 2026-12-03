import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPartnerAccounts = os.getPartnerAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPartnerAccounts = os.postPartnerAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPartnerAccountsPartnerAccountIdPartnerType =
  os.getPartnerAccountsPartnerAccountIdPartnerType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePartnerAccountsPartnerAccountIdPartnerType =
  os.deletePartnerAccountsPartnerAccountIdPartnerType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPartnerAccountsPartnerAccountIdPartnerType =
  os.patchPartnerAccountsPartnerAccountIdPartnerType.handler(async ({ input }) => { throw new Error('Not implemented') })

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccounts = os.getAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccounts = os.postAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsId = os.getAccountsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountsId = os.putAccountsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountsId = os.deleteAccountsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAccountsId = os.patchAccountsId.handler(async ({ input }) => { throw new Error('Not implemented') })

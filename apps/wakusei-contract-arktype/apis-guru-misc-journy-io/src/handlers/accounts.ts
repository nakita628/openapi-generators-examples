import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const deleteAccounts = os.deleteAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountsUpsert = os.postAccountsUpsert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountsUsersAdd = os.postAccountsUsersAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountsUsersRemove = os.postAccountsUsersRemove.handler(async ({ input }) => { throw new Error('Not implemented') })

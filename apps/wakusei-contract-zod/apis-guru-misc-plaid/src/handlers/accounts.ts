import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAccountsBalanceGet = os.postAccountsBalanceGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountsGet = os.postAccountsGet.handler(async ({ input }) => { throw new Error('Not implemented') })

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccountsAuthinfo = os.getAccountsAuthinfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountsBatch = os.postAccountsBatch.handler(async ({ input }) => { throw new Error('Not implemented') })

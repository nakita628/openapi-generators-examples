import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTransactions = os.getTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTransactionsId = os.getTransactionsId.handler(async ({ input }) => { throw new Error('Not implemented') })

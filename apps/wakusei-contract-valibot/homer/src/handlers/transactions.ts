import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTransactions = os.getTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransactionsSearch = os.postTransactionsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransactionsMessages = os.postTransactionsMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransactionsQos = os.postTransactionsQos.handler(async ({ input }) => { throw new Error('Not implemented') })

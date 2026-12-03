import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTransactionsEnrich = os.postTransactionsEnrich.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransactionsGet = os.postTransactionsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransactionsRecurringGet = os.postTransactionsRecurringGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransactionsRefresh = os.postTransactionsRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransactionsSync = os.postTransactionsSync.handler(async ({ input }) => { throw new Error('Not implemented') })

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTransactionAccountsId = os.getTransactionAccountsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTransactionAccountsId = os.putTransactionAccountsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTransactionAccountsIdTransactions = os.getTransactionAccountsIdTransactions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransactionAccountsIdTransactions =
  os.postTransactionAccountsIdTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })

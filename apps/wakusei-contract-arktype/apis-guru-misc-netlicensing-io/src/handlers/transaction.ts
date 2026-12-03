import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTransaction = os.getTransaction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransaction = os.postTransaction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTransactionTransactionNumber = os.getTransactionTransactionNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTransactionTransactionNumber = os.postTransactionTransactionNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

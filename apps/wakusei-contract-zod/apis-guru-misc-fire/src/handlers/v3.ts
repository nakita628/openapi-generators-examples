import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV3AccountsIcanTransactions = os.getV3AccountsIcanTransactions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

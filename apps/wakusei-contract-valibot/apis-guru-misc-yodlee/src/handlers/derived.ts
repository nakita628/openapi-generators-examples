import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDerivedHoldingSummary = os.getDerivedHoldingSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDerivedNetworth = os.getDerivedNetworth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDerivedTransactionSummary = os.getDerivedTransactionSummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

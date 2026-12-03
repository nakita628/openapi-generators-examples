import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCheckDeposits = os.getCheckDeposits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCheckDeposits = os.postCheckDeposits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCheckDepositsCheckDepositId = os.getCheckDepositsCheckDepositId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

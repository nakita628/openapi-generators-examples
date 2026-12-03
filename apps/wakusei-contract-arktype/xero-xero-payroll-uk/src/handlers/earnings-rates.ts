import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEarningsRates = os.getEarningsRates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEarningsRates = os.postEarningsRates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEarningsRatesEarningsRateID = os.getEarningsRatesEarningsRateID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

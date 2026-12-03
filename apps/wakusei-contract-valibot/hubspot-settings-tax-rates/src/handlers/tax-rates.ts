import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTaxRates202609TaxRates = os.getTaxRates202609TaxRates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTaxRates202609TaxRatesTaxRateGroupId =
  os.getTaxRates202609TaxRatesTaxRateGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })

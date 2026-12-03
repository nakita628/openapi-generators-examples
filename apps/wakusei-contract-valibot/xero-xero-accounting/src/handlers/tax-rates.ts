import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTaxRates = os.getTaxRates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTaxRates = os.postTaxRates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTaxRates = os.putTaxRates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTaxRatesTaxType = os.getTaxRatesTaxType.handler(async ({ input }) => { throw new Error('Not implemented') })

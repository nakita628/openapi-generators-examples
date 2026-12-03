import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTaxRates = os.getTaxRates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTaxRates = os.postTaxRates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTaxRatesTaxRateId = os.getTaxRatesTaxRateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTaxRatesTaxRateId = os.deleteTaxRatesTaxRateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTaxRatesTaxRateId = os.patchTaxRatesTaxRateId.handler(async ({ input }) => { throw new Error('Not implemented') })

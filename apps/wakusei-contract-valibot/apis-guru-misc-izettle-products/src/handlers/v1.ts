import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Taxes = os.getV1Taxes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Taxes = os.postV1Taxes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TaxesCount = os.getV1TaxesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TaxesSettings = os.getV1TaxesSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1TaxesSettings = os.putV1TaxesSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TaxesTaxRateUuid = os.getV1TaxesTaxRateUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1TaxesTaxRateUuid = os.putV1TaxesTaxRateUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1TaxesTaxRateUuid = os.deleteV1TaxesTaxRateUuid.handler(async ({ input }) => { throw new Error('Not implemented') })

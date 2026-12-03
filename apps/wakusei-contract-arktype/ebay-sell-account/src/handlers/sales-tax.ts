import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSalesTax = os.getSalesTax.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSalesTaxCountryCodeJurisdictionId = os.getSalesTaxCountryCodeJurisdictionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSalesTaxCountryCodeJurisdictionId = os.putSalesTaxCountryCodeJurisdictionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSalesTaxCountryCodeJurisdictionId =
  os.deleteSalesTaxCountryCodeJurisdictionId.handler(async ({ input }) => { throw new Error('Not implemented') })

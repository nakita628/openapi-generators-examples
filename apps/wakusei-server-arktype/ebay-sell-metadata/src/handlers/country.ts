import { os } from '@orpc/server'
import { type } from 'arktype'
import { SalesTaxJurisdictionsSchema } from '../components'

export const getCountryCountryCodeSalesTaxJurisdiction = os
  .route({
    method: 'GET',
    path: '/country/{countryCode}/sales_tax_jurisdiction',
    tags: ['country'],
    description:
      'This method retrieves all the sales tax jurisdictions for the country that you specify in the <b>countryCode</b> path parameter. Countries with valid sales tax jurisdictions are Canada and the US.  <br/><br/>The response from this call tells you the jurisdictions for which a seller can configure tax tables. Although setting up tax tables is optional, you can use the <b>createOrReplaceSalesTax</b> in the <b>Account API</b> call to configure the tax tables for the jurisdictions you sell to.',
    successDescription: 'Success',
  })
  .input(type({ countryCode: type('string') }))
  .output(SalesTaxJurisdictionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'
import { SalesTaxSchema, SalesTaxesSchema } from '../components'

export const getSalesTax = os
  .route({
    method: 'GET',
    path: '/sales_tax',
    tags: ['sales_tax'],
    description:
      'Use this call to retrieve all sales tax table entries that the seller has defined for a specific country. All four response fields will be returned for each tax jurisdiction that matches the search criteria. <br/><br/><span class="tablenote"><b>Important!</b> In most US states and territories, eBay now \'collects and remits\' sales tax, so sellers can no longer configure sales tax rates for these states/territories.</span>',
    successDescription: 'Success',
  })
  .input(v.object({ country_code: v.string() }))
  .output(SalesTaxesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSalesTaxCountryCodeJurisdictionId = os
  .route({
    method: 'GET',
    path: '/sales_tax/{countryCode}/{jurisdictionId}',
    tags: ['sales_tax'],
    description:
      'This call gets the current sales tax table entry for a specific tax jurisdiction. Specify the jurisdiction to retrieve using the <b>countryCode</b> and <b>jurisdictionId</b> path parameters. All four response fields will be returned if a sales tax entry exists for the tax jurisdiction. Otherwise, the response will be returned as empty.<br/><br/><span class="tablenote"><b>Important!</b> In most US states and territories, eBay now \'collects and remits\' sales tax, so sellers can no longer configure sales tax rates for these states/territories.</span>',
    successDescription: 'Success',
  })
  .input(v.object({ countryCode: v.string(), jurisdictionId: v.string() }))
  .output(SalesTaxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSalesTaxCountryCodeJurisdictionId = os
  .route({
    method: 'PUT',
    path: '/sales_tax/{countryCode}/{jurisdictionId}',
    tags: ['sales_tax'],
    description:
      "This method creates or updates a sales tax table entry for a jurisdiction. Specify the tax table entry you want to configure using the two path parameters: <b>countryCode</b> and <b>jurisdictionId</b>.  <br/><br/>A tax table entry for a jurisdiction is comprised of two fields: one for the jurisdiction's sales-tax rate and another that's a boolean value indicating whether or not shipping and handling are taxed in the jurisdiction.  <br/><br/>You can set up <i>tax tables</i> for countries that support different <i>tax jurisdictions</i>. Currently, only Canada, India, and the US support separate tax jurisdictions. If you sell into any of these countries, you can set up tax tables for any of the country's jurisdictions. Retrieve valid jurisdiction IDs using <b>getSalesTaxJurisdictions</b> in the Metadata API.  <br/><br/>For details on using this call, see <a href=\"/api-docs/sell/static/seller-accounts/tax-tables.html\">Establishing sales-tax tables</a>. <br/><br/><span class=\"tablenote\"><b>Important!</b> In the US, eBay now 'collects and remits' sales tax for every US state except for Missouri (and a few US territories), so sellers can no longer configure sales tax rates for any states except Missouri. With eBay 'collect and remit', eBay calculates the sales tax, collects the sales tax from the buyer, and remits the sales tax to the tax authorities at the buyer's location.</span>",
    successStatus: 204,
  })
  .input(
    v.object({
      countryCode: v.string(),
      jurisdictionId: v.string(),
      salesTaxPercentage: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'This field is used to set the sales tax rate for the tax jurisdiction set in the call URI. When applicable to an order, this sales tax rate will be applied to sales price. The <b>shippingAndHandlingTaxed</b> value will indicate whether or not sales tax is also applied to shipping and handling charges<br><br>Although it is a string, a percentage value is set here, such as <code>7.75</code>.',
          ),
        ),
      ),
      shippingAndHandlingTaxed: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "This field is set to <code>true</code> if the seller wishes to apply sales tax to shipping and handling charges, and not just the total sales price of the order. Otherwise, this field's value should be set to <code>false</code>.",
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSalesTaxCountryCodeJurisdictionId = os
  .route({
    method: 'DELETE',
    path: '/sales_tax/{countryCode}/{jurisdictionId}',
    tags: ['sales_tax'],
    description:
      'This call deletes a sales tax table entry for a jurisdiction. Specify the jurisdiction to delete using the <b>countryCode</b> and <b>jurisdictionId</b> path parameters.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ countryCode: v.string(), jurisdictionId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

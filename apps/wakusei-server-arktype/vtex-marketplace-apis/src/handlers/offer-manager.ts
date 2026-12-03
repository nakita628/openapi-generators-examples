import { os } from '@orpc/server'
import { type } from 'arktype'
import { Sku2Schema } from '../components'

export const getOfferManagerPvtOffers = os
  .route({
    method: 'GET',
    path: '/offer-manager/pvt/offers',
    tags: ['Matched Offers'],
    summary: 'Get Matched Offers List',
    description:
      "Offers are seller's products and SKUs that were sent to the marketplace, and already have their price and inventory level configured. \n\n This endpoint retrieves the available offers in a marketplace. It differs from the Get Suggestions endpoints, since it retrieves products that were already matched by the marketplace, and are currently in its catalog. \n\nIt is possible to filter the search through the following parameters: \n\n- rows \n- sort \n\n- start \n\n- fq",
  })
  .input(
    type({
      'sort?': type('string'),
      'rows?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fq?': type('string'),
      accountName: type('string'),
      environment: type('string'),
    }),
  )
  .output(
    type(
      type({
        BrandId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          "Offer's brand ID that the product belongs to, configured in the Catalog. It should be the marketplace's brand chosen for the offer to be matched with.",
        ),
        CategoryId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          "Offer's Category ID that the product belongs to, configured in the Catalog. It should be the marketplace's category chosen for the offer to be matched with.",
        ),
        LastModified: type('string').describe('Last date the offer was modified.'),
        ProductId: type('string').describe(
          "A string that identifies the seller's product. This is the ID that the marketplace will use for all references to this product.",
        ),
        ProductName: type('string').describe("Name of the offer's product."),
        Skus: type(Sku2Schema).array().describe('Array of SKUs in the offer.'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferManagerPvtProductProductId = os
  .route({
    method: 'GET',
    path: '/offer-manager/pvt/product/{productId}',
    tags: ['Matched Offers'],
    summary: "Get Matched Offer's Data by Product ID",
    description:
      "Offers are seller products and SKUs that were sent to the marketplace, and already have their price and inventory level configured. \n\nThis endpoint retrieves the available offers for a speciic Product ID in the marketplace's catalog. It differs from the Get Suggestions endpoints, since it retrieves products that were already matched by the marketplace operator, and are currently active in its catalog. \n\nThe call returns a list of offers for that ID, that contain the following data: \n\n- Seller that sells the SKU \n\n- Correspondent SKU ID \n\n- SKU's price value \n\n- Inventory level \n\n- Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) that it is available at.",
  })
  .input(
    type({ productId: type('string'), accountName: type('string'), environment: type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferManagerPvtProductProductIdSkuSkuId = os
  .route({
    method: 'GET',
    path: '/offer-manager/pvt/product/{productId}/sku/{skuId}',
    tags: ['Matched Offers'],
    summary: "Get Matched Offer's Data by SKU ID",
    description:
      "Offers are seller products and SKUs that were sent to the marketplace, and already have their price and inventory level configured. \n\nThis endpoint retrieves the available offers for a speciic SKU ID in the marketplace's catalog. It differs from the Get Suggestions endpoints, since it retrieves products that were already matched by the marketplace operator, and are currently active in its catalog. \n\nThe call returns a list of offers for that ID, that contain the following data: \n\n- Seller that sells the SKU \n\n- Correspondent SKU ID \n\n- SKU's price value \n\n- Inventory level \n\n- Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) that it is available at.",
  })
  .input(
    type({
      productId: type('string'),
      skuId: type('string'),
      accountName: type('string'),
      environment: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

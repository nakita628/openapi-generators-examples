import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['availability,desc'] }))),
      rows: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '21',
          ),
          v.metadata({ default: 21 }),
        ),
      ),
      fq: v.optional(v.pipe(v.string(), v.metadata({ examples: ['skuId:172'] }))),
      accountName: v.optional(v.string(), 'apiexamples'),
      environment: v.optional(v.string(), 'vtexcommercestable'),
    }),
  )
  .output(
    v.array(
      v.object({
        BrandId: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            2004291,
          ),
          v.description(
            "Offer's brand ID that the product belongs to, configured in the Catalog. It should be the marketplace's brand chosen for the offer to be matched with.",
          ),
        ),
        CategoryId: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            1563,
          ),
          v.description(
            "Offer's Category ID that the product belongs to, configured in the Catalog. It should be the marketplace's category chosen for the offer to be matched with.",
          ),
        ),
        LastModified: v.pipe(
          v.optional(v.string(), '2021-05-06T21:37:24.262529'),
          v.description('Last date the offer was modified.'),
        ),
        ProductId: v.pipe(
          v.optional(v.string(), '941947'),
          v.description(
            "A string that identifies the seller's product. This is the ID that the marketplace will use for all references to this product.",
          ),
        ),
        ProductName: v.pipe(
          v.optional(v.string(), 'Name of the Product - 123'),
          v.description("Name of the offer's product."),
        ),
        Skus: v.pipe(v.array(Sku2Schema), v.description('Array of SKUs in the offer.')),
      }),
    ),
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
    v.object({
      productId: v.optional(v.string(), '123456'),
      accountName: v.optional(v.string(), 'apiexamples'),
      environment: v.optional(v.string(), 'vtexcommercestable'),
    }),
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
    v.object({
      productId: v.optional(v.string(), '123456'),
      skuId: v.optional(v.string(), '1234'),
      accountName: v.optional(v.string(), 'apiexamples'),
      environment: v.optional(v.string(), 'vtexcommercestable'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      sort: z
        .string()
        .meta({ examples: ['availability,desc'] })
        .exactOptional(),
      rows: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(21)
        .exactOptional(),
      fq: z
        .string()
        .meta({ examples: ['skuId:172'] })
        .exactOptional(),
      accountName: z.string().default('apiexamples'),
      environment: z.string().default('vtexcommercestable'),
    }),
  )
  .output(
    z.array(
      z.object({
        BrandId: z
          .int32()
          .default(2004291)
          .meta({
            description:
              "Offer's brand ID that the product belongs to, configured in the Catalog. It should be the marketplace's brand chosen for the offer to be matched with.",
          }),
        CategoryId: z
          .int32()
          .default(1563)
          .meta({
            description:
              "Offer's Category ID that the product belongs to, configured in the Catalog. It should be the marketplace's category chosen for the offer to be matched with.",
          }),
        LastModified: z
          .string()
          .default('2021-05-06T21:37:24.262529')
          .meta({ description: 'Last date the offer was modified.' }),
        ProductId: z
          .string()
          .default('941947')
          .meta({
            description:
              "A string that identifies the seller's product. This is the ID that the marketplace will use for all references to this product.",
          }),
        ProductName: z
          .string()
          .default('Name of the Product - 123')
          .meta({ description: "Name of the offer's product." }),
        Skus: z.array(Sku2Schema).meta({ description: 'Array of SKUs in the offer.' }),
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
    z.object({
      productId: z.string().default('123456'),
      accountName: z.string().default('apiexamples'),
      environment: z.string().default('vtexcommercestable'),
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
    z.object({
      productId: z.string().default('123456'),
      skuId: z.string().default('1234'),
      accountName: z.string().default('apiexamples'),
      environment: z.string().default('vtexcommercestable'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

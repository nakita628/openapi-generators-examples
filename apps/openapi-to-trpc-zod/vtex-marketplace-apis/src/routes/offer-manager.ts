import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { Sku2Schema } from '../components'

const t = initTRPC.create()

export const offerManagerRouter = t.router({
  getOfferManagerPvtOffers: t.procedure
    .input(
      z.object({
        sort: z
          .string()
          .meta({ examples: ['availability,desc'] })
          .exactOptional(),
        rows: z.int().default(20).exactOptional(),
        start: z.int().default(21).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferManagerPvtProductProductId: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        productId: z.string().default('123456'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferManagerPvtProductProductIdSkuSkuId: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        productId: z.string().default('123456'),
        skuId: z.string().default('1234'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

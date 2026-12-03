import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { Sku2Schema } from '../components'

const t = initTRPC.create()

export const offerManagerRouter = t.router({
  getOfferManagerPvtOffers: t.procedure
    .input(
      v.object({
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['availability,desc'] }))),
        rows: v.optional(v.pipe(v.number(), v.integer()), 20),
        start: v.optional(v.pipe(v.number(), v.integer()), 21),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferManagerPvtProductProductId: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        productId: v.optional(v.string(), '123456'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferManagerPvtProductProductIdSkuSkuId: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        productId: v.optional(v.string(), '123456'),
        skuId: v.optional(v.string(), '1234'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

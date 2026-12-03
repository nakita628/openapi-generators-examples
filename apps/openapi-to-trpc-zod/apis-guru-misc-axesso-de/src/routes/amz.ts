import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BuyRecommendationResponseSchema,
  KeywordSearchResponseSchema,
  ProductDetailsResponseSchema,
  SortOptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const amzRouter = t.router({
  getAmzAmazonLookupBuyRecommendations: t.procedure
    .input(z.object({ url: z.string() }))
    .output(BuyRecommendationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAmzAmazonLookupProduct: t.procedure
    .input(z.object({ url: z.string(), size: z.string().exactOptional() }))
    .output(ProductDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAmzAmazonSearchByKeyword: t.procedure
    .input(
      z.object({
        keyword: z.string(),
        domainCode: z.string(),
        sortBy: z.string().default('relevanceblender').exactOptional(),
        numberOfProducts: z.int().default(20).exactOptional(),
      }),
    )
    .output(KeywordSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAmzSortOptions: t.procedure.output(SortOptionResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

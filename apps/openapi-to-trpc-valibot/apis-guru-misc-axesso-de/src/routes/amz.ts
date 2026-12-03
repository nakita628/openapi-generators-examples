import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BuyRecommendationResponseSchema,
  KeywordSearchResponseSchema,
  ProductDetailsResponseSchema,
  SortOptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const amzRouter = t.router({
  getAmzAmazonLookupBuyRecommendations: t.procedure
    .input(v.object({ url: v.string() }))
    .output(BuyRecommendationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAmzAmazonLookupProduct: t.procedure
    .input(v.object({ url: v.string(), size: v.optional(v.string()) }))
    .output(ProductDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAmzAmazonSearchByKeyword: t.procedure
    .input(
      v.object({
        keyword: v.string(),
        domainCode: v.string(),
        sortBy: v.optional(v.string(), 'relevanceblender'),
        numberOfProducts: v.optional(v.pipe(v.number(), v.integer()), 20),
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

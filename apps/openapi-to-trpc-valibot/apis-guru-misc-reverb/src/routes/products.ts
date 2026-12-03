import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProductsReviewsId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putProductsReviewsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        body: v.optional(v.pipe(v.string(), v.description('Content of the review'))),
        rating: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Rating from 1 to 5')),
        ),
        title: v.optional(v.pipe(v.string(), v.description('Title for the review'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsSlugReviews: t.procedure.input(v.object({ slug: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postProductsSlugReviews: t.procedure.input(v.object({ slug: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

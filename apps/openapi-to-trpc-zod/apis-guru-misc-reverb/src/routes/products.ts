import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProductsReviewsId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putProductsReviewsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        body: z.string().meta({ description: 'Content of the review' }).exactOptional(),
        rating: z.int().meta({ description: 'Rating from 1 to 5' }).exactOptional(),
        title: z.string().meta({ description: 'Title for the review' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsSlugReviews: t.procedure.input(z.object({ slug: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postProductsSlugReviews: t.procedure.input(z.object({ slug: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

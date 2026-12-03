import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const comparisonShoppingPagesRouter = t.router({
  getComparisonShoppingPages: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getComparisonShoppingPagesFind: t.procedure
    .input(z.object({ id: z.string().exactOptional(), slug: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getComparisonShoppingPagesId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getComparisonShoppingPagesIdListings: t.procedure
    .input(
      z.object({
        id: z.string(),
        condition: z.string(),
        page: z.int().default(1).exactOptional(),
        per_page: z.int().default(24).exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getComparisonShoppingPagesIdReviews: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

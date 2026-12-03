import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const reviewsRouter = t.router({
  getReviewsAnime: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        preliminary: z.boolean().exactOptional(),
        spoilers: z.boolean().exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewsManga: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        preliminary: z.boolean().exactOptional(),
        spoilers: z.boolean().exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PublicMatchesResponseSchema } from '../components'

const t = initTRPC.create()

export const publicMatchesRouter = t.router({
  getPublicMatches: t.procedure
    .input(
      z.object({
        less_than_match_id: z.int().exactOptional(),
        min_rank: z.int().exactOptional(),
        max_rank: z.int().exactOptional(),
      }),
    )
    .output(z.array(PublicMatchesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

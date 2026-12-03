import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PublicMatchesResponseSchema } from '../components'

const t = initTRPC.create()

export const publicMatchesRouter = t.router({
  getPublicMatches: t.procedure
    .input(
      v.partial(
        v.object({
          less_than_match_id: v.pipe(v.number(), v.integer()),
          min_rank: v.pipe(v.number(), v.integer()),
          max_rank: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.array(PublicMatchesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

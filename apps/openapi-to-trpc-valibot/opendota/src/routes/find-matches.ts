import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const findMatchesRouter = t.router({
  getFindMatches: t.procedure
    .input(
      v.partial(
        v.object({
          teamA: v.array(v.pipe(v.number(), v.integer())),
          teamB: v.array(v.pipe(v.number(), v.integer())),
        }),
      ),
    )
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

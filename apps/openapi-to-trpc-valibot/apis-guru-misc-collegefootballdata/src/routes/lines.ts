import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GameLinesSchema } from '../components'

const t = initTRPC.create()

export const linesRouter = t.router({
  getLines: t.procedure
    .input(
      v.object({
        gameId: v.optional(v.pipe(v.number(), v.integer())),
        year: v.optional(v.pipe(v.number(), v.integer(), v.minValue(2013))),
        week: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(16))),
        seasonType: v.optional(v.string(), 'regular'),
        team: v.optional(v.string()),
        home: v.optional(v.string()),
        away: v.optional(v.string()),
        conference: v.optional(v.string()),
      }),
    )
    .output(v.array(GameLinesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

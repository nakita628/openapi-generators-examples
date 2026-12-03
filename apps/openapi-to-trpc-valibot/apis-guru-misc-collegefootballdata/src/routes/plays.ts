import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PlaySchema } from '../components'

const t = initTRPC.create()

export const playsRouter = t.router({
  getPlays: t.procedure
    .input(
      v.object({
        seasonType: v.optional(v.string(), 'regular'),
        year: v.pipe(v.number(), v.integer(), v.minValue(2001)),
        week: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(16)),
        team: v.optional(v.string()),
        offense: v.optional(v.string()),
        defense: v.optional(v.string()),
        conference: v.optional(v.string()),
        offenseConference: v.optional(v.string()),
        defenseConference: v.optional(v.string()),
        playType: v.optional(v.pipe(v.number(), v.integer())),
        classification: v.optional(v.string()),
      }),
    )
    .output(v.array(PlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

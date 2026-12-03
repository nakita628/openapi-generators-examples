import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PlayStatSchema, PlayStatTypeSchema, PlayTypeSchema } from '../components'

const t = initTRPC.create()

export const playRouter = t.router({
  getPlayStatTypes: t.procedure.output(v.array(PlayStatTypeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlayStats: t.procedure
    .input(
      v.partial(
        v.object({
          year: v.pipe(v.number(), v.integer(), v.minValue(2013)),
          week: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(16)),
          team: v.string(),
          gameId: v.pipe(v.number(), v.integer()),
          athleteId: v.pipe(v.number(), v.integer()),
          statTypeId: v.pipe(v.number(), v.integer()),
          seasonType: v.string(),
          conference: v.string(),
        }),
      ),
    )
    .output(v.array(PlayStatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayTypes: t.procedure.output(v.array(PlayTypeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

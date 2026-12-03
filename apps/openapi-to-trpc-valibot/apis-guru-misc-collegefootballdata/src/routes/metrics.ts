import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PlayWPSchema, PregameWPSchema } from '../components'

const t = initTRPC.create()

export const metricsRouter = t.router({
  getMetricsWp: t.procedure
    .input(v.object({ gameId: v.pipe(v.number(), v.integer()) }))
    .output(v.array(PlayWPSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsWpPregame: t.procedure
    .input(
      v.partial(
        v.object({
          year: v.pipe(v.number(), v.integer(), v.minValue(2001)),
          week: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(16)),
          team: v.string(),
          seasonType: v.string(),
        }),
      ),
    )
    .output(v.array(PregameWPSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

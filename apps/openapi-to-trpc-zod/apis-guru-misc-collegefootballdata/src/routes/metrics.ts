import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PlayWPSchema, PregameWPSchema } from '../components'

const t = initTRPC.create()

export const metricsRouter = t.router({
  getMetricsWp: t.procedure
    .input(z.object({ gameId: z.int() }))
    .output(z.array(PlayWPSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsWpPregame: t.procedure
    .input(
      z.object({
        year: z.int().min(2001).exactOptional(),
        week: z.int().min(1).max(16).exactOptional(),
        team: z.string().exactOptional(),
        seasonType: z.string().exactOptional(),
      }),
    )
    .output(z.array(PregameWPSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

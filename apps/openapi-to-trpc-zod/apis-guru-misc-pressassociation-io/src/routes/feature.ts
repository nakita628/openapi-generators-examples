import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const featureRouter = t.router({
  getFeature: t.procedure
    .input(
      z.object({
        type: z.string().default('netflix-monthly').exactOptional(),
        date: z.string().regex(/date/).default('2018-09-15').exactOptional(),
        start: z.string().regex(/date/).default('2018-09-15').exactOptional(),
        end: z.string().regex(/date/).default('2018-10-15').exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeatureFeatureId: t.procedure
    .input(z.object({ featureId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

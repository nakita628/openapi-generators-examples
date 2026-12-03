import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  TflApiPresentationEntitiesActiveServiceTypeSchema,
  TflApiPresentationEntitiesPredictionSchema,
} from '../components'

const t = initTRPC.create()

export const ModeRouter = t.router({
  getModeActiveServiceTypes: t.procedure
    .output(v.array(TflApiPresentationEntitiesActiveServiceTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModeModeArrivals: t.procedure
    .input(
      v.object({
        mode: v.string(),
        count: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(TflApiPresentationEntitiesPredictionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

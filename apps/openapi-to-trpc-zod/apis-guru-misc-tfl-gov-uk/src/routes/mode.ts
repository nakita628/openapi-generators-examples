import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  TflApiPresentationEntitiesActiveServiceTypeSchema,
  TflApiPresentationEntitiesPredictionSchema,
} from '../components'

const t = initTRPC.create()

export const ModeRouter = t.router({
  getModeActiveServiceTypes: t.procedure
    .output(z.array(TflApiPresentationEntitiesActiveServiceTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModeModeArrivals: t.procedure
    .input(z.object({ mode: z.string(), count: z.int32().exactOptional() }))
    .output(z.array(TflApiPresentationEntitiesPredictionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

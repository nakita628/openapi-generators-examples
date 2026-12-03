import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TflApiPresentationEntitiesPredictionSchema } from '../components'

const t = initTRPC.create()

export const VehicleRouter = t.router({
  getVehicleIdsArrivals: t.procedure
    .input(z.object({ ids: z.array(z.string()) }))
    .output(z.array(TflApiPresentationEntitiesPredictionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

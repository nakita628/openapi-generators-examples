import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TflApiPresentationEntitiesPredictionSchema } from '../components'

const t = initTRPC.create()

export const VehicleRouter = t.router({
  getVehicleIdsArrivals: t.procedure
    .input(v.object({ ids: v.array(v.string()) }))
    .output(v.array(TflApiPresentationEntitiesPredictionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

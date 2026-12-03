import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TflApiPresentationEntitiesPredictionSchema } from '../components'

const t = initTRPC.create()

export const VehicleRouter = t.router({
  getVehicleIdsArrivals: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.Array(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPredictionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

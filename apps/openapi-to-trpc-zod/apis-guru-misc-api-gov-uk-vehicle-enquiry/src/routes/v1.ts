import { initTRPC, TRPCError } from '@trpc/server'
import { VehicleRequestSchema, VehicleSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1Vehicles: t.procedure
    .input(VehicleRequestSchema)
    .output(VehicleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

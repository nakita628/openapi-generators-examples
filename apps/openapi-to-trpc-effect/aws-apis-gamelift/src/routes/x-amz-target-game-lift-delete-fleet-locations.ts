import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteFleetLocationsInputSchema, DeleteFleetLocationsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeleteFleetLocationsRouter = t.router({
  postXAmzTargetGameLiftDeleteFleetLocations: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteFleetLocationsInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteFleetLocationsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

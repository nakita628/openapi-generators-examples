import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateFleetLocationsInputSchema, CreateFleetLocationsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreateFleetLocationsRouter = t.router({
  postXAmzTargetGameLiftCreateFleetLocations: t.procedure
    .input(Schema.toStandardSchemaV1(CreateFleetLocationsInputSchema))
    .output(Schema.toStandardSchemaV1(CreateFleetLocationsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

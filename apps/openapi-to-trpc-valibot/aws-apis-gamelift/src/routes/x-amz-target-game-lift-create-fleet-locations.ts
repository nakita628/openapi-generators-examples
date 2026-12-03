import { initTRPC, TRPCError } from '@trpc/server'
import { CreateFleetLocationsInputSchema, CreateFleetLocationsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreateFleetLocationsRouter = t.router({
  postXAmzTargetGameLiftCreateFleetLocations: t.procedure
    .input(CreateFleetLocationsInputSchema)
    .output(CreateFleetLocationsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

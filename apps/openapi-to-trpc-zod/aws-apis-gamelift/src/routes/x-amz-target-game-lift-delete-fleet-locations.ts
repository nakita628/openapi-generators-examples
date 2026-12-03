import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteFleetLocationsInputSchema, DeleteFleetLocationsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeleteFleetLocationsRouter = t.router({
  postXAmzTargetGameLiftDeleteFleetLocations: t.procedure
    .input(DeleteFleetLocationsInputSchema)
    .output(DeleteFleetLocationsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { AddInstanceFleetInputSchema, AddInstanceFleetOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceAddInstanceFleetRouter = t.router({
  postXAmzTargetElasticMapReduceAddInstanceFleet: t.procedure
    .input(AddInstanceFleetInputSchema)
    .output(AddInstanceFleetOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

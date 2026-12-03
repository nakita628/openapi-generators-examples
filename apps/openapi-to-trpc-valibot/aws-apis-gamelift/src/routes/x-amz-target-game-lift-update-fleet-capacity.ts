import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateFleetCapacityInputSchema, UpdateFleetCapacityOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftUpdateFleetCapacityRouter = t.router({
  postXAmzTargetGameLiftUpdateFleetCapacity: t.procedure
    .input(UpdateFleetCapacityInputSchema)
    .output(UpdateFleetCapacityOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

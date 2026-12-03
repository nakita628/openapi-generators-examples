import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateFleetCapacityInputSchema, UpdateFleetCapacityOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftUpdateFleetCapacityRouter = t.router({
  postXAmzTargetGameLiftUpdateFleetCapacity: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateFleetCapacityInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateFleetCapacityOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeregisterComputeInputSchema, DeregisterComputeOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeregisterComputeRouter = t.router({
  postXAmzTargetGameLiftDeregisterCompute: t.procedure
    .input(Schema.toStandardSchemaV1(DeregisterComputeInputSchema))
    .output(Schema.toStandardSchemaV1(DeregisterComputeOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

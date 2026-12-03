import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegisterComputeInputSchema, RegisterComputeOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftRegisterComputeRouter = t.router({
  postXAmzTargetGameLiftRegisterCompute: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterComputeInputSchema))
    .output(Schema.toStandardSchemaV1(RegisterComputeOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

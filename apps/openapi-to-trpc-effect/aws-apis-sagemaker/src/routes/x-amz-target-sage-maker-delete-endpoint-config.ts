import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteEndpointConfigInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteEndpointConfigRouter = t.router({
  postXAmzTargetSageMakerDeleteEndpointConfig: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteEndpointConfigInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

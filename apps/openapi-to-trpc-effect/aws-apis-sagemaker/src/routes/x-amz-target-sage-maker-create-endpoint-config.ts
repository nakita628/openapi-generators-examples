import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateEndpointConfigInputSchema, CreateEndpointConfigOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateEndpointConfigRouter = t.router({
  postXAmzTargetSageMakerCreateEndpointConfig: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEndpointConfigInputSchema))
    .output(Schema.toStandardSchemaV1(CreateEndpointConfigOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

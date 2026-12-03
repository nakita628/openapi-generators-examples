import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateEndpointInputSchema, CreateEndpointOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateEndpointRouter = t.router({
  postXAmzTargetSageMakerCreateEndpoint: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEndpointInputSchema))
    .output(Schema.toStandardSchemaV1(CreateEndpointOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

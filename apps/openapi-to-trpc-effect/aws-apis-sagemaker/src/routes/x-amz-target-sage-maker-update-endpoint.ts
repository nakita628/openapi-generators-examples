import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateEndpointInputSchema, UpdateEndpointOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateEndpointRouter = t.router({
  postXAmzTargetSageMakerUpdateEndpoint: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateEndpointInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateEndpointOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

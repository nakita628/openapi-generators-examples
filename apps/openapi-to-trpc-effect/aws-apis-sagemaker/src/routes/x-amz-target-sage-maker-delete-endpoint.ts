import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteEndpointInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteEndpointRouter = t.router({
  postXAmzTargetSageMakerDeleteEndpoint: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteEndpointInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

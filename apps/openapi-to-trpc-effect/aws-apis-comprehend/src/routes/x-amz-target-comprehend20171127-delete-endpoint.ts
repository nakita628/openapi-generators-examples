import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteEndpointRequestSchema, DeleteEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DeleteEndpointRouter = t.router({
  postXAmzTargetComprehend20171127DeleteEndpoint: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteEndpointRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteEndpointResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

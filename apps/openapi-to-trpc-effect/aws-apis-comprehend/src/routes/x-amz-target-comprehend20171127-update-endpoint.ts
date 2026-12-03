import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateEndpointRequestSchema, UpdateEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127UpdateEndpointRouter = t.router({
  postXAmzTargetComprehend20171127UpdateEndpoint: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateEndpointRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateEndpointResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

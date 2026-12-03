import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListEndpointsRequestSchema, ListEndpointsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsListEndpointsRouter = t.router({
  postXAmzTargetAWSEventsListEndpoints: t.procedure
    .input(Schema.toStandardSchemaV1(ListEndpointsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListEndpointsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

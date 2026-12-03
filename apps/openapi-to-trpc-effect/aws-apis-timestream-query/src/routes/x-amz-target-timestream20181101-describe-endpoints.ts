import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeEndpointsRequestSchema, DescribeEndpointsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101DescribeEndpointsRouter = t.router({
  postXAmzTargetTimestream20181101DescribeEndpoints: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeEndpointsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeEndpointsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

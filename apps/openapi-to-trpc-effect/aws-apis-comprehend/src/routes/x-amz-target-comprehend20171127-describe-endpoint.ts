import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeEndpointRequestSchema, DescribeEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeEndpointRouter = t.router({
  postXAmzTargetComprehend20171127DescribeEndpoint: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeEndpointRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeEndpointResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

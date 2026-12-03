import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeFilterRequestSchema, DescribeFilterResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeFilterRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeFilter: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeFilterRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeFilterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

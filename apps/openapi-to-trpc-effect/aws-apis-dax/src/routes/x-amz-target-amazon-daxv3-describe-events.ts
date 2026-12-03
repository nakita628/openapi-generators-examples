import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeEventsRequestSchema, DescribeEventsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3DescribeEventsRouter = t.router({
  postXAmzTargetAmazonDAXV3DescribeEvents: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeEventsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeEventsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

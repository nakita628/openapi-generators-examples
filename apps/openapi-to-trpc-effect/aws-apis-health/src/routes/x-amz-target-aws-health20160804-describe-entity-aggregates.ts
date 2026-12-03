import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeEntityAggregatesRequestSchema,
  DescribeEntityAggregatesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHealth20160804DescribeEntityAggregatesRouter = t.router({
  postXAmzTargetAWSHealth20160804DescribeEntityAggregates: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeEntityAggregatesRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeEntityAggregatesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

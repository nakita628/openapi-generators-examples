import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeEntityAggregatesRequestSchema,
  DescribeEntityAggregatesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHealth20160804DescribeEntityAggregatesRouter = t.router({
  postXAmzTargetAWSHealth20160804DescribeEntityAggregates: t.procedure
    .input(DescribeEntityAggregatesRequestSchema)
    .output(DescribeEntityAggregatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

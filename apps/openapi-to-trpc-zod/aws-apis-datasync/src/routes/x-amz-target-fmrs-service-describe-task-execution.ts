import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeTaskExecutionRequestSchema,
  DescribeTaskExecutionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDescribeTaskExecutionRouter = t.router({
  postXAmzTargetFmrsServiceDescribeTaskExecution: t.procedure
    .input(DescribeTaskExecutionRequestSchema)
    .output(DescribeTaskExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeTaskExecutionRequestSchema,
  DescribeTaskExecutionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDescribeTaskExecutionRouter = t.router({
  postXAmzTargetFmrsServiceDescribeTaskExecution: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeTaskExecutionRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeTaskExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

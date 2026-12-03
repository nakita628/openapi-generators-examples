import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeEdgePackagingJobRequestSchema,
  DescribeEdgePackagingJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeEdgePackagingJobRouter = t.router({
  postXAmzTargetSageMakerDescribeEdgePackagingJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeEdgePackagingJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeEdgePackagingJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

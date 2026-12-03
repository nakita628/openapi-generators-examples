import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeProcessingJobRequestSchema,
  DescribeProcessingJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeProcessingJobRouter = t.router({
  postXAmzTargetSageMakerDescribeProcessingJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeProcessingJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeProcessingJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

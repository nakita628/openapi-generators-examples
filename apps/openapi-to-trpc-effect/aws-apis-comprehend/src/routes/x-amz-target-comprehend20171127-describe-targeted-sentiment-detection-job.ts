import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeTargetedSentimentDetectionJobRequestSchema,
  DescribeTargetedSentimentDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeTargetedSentimentDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127DescribeTargetedSentimentDetectionJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeTargetedSentimentDetectionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeTargetedSentimentDetectionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

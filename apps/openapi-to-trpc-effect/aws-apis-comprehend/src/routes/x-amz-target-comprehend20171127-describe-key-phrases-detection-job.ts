import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeKeyPhrasesDetectionJobRequestSchema,
  DescribeKeyPhrasesDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeKeyPhrasesDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127DescribeKeyPhrasesDetectionJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeKeyPhrasesDetectionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeKeyPhrasesDetectionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeKeyPhrasesDetectionJobRequestSchema,
  DescribeKeyPhrasesDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeKeyPhrasesDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127DescribeKeyPhrasesDetectionJob: t.procedure
    .input(DescribeKeyPhrasesDetectionJobRequestSchema)
    .output(DescribeKeyPhrasesDetectionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

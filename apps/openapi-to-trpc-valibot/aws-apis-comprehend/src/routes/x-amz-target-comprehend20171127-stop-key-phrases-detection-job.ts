import { initTRPC, TRPCError } from '@trpc/server'
import {
  StopKeyPhrasesDetectionJobRequestSchema,
  StopKeyPhrasesDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StopKeyPhrasesDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StopKeyPhrasesDetectionJob: t.procedure
    .input(StopKeyPhrasesDetectionJobRequestSchema)
    .output(StopKeyPhrasesDetectionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

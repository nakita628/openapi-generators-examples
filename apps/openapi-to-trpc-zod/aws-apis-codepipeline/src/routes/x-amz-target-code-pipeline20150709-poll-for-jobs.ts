import { initTRPC, TRPCError } from '@trpc/server'
import { PollForJobsInputSchema, PollForJobsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709PollForJobsRouter = t.router({
  postXAmzTargetCodePipeline20150709PollForJobs: t.procedure
    .input(PollForJobsInputSchema)
    .output(PollForJobsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

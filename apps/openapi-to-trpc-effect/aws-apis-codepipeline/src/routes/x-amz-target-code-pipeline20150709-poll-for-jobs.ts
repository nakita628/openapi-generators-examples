import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PollForJobsInputSchema, PollForJobsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709PollForJobsRouter = t.router({
  postXAmzTargetCodePipeline20150709PollForJobs: t.procedure
    .input(Schema.toStandardSchemaV1(PollForJobsInputSchema))
    .output(Schema.toStandardSchemaV1(PollForJobsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

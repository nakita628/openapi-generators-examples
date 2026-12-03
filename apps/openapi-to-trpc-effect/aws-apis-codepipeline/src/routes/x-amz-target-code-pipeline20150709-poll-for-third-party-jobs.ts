import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PollForThirdPartyJobsInputSchema, PollForThirdPartyJobsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709PollForThirdPartyJobsRouter = t.router({
  postXAmzTargetCodePipeline20150709PollForThirdPartyJobs: t.procedure
    .input(Schema.toStandardSchemaV1(PollForThirdPartyJobsInputSchema))
    .output(Schema.toStandardSchemaV1(PollForThirdPartyJobsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

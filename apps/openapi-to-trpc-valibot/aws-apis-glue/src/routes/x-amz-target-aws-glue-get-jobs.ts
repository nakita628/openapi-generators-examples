import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetJobsRouter = t.router({
  postXAmzTargetAWSGlueGetJobs: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(GetJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

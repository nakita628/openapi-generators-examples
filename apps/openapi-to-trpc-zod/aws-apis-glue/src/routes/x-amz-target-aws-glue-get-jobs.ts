import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetJobsRouter = t.router({
  postXAmzTargetAWSGlueGetJobs: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(GetJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

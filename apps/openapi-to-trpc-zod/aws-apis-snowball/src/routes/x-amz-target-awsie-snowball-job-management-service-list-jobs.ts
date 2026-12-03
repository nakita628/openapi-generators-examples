import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListJobsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceListJobsRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceListJobs: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListJobsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

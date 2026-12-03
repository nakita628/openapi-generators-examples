import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListJobsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceListJobsRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceListJobs: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListJobsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

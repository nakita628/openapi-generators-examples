import { initTRPC, TRPCError } from '@trpc/server'
import { CreateJobRequestSchema, CreateJobResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceCreateJobRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceCreateJob: t.procedure
    .input(CreateJobRequestSchema)
    .output(CreateJobResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

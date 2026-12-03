import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateJobRequestSchema, UpdateJobResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceUpdateJobRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceUpdateJob: t.procedure
    .input(UpdateJobRequestSchema)
    .output(UpdateJobResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { CancelJobRequestSchema, CancelJobResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceCancelJobRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceCancelJob: t.procedure
    .input(CancelJobRequestSchema)
    .output(CancelJobResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

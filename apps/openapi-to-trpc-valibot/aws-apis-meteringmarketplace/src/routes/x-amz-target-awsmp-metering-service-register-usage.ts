import { initTRPC, TRPCError } from '@trpc/server'
import { RegisterUsageRequestSchema, RegisterUsageResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMPMeteringServiceRegisterUsageRouter = t.router({
  postXAmzTargetAWSMPMeteringServiceRegisterUsage: t.procedure
    .input(RegisterUsageRequestSchema)
    .output(RegisterUsageResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

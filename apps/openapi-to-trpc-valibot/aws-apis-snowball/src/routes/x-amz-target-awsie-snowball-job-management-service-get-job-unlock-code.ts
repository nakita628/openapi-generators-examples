import { initTRPC, TRPCError } from '@trpc/server'
import { GetJobUnlockCodeRequestSchema, GetJobUnlockCodeResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceGetJobUnlockCodeRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceGetJobUnlockCode: t.procedure
    .input(GetJobUnlockCodeRequestSchema)
    .output(GetJobUnlockCodeResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { ResetServiceSettingRequestSchema, ResetServiceSettingResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMResetServiceSettingRouter = t.router({
  postXAmzTargetAmazonSSMResetServiceSetting: t.procedure
    .input(ResetServiceSettingRequestSchema)
    .output(ResetServiceSettingResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

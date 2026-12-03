import { initTRPC, TRPCError } from '@trpc/server'
import { GetServiceSettingRequestSchema, GetServiceSettingResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetServiceSettingRouter = t.router({
  postXAmzTargetAmazonSSMGetServiceSetting: t.procedure
    .input(GetServiceSettingRequestSchema)
    .output(GetServiceSettingResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

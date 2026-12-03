import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateServiceSettingRequestSchema, UpdateServiceSettingResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdateServiceSettingRouter = t.router({
  postXAmzTargetAmazonSSMUpdateServiceSetting: t.procedure
    .input(UpdateServiceSettingRequestSchema)
    .output(UpdateServiceSettingResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

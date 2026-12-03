import { initTRPC, TRPCError } from '@trpc/server'
import { GetAccountSettingsRequestSchema, GetAccountSettingsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetAccountSettingsRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetAccountSettings: t.procedure
    .input(GetAccountSettingsRequestSchema)
    .output(GetAccountSettingsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

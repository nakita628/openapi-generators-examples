import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetAccountSettingsRequestSchema, GetAccountSettingsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetAccountSettingsRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetAccountSettings: t.procedure
    .input(Schema.toStandardSchemaV1(GetAccountSettingsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetAccountSettingsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

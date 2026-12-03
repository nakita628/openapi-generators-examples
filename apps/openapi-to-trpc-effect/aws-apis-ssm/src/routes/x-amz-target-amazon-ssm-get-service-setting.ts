import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetServiceSettingRequestSchema, GetServiceSettingResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetServiceSettingRouter = t.router({
  postXAmzTargetAmazonSSMGetServiceSetting: t.procedure
    .input(Schema.toStandardSchemaV1(GetServiceSettingRequestSchema))
    .output(Schema.toStandardSchemaV1(GetServiceSettingResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

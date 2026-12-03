import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResetServiceSettingRequestSchema, ResetServiceSettingResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMResetServiceSettingRouter = t.router({
  postXAmzTargetAmazonSSMResetServiceSetting: t.procedure
    .input(Schema.toStandardSchemaV1(ResetServiceSettingRequestSchema))
    .output(Schema.toStandardSchemaV1(ResetServiceSettingResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

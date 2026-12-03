import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateServiceSettingRequestSchema, UpdateServiceSettingResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdateServiceSettingRouter = t.router({
  postXAmzTargetAmazonSSMUpdateServiceSetting: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateServiceSettingRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateServiceSettingResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

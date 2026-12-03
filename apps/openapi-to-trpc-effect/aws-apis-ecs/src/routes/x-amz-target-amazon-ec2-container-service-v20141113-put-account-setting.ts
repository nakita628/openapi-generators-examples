import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutAccountSettingRequestSchema, PutAccountSettingResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113PutAccountSettingRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113PutAccountSetting: t.procedure
    .input(Schema.toStandardSchemaV1(PutAccountSettingRequestSchema))
    .output(Schema.toStandardSchemaV1(PutAccountSettingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

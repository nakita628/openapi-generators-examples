import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteAccountSettingRequestSchema,
  DeleteAccountSettingResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DeleteAccountSettingRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteAccountSetting: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAccountSettingRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteAccountSettingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

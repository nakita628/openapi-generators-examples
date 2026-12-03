import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateNotificationSettingsRequestSchema,
  UpdateNotificationSettingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117UpdateNotificationSettingsRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117UpdateNotificationSettings: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateNotificationSettingsRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateNotificationSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

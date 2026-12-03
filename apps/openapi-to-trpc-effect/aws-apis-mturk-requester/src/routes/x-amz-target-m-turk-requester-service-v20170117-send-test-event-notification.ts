import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SendTestEventNotificationRequestSchema,
  SendTestEventNotificationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117SendTestEventNotificationRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117SendTestEventNotification: t.procedure
    .input(Schema.toStandardSchemaV1(SendTestEventNotificationRequestSchema))
    .output(Schema.toStandardSchemaV1(SendTestEventNotificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SendAnnouncementRequestSchema, SendAnnouncementResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessSendAnnouncementRouter = t.router({
  postXAmzTargetAlexaForBusinessSendAnnouncement: t.procedure
    .input(Schema.toStandardSchemaV1(SendAnnouncementRequestSchema))
    .output(Schema.toStandardSchemaV1(SendAnnouncementResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { SendAnnouncementRequestSchema, SendAnnouncementResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessSendAnnouncementRouter = t.router({
  postXAmzTargetAlexaForBusinessSendAnnouncement: t.procedure
    .input(SendAnnouncementRequestSchema)
    .output(SendAnnouncementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

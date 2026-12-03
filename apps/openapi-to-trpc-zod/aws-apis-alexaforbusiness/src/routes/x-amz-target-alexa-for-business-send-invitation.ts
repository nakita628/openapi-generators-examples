import { initTRPC, TRPCError } from '@trpc/server'
import { SendInvitationRequestSchema, SendInvitationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessSendInvitationRouter = t.router({
  postXAmzTargetAlexaForBusinessSendInvitation: t.procedure
    .input(SendInvitationRequestSchema)
    .output(SendInvitationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

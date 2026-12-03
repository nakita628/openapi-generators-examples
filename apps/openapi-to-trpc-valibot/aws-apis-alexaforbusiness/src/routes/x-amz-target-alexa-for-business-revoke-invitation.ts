import { initTRPC, TRPCError } from '@trpc/server'
import { RevokeInvitationRequestSchema, RevokeInvitationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessRevokeInvitationRouter = t.router({
  postXAmzTargetAlexaForBusinessRevokeInvitation: t.procedure
    .input(RevokeInvitationRequestSchema)
    .output(RevokeInvitationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

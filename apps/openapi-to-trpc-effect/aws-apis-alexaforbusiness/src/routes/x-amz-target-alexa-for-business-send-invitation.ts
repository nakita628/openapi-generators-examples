import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SendInvitationRequestSchema, SendInvitationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessSendInvitationRouter = t.router({
  postXAmzTargetAlexaForBusinessSendInvitation: t.procedure
    .input(Schema.toStandardSchemaV1(SendInvitationRequestSchema))
    .output(Schema.toStandardSchemaV1(SendInvitationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

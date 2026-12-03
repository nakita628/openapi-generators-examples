import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RevokeInvitationRequestSchema, RevokeInvitationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessRevokeInvitationRouter = t.router({
  postXAmzTargetAlexaForBusinessRevokeInvitation: t.procedure
    .input(Schema.toStandardSchemaV1(RevokeInvitationRequestSchema))
    .output(Schema.toStandardSchemaV1(RevokeInvitationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

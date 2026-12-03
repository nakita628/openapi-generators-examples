import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AcceptAdministratorInvitationResponseSchema,
  DisassociateFromAdministratorAccountResponseSchema,
  GetAdministratorAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const administratorRouter = t.router({
  getAdministrator: t.procedure
    .output(Schema.toStandardSchemaV1(GetAdministratorAccountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministrator: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AdministratorId: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
            description:
              'The account ID of the Security Hub administrator account that sent the invitation.',
          }),
          InvitationId: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
            description:
              'The identifier of the invitation sent from the Security Hub administrator account.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AcceptAdministratorInvitationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministratorDisassociate: t.procedure
    .output(Schema.toStandardSchemaV1(DisassociateFromAdministratorAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

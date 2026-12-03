import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AcceptInvitationResponseSchema,
  DisassociateFromMasterAccountResponseSchema,
  GetMasterAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const masterRouter = t.router({
  getMaster: t.procedure
    .output(Schema.toStandardSchemaV1(GetMasterAccountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMaster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MasterId: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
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
    .output(Schema.toStandardSchemaV1(AcceptInvitationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMasterDisassociate: t.procedure
    .output(Schema.toStandardSchemaV1(DisassociateFromMasterAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

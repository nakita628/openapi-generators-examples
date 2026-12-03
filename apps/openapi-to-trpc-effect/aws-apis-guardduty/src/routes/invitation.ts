import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccountIdSchema,
  DeclineInvitationsResponseSchema,
  DeleteInvitationsResponseSchema,
  GetInvitationsCountResponseSchema,
  ListInvitationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const invitationRouter = t.router({
  postInvitationDecline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountIds: Schema.Array(AccountIdSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(50))
            .annotate({
              description:
                'A list of account IDs of the Amazon Web Services accounts that sent invitations to the current member account that you want to decline invitations from.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeclineInvitationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitationDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountIds: Schema.Array(AccountIdSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(50))
            .annotate({
              description:
                'A list of account IDs of the Amazon Web Services accounts that sent invitations to the current member account that you want to delete invitations from.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteInvitationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvitationCount: t.procedure
    .output(Schema.toStandardSchemaV1(GetInvitationsCountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvitation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListInvitationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

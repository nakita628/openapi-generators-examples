import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AcceptInvitationResponseSchema,
  CreateInvitationsResponseSchema,
  DeclineInvitationsResponseSchema,
  DeleteInvitationsResponseSchema,
  GetInvitationsCountResponseSchema,
  ListInvitationsResponseSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const invitationsRouter = t.router({
  postInvitationsAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          administratorAccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Amazon Web Services account ID for the account that sent the invitation.',
            }),
          ),
          invitationId: Schema.String.annotate({
            description: 'The unique identifier for the invitation to accept.',
          }),
          masterAccount: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '(Deprecated) The Amazon Web Services account ID for the account that sent the invitation. This property has been replaced by the administratorAccountId property and is retained only for backward compatibility.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AcceptInvitationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(25),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListInvitationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountIds: Schema.Array(StringSchema).annotate({
            description:
              'An array that lists Amazon Web Services account IDs, one for each account to send the invitation to.',
          }),
          disableEmailNotification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Specifies whether to send the invitation as an email message. If this value is false, Amazon Macie sends the invitation (as an email message) to the email address that you specified for the recipient's account when you associated the account with your account. The default value is false.",
            }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Custom text to include in the email message that contains the invitation. The text can contain as many as 80 alphanumeric characters.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateInvitationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitationsDecline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountIds: Schema.Array(StringSchema).annotate({
            description:
              'An array that lists Amazon Web Services account IDs, one for each account that sent an invitation to decline.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeclineInvitationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitationsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountIds: Schema.Array(StringSchema).annotate({
            description:
              'An array that lists Amazon Web Services account IDs, one for each account that sent an invitation to delete.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteInvitationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvitationsCount: t.procedure
    .output(Schema.toStandardSchemaV1(GetInvitationsCountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

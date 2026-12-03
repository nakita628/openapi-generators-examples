import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccountDetailsSchema,
  CreateMembersResponseSchema,
  DeleteMembersResponseSchema,
  DisassociateMembersResponseSchema,
  GetMembersResponseSchema,
  InviteMembersResponseSchema,
  ListMembersResponseSchema,
  NonEmptyStringSchema,
} from '../components'

const t = initTRPC.create()

export const membersRouter = t.router({
  getMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          OnlyAssociated: Schema.optionalKey(Schema.Boolean),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMembersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AccountDetails: Schema.Array(AccountDetailsSchema).annotate({
            description:
              'The list of accounts to associate with the Security Hub administrator account. For each account, the list includes the account ID and optionally the email address.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateMembersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AccountIds: Schema.Array(NonEmptyStringSchema).annotate({
            description: 'The list of account IDs for the member accounts to delete.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteMembersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersDisassociate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AccountIds: Schema.Array(NonEmptyStringSchema).annotate({
            description:
              'The account IDs of the member accounts to disassociate from the administrator account.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisassociateMembersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AccountIds: Schema.Array(NonEmptyStringSchema).annotate({
            description:
              'The list of account IDs for the Security Hub member accounts to return the details for. ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMembersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersInvite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AccountIds: Schema.Array(NonEmptyStringSchema).annotate({
            description:
              'The list of account IDs of the Amazon Web Services accounts to invite to Security Hub as members. ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InviteMembersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

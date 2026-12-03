import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeclineInvitationsResponseSchema,
  DeleteInvitationsResponseSchema,
  GetInvitationsCountResponseSchema,
  ListInvitationsResponseSchema,
  NonEmptyStringSchema,
} from '../components'

const t = initTRPC.create()

export const invitationsRouter = t.router({
  postInvitationsDecline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AccountIds: Schema.Array(NonEmptyStringSchema).annotate({
            description:
              'The list of prospective member account IDs for which to decline an invitation.',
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
          AccountIds: Schema.Array(NonEmptyStringSchema).annotate({
            description:
              'The list of member account IDs that received the invitations you want to delete.',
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
  getInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    .output(Schema.toStandardSchemaV1(ListInvitationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        administratorAccountId: z
          .string()
          .meta({
            description:
              'The Amazon Web Services account ID for the account that sent the invitation.',
          })
          .exactOptional(),
        invitationId: z
          .string()
          .meta({ description: 'The unique identifier for the invitation to accept.' }),
        masterAccount: z
          .string()
          .meta({
            description:
              '(Deprecated) The Amazon Web Services account ID for the account that sent the invitation. This property has been replaced by the administratorAccountId property and is retained only for backward compatibility.',
          })
          .exactOptional(),
      }),
    )
    .output(AcceptInvitationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvitations: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(25).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitations: t.procedure
    .input(
      z.object({
        accountIds: z
          .array(StringSchema)
          .meta({
            description:
              'An array that lists Amazon Web Services account IDs, one for each account to send the invitation to.',
          }),
        disableEmailNotification: z
          .boolean()
          .meta({
            description:
              "Specifies whether to send the invitation as an email message. If this value is false, Amazon Macie sends the invitation (as an email message) to the email address that you specified for the recipient's account when you associated the account with your account. The default value is false.",
          })
          .exactOptional(),
        message: z
          .string()
          .meta({
            description:
              'Custom text to include in the email message that contains the invitation. The text can contain as many as 80 alphanumeric characters.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateInvitationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitationsDecline: t.procedure
    .input(
      z.object({
        accountIds: z
          .array(StringSchema)
          .meta({
            description:
              'An array that lists Amazon Web Services account IDs, one for each account that sent an invitation to decline.',
          }),
      }),
    )
    .output(DeclineInvitationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitationsDelete: t.procedure
    .input(
      z.object({
        accountIds: z
          .array(StringSchema)
          .meta({
            description:
              'An array that lists Amazon Web Services account IDs, one for each account that sent an invitation to delete.',
          }),
      }),
    )
    .output(DeleteInvitationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvitationsCount: t.procedure.output(GetInvitationsCountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        administratorAccountId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Amazon Web Services account ID for the account that sent the invitation.',
            ),
          ),
        ),
        invitationId: v.pipe(
          v.string(),
          v.description('The unique identifier for the invitation to accept.'),
        ),
        masterAccount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '(Deprecated) The Amazon Web Services account ID for the account that sent the invitation. This property has been replaced by the administratorAccountId property and is retained only for backward compatibility.',
            ),
          ),
        ),
      }),
    )
    .output(AcceptInvitationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvitations: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
          nextToken: v.string(),
        }),
      ),
    )
    .output(ListInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitations: t.procedure
    .input(
      v.object({
        accountIds: v.pipe(
          v.array(StringSchema),
          v.description(
            'An array that lists Amazon Web Services account IDs, one for each account to send the invitation to.',
          ),
        ),
        disableEmailNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Specifies whether to send the invitation as an email message. If this value is false, Amazon Macie sends the invitation (as an email message) to the email address that you specified for the recipient's account when you associated the account with your account. The default value is false.",
            ),
          ),
        ),
        message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Custom text to include in the email message that contains the invitation. The text can contain as many as 80 alphanumeric characters.',
            ),
          ),
        ),
      }),
    )
    .output(CreateInvitationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitationsDecline: t.procedure
    .input(
      v.object({
        accountIds: v.pipe(
          v.array(StringSchema),
          v.description(
            'An array that lists Amazon Web Services account IDs, one for each account that sent an invitation to decline.',
          ),
        ),
      }),
    )
    .output(DeclineInvitationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitationsDelete: t.procedure
    .input(
      v.object({
        accountIds: v.pipe(
          v.array(StringSchema),
          v.description(
            'An array that lists Amazon Web Services account IDs, one for each account that sent an invitation to delete.',
          ),
        ),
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

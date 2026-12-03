import { os } from '@orpc/server'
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

export const postInvitationsAccept = os
  .route({
    method: 'POST',
    path: '/invitations/accept',
    description:
      'Accepts an Amazon Macie membership invitation that was received from a specific account.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvitations = os
  .route({
    method: 'GET',
    path: '/invitations',
    description:
      'Retrieves information about the Amazon Macie membership invitations that were received by an account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(25),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
  )
  .output(ListInvitationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvitations = os
  .route({
    method: 'POST',
    path: '/invitations',
    description: 'Sends an Amazon Macie membership invitation to one or more accounts.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvitationsDecline = os
  .route({
    method: 'POST',
    path: '/invitations/decline',
    description:
      'Declines Amazon Macie membership invitations that were received from specific accounts.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvitationsDelete = os
  .route({
    method: 'POST',
    path: '/invitations/delete',
    description:
      'Deletes Amazon Macie membership invitations that were received from specific accounts.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvitationsCount = os
  .route({
    method: 'GET',
    path: '/invitations/count',
    description:
      'Retrieves the count of Amazon Macie membership invitations that were received by an account.',
    successDescription: 'Success',
  })
  .output(GetInvitationsCountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'administratorAccountId?': type('string').describe(
        'The Amazon Web Services account ID for the account that sent the invitation.',
      ),
      invitationId: type('string').describe('The unique identifier for the invitation to accept.'),
      'masterAccount?': type('string').describe(
        '(Deprecated) The Amazon Web Services account ID for the account that sent the invitation. This property has been replaced by the administratorAccountId property and is retained only for backward compatibility.',
      ),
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
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
      'nextToken?': type('string'),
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
    type({
      accountIds: type(StringSchema)
        .array()
        .describe(
          'An array that lists Amazon Web Services account IDs, one for each account to send the invitation to.',
        ),
      'disableEmailNotification?': type('boolean').describe(
        "Specifies whether to send the invitation as an email message. If this value is false, Amazon Macie sends the invitation (as an email message) to the email address that you specified for the recipient's account when you associated the account with your account. The default value is false.",
      ),
      'message?': type('string').describe(
        'Custom text to include in the email message that contains the invitation. The text can contain as many as 80 alphanumeric characters.',
      ),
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
    type({
      accountIds: type(StringSchema)
        .array()
        .describe(
          'An array that lists Amazon Web Services account IDs, one for each account that sent an invitation to decline.',
        ),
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
    type({
      accountIds: type(StringSchema)
        .array()
        .describe(
          'An array that lists Amazon Web Services account IDs, one for each account that sent an invitation to delete.',
        ),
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

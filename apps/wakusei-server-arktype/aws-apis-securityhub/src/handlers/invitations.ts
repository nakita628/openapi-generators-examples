import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DeclineInvitationsResponseSchema,
  DeleteInvitationsResponseSchema,
  GetInvitationsCountResponseSchema,
  ListInvitationsResponseSchema,
  NonEmptyStringSchema,
} from '../components'

export const postInvitationsDecline = os
  .route({
    method: 'POST',
    path: '/invitations/decline',
    description:
      "<p>Declines invitations to become a member account.</p> <p>A prospective member account uses this operation to decline an invitation to become a member.</p> <p>This operation is only called by member accounts that aren't part of an organization. Organization accounts don't receive invitations.</p>",
    successDescription: 'Success',
  })
  .input(
    type({
      AccountIds: type(NonEmptyStringSchema)
        .array()
        .describe('The list of prospective member account IDs for which to decline an invitation.'),
    }),
  )
  .output(DeclineInvitationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvitationsDelete = os
  .route({
    method: 'POST',
    path: '/invitations/delete',
    description:
      "<p>Deletes invitations received by the Amazon Web Services account to become a member account.</p> <p>A Security Hub administrator account can use this operation to delete invitations sent to one or more member accounts.</p> <p>This operation is only used to delete invitations that are sent to member accounts that aren't part of an organization. Organization accounts don't receive invitations.</p>",
    successDescription: 'Success',
  })
  .input(
    type({
      AccountIds: type(NonEmptyStringSchema)
        .array()
        .describe(
          'The list of member account IDs that received the invitations you want to delete.',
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
      'Returns the count of all Security Hub membership invitations that were sent to the current member account, not including the currently accepted invitation. ',
    successDescription: 'Success',
  })
  .output(GetInvitationsCountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvitations = os
  .route({
    method: 'GET',
    path: '/invitations',
    description:
      '<p>Lists all Security Hub membership invitations that were sent to the current Amazon Web Services account.</p> <p>This operation is only used by accounts that are managed by invitation. Accounts that are managed using the integration with Organizations do not receive invitations.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListInvitationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

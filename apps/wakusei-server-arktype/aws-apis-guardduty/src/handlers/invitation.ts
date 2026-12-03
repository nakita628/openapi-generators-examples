import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AccountIdSchema,
  DeclineInvitationsResponseSchema,
  DeleteInvitationsResponseSchema,
  GetInvitationsCountResponseSchema,
  ListInvitationsResponseSchema,
} from '../components'

export const postInvitationDecline = os
  .route({
    method: 'POST',
    path: '/invitation/decline',
    description:
      'Declines invitations sent to the current member account by Amazon Web Services accounts specified by their account IDs.',
    successDescription: 'Success',
  })
  .input(
    type({
      accountIds: type(type(AccountIdSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe(
          'A list of account IDs of the Amazon Web Services accounts that sent invitations to the current member account that you want to decline invitations from.',
        ),
    }),
  )
  .output(DeclineInvitationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvitationDelete = os
  .route({
    method: 'POST',
    path: '/invitation/delete',
    description:
      'Deletes invitations sent to the current member account by Amazon Web Services accounts specified by their account IDs.',
    successDescription: 'Success',
  })
  .input(
    type({
      accountIds: type(type(AccountIdSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe(
          'A list of account IDs of the Amazon Web Services accounts that sent invitations to the current member account that you want to delete invitations from.',
        ),
    }),
  )
  .output(DeleteInvitationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvitationCount = os
  .route({
    method: 'GET',
    path: '/invitation/count',
    description:
      'Returns the count of all GuardDuty membership invitations that were sent to the current member account except the currently accepted invitation.',
    successDescription: 'Success',
  })
  .output(GetInvitationsCountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvitation = os
  .route({
    method: 'GET',
    path: '/invitation',
    description:
      'Lists all GuardDuty membership invitations that were sent to the current Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'nextToken?': type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListInvitationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListInvitationsOutputSchema, RejectInvitationOutputSchema } from '../components'

export const getInvitations = os
  .route({
    method: 'GET',
    path: '/invitations',
    description:
      '<p>Returns a list of all invitations for the current Amazon Web Services account.</p> <p>Applies only to Hyperledger Fabric.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListInvitationsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInvitationsInvitationId = os
  .route({
    method: 'DELETE',
    path: '/invitations/{invitationId}',
    description:
      '<p>Rejects an invitation to join a network. This action can be called by a principal in an Amazon Web Services account that has received an invitation to create a member and join a network.</p> <p>Applies only to Hyperledger Fabric.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      invitationId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
    }),
  )
  .output(RejectInvitationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

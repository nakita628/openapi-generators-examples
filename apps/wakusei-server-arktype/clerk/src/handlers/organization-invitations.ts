import { os } from '@orpc/server'
import { type } from 'arktype'
import { OrganizationInvitationsWithPublicOrganizationDataSchema } from '../components'

export const getOrganizationInvitations = os
  .route({
    method: 'GET',
    path: '/organization_invitations',
    tags: ['Organization Invitations'],
    summary: 'Get a list of organization invitations for the current instance',
    description:
      "This request returns the list of organization invitations for the instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nYou can filter them by providing the 'status' query parameter, that accepts multiple values.\nYou can change the order by providing the 'order' query parameter, that accepts multiple values.\nYou can filter by the invited user email address providing the `query` query parameter.\nThe organization invitations are ordered by descending creation date by default.",
    successDescription: 'A list of organization invitations with public organization data',
  })
  .input(
    type({
      'order_by?': type('string'),
      'status?': type("'pending' | 'accepted' | 'revoked' | 'expired'"),
      'query?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(OrganizationInvitationsWithPublicOrganizationDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

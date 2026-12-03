import { os } from '@orpc/server'
import { type } from 'arktype'
import { OrganizationMembershipsSchema } from '../components'

export const getOrganizationMemberships = os
  .route({
    method: 'GET',
    path: '/organization_memberships',
    tags: ['Organization Memberships'],
    summary: 'Get a list of all organization memberships within an instance.',
    description: 'Retrieves all organization user memberships for the given instance.',
    successDescription: 'A list of organization memberships',
  })
  .input(
    type({
      'order_by?': type('string'),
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
  .output(OrganizationMembershipsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

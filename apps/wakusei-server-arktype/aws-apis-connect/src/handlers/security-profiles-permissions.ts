import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListSecurityProfilePermissionsResponseSchema } from '../components'

export const getSecurityProfilesPermissionsInstanceIdSecurityProfileId = os
  .route({
    method: 'GET',
    path: '/security-profiles-permissions/{InstanceId}/{SecurityProfileId}',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Lists the permissions granted to a security profile.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      SecurityProfileId: type('string'),
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListSecurityProfilePermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

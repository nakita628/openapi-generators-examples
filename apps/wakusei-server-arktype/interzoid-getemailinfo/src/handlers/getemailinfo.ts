import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetemailinfo = os
  .route({
    method: 'GET',
    path: '/getemailinfo',
    tags: ['Email Address Information'],
    summary: 'Gets email validation information for an email address',
    description: 'Get email validation information and other demographics for an email address.',
    successDescription: 'Email validation and demographic information',
  })
  .input(type({ license: type('string'), email: type('string') }))
  .output(
    type({
      'Code?': 'string',
      'Credits?': 'string',
      'Email?': 'string',
      'Geolocation?': 'string',
      'Info?': 'string',
      'IsDisposable?': 'string',
      'IsEducational?': 'string',
      'IsGeneric?': 'string',
      'IsGovernment?': 'string',
      'IsOrganizational?': 'string',
      'IsVulgar?': 'string',
      'Response?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

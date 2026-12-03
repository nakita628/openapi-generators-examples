import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getGetemailinfo: oc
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
    ),
}

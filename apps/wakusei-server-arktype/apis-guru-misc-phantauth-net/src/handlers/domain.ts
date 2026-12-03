import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDomainDomainname = os
  .route({
    method: 'GET',
    path: '/domain/{domainname}',
    tags: ['Domain'],
    summary: 'Get a Domain',
    description:
      "This endpoint allows you to get the data of a given PhantAuth domain. To use the PhantAuth services, you don't need this endpoint.\nIt is, therefore, mainly used for debug/diagnostic purposes in tenant customization.\n\nDomainname is the fully qualified DNS name of the domain you get (e.g. *phantauth.net* or *phantauth.cf*).",
  })
  .input(type({ domainname: type('string') }))
  .output(
    type({
      '@id?': type('string').describe("The URL of the domain's JSON representation."),
      'logo?': type('string').describe(
        'The URL of the domain logo. The image from this address is displayed on the webpage of the domain.',
      ),
      'members?': type('unknown[]').describe('The tenants included in a domain.'),
      'name?': type('string').describe('The displayed domain name.'),
      'profile?': type('string').describe("The URL of the domain's webpage."),
      'sub?': type('string').describe(
        'The fully qualified DNS name of the domain (e.g. phantauth.net).',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

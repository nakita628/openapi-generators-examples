import { os } from '@orpc/server'
import * as v from 'valibot'

export const getDomainDomainname = os
  .route({
    method: 'GET',
    path: '/domain/{domainname}',
    tags: ['Domain'],
    summary: 'Get a Domain',
    description:
      "This endpoint allows you to get the data of a given PhantAuth domain. To use the PhantAuth services, you don't need this endpoint.\nIt is, therefore, mainly used for debug/diagnostic purposes in tenant customization.\n\nDomainname is the fully qualified DNS name of the domain you get (e.g. *phantauth.net* or *phantauth.cf*).",
  })
  .input(v.object({ domainname: v.string() }))
  .output(
    v.partial(
      v.object({
        '@id': v.pipe(v.string(), v.description("The URL of the domain's JSON representation.")),
        logo: v.pipe(
          v.string(),
          v.description(
            'The URL of the domain logo. The image from this address is displayed on the webpage of the domain.',
          ),
        ),
        members: v.pipe(v.array(v.any()), v.description('The tenants included in a domain.')),
        name: v.pipe(v.string(), v.description('The displayed domain name.')),
        profile: v.pipe(v.string(), v.description("The URL of the domain's webpage.")),
        sub: v.pipe(
          v.string(),
          v.description('The fully qualified DNS name of the domain (e.g. phantauth.net).'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

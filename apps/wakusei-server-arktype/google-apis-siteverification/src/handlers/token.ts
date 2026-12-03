import { os } from '@orpc/server'
import { type } from 'arktype'
import { SiteVerificationWebResourceGettokenResponseSchema } from '../components'

export const postToken = os
  .route({
    method: 'POST',
    path: '/token',
    tags: ['webResource'],
    description: 'Get a verification token for placing on a website or domain.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'site?': type({
        'identifier?': type('string').describe(
          'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
        ),
        'type?': type('string').describe(
          'The type of resource to be verified. Can be SITE or INET_DOMAIN (domain name).',
        ),
      }).describe('The site for which a verification token will be generated.'),
      'verificationMethod?': type('string').describe(
        "The verification method that will be used to verify this site. For sites, 'FILE' or 'META' methods may be used. For domains, only 'DNS' may be used.",
      ),
    }),
  )
  .output(SiteVerificationWebResourceGettokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

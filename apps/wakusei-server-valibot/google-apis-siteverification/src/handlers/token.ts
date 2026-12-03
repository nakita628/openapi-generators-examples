import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      site: v.optional(
        v.pipe(
          v.partial(
            v.object({
              identifier: v.pipe(
                v.string(),
                v.description(
                  'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
                ),
              ),
              type: v.pipe(
                v.string(),
                v.description(
                  'The type of resource to be verified. Can be SITE or INET_DOMAIN (domain name).',
                ),
              ),
            }),
          ),
          v.description('The site for which a verification token will be generated.'),
        ),
      ),
      verificationMethod: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The verification method that will be used to verify this site. For sites, 'FILE' or 'META' methods may be used. For domains, only 'DNS' may be used.",
          ),
        ),
      ),
    }),
  )
  .output(SiteVerificationWebResourceGettokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

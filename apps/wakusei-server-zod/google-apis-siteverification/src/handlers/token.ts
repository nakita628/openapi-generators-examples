import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      site: z
        .object({
          identifier: z
            .string()
            .meta({
              description:
                'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description:
                'The type of resource to be verified. Can be SITE or INET_DOMAIN (domain name).',
            })
            .exactOptional(),
        })
        .meta({ description: 'The site for which a verification token will be generated.' })
        .exactOptional(),
      verificationMethod: z
        .string()
        .meta({
          description:
            "The verification method that will be used to verify this site. For sites, 'FILE' or 'META' methods may be used. For domains, only 'DNS' may be used.",
        })
        .exactOptional(),
    }),
  )
  .output(SiteVerificationWebResourceGettokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

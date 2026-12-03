import { os } from '@orpc/server'
import * as z from 'zod'
import {
  SiteVerificationWebResourceListResponseSchema,
  SiteVerificationWebResourceResourceSchema,
} from '../components'

export const getWebResource = os
  .route({
    method: 'GET',
    path: '/webResource',
    tags: ['webResource'],
    description: 'Get the list of your verified websites and domains.',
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
    }),
  )
  .output(SiteVerificationWebResourceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebResource = os
  .route({
    method: 'POST',
    path: '/webResource',
    tags: ['webResource'],
    description: 'Attempt verification of a website or domain.',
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
      verificationMethod: z.string(),
      id: z
        .string()
        .meta({
          description:
            'The string used to identify this site. This value should be used in the "id" portion of the REST URL for the Get, Update, and Delete operations.',
        })
        .exactOptional(),
      owners: z
        .array(z.string())
        .meta({ description: 'The email addresses of all verified owners.' })
        .exactOptional(),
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
            .meta({ description: 'The site type. Can be SITE or INET_DOMAIN (domain name).' })
            .exactOptional(),
        })
        .meta({
          description: 'The address and type of a site that is verified or will be verified.',
        })
        .exactOptional(),
    }),
  )
  .output(SiteVerificationWebResourceResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebResourceId = os
  .route({
    method: 'GET',
    path: '/webResource/{id}',
    tags: ['webResource'],
    description: 'Get the most current data for a website or domain.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      id: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .output(SiteVerificationWebResourceResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWebResourceId = os
  .route({
    method: 'PUT',
    path: '/webResource/{id}',
    tags: ['webResource'],
    description: 'Modify the list of owners for your website or domain.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      id: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      owners: z
        .array(z.string())
        .meta({ description: 'The email addresses of all verified owners.' })
        .exactOptional(),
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
            .meta({ description: 'The site type. Can be SITE or INET_DOMAIN (domain name).' })
            .exactOptional(),
        })
        .meta({
          description: 'The address and type of a site that is verified or will be verified.',
        })
        .exactOptional(),
    }),
  )
  .output(SiteVerificationWebResourceResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebResourceId = os
  .route({
    method: 'DELETE',
    path: '/webResource/{id}',
    tags: ['webResource'],
    description: 'Relinquish ownership of a website or domain.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      id: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWebResourceId = os
  .route({
    method: 'PATCH',
    path: '/webResource/{id}',
    tags: ['webResource'],
    description:
      'Modify the list of owners for your website or domain. This method supports patch semantics.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      id: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      owners: z
        .array(z.string())
        .meta({ description: 'The email addresses of all verified owners.' })
        .exactOptional(),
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
            .meta({ description: 'The site type. Can be SITE or INET_DOMAIN (domain name).' })
            .exactOptional(),
        })
        .meta({
          description: 'The address and type of a site that is verified or will be verified.',
        })
        .exactOptional(),
    }),
  )
  .output(SiteVerificationWebResourceResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

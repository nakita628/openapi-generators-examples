import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  SiteVerificationWebResourceGettokenResponseSchema,
  SiteVerificationWebResourceListResponseSchema,
  SiteVerificationWebResourceResourceSchema,
} from './components'

export const contract = {
  postToken: oc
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
    .output(SiteVerificationWebResourceGettokenResponseSchema),
  getWebResource: oc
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
    .output(SiteVerificationWebResourceListResponseSchema),
  postWebResource: oc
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
    .output(SiteVerificationWebResourceResourceSchema),
  getWebResourceId: oc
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
    .output(SiteVerificationWebResourceResourceSchema),
  putWebResourceId: oc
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
    .output(SiteVerificationWebResourceResourceSchema),
  deleteWebResourceId: oc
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
    ),
  patchWebResourceId: oc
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
    .output(SiteVerificationWebResourceResourceSchema),
}

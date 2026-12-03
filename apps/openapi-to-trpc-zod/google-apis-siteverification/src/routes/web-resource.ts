import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  SiteVerificationWebResourceListResponseSchema,
  SiteVerificationWebResourceResourceSchema,
} from '../components'

const t = initTRPC.create()

export const webResourceRouter = t.router({
  getWebResource: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    )
    .output(SiteVerificationWebResourceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebResource: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebResourceId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        id: z.string(),
      }),
    )
    .output(SiteVerificationWebResourceResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebResourceId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        id: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebResourceId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebResourceId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        id: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

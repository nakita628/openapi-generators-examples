import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  SiteVerificationWebResourceListResponseSchema,
  SiteVerificationWebResourceResourceSchema,
} from '../components'

const t = initTRPC.create()

export const webResourceRouter = t.router({
  getWebResource: t.procedure
    .input(
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          userIp: v.string(),
        }),
      ),
    )
    .output(SiteVerificationWebResourceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebResource: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        verificationMethod: v.string(),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The string used to identify this site. This value should be used in the "id" portion of the REST URL for the Get, Update, and Delete operations.',
            ),
          ),
        ),
        owners: v.optional(
          v.pipe(v.array(v.string()), v.description('The email addresses of all verified owners.')),
        ),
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
                  v.description('The site type. Can be SITE or INET_DOMAIN (domain name).'),
                ),
              }),
            ),
            v.description('The address and type of a site that is verified or will be verified.'),
          ),
        ),
      }),
    )
    .output(SiteVerificationWebResourceResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebResourceId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        id: v.string(),
      }),
    )
    .output(SiteVerificationWebResourceResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebResourceId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        id: v.string(),
        owners: v.optional(
          v.pipe(v.array(v.string()), v.description('The email addresses of all verified owners.')),
        ),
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
                  v.description('The site type. Can be SITE or INET_DOMAIN (domain name).'),
                ),
              }),
            ),
            v.description('The address and type of a site that is verified or will be verified.'),
          ),
        ),
      }),
    )
    .output(SiteVerificationWebResourceResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebResourceId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebResourceId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        id: v.string(),
        owners: v.optional(
          v.pipe(v.array(v.string()), v.description('The email addresses of all verified owners.')),
        ),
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
                  v.description('The site type. Can be SITE or INET_DOMAIN (domain name).'),
                ),
              }),
            ),
            v.description('The address and type of a site that is verified or will be verified.'),
          ),
        ),
      }),
    )
    .output(SiteVerificationWebResourceResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

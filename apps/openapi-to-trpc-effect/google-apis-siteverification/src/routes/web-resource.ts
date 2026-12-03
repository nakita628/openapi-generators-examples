import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SiteVerificationWebResourceListResponseSchema,
  SiteVerificationWebResourceResourceSchema,
} from '../components'

const t = initTRPC.create()

export const webResourceRouter = t.router({
  getWebResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteVerificationWebResourceListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          verificationMethod: Schema.String,
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The string used to identify this site. This value should be used in the "id" portion of the REST URL for the Get, Update, and Delete operations.',
            }),
          ),
          owners: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The email addresses of all verified owners.',
            }),
          ),
          site: Schema.optionalKey(
            Schema.Struct({
              identifier: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The site type. Can be SITE or INET_DOMAIN (domain name).',
                }),
              ),
            }).annotate({
              description: 'The address and type of a site that is verified or will be verified.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteVerificationWebResourceResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteVerificationWebResourceResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          id: Schema.String,
          owners: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The email addresses of all verified owners.',
            }),
          ),
          site: Schema.optionalKey(
            Schema.Struct({
              identifier: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The site type. Can be SITE or INET_DOMAIN (domain name).',
                }),
              ),
            }).annotate({
              description: 'The address and type of a site that is verified or will be verified.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteVerificationWebResourceResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          id: Schema.String,
          owners: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The email addresses of all verified owners.',
            }),
          ),
          site: Schema.optionalKey(
            Schema.Struct({
              identifier: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The site type. Can be SITE or INET_DOMAIN (domain name).',
                }),
              ),
            }).annotate({
              description: 'The address and type of a site that is verified or will be verified.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteVerificationWebResourceResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

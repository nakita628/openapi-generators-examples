import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SiteVerificationWebResourceGettokenResponseSchema } from '../components'

const t = initTRPC.create()

export const tokenRouter = t.router({
  postToken: t.procedure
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
                  description:
                    'The type of resource to be verified. Can be SITE or INET_DOMAIN (domain name).',
                }),
              ),
            }).annotate({
              description: 'The site for which a verification token will be generated.',
            }),
          ),
          verificationMethod: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The verification method that will be used to verify this site. For sites, 'FILE' or 'META' methods may be used. For domains, only 'DNS' may be used.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteVerificationWebResourceGettokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

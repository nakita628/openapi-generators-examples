import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const domainRouter = t.router({
  getDomainDomainname: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domainname: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '@id': Schema.optionalKey(
            Schema.String.annotate({ description: "The URL of the domain's JSON representation." }),
          ),
          logo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The URL of the domain logo. The image from this address is displayed on the webpage of the domain.',
            }),
          ),
          members: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The tenants included in a domain.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The displayed domain name.' }),
          ),
          profile: Schema.optionalKey(
            Schema.String.annotate({ description: "The URL of the domain's webpage." }),
          ),
          sub: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The fully qualified DNS name of the domain (e.g. phantauth.net).',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

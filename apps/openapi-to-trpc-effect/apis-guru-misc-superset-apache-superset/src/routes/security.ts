import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const securityRouter = t.router({
  getSecurityCsrfToken: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ result: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityLogin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The password for authentication',
              jsonSchemaExamples: ['complex-password'],
            }),
          ),
          provider: Schema.optionalKey(
            Schema.Literals(['db', 'ldap']).annotate({
              description: 'Choose an authentication provider',
              jsonSchemaExamples: ['db'],
            }),
          ),
          refresh: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true a refresh token is provided also',
              jsonSchemaExamples: [true],
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The username for authentication',
              jsonSchemaExamples: ['admin'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.optionalKey(Schema.String),
          refresh_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityRefresh: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.optionalKey(
            Schema.String.annotate({ description: 'A new refreshed access token' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

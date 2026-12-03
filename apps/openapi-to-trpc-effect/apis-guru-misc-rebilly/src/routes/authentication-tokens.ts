import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AclSchema,
  AuthenticationTokenSchema,
  CustomerJWTSchema,
  CustomerLinkSchema,
  ResourceIdSchema,
  ServerTimestampSchema,
} from '../components'

const t = initTRPC.create()

export const authenticationTokensRouter = t.router({
  getAuthenticationTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AuthenticationTokenSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticationTokens: t.procedure
    .input(Schema.toStandardSchemaV1(AuthenticationTokenSchema))
    .output(Schema.toStandardSchemaV1(AuthenticationTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticationTokensToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })))
    .output(Schema.toStandardSchemaV1(AuthenticationTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticationTokensToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticationTokensTokenExchange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          _links: Schema.optionalKey(
            Schema.Array(CustomerLinkSchema)
              .check(Schema.isMinLength(1))
              .annotate({ description: 'The links related to resource.', readOnly: true }),
          ),
          acl: Schema.optionalKey(AclSchema),
          createdTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Session created time.', readOnly: true }),
          ),
          customClaims: Schema.optionalKey(
            Schema.Unknown.annotate({
              jsonSchemaExamples: [
                {
                  documents: ['identity-proof', 'address-proof'],
                  redirectUrl: 'https://mywebsite.com',
                },
              ],
            }),
          ),
          customerId: Schema.optionalKey(
            ResourceIdSchema.annotate({ description: "The customer's ID.", readOnly: true }),
          ),
          expiredTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Session expired time. Defaults to one hour.' }),
          ),
          id: Schema.optionalKey(
            ResourceIdSchema.annotate({
              description: 'The session identifier string.',
              readOnly: true,
            }),
          ),
          invalidate: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'Whether to invalidate token after exchange or not.',
            jsonSchemaExamples: [true],
            writeOnly: true,
          }),
          oneTimePassword: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{6}$/)).annotate({
              description: 'The one time password sent via an email. Should contain digits only.',
              jsonSchemaExamples: ['123456'],
              writeOnly: true,
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literal('customer').annotate({ description: 'Session type.', readOnly: true }),
          ),
          updatedTime: Schema.optionalKey(
            ServerTimestampSchema.annotate({ description: 'Session updated time.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerJWTSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

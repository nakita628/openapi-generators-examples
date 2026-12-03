import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OauthGrantTypeSchema, OauthTokenTypeHintSchema } from '../components'

const t = initTRPC.create()

export const oauth2Router = t.router({
  postOauth2Tokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          grant_type: OauthGrantTypeSchema.annotate({
            description:
              'If you wish to exchange your authorization code for an app access token, use grant type\n`authorization_code`. If you wish to renew your app access token with your refresh token, use grant type\n`refresh_token`.',
          }),
          code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The authorization code you received when creating the authorization. Only use this field when using\ngrant type `authorization_code`.',
              jsonSchemaExamples: ['auth_...'],
            }),
          ),
          refresh_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The refresh token you received when creating the authorization. Only use this field when using grant\ntype `refresh_token`.',
              jsonSchemaExamples: ['refresh_...'],
            }),
          ),
          redirect_uri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The URL the merchant is sent back to once the request has been authorized. It must match the URL you set\nwhen registering your app.',
              jsonSchemaExamples: ['https://example.com/redirect'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The app access token, with which you will be able to access the Mollie API on the merchant's behalf.",
              jsonSchemaExamples: ['access_...'],
            }),
          ),
          refresh_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The refresh token, with which you will be able to retrieve new app access tokens on this endpoint. The\nrefresh token does not expire.',
              jsonSchemaExamples: ['refresh_...'],
            }),
          ),
          expires_in: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of seconds left before the app access token expires. Be sure to renew your app access token\nbefore this reaches zero.',
              jsonSchemaExamples: [3600],
            }),
          ),
          token_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'As per OAuth standards, the provided app access token can only be used with `bearer` authentication.\n\nPossible values: `bearer`',
              jsonSchemaExamples: ['bearer'],
            }),
          ),
          scope: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A space-separated list of [permissions](https://docs.mollie.com/docs/permissions).',
              jsonSchemaExamples: ['payments.read'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOauth2Tokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token_type_hint: OauthTokenTypeHintSchema.annotate({
            description: 'The type of token you want to revoke.',
          }),
          token: Schema.String.annotate({
            description: 'The token you want to revoke.',
            jsonSchemaExamples: ['access_...'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

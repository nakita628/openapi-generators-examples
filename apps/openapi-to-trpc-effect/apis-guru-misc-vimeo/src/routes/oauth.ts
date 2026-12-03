import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AuthSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthAccessToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({
            description: 'The authorization code received from the authorization server.',
            jsonSchemaExamples: ['1234abcd'],
          }),
          grant_type: Schema.Literal('authorization_code').annotate({
            description: 'The grant type. Must be set to `authorization_code`.',
          }),
          redirect_uri: Schema.String.annotate({
            description: 'The redirect URI. Must match the URI from `/oauth/authorize`.',
            jsonSchemaExamples: ['https://example.com'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthAuthorizeClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          grant_type: Schema.Literal('client_credentials').annotate({
            description: 'The grant type. Must be set to `client_credentials`.',
          }),
          scope: Schema.String.annotate({
            description:
              'A space-separated list of the authentication [scopes](https://developer.vimeo.com/api/authentication#supported-scopes) that you want to access. The default is `public`.',
            jsonSchemaExamples: ['public'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthAuthorizeVimeoOauth1: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          grant_type: Schema.Literal('vimeo_oauth1').annotate({
            description: 'The grant type. Must be set to `vimeo_oauth1`.',
          }),
          token: Schema.String.annotate({
            description: 'The OAuth 1 token.',
            jsonSchemaExamples: ['58037c0078d5f54e15e638cc0dd882a570b13c50'],
          }),
          token_secret: Schema.String.annotate({
            description: 'The OAuth 1 token secret.',
            jsonSchemaExamples: ['NTgwMzdjMDA3OGQ1ZjU0ZTE1ZTYzOGNjMGRkODgyYTU3MGIxM2M1MA=='],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthVerify: t.procedure.output(Schema.toStandardSchemaV1(AuthSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

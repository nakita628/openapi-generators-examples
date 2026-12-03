import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AuthSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthAccessToken: t.procedure
    .input(
      z.object({
        code: z
          .string()
          .meta({
            description: 'The authorization code received from the authorization server.',
            examples: ['1234abcd'],
          }),
        grant_type: z
          .literal('authorization_code')
          .meta({ description: 'The grant type. Must be set to `authorization_code`.' }),
        redirect_uri: z
          .string()
          .meta({
            description: 'The redirect URI. Must match the URI from `/oauth/authorize`.',
            examples: ['https://example.com'],
          }),
      }),
    )
    .output(AuthSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthAuthorizeClient: t.procedure
    .input(
      z.object({
        grant_type: z
          .literal('client_credentials')
          .meta({ description: 'The grant type. Must be set to `client_credentials`.' }),
        scope: z
          .string()
          .meta({
            description:
              'A space-separated list of the authentication [scopes](https://developer.vimeo.com/api/authentication#supported-scopes) that you want to access. The default is `public`.',
            examples: ['public'],
          }),
      }),
    )
    .output(AuthSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthAuthorizeVimeoOauth1: t.procedure
    .input(
      z.object({
        grant_type: z
          .literal('vimeo_oauth1')
          .meta({ description: 'The grant type. Must be set to `vimeo_oauth1`.' }),
        token: z
          .string()
          .meta({
            description: 'The OAuth 1 token.',
            examples: ['58037c0078d5f54e15e638cc0dd882a570b13c50'],
          }),
        token_secret: z
          .string()
          .meta({
            description: 'The OAuth 1 token secret.',
            examples: ['NTgwMzdjMDA3OGQ1ZjU0ZTE1ZTYzOGNjMGRkODgyYTU3MGIxM2M1MA=='],
          }),
      }),
    )
    .output(AuthSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthVerify: t.procedure.output(AuthSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

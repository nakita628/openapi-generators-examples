import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AuthSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthAccessToken: t.procedure
    .input(
      v.object({
        code: v.pipe(
          v.string(),
          v.description('The authorization code received from the authorization server.'),
          v.metadata({ examples: ['1234abcd'] }),
        ),
        grant_type: v.pipe(
          v.literal('authorization_code'),
          v.description('The grant type. Must be set to `authorization_code`.'),
        ),
        redirect_uri: v.pipe(
          v.string(),
          v.description('The redirect URI. Must match the URI from `/oauth/authorize`.'),
          v.metadata({ examples: ['https://example.com'] }),
        ),
      }),
    )
    .output(AuthSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthAuthorizeClient: t.procedure
    .input(
      v.object({
        grant_type: v.pipe(
          v.literal('client_credentials'),
          v.description('The grant type. Must be set to `client_credentials`.'),
        ),
        scope: v.pipe(
          v.string(),
          v.description(
            'A space-separated list of the authentication [scopes](https://developer.vimeo.com/api/authentication#supported-scopes) that you want to access. The default is `public`.',
          ),
          v.metadata({ examples: ['public'] }),
        ),
      }),
    )
    .output(AuthSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthAuthorizeVimeoOauth1: t.procedure
    .input(
      v.object({
        grant_type: v.pipe(
          v.literal('vimeo_oauth1'),
          v.description('The grant type. Must be set to `vimeo_oauth1`.'),
        ),
        token: v.pipe(
          v.string(),
          v.description('The OAuth 1 token.'),
          v.metadata({ examples: ['58037c0078d5f54e15e638cc0dd882a570b13c50'] }),
        ),
        token_secret: v.pipe(
          v.string(),
          v.description('The OAuth 1 token secret.'),
          v.metadata({ examples: ['NTgwMzdjMDA3OGQ1ZjU0ZTE1ZTYzOGNjMGRkODgyYTU3MGIxM2M1MA=='] }),
        ),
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

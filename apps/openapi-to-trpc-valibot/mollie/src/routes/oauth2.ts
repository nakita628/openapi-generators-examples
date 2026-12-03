import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OauthGrantTypeSchema, OauthTokenTypeHintSchema } from '../components'

const t = initTRPC.create()

export const oauth2Router = t.router({
  postOauth2Tokens: t.procedure
    .input(
      v.object({
        grant_type: v.pipe(
          OauthGrantTypeSchema,
          v.description(
            'If you wish to exchange your authorization code for an app access token, use grant type\n`authorization_code`. If you wish to renew your app access token with your refresh token, use grant type\n`refresh_token`.',
          ),
        ),
        code: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The authorization code you received when creating the authorization. Only use this field when using\ngrant type `authorization_code`.',
            ),
            v.metadata({ examples: ['auth_...'] }),
          ),
        ),
        refresh_token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The refresh token you received when creating the authorization. Only use this field when using grant\ntype `refresh_token`.',
            ),
            v.metadata({ examples: ['refresh_...'] }),
          ),
        ),
        redirect_uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL the merchant is sent back to once the request has been authorized. It must match the URL you set\nwhen registering your app.',
            ),
            v.metadata({ examples: ['https://example.com/redirect'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          access_token: v.pipe(
            v.string(),
            v.description(
              "The app access token, with which you will be able to access the Mollie API on the merchant's behalf.",
            ),
            v.metadata({ examples: ['access_...'] }),
          ),
          refresh_token: v.pipe(
            v.string(),
            v.description(
              'The refresh token, with which you will be able to retrieve new app access tokens on this endpoint. The\nrefresh token does not expire.',
            ),
            v.metadata({ examples: ['refresh_...'] }),
          ),
          expires_in: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of seconds left before the app access token expires. Be sure to renew your app access token\nbefore this reaches zero.',
            ),
            v.metadata({ examples: [3600] }),
          ),
          token_type: v.pipe(
            v.string(),
            v.description(
              'As per OAuth standards, the provided app access token can only be used with `bearer` authentication.\n\nPossible values: `bearer`',
            ),
            v.metadata({ examples: ['bearer'] }),
          ),
          scope: v.pipe(
            v.string(),
            v.description(
              'A space-separated list of [permissions](https://docs.mollie.com/docs/permissions).',
            ),
            v.metadata({ examples: ['payments.read'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOauth2Tokens: t.procedure
    .input(
      v.object({
        token_type_hint: v.pipe(
          OauthTokenTypeHintSchema,
          v.description('The type of token you want to revoke.'),
        ),
        token: v.pipe(
          v.string(),
          v.description('The token you want to revoke.'),
          v.metadata({ examples: ['access_...'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { os } from '@orpc/server'
import * as z from 'zod'
import { OauthGrantTypeSchema, OauthTokenTypeHintSchema } from '../components'

export const postOauth2Tokens = os
  .route({
    method: 'POST',
    path: '/oauth2/tokens',
    tags: ['OAuth API'],
    summary: 'Generate tokens',
    description:
      "Exchange the authorization code you received from the [Authorize endpoint](oauth-authorize) for an 'access token'\nAPI credential, with which you can communicate with the Mollie API on behalf of the consenting merchant.\n\nThis endpoint can only be accessed using **OAuth client credentials**.",
    successDescription: 'The newly generated access token and refresh token.',
  })
  .input(
    z.object({
      grant_type: OauthGrantTypeSchema.meta({
        description:
          'If you wish to exchange your authorization code for an app access token, use grant type\n`authorization_code`. If you wish to renew your app access token with your refresh token, use grant type\n`refresh_token`.',
      }),
      code: z
        .string()
        .meta({
          description:
            'The authorization code you received when creating the authorization. Only use this field when using\ngrant type `authorization_code`.',
          examples: ['auth_...'],
        })
        .exactOptional(),
      refresh_token: z
        .string()
        .meta({
          description:
            'The refresh token you received when creating the authorization. Only use this field when using grant\ntype `refresh_token`.',
          examples: ['refresh_...'],
        })
        .exactOptional(),
      redirect_uri: z
        .string()
        .meta({
          description:
            'The URL the merchant is sent back to once the request has been authorized. It must match the URL you set\nwhen registering your app.',
          examples: ['https://example.com/redirect'],
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      access_token: z
        .string()
        .meta({
          description:
            "The app access token, with which you will be able to access the Mollie API on the merchant's behalf.",
          examples: ['access_...'],
        })
        .exactOptional(),
      refresh_token: z
        .string()
        .meta({
          description:
            'The refresh token, with which you will be able to retrieve new app access tokens on this endpoint. The\nrefresh token does not expire.',
          examples: ['refresh_...'],
        })
        .exactOptional(),
      expires_in: z
        .int()
        .meta({
          description:
            'The number of seconds left before the app access token expires. Be sure to renew your app access token\nbefore this reaches zero.',
          examples: [3600],
        })
        .exactOptional(),
      token_type: z
        .string()
        .meta({
          description:
            'As per OAuth standards, the provided app access token can only be used with `bearer` authentication.\n\nPossible values: `bearer`',
          examples: ['bearer'],
        })
        .exactOptional(),
      scope: z
        .string()
        .meta({
          description:
            'A space-separated list of [permissions](https://docs.mollie.com/docs/permissions).',
          examples: ['payments.read'],
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOauth2Tokens = os
  .route({
    method: 'DELETE',
    path: '/oauth2/tokens',
    tags: ['OAuth API'],
    summary: 'Revoke tokens',
    description:
      'Revoke an access token or refresh token. Once revoked, the token can no longer be used.\n\nRevoking a refresh token revokes all access tokens that were created using the same authorization.\n\nThis endpoint can only be accessed using **OAuth client credentials**.',
    successStatus: 204,
    successDescription: 'An empty response.',
  })
  .input(
    z.object({
      token_type_hint: OauthTokenTypeHintSchema.meta({
        description: 'The type of token you want to revoke.',
      }),
      token: z
        .string()
        .meta({ description: 'The token you want to revoke.', examples: ['access_...'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

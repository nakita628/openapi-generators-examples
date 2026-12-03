import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccessTokenResponseSchemaSchema, GoTrueSecuritySchema } from '../components'

export const postToken = os
  .route({
    method: 'POST',
    path: '/token',
    tags: ['auth'],
    summary: 'Issues access and refresh tokens based on grant type.',
    successDescription: 'An access and refresh token have been successfully issued.\n',
  })
  .input(
    type({
      grant_type: type("'password' | 'refresh_token' | 'id_token' | 'pkce' | 'web3'"),
      'refresh_token?': type('string'),
      'password?': type('string'),
      'email?': type('string.email'),
      'phone?': type('string'),
      'id_token?': type('string'),
      'access_token?': type('string').describe(
        'Provide only when `grant_type` is `id_token` and the provided ID token requires the presence of an access token to be accepted (usually by having an `at_hash` claim).',
      ),
      'nonce?': type('string'),
      'provider?': type("'google' | 'apple' | 'azure' | 'facebook' | 'keycloak'"),
      'client_id?': type('string'),
      'issuer?': type('string').describe(
        'If `provider` is `azure` then you can specify any Azure OIDC issuer string here, which will be used for verification.',
      ),
      'gotrue_meta_security?': GoTrueSecuritySchema,
      'auth_code?': type('string.uuid'),
      'code_verifier?': type('string'),
      'message?': type('string').describe(
        'Signed message for Web3 authentication following the Sign in with Solana (SIWS) or Sign in with Ethereum (SIWE) standard. Must include: `Issued At`, `URI`, `Version`.\n',
      ),
      'signature?': type('string').describe(
        'The signature of the message for Web3 authentication. \nFor Solana: Base64 or Base64-URL encoded. \nFor Ethereum: hexadecimal string with 0x prefix.\n',
      ),
      'chain?': type("'solana' | 'ethereum'").describe(
        'What blockchain is the Web3 message and signature for.',
      ),
    }),
  )
  .output(AccessTokenResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

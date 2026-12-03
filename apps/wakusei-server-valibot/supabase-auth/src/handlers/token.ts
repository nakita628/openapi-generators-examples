import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      grant_type: v.picklist(['password', 'refresh_token', 'id_token', 'pkce', 'web3']),
      refresh_token: v.optional(v.string()),
      password: v.optional(v.string()),
      email: v.optional(v.pipe(v.string(), v.email())),
      phone: v.optional(v.string()),
      id_token: v.optional(v.string()),
      access_token: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Provide only when `grant_type` is `id_token` and the provided ID token requires the presence of an access token to be accepted (usually by having an `at_hash` claim).',
          ),
        ),
      ),
      nonce: v.optional(v.string()),
      provider: v.optional(v.picklist(['google', 'apple', 'azure', 'facebook', 'keycloak'])),
      client_id: v.optional(v.string()),
      issuer: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If `provider` is `azure` then you can specify any Azure OIDC issuer string here, which will be used for verification.',
          ),
        ),
      ),
      gotrue_meta_security: v.optional(GoTrueSecuritySchema),
      auth_code: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      code_verifier: v.optional(v.string()),
      message: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Signed message for Web3 authentication following the Sign in with Solana (SIWS) or Sign in with Ethereum (SIWE) standard. Must include: `Issued At`, `URI`, `Version`.\n',
          ),
        ),
      ),
      signature: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The signature of the message for Web3 authentication. \nFor Solana: Base64 or Base64-URL encoded. \nFor Ethereum: hexadecimal string with 0x prefix.\n',
          ),
        ),
      ),
      chain: v.optional(
        v.pipe(
          v.picklist(['solana', 'ethereum']),
          v.description('What blockchain is the Web3 message and signature for.'),
          v.metadata({ examples: ['solana'] }),
        ),
      ),
    }),
  )
  .output(AccessTokenResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

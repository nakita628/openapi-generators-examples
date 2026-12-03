import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      grant_type: z.enum(['password', 'refresh_token', 'id_token', 'pkce', 'web3']),
      refresh_token: z.string().exactOptional(),
      password: z.string().exactOptional(),
      email: z.email().exactOptional(),
      phone: z.string().exactOptional(),
      id_token: z.string().exactOptional(),
      access_token: z
        .string()
        .meta({
          description:
            'Provide only when `grant_type` is `id_token` and the provided ID token requires the presence of an access token to be accepted (usually by having an `at_hash` claim).',
        })
        .exactOptional(),
      nonce: z.string().exactOptional(),
      provider: z.enum(['google', 'apple', 'azure', 'facebook', 'keycloak']).exactOptional(),
      client_id: z.string().exactOptional(),
      issuer: z
        .string()
        .meta({
          description:
            'If `provider` is `azure` then you can specify any Azure OIDC issuer string here, which will be used for verification.',
        })
        .exactOptional(),
      gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
      auth_code: z.uuid().exactOptional(),
      code_verifier: z.string().exactOptional(),
      message: z
        .string()
        .meta({
          description:
            'Signed message for Web3 authentication following the Sign in with Solana (SIWS) or Sign in with Ethereum (SIWE) standard. Must include: `Issued At`, `URI`, `Version`.\n',
        })
        .exactOptional(),
      signature: z
        .string()
        .meta({
          description:
            'The signature of the message for Web3 authentication. \nFor Solana: Base64 or Base64-URL encoded. \nFor Ethereum: hexadecimal string with 0x prefix.\n',
        })
        .exactOptional(),
      chain: z
        .enum(['solana', 'ethereum'])
        .meta({
          description: 'What blockchain is the Web3 message and signature for.',
          examples: ['solana'],
        })
        .exactOptional(),
    }),
  )
  .output(AccessTokenResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

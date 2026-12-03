import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccessTokenResponseSchemaSchema, GoTrueSecuritySchema } from '../components'

const t = initTRPC.create()

export const tokenRouter = t.router({
  postToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          grant_type: Schema.Literals(['password', 'refresh_token', 'id_token', 'pkce', 'web3']),
          refresh_token: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          ),
          phone: Schema.optionalKey(Schema.String),
          id_token: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Provide only when `grant_type` is `id_token` and the provided ID token requires the presence of an access token to be accepted (usually by having an `at_hash` claim).',
            }),
          ),
          nonce: Schema.optionalKey(Schema.String),
          provider: Schema.optionalKey(
            Schema.Literals(['google', 'apple', 'azure', 'facebook', 'keycloak']),
          ),
          client_id: Schema.optionalKey(Schema.String),
          issuer: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If `provider` is `azure` then you can specify any Azure OIDC issuer string here, which will be used for verification.',
            }),
          ),
          gotrue_meta_security: Schema.optionalKey(GoTrueSecuritySchema),
          auth_code: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          code_verifier: Schema.optionalKey(Schema.String),
          message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Signed message for Web3 authentication following the Sign in with Solana (SIWS) or Sign in with Ethereum (SIWE) standard. Must include: `Issued At`, `URI`, `Version`.\n',
            }),
          ),
          signature: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The signature of the message for Web3 authentication. \nFor Solana: Base64 or Base64-URL encoded. \nFor Ethereum: hexadecimal string with 0x prefix.\n',
            }),
          ),
          chain: Schema.optionalKey(
            Schema.Literals(['solana', 'ethereum']).annotate({
              description: 'What blockchain is the Web3 message and signature for.',
              jsonSchemaExamples: ['solana'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccessTokenResponseSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthAccessToken: t.procedure
    .input(
      z.object({
        oauth_consumer_key: z
          .string()
          .meta({
            description:
              'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
          })
          .exactOptional(),
        oauth_nonce: z
          .string()
          .meta({ description: 'A random string uniquely generated for each request.' })
          .exactOptional(),
        oauth_signature: z
          .string()
          .meta({
            description:
              'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
          })
          .exactOptional(),
        oauth_signature_method: z
          .string()
          .meta({
            description:
              "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
          })
          .exactOptional(),
        oauth_timestamp: z
          .string()
          .meta({
            description:
              'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
          })
          .exactOptional(),
        oauth_token: z
          .string()
          .meta({ description: 'The request token obtained from IB via /request_token.' })
          .exactOptional(),
        oauth_verifier: z
          .string()
          .meta({
            description:
              'The verification code received from IB after the user has granted authorization.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        oauth_token: z.string().exactOptional(),
        oauth_token_secret: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthLiveSessionToken: t.procedure
    .input(
      z.object({
        diffie_hellman_challenge: z
          .string()
          .meta({
            description:
              'Challenge value calculated using the Diffie-Hellman prime and generated provided during the registration process. See the "OAuth at Interactive Brokers" document for more details. \n',
          })
          .exactOptional(),
        oauth_consumer_key: z
          .string()
          .meta({
            description:
              'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
          })
          .exactOptional(),
        oauth_nonce: z
          .string()
          .meta({ description: 'A random string uniquely generated for each request.' })
          .exactOptional(),
        oauth_signature: z
          .string()
          .meta({
            description:
              'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
          })
          .exactOptional(),
        oauth_signature_method: z
          .string()
          .meta({
            description:
              "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
          })
          .exactOptional(),
        oauth_timestamp: z
          .string()
          .meta({
            description:
              'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
          })
          .exactOptional(),
        oauth_token: z
          .string()
          .meta({ description: 'The request token obtained from IB via /request_token.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        diffie_hellman_response: z.string().exactOptional(),
        live_session_token_signature: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthRequestToken: t.procedure
    .input(
      z.object({
        oauth_callback: z
          .string()
          .meta({
            description:
              "An absolute URL to which IB will redirect the user. This URL is provided by the consumer during registration. This parameter must be set to 'oob'.  ",
          })
          .exactOptional(),
        oauth_consumer_key: z
          .string()
          .meta({
            description:
              'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
          })
          .exactOptional(),
        oauth_nonce: z
          .string()
          .meta({ description: 'A random string uniquely generated for each request.' })
          .exactOptional(),
        oauth_signature: z
          .string()
          .meta({
            description:
              'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
          })
          .exactOptional(),
        oauth_signature_method: z
          .string()
          .meta({
            description:
              "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
          })
          .exactOptional(),
        oauth_timestamp: z
          .string()
          .meta({
            description:
              'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ oauth_token: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

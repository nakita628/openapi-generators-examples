import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthAccessToken: t.procedure
    .input(
      v.partial(
        v.object({
          oauth_consumer_key: v.pipe(
            v.string(),
            v.description(
              'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
            ),
          ),
          oauth_nonce: v.pipe(
            v.string(),
            v.description('A random string uniquely generated for each request.'),
          ),
          oauth_signature: v.pipe(
            v.string(),
            v.description(
              'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
            ),
          ),
          oauth_signature_method: v.pipe(
            v.string(),
            v.description(
              "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
            ),
          ),
          oauth_timestamp: v.pipe(
            v.string(),
            v.description(
              'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
            ),
          ),
          oauth_token: v.pipe(
            v.string(),
            v.description('The request token obtained from IB via /request_token.'),
          ),
          oauth_verifier: v.pipe(
            v.string(),
            v.description(
              'The verification code received from IB after the user has granted authorization.',
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ oauth_token: v.string(), oauth_token_secret: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthLiveSessionToken: t.procedure
    .input(
      v.partial(
        v.object({
          diffie_hellman_challenge: v.pipe(
            v.string(),
            v.description(
              'Challenge value calculated using the Diffie-Hellman prime and generated provided during the registration process. See the "OAuth at Interactive Brokers" document for more details. \n',
            ),
          ),
          oauth_consumer_key: v.pipe(
            v.string(),
            v.description(
              'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
            ),
          ),
          oauth_nonce: v.pipe(
            v.string(),
            v.description('A random string uniquely generated for each request.'),
          ),
          oauth_signature: v.pipe(
            v.string(),
            v.description(
              'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
            ),
          ),
          oauth_signature_method: v.pipe(
            v.string(),
            v.description(
              "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
            ),
          ),
          oauth_timestamp: v.pipe(
            v.string(),
            v.description(
              'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
            ),
          ),
          oauth_token: v.pipe(
            v.string(),
            v.description('The request token obtained from IB via /request_token.'),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({ diffie_hellman_response: v.string(), live_session_token_signature: v.string() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthRequestToken: t.procedure
    .input(
      v.partial(
        v.object({
          oauth_callback: v.pipe(
            v.string(),
            v.description(
              "An absolute URL to which IB will redirect the user. This URL is provided by the consumer during registration. This parameter must be set to 'oob'.  ",
            ),
          ),
          oauth_consumer_key: v.pipe(
            v.string(),
            v.description(
              'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
            ),
          ),
          oauth_nonce: v.pipe(
            v.string(),
            v.description('A random string uniquely generated for each request.'),
          ),
          oauth_signature: v.pipe(
            v.string(),
            v.description(
              'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
            ),
          ),
          oauth_signature_method: v.pipe(
            v.string(),
            v.description(
              "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
            ),
          ),
          oauth_timestamp: v.pipe(
            v.string(),
            v.description(
              'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ oauth_token: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

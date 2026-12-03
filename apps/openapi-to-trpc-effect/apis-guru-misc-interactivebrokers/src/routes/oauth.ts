import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthAccessToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_consumer_key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
            }),
          ),
          oauth_nonce: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A random string uniquely generated for each request.',
            }),
          ),
          oauth_signature: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
            }),
          ),
          oauth_signature_method: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
            }),
          ),
          oauth_timestamp: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
            }),
          ),
          oauth_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The request token obtained from IB via /request_token.',
            }),
          ),
          oauth_verifier: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The verification code received from IB after the user has granted authorization.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_token: Schema.optionalKey(Schema.String),
          oauth_token_secret: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthLiveSessionToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          diffie_hellman_challenge: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Challenge value calculated using the Diffie-Hellman prime and generated provided during the registration process. See the "OAuth at Interactive Brokers" document for more details. \n',
            }),
          ),
          oauth_consumer_key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
            }),
          ),
          oauth_nonce: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A random string uniquely generated for each request.',
            }),
          ),
          oauth_signature: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
            }),
          ),
          oauth_signature_method: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
            }),
          ),
          oauth_timestamp: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
            }),
          ),
          oauth_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The request token obtained from IB via /request_token.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          diffie_hellman_response: Schema.optionalKey(Schema.String),
          live_session_token_signature: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthRequestToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_callback: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "An absolute URL to which IB will redirect the user. This URL is provided by the consumer during registration. This parameter must be set to 'oob'.  ",
            }),
          ),
          oauth_consumer_key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The 25-character hexadecimal string that was obtained from Interactive Brokers during the OAuth consumer registration process.',
            }),
          ),
          oauth_nonce: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A random string uniquely generated for each request.',
            }),
          ),
          oauth_signature: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The signature for the request generated using the method specified in the oauth_signature_method parameter. See section 9 of the OAuth v1.0a specification for more details on signing requests.',
            }),
          ),
          oauth_signature_method: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The signature method used to sign the request. Currently only 'RSA-SHA256' is supported.",
            }),
          ),
          oauth_timestamp: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Timestamp expressed in seconds since 1/1/1970 00:00:00 GMT. Must be a positive integer and greater than or equal to any timestamp used in previous requests.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ oauth_token: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

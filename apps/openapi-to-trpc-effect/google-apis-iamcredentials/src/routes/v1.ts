import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GenerateAccessTokenResponseSchema,
  GenerateIdTokenResponseSchema,
  SignBlobResponseSchema,
  SignJwtResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1NameGenerateAccessToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          delegates: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The sequence of service accounts in a delegation chain. This field is required for [delegated requests](https://cloud.google.com/iam/help/credentials/delegated-request). For [direct requests](https://cloud.google.com/iam/help/credentials/direct-request), which are more common, do not specify this field. Each service account must be granted the `roles/iam.serviceAccountTokenCreator` role on its next service account in the chain. The last service account in the chain must be granted the `roles/iam.serviceAccountTokenCreator` role on the service account that is specified in the `name` field of the request. The delegates must have the following format: `projects/-/serviceAccounts/{ACCOUNT_EMAIL_OR_UNIQUEID}`. The `-` wildcard character is required; replacing it with a project ID is invalid.',
            }),
          ),
          lifetime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The desired lifetime duration of the access token in seconds. By default, the maximum allowed value is 1 hour. To set a lifetime of up to 12 hours, you can add the service account as an allowed value in an Organization Policy that enforces the `constraints/iam.allowServiceAccountCredentialLifetimeExtension` constraint. See detailed instructions at https://cloud.google.com/iam/help/credentials/lifetime If a value is not specified, the token's lifetime will be set to a default value of 1 hour.",
            }),
          ),
          scope: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Required. Code to identify the scopes to be included in the OAuth 2.0 access token. See https://developers.google.com/identity/protocols/googlescopes for more information. At least one value required.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenerateAccessTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameGenerateIdToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          audience: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The audience for the token, such as the API or account that this token grants access to.',
            }),
          ),
          delegates: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The sequence of service accounts in a delegation chain. Each service account must be granted the `roles/iam.serviceAccountTokenCreator` role on its next service account in the chain. The last service account in the chain must be granted the `roles/iam.serviceAccountTokenCreator` role on the service account that is specified in the `name` field of the request. The delegates must have the following format: `projects/-/serviceAccounts/{ACCOUNT_EMAIL_OR_UNIQUEID}`. The `-` wildcard character is required; replacing it with a project ID is invalid.',
            }),
          ),
          includeEmail: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Include the service account email in the token. If set to `true`, the token will contain `email` and `email_verified` claims.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenerateIdTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameSignBlob: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          delegates: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The sequence of service accounts in a delegation chain. Each service account must be granted the `roles/iam.serviceAccountTokenCreator` role on its next service account in the chain. The last service account in the chain must be granted the `roles/iam.serviceAccountTokenCreator` role on the service account that is specified in the `name` field of the request. The delegates must have the following format: `projects/-/serviceAccounts/{ACCOUNT_EMAIL_OR_UNIQUEID}`. The `-` wildcard character is required; replacing it with a project ID is invalid.',
            }),
          ),
          payload: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required. The bytes to sign.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SignBlobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameSignJwt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          delegates: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The sequence of service accounts in a delegation chain. Each service account must be granted the `roles/iam.serviceAccountTokenCreator` role on its next service account in the chain. The last service account in the chain must be granted the `roles/iam.serviceAccountTokenCreator` role on the service account that is specified in the `name` field of the request. The delegates must have the following format: `projects/-/serviceAccounts/{ACCOUNT_EMAIL_OR_UNIQUEID}`. The `-` wildcard character is required; replacing it with a project ID is invalid.',
            }),
          ),
          payload: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The JWT payload to sign. Must be a serialized JSON object that contains a JWT Claims Set. For example: `{"sub": "user@example.com", "iat": 313435}` If the JWT Claims Set contains an expiration time (`exp`) claim, it must be an integer timestamp that is not in the past and no more than 12 hours in the future.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SignJwtResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

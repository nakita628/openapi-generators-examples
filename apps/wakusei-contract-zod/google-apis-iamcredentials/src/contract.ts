import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  GenerateAccessTokenResponseSchema,
  GenerateIdTokenResponseSchema,
  SignBlobResponseSchema,
  SignJwtResponseSchema,
} from './components'

export const contract = {
  postV1NameGenerateAccessToken: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:generateAccessToken',
      tags: ['projects'],
      description: 'Generates an OAuth 2.0 access token for a service account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        delegates: z
          .array(z.string())
          .meta({
            description:
              'The sequence of service accounts in a delegation chain. This field is required for [delegated requests](https://cloud.google.com/iam/help/credentials/delegated-request). For [direct requests](https://cloud.google.com/iam/help/credentials/direct-request), which are more common, do not specify this field. Each service account must be granted the `roles/iam.serviceAccountTokenCreator` role on its next service account in the chain. The last service account in the chain must be granted the `roles/iam.serviceAccountTokenCreator` role on the service account that is specified in the `name` field of the request. The delegates must have the following format: `projects/-/serviceAccounts/{ACCOUNT_EMAIL_OR_UNIQUEID}`. The `-` wildcard character is required; replacing it with a project ID is invalid.',
          })
          .exactOptional(),
        lifetime: z
          .string()
          .meta({
            description:
              "The desired lifetime duration of the access token in seconds. By default, the maximum allowed value is 1 hour. To set a lifetime of up to 12 hours, you can add the service account as an allowed value in an Organization Policy that enforces the `constraints/iam.allowServiceAccountCredentialLifetimeExtension` constraint. See detailed instructions at https://cloud.google.com/iam/help/credentials/lifetime If a value is not specified, the token's lifetime will be set to a default value of 1 hour.",
          })
          .exactOptional(),
        scope: z
          .array(z.string())
          .meta({
            description:
              'Required. Code to identify the scopes to be included in the OAuth 2.0 access token. See https://developers.google.com/identity/protocols/googlescopes for more information. At least one value required.',
          })
          .exactOptional(),
      }),
    )
    .output(GenerateAccessTokenResponseSchema),
  postV1NameGenerateIdToken: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:generateIdToken',
      tags: ['projects'],
      description: 'Generates an OpenID Connect ID token for a service account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        audience: z
          .string()
          .meta({
            description:
              'Required. The audience for the token, such as the API or account that this token grants access to.',
          })
          .exactOptional(),
        delegates: z
          .array(z.string())
          .meta({
            description:
              'The sequence of service accounts in a delegation chain. Each service account must be granted the `roles/iam.serviceAccountTokenCreator` role on its next service account in the chain. The last service account in the chain must be granted the `roles/iam.serviceAccountTokenCreator` role on the service account that is specified in the `name` field of the request. The delegates must have the following format: `projects/-/serviceAccounts/{ACCOUNT_EMAIL_OR_UNIQUEID}`. The `-` wildcard character is required; replacing it with a project ID is invalid.',
          })
          .exactOptional(),
        includeEmail: z
          .boolean()
          .meta({
            description:
              'Include the service account email in the token. If set to `true`, the token will contain `email` and `email_verified` claims.',
          })
          .exactOptional(),
      }),
    )
    .output(GenerateIdTokenResponseSchema),
  postV1NameSignBlob: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:signBlob',
      tags: ['projects'],
      description: "Signs a blob using a service account's system-managed private key.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        delegates: z
          .array(z.string())
          .meta({
            description:
              'The sequence of service accounts in a delegation chain. Each service account must be granted the `roles/iam.serviceAccountTokenCreator` role on its next service account in the chain. The last service account in the chain must be granted the `roles/iam.serviceAccountTokenCreator` role on the service account that is specified in the `name` field of the request. The delegates must have the following format: `projects/-/serviceAccounts/{ACCOUNT_EMAIL_OR_UNIQUEID}`. The `-` wildcard character is required; replacing it with a project ID is invalid.',
          })
          .exactOptional(),
        payload: z.string().meta({ description: 'Required. The bytes to sign.' }).exactOptional(),
      }),
    )
    .output(SignBlobResponseSchema),
  postV1NameSignJwt: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:signJwt',
      tags: ['projects'],
      description: "Signs a JWT using a service account's system-managed private key.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        delegates: z
          .array(z.string())
          .meta({
            description:
              'The sequence of service accounts in a delegation chain. Each service account must be granted the `roles/iam.serviceAccountTokenCreator` role on its next service account in the chain. The last service account in the chain must be granted the `roles/iam.serviceAccountTokenCreator` role on the service account that is specified in the `name` field of the request. The delegates must have the following format: `projects/-/serviceAccounts/{ACCOUNT_EMAIL_OR_UNIQUEID}`. The `-` wildcard character is required; replacing it with a project ID is invalid.',
          })
          .exactOptional(),
        payload: z
          .string()
          .meta({
            description:
              'Required. The JWT payload to sign. Must be a serialized JSON object that contains a JWT Claims Set. For example: `{"sub": "user@example.com", "iat": 313435}` If the JWT Claims Set contains an expiration time (`exp`) claim, it must be an integer timestamp that is not in the past and no more than 12 hours in the future.',
          })
          .exactOptional(),
      }),
    )
    .output(SignJwtResponseSchema),
}

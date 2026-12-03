import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2HashConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2InheritanceSchema,
  GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponseSchema,
  GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponseSchema,
  GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponseSchema,
  GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponseSchema,
  GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponseSchema,
  GoogleCloudIdentitytoolkitAdminV2ListTenantsResponseSchema,
  GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema,
  GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2SpConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2TenantSchema,
  GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema,
  GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema,
  GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponseSchema,
  GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema,
  GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponseSchema,
  GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema,
  GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponseSchema,
  GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponseSchema,
  GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema,
  GoogleCloudIdentitytoolkitV2RecaptchaConfigSchema,
  GoogleCloudIdentitytoolkitV2RevokeTokenResponseSchema,
  GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponseSchema,
  GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema,
  GoogleCloudIdentitytoolkitV2StartMfaSignInResponseSchema,
  GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema,
  GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponseSchema,
  GoogleCloudIdentitytoolkitV2StartPasskeySignInResponseSchema,
  GoogleCloudIdentitytoolkitV2WithdrawMfaResponseSchema,
  GoogleIamV1GetPolicyOptionsSchema,
  GoogleIamV1PolicySchema,
  GoogleIamV1TestIamPermissionsResponseSchema,
  GoogleProtobufEmptySchema,
} from '../components'

export const postV2AccountsMfaEnrollmentFinalize = os
  .route({
    method: 'POST',
    path: '/v2/accounts/mfaEnrollment:finalize',
    tags: ['accounts'],
    description: 'Finishes enrolling a second factor for the user.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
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
      displayName: z
        .string()
        .meta({
          description:
            'Display name which is entered by users to distinguish between different second factors with same type or different type.',
        })
        .exactOptional(),
      idToken: z.string().meta({ description: 'Required. ID token.' }).exactOptional(),
      phoneVerificationInfo:
        GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema.exactOptional(),
      tenantId: z
        .string()
        .meta({
          description:
            'The ID of the Identity Platform tenant that the user enrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
        })
        .exactOptional(),
      totpVerificationInfo:
        GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema.exactOptional(),
    }),
  )
  .output(GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2AccountsMfaEnrollmentStart = os
  .route({
    method: 'POST',
    path: '/v2/accounts/mfaEnrollment:start',
    tags: ['accounts'],
    description:
      'Step one of the MFA enrollment process. In SMS case, this sends an SMS verification code to the user.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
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
      idToken: z.string().meta({ description: "Required. User's ID token." }).exactOptional(),
      phoneEnrollmentInfo:
        GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema.exactOptional(),
      tenantId: z
        .string()
        .meta({
          description:
            'The ID of the Identity Platform tenant that the user enrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
        })
        .exactOptional(),
      totpEnrollmentInfo:
        GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema.exactOptional(),
    }),
  )
  .output(GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2AccountsMfaEnrollmentWithdraw = os
  .route({
    method: 'POST',
    path: '/v2/accounts/mfaEnrollment:withdraw',
    tags: ['accounts'],
    description: 'Revokes one second factor from the enrolled second factors for an account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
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
      idToken: z.string().meta({ description: "Required. User's ID token." }).exactOptional(),
      mfaEnrollmentId: z
        .string()
        .meta({ description: 'Required. MFA enrollment id from a current MFA enrollment.' })
        .exactOptional(),
      tenantId: z
        .string()
        .meta({
          description:
            'The ID of the Identity Platform tenant that the user unenrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
        })
        .exactOptional(),
    }),
  )
  .output(GoogleCloudIdentitytoolkitV2WithdrawMfaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2AccountsMfaSignInFinalize = os
  .route({
    method: 'POST',
    path: '/v2/accounts/mfaSignIn:finalize',
    tags: ['accounts'],
    description: 'Verifies the MFA challenge and performs sign-in',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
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
      mfaEnrollmentId: z
        .string()
        .meta({
          description: "The MFA enrollment ID from the user's list of current MFA enrollments.",
        })
        .exactOptional(),
      mfaPendingCredential: z
        .string()
        .meta({ description: 'Required. Pending credential from first factor sign-in.' })
        .exactOptional(),
      phoneVerificationInfo:
        GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema.exactOptional(),
      tenantId: z
        .string()
        .meta({
          description:
            'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
        })
        .exactOptional(),
      totpVerificationInfo:
        GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema.exactOptional(),
    }),
  )
  .output(GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2AccountsMfaSignInStart = os
  .route({
    method: 'POST',
    path: '/v2/accounts/mfaSignIn:start',
    tags: ['accounts'],
    description: 'Sends the MFA challenge',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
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
      mfaEnrollmentId: z
        .string()
        .meta({
          description:
            "Required. MFA enrollment id from the user's list of current MFA enrollments.",
        })
        .exactOptional(),
      mfaPendingCredential: z
        .string()
        .meta({ description: 'Required. Pending credential from first factor sign-in.' })
        .exactOptional(),
      phoneSignInInfo: GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema.exactOptional(),
      tenantId: z
        .string()
        .meta({
          description:
            'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
        })
        .exactOptional(),
    }),
  )
  .output(GoogleCloudIdentitytoolkitV2StartMfaSignInResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2AccountsPasskeyEnrollmentFinalize = os
  .route({
    method: 'POST',
    path: '/v2/accounts/passkeyEnrollment:finalize',
    tags: ['accounts'],
    description: 'Finishes enrolling a passkey credential for the user.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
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
      authenticatorRegistrationResponse:
        GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema.exactOptional(),
      idToken: z
        .string()
        .meta({ description: 'Required. The GCIP ID token of the signed-in user' })
        .exactOptional(),
      tenantId: z
        .string()
        .meta({
          description:
            'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
        })
        .exactOptional(),
    }),
  )
  .output(GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2AccountsPasskeyEnrollmentStart = os
  .route({
    method: 'POST',
    path: '/v2/accounts/passkeyEnrollment:start',
    tags: ['accounts'],
    description:
      'Step one of the passkey enrollment process. Returns a challenge and parameters for creation of the passkey credential.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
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
      idToken: z
        .string()
        .meta({ description: 'Required. The GCIP ID token of the signed-in user' })
        .exactOptional(),
      tenantId: z
        .string()
        .meta({
          description:
            'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
        })
        .exactOptional(),
    }),
  )
  .output(GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2AccountsPasskeySignInFinalize = os
  .route({
    method: 'POST',
    path: '/v2/accounts/passkeySignIn:finalize',
    tags: ['accounts'],
    description: 'Verifies the passkey assertion and signs the user in.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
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
      authenticatorAuthenticationResponse:
        GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema.exactOptional(),
      sessionId: z
        .string()
        .meta({
          description: 'Optional. The session ID that was passed into StartPasskeySignIn, if any.',
        })
        .exactOptional(),
      tenantId: z
        .string()
        .meta({
          description:
            'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
        })
        .exactOptional(),
    }),
  )
  .output(GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2AccountsPasskeySignInStart = os
  .route({
    method: 'POST',
    path: '/v2/accounts/passkeySignIn:start',
    tags: ['accounts'],
    description: 'Creates and returns the passkey challenge',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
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
      sessionId: z
        .string()
        .meta({
          description:
            'Optional. The developer can bind their own concept of a user session to this flow.',
        })
        .exactOptional(),
      tenantId: z
        .string()
        .meta({
          description:
            'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
        })
        .exactOptional(),
    }),
  )
  .output(GoogleCloudIdentitytoolkitV2StartPasskeySignInResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2AccountsRevokeToken = os
  .route({
    method: 'POST',
    path: '/v2/accounts:revokeToken',
    tags: ['accounts'],
    description:
      "Revokes a user's token from an Identity Provider (IdP). This is done by manually providing an IdP credential, and the token types for revocation. An [API key](https://cloud.google.com/docs/authentication/api-keys) is required in the request in order to identify the Google Cloud project.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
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
      idToken: z
        .string()
        .meta({
          description:
            'Required. A valid Identity Platform ID token to link the account. If there was a successful token revocation request on the account and no tokens are generated after the revocation, the duplicate requests will be ignored and returned immediately.',
        })
        .exactOptional(),
      providerId: z
        .string()
        .meta({
          description:
            'Required. The idp provider for the token. Currently only supports Apple Idp. The format should be "apple.com".',
        })
        .exactOptional(),
      redirectUri: z
        .string()
        .meta({
          description:
            'The redirect URI provided in the initial authorization request made by the client to the IDP. The URI must use the HTTPS protocol, include a domain name, and can’t contain an IP address or localhost. Required if token_type is CODE.',
        })
        .exactOptional(),
      tenantId: z
        .string()
        .meta({
          description:
            'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
        })
        .exactOptional(),
      token: z
        .string()
        .meta({
          description:
            'Required. The token to be revoked. If an authorization_code is passed in, the API will first exchange the code for access token and then revoke the token exchanged.',
        })
        .exactOptional(),
      tokenType: z
        .enum(['TOKEN_TYPE_UNSPECIFIED', 'REFRESH_TOKEN', 'ACCESS_TOKEN', 'CODE'])
        .meta({ description: 'Required. The type of the token to be revoked.' })
        .exactOptional(),
    }),
  )
  .output(GoogleCloudIdentitytoolkitV2RevokeTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2DefaultSupportedIdps = os
  .route({
    method: 'GET',
    path: '/v2/defaultSupportedIdps',
    tags: ['defaultSupportedIdps'],
    description: 'List all default supported Idps.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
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
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2RecaptchaConfig = os
  .route({
    method: 'GET',
    path: '/v2/recaptchaConfig',
    tags: ['v2'],
    description: 'Gets parameters needed for reCAPTCHA analysis.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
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
      clientType: z
        .enum([
          'CLIENT_TYPE_UNSPECIFIED',
          'CLIENT_TYPE_WEB',
          'CLIENT_TYPE_ANDROID',
          'CLIENT_TYPE_IOS',
        ])
        .exactOptional(),
      tenantId: z.string().exactOptional(),
      version: z.enum(['RECAPTCHA_VERSION_UNSPECIFIED', 'RECAPTCHA_ENTERPRISE']).exactOptional(),
    }),
  )
  .output(GoogleCloudIdentitytoolkitV2RecaptchaConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Name = os
  .route({
    method: 'GET',
    path: '/v2/{name}',
    tags: ['projects'],
    description: 'Retrieve an Oidc Idp configuration for an Identity Toolkit project.',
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
    }),
  )
  .output(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2Name = os
  .route({
    method: 'DELETE',
    path: '/v2/{name}',
    tags: ['projects'],
    description: 'Delete an Oidc Idp configuration for an Identity Toolkit project.',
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
    }),
  )
  .output(GoogleProtobufEmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2Name = os
  .route({
    method: 'PATCH',
    path: '/v2/{name}',
    tags: ['projects'],
    description: 'Update an Oidc Idp configuration for an Identity Toolkit project.',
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
      updateMask: z.string().exactOptional(),
      clientId: z
        .string()
        .meta({ description: 'The client id of an OAuth client.' })
        .exactOptional(),
      clientSecret: z
        .string()
        .meta({ description: 'The client secret of the OAuth client, to enable OIDC code flow.' })
        .exactOptional(),
      displayName: z
        .string()
        .meta({ description: "The config's display name set by developers." })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({ description: 'True if allows the user to sign in with the provider.' })
        .exactOptional(),
      issuer: z
        .string()
        .meta({ description: 'For OIDC Idps, the issuer identifier.' })
        .exactOptional(),
      responseType: GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema.exactOptional(),
    }),
  )
  .output(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ParentDefaultSupportedIdpConfigs = os
  .route({
    method: 'GET',
    path: '/v2/{parent}/defaultSupportedIdpConfigs',
    tags: ['projects'],
    description: 'List all default supported Idp configurations for an Identity Toolkit project.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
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
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ParentDefaultSupportedIdpConfigs = os
  .route({
    method: 'POST',
    path: '/v2/{parent}/defaultSupportedIdpConfigs',
    tags: ['projects'],
    description: 'Create a default supported Idp configuration for an Identity Toolkit project.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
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
      idpId: z.string().exactOptional(),
      appleSignInConfig: GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema.exactOptional(),
      clientId: z.string().meta({ description: 'OAuth client ID.' }).exactOptional(),
      clientSecret: z.string().meta({ description: 'OAuth client secret.' }).exactOptional(),
      enabled: z
        .boolean()
        .meta({ description: 'True if allows the user to sign in with the provider.' })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The name of the DefaultSupportedIdpConfig resource, for example: "projects/my-awesome-project/defaultSupportedIdpConfigs/google.com"',
        })
        .exactOptional(),
    }),
  )
  .output(GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ParentInboundSamlConfigs = os
  .route({
    method: 'GET',
    path: '/v2/{parent}/inboundSamlConfigs',
    tags: ['projects'],
    description: 'List all inbound SAML configurations for an Identity Toolkit project.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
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
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ParentInboundSamlConfigs = os
  .route({
    method: 'POST',
    path: '/v2/{parent}/inboundSamlConfigs',
    tags: ['projects'],
    description: 'Create an inbound SAML configuration for an Identity Toolkit project.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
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
      inboundSamlConfigId: z.string().exactOptional(),
      displayName: z
        .string()
        .meta({ description: "The config's display name set by developers." })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({ description: 'True if allows the user to sign in with the provider.' })
        .exactOptional(),
      idpConfig: GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema.exactOptional(),
      name: z
        .string()
        .meta({
          description:
            "The name of the InboundSamlConfig resource, for example: 'projects/my-awesome-project/inboundSamlConfigs/my-config-id'. Ignored during create requests.",
        })
        .exactOptional(),
      spConfig: GoogleCloudIdentitytoolkitAdminV2SpConfigSchema.exactOptional(),
    }),
  )
  .output(GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ParentOauthIdpConfigs = os
  .route({
    method: 'GET',
    path: '/v2/{parent}/oauthIdpConfigs',
    tags: ['projects'],
    description: 'List all Oidc Idp configurations for an Identity Toolkit project.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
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
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ParentOauthIdpConfigs = os
  .route({
    method: 'POST',
    path: '/v2/{parent}/oauthIdpConfigs',
    tags: ['projects'],
    description: 'Create an Oidc Idp configuration for an Identity Toolkit project.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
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
      oauthIdpConfigId: z.string().exactOptional(),
      clientId: z
        .string()
        .meta({ description: 'The client id of an OAuth client.' })
        .exactOptional(),
      clientSecret: z
        .string()
        .meta({ description: 'The client secret of the OAuth client, to enable OIDC code flow.' })
        .exactOptional(),
      displayName: z
        .string()
        .meta({ description: "The config's display name set by developers." })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({ description: 'True if allows the user to sign in with the provider.' })
        .exactOptional(),
      issuer: z
        .string()
        .meta({ description: 'For OIDC Idps, the issuer identifier.' })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            "The name of the OAuthIdpConfig resource, for example: 'projects/my-awesome-project/oauthIdpConfigs/oauth-config-id'. Ignored during create requests.",
        })
        .exactOptional(),
      responseType: GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema.exactOptional(),
    }),
  )
  .output(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ParentTenants = os
  .route({
    method: 'GET',
    path: '/v2/{parent}/tenants',
    tags: ['projects'],
    description:
      'List tenants under the given agent project. Requires read permission on the Agent project.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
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
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(GoogleCloudIdentitytoolkitAdminV2ListTenantsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ParentTenants = os
  .route({
    method: 'POST',
    path: '/v2/{parent}/tenants',
    tags: ['projects'],
    description: 'Create a tenant. Requires write permission on the Agent project.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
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
      allowPasswordSignup: z
        .boolean()
        .meta({ description: 'Whether to allow email/password user authentication.' })
        .exactOptional(),
      autodeleteAnonymousUsers: z
        .boolean()
        .meta({
          description: 'Whether anonymous users will be auto-deleted after a period of 30 days.',
        })
        .exactOptional(),
      client: GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema.exactOptional(),
      disableAuth: z
        .boolean()
        .meta({
          description:
            'Whether authentication is disabled for the tenant. If true, the users under the disabled tenant are not allowed to sign-in. Admins of the disabled tenant are not able to manage its users.',
        })
        .exactOptional(),
      displayName: z.string().meta({ description: 'Display name of the tenant.' }).exactOptional(),
      emailPrivacyConfig: GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema.exactOptional(),
      enableAnonymousUser: z
        .boolean()
        .meta({ description: 'Whether to enable anonymous user authentication.' })
        .exactOptional(),
      enableEmailLinkSignin: z
        .boolean()
        .meta({ description: 'Whether to enable email link user authentication.' })
        .exactOptional(),
      hashConfig: GoogleCloudIdentitytoolkitAdminV2HashConfigSchema.exactOptional(),
      inheritance: GoogleCloudIdentitytoolkitAdminV2InheritanceSchema.exactOptional(),
      mfaConfig: GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema.exactOptional(),
      monitoring: GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema.exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'Output only. Resource name of a tenant. For example: "projects/{project-id}/tenants/{tenant-id}"',
          readOnly: true,
        })
        .exactOptional(),
      recaptchaConfig: GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema.exactOptional(),
      smsRegionConfig: GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema.exactOptional(),
      testPhoneNumbers: z
        .record(z.string(), z.string())
        .meta({
          description:
            'A map of pairs that can be used for MFA. The phone number should be in E.164 format (https://www.itu.int/rec/T-REC-E.164/) and a maximum of 10 pairs can be added (error will be thrown once exceeded).',
        })
        .exactOptional(),
    }),
  )
  .output(GoogleCloudIdentitytoolkitAdminV2TenantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ProjectIdentityPlatformInitializeAuth = os
  .route({
    method: 'POST',
    path: '/v2/{project}/identityPlatform:initializeAuth',
    tags: ['projects'],
    description:
      'Initialize Identity Platform for a Cloud project. Identity Platform is an end-to-end authentication system for third-party users to access your apps and services. These could include mobile/web apps, games, APIs and beyond. This is the publicly available variant of EnableIdentityPlatform that is only available to billing-enabled projects.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      project: z.string(),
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
    }),
  )
  .output(GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ResourceGetIamPolicy = os
  .route({
    method: 'POST',
    path: '/v2/{resource}:getIamPolicy',
    tags: ['projects'],
    description:
      'Gets the access control policy for a resource. An error is returned if the resource does not exist. An empty policy is returned if the resource exists but does not have a policy set on it. Caller must have the right Google IAM permission on the resource.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      resource: z.string(),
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
      options: GoogleIamV1GetPolicyOptionsSchema.exactOptional(),
    }),
  )
  .output(GoogleIamV1PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ResourceSetIamPolicy = os
  .route({
    method: 'POST',
    path: '/v2/{resource}:setIamPolicy',
    tags: ['projects'],
    description:
      'Sets the access control policy for a resource. If the policy exists, it is replaced. Caller must have the right Google IAM permission on the resource.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      resource: z.string(),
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
      policy: GoogleIamV1PolicySchema.exactOptional(),
      updateMask: z
        .string()
        .meta({
          description:
            'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
        })
        .exactOptional(),
    }),
  )
  .output(GoogleIamV1PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ResourceTestIamPermissions = os
  .route({
    method: 'POST',
    path: '/v2/{resource}:testIamPermissions',
    tags: ['projects'],
    description:
      "Returns the caller's permissions on a resource. An error is returned if the resource does not exist. A caller is not required to have Google IAM permission to make this request.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      resource: z.string(),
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
      permissions: z
        .array(z.string())
        .meta({
          description:
            'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
        })
        .exactOptional(),
    }),
  )
  .output(GoogleIamV1TestIamPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

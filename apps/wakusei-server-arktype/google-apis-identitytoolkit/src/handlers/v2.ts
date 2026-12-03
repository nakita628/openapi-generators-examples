import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'displayName?': type('string').describe(
        'Display name which is entered by users to distinguish between different second factors with same type or different type.',
      ),
      'idToken?': type('string').describe('Required. ID token.'),
      'phoneVerificationInfo?': GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema,
      'tenantId?': type('string').describe(
        'The ID of the Identity Platform tenant that the user enrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
      ),
      'totpVerificationInfo?':
        GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema,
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'idToken?': type('string').describe("Required. User's ID token."),
      'phoneEnrollmentInfo?': GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema,
      'tenantId?': type('string').describe(
        'The ID of the Identity Platform tenant that the user enrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
      ),
      'totpEnrollmentInfo?': GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema,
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'idToken?': type('string').describe("Required. User's ID token."),
      'mfaEnrollmentId?': type('string').describe(
        'Required. MFA enrollment id from a current MFA enrollment.',
      ),
      'tenantId?': type('string').describe(
        'The ID of the Identity Platform tenant that the user unenrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
      ),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'mfaEnrollmentId?': type('string').describe(
        "The MFA enrollment ID from the user's list of current MFA enrollments.",
      ),
      'mfaPendingCredential?': type('string').describe(
        'Required. Pending credential from first factor sign-in.',
      ),
      'phoneVerificationInfo?': GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema,
      'tenantId?': type('string').describe(
        'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      ),
      'totpVerificationInfo?': GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema,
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'mfaEnrollmentId?': type('string').describe(
        "Required. MFA enrollment id from the user's list of current MFA enrollments.",
      ),
      'mfaPendingCredential?': type('string').describe(
        'Required. Pending credential from first factor sign-in.',
      ),
      'phoneSignInInfo?': GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema,
      'tenantId?': type('string').describe(
        'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      ),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'authenticatorRegistrationResponse?':
        GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema,
      'idToken?': type('string').describe('Required. The GCIP ID token of the signed-in user'),
      'tenantId?': type('string').describe(
        'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      ),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'idToken?': type('string').describe('Required. The GCIP ID token of the signed-in user'),
      'tenantId?': type('string').describe(
        'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      ),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'authenticatorAuthenticationResponse?':
        GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema,
      'sessionId?': type('string').describe(
        'Optional. The session ID that was passed into StartPasskeySignIn, if any.',
      ),
      'tenantId?': type('string').describe(
        'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      ),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'sessionId?': type('string').describe(
        'Optional. The developer can bind their own concept of a user session to this flow.',
      ),
      'tenantId?': type('string').describe(
        'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      ),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'idToken?': type('string').describe(
        'Required. A valid Identity Platform ID token to link the account. If there was a successful token revocation request on the account and no tokens are generated after the revocation, the duplicate requests will be ignored and returned immediately.',
      ),
      'providerId?': type('string').describe(
        'Required. The idp provider for the token. Currently only supports Apple Idp. The format should be "apple.com".',
      ),
      'redirectUri?': type('string').describe(
        'The redirect URI provided in the initial authorization request made by the client to the IDP. The URI must use the HTTPS protocol, include a domain name, and can’t contain an IP address or localhost. Required if token_type is CODE.',
      ),
      'tenantId?': type('string').describe(
        'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
      ),
      'token?': type('string').describe(
        'Required. The token to be revoked. If an authorization_code is passed in, the API will first exchange the code for access token and then revoke the token exchanged.',
      ),
      'tokenType?': type(
        "'TOKEN_TYPE_UNSPECIFIED' | 'REFRESH_TOKEN' | 'ACCESS_TOKEN' | 'CODE'",
      ).describe('Required. The type of the token to be revoked.'),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'clientType?': type(
        "'CLIENT_TYPE_UNSPECIFIED' | 'CLIENT_TYPE_WEB' | 'CLIENT_TYPE_ANDROID' | 'CLIENT_TYPE_IOS'",
      ),
      'tenantId?': type('string'),
      'version?': type("'RECAPTCHA_VERSION_UNSPECIFIED' | 'RECAPTCHA_ENTERPRISE'"),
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
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'updateMask?': type('string'),
      'clientId?': type('string').describe('The client id of an OAuth client.'),
      'clientSecret?': type('string').describe(
        'The client secret of the OAuth client, to enable OIDC code flow.',
      ),
      'displayName?': type('string').describe("The config's display name set by developers."),
      'enabled?': type('boolean').describe('True if allows the user to sign in with the provider.'),
      'issuer?': type('string').describe('For OIDC Idps, the issuer identifier.'),
      'responseType?': GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema,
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'idpId?': type('string'),
      'appleSignInConfig?': GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema,
      'clientId?': type('string').describe('OAuth client ID.'),
      'clientSecret?': type('string').describe('OAuth client secret.'),
      'enabled?': type('boolean').describe('True if allows the user to sign in with the provider.'),
      'name?': type('string').describe(
        'The name of the DefaultSupportedIdpConfig resource, for example: "projects/my-awesome-project/defaultSupportedIdpConfigs/google.com"',
      ),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'inboundSamlConfigId?': type('string'),
      'displayName?': type('string').describe("The config's display name set by developers."),
      'enabled?': type('boolean').describe('True if allows the user to sign in with the provider.'),
      'idpConfig?': GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema,
      'name?': type('string').describe(
        "The name of the InboundSamlConfig resource, for example: 'projects/my-awesome-project/inboundSamlConfigs/my-config-id'. Ignored during create requests.",
      ),
      'spConfig?': GoogleCloudIdentitytoolkitAdminV2SpConfigSchema,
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'oauthIdpConfigId?': type('string'),
      'clientId?': type('string').describe('The client id of an OAuth client.'),
      'clientSecret?': type('string').describe(
        'The client secret of the OAuth client, to enable OIDC code flow.',
      ),
      'displayName?': type('string').describe("The config's display name set by developers."),
      'enabled?': type('boolean').describe('True if allows the user to sign in with the provider.'),
      'issuer?': type('string').describe('For OIDC Idps, the issuer identifier.'),
      'name?': type('string').describe(
        "The name of the OAuthIdpConfig resource, for example: 'projects/my-awesome-project/oauthIdpConfigs/oauth-config-id'. Ignored during create requests.",
      ),
      'responseType?': GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema,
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'allowPasswordSignup?': type('boolean').describe(
        'Whether to allow email/password user authentication.',
      ),
      'autodeleteAnonymousUsers?': type('boolean').describe(
        'Whether anonymous users will be auto-deleted after a period of 30 days.',
      ),
      'client?': GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema,
      'disableAuth?': type('boolean').describe(
        'Whether authentication is disabled for the tenant. If true, the users under the disabled tenant are not allowed to sign-in. Admins of the disabled tenant are not able to manage its users.',
      ),
      'displayName?': type('string').describe('Display name of the tenant.'),
      'emailPrivacyConfig?': GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema,
      'enableAnonymousUser?': type('boolean').describe(
        'Whether to enable anonymous user authentication.',
      ),
      'enableEmailLinkSignin?': type('boolean').describe(
        'Whether to enable email link user authentication.',
      ),
      'hashConfig?': GoogleCloudIdentitytoolkitAdminV2HashConfigSchema,
      'inheritance?': GoogleCloudIdentitytoolkitAdminV2InheritanceSchema,
      'mfaConfig?': GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema,
      'monitoring?': GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema,
      'name?': type('string').describe(
        'Output only. Resource name of a tenant. For example: "projects/{project-id}/tenants/{tenant-id}"',
      ),
      'recaptchaConfig?': GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema,
      'smsRegionConfig?': GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema,
      'testPhoneNumbers?': type({ '[string]': 'string' }).describe(
        'A map of pairs that can be used for MFA. The phone number should be in E.164 format (https://www.itu.int/rec/T-REC-E.164/) and a maximum of 10 pairs can be added (error will be thrown once exceeded).',
      ),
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
    type({
      project: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      resource: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'options?': GoogleIamV1GetPolicyOptionsSchema,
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
    type({
      resource: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'policy?': GoogleIamV1PolicySchema,
      'updateMask?': type('string').describe(
        'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      ),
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
    type({
      resource: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'permissions?': type('string[]').describe(
        'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      ),
    }),
  )
  .output(GoogleIamV1TestIamPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

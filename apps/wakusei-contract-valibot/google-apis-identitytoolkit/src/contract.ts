import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
} from './components'

export const contract = {
  postV2AccountsMfaEnrollmentFinalize: oc
    .route({
      method: 'POST',
      path: '/v2/accounts/mfaEnrollment:finalize',
      tags: ['accounts'],
      description: 'Finishes enrolling a second factor for the user.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Display name which is entered by users to distinguish between different second factors with same type or different type.',
            ),
          ),
        ),
        idToken: v.optional(v.pipe(v.string(), v.description('Required. ID token.'))),
        phoneVerificationInfo: v.optional(
          GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema,
        ),
        tenantId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the Identity Platform tenant that the user enrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
            ),
          ),
        ),
        totpVerificationInfo: v.optional(
          GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema,
        ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponseSchema),
  postV2AccountsMfaEnrollmentStart: oc
    .route({
      method: 'POST',
      path: '/v2/accounts/mfaEnrollment:start',
      tags: ['accounts'],
      description:
        'Step one of the MFA enrollment process. In SMS case, this sends an SMS verification code to the user.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        idToken: v.optional(v.pipe(v.string(), v.description("Required. User's ID token."))),
        phoneEnrollmentInfo: v.optional(GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema),
        tenantId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the Identity Platform tenant that the user enrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
            ),
          ),
        ),
        totpEnrollmentInfo: v.optional(
          GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema,
        ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponseSchema),
  postV2AccountsMfaEnrollmentWithdraw: oc
    .route({
      method: 'POST',
      path: '/v2/accounts/mfaEnrollment:withdraw',
      tags: ['accounts'],
      description: 'Revokes one second factor from the enrolled second factors for an account.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        idToken: v.optional(v.pipe(v.string(), v.description("Required. User's ID token."))),
        mfaEnrollmentId: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. MFA enrollment id from a current MFA enrollment.'),
          ),
        ),
        tenantId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the Identity Platform tenant that the user unenrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitV2WithdrawMfaResponseSchema),
  postV2AccountsMfaSignInFinalize: oc
    .route({
      method: 'POST',
      path: '/v2/accounts/mfaSignIn:finalize',
      tags: ['accounts'],
      description: 'Verifies the MFA challenge and performs sign-in',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        mfaEnrollmentId: v.optional(
          v.pipe(
            v.string(),
            v.description("The MFA enrollment ID from the user's list of current MFA enrollments."),
          ),
        ),
        mfaPendingCredential: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. Pending credential from first factor sign-in.'),
          ),
        ),
        phoneVerificationInfo: v.optional(
          GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema,
        ),
        tenantId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
            ),
          ),
        ),
        totpVerificationInfo: v.optional(
          GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema,
        ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponseSchema),
  postV2AccountsMfaSignInStart: oc
    .route({
      method: 'POST',
      path: '/v2/accounts/mfaSignIn:start',
      tags: ['accounts'],
      description: 'Sends the MFA challenge',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        mfaEnrollmentId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. MFA enrollment id from the user's list of current MFA enrollments.",
            ),
          ),
        ),
        mfaPendingCredential: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. Pending credential from first factor sign-in.'),
          ),
        ),
        phoneSignInInfo: v.optional(GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema),
        tenantId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitV2StartMfaSignInResponseSchema),
  postV2AccountsPasskeyEnrollmentFinalize: oc
    .route({
      method: 'POST',
      path: '/v2/accounts/passkeyEnrollment:finalize',
      tags: ['accounts'],
      description: 'Finishes enrolling a passkey credential for the user.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        authenticatorRegistrationResponse: v.optional(
          GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema,
        ),
        idToken: v.optional(
          v.pipe(v.string(), v.description('Required. The GCIP ID token of the signed-in user')),
        ),
        tenantId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponseSchema),
  postV2AccountsPasskeyEnrollmentStart: oc
    .route({
      method: 'POST',
      path: '/v2/accounts/passkeyEnrollment:start',
      tags: ['accounts'],
      description:
        'Step one of the passkey enrollment process. Returns a challenge and parameters for creation of the passkey credential.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        idToken: v.optional(
          v.pipe(v.string(), v.description('Required. The GCIP ID token of the signed-in user')),
        ),
        tenantId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponseSchema),
  postV2AccountsPasskeySignInFinalize: oc
    .route({
      method: 'POST',
      path: '/v2/accounts/passkeySignIn:finalize',
      tags: ['accounts'],
      description: 'Verifies the passkey assertion and signs the user in.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        authenticatorAuthenticationResponse: v.optional(
          GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema,
        ),
        sessionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The session ID that was passed into StartPasskeySignIn, if any.',
            ),
          ),
        ),
        tenantId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponseSchema),
  postV2AccountsPasskeySignInStart: oc
    .route({
      method: 'POST',
      path: '/v2/accounts/passkeySignIn:start',
      tags: ['accounts'],
      description: 'Creates and returns the passkey challenge',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        sessionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The developer can bind their own concept of a user session to this flow.',
            ),
          ),
        ),
        tenantId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitV2StartPasskeySignInResponseSchema),
  postV2AccountsRevokeToken: oc
    .route({
      method: 'POST',
      path: '/v2/accounts:revokeToken',
      tags: ['accounts'],
      description:
        "Revokes a user's token from an Identity Provider (IdP). This is done by manually providing an IdP credential, and the token types for revocation. An [API key](https://cloud.google.com/docs/authentication/api-keys) is required in the request in order to identify the Google Cloud project.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        idToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. A valid Identity Platform ID token to link the account. If there was a successful token revocation request on the account and no tokens are generated after the revocation, the duplicate requests will be ignored and returned immediately.',
            ),
          ),
        ),
        providerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The idp provider for the token. Currently only supports Apple Idp. The format should be "apple.com".',
            ),
          ),
        ),
        redirectUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The redirect URI provided in the initial authorization request made by the client to the IDP. The URI must use the HTTPS protocol, include a domain name, and can’t contain an IP address or localhost. Required if token_type is CODE.',
            ),
          ),
        ),
        tenantId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
            ),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The token to be revoked. If an authorization_code is passed in, the API will first exchange the code for access token and then revoke the token exchanged.',
            ),
          ),
        ),
        tokenType: v.optional(
          v.pipe(
            v.picklist(['TOKEN_TYPE_UNSPECIFIED', 'REFRESH_TOKEN', 'ACCESS_TOKEN', 'CODE']),
            v.description('Required. The type of the token to be revoked.'),
          ),
        ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitV2RevokeTokenResponseSchema),
  getV2DefaultSupportedIdps: oc
    .route({
      method: 'GET',
      path: '/v2/defaultSupportedIdps',
      tags: ['defaultSupportedIdps'],
      description: 'List all default supported Idps.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponseSchema),
  getV2RecaptchaConfig: oc
    .route({
      method: 'GET',
      path: '/v2/recaptchaConfig',
      tags: ['v2'],
      description: 'Gets parameters needed for reCAPTCHA analysis.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        clientType: v.optional(
          v.picklist([
            'CLIENT_TYPE_UNSPECIFIED',
            'CLIENT_TYPE_WEB',
            'CLIENT_TYPE_ANDROID',
            'CLIENT_TYPE_IOS',
          ]),
        ),
        tenantId: v.optional(v.string()),
        version: v.optional(v.picklist(['RECAPTCHA_VERSION_UNSPECIFIED', 'RECAPTCHA_ENTERPRISE'])),
      }),
    )
    .output(GoogleCloudIdentitytoolkitV2RecaptchaConfigSchema),
  getV2Name: oc
    .route({
      method: 'GET',
      path: '/v2/{name}',
      tags: ['projects'],
      description: 'Retrieve an Oidc Idp configuration for an Identity Toolkit project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema),
  deleteV2Name: oc
    .route({
      method: 'DELETE',
      path: '/v2/{name}',
      tags: ['projects'],
      description: 'Delete an Oidc Idp configuration for an Identity Toolkit project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(GoogleProtobufEmptySchema),
  patchV2Name: oc
    .route({
      method: 'PATCH',
      path: '/v2/{name}',
      tags: ['projects'],
      description: 'Update an Oidc Idp configuration for an Identity Toolkit project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        clientId: v.optional(
          v.pipe(v.string(), v.description('The client id of an OAuth client.')),
        ),
        clientSecret: v.optional(
          v.pipe(
            v.string(),
            v.description('The client secret of the OAuth client, to enable OIDC code flow.'),
          ),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description("The config's display name set by developers.")),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('True if allows the user to sign in with the provider.'),
          ),
        ),
        issuer: v.optional(
          v.pipe(v.string(), v.description('For OIDC Idps, the issuer identifier.')),
        ),
        responseType: v.optional(GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema),
  getV2ParentDefaultSupportedIdpConfigs: oc
    .route({
      method: 'GET',
      path: '/v2/{parent}/defaultSupportedIdpConfigs',
      tags: ['projects'],
      description: 'List all default supported Idp configurations for an Identity Toolkit project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponseSchema),
  postV2ParentDefaultSupportedIdpConfigs: oc
    .route({
      method: 'POST',
      path: '/v2/{parent}/defaultSupportedIdpConfigs',
      tags: ['projects'],
      description: 'Create a default supported Idp configuration for an Identity Toolkit project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        idpId: v.optional(v.string()),
        appleSignInConfig: v.optional(GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema),
        clientId: v.optional(v.pipe(v.string(), v.description('OAuth client ID.'))),
        clientSecret: v.optional(v.pipe(v.string(), v.description('OAuth client secret.'))),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('True if allows the user to sign in with the provider.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the DefaultSupportedIdpConfig resource, for example: "projects/my-awesome-project/defaultSupportedIdpConfigs/google.com"',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema),
  getV2ParentInboundSamlConfigs: oc
    .route({
      method: 'GET',
      path: '/v2/{parent}/inboundSamlConfigs',
      tags: ['projects'],
      description: 'List all inbound SAML configurations for an Identity Toolkit project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponseSchema),
  postV2ParentInboundSamlConfigs: oc
    .route({
      method: 'POST',
      path: '/v2/{parent}/inboundSamlConfigs',
      tags: ['projects'],
      description: 'Create an inbound SAML configuration for an Identity Toolkit project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        inboundSamlConfigId: v.optional(v.string()),
        displayName: v.optional(
          v.pipe(v.string(), v.description("The config's display name set by developers.")),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('True if allows the user to sign in with the provider.'),
          ),
        ),
        idpConfig: v.optional(GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The name of the InboundSamlConfig resource, for example: 'projects/my-awesome-project/inboundSamlConfigs/my-config-id'. Ignored during create requests.",
            ),
          ),
        ),
        spConfig: v.optional(GoogleCloudIdentitytoolkitAdminV2SpConfigSchema),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema),
  getV2ParentOauthIdpConfigs: oc
    .route({
      method: 'GET',
      path: '/v2/{parent}/oauthIdpConfigs',
      tags: ['projects'],
      description: 'List all Oidc Idp configurations for an Identity Toolkit project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponseSchema),
  postV2ParentOauthIdpConfigs: oc
    .route({
      method: 'POST',
      path: '/v2/{parent}/oauthIdpConfigs',
      tags: ['projects'],
      description: 'Create an Oidc Idp configuration for an Identity Toolkit project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        oauthIdpConfigId: v.optional(v.string()),
        clientId: v.optional(
          v.pipe(v.string(), v.description('The client id of an OAuth client.')),
        ),
        clientSecret: v.optional(
          v.pipe(
            v.string(),
            v.description('The client secret of the OAuth client, to enable OIDC code flow.'),
          ),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description("The config's display name set by developers.")),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('True if allows the user to sign in with the provider.'),
          ),
        ),
        issuer: v.optional(
          v.pipe(v.string(), v.description('For OIDC Idps, the issuer identifier.')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The name of the OAuthIdpConfig resource, for example: 'projects/my-awesome-project/oauthIdpConfigs/oauth-config-id'. Ignored during create requests.",
            ),
          ),
        ),
        responseType: v.optional(GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema),
  getV2ParentTenants: oc
    .route({
      method: 'GET',
      path: '/v2/{parent}/tenants',
      tags: ['projects'],
      description:
        'List tenants under the given agent project. Requires read permission on the Agent project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2ListTenantsResponseSchema),
  postV2ParentTenants: oc
    .route({
      method: 'POST',
      path: '/v2/{parent}/tenants',
      tags: ['projects'],
      description: 'Create a tenant. Requires write permission on the Agent project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        allowPasswordSignup: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to allow email/password user authentication.'),
          ),
        ),
        autodeleteAnonymousUsers: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether anonymous users will be auto-deleted after a period of 30 days.',
            ),
          ),
        ),
        client: v.optional(GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema),
        disableAuth: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether authentication is disabled for the tenant. If true, the users under the disabled tenant are not allowed to sign-in. Admins of the disabled tenant are not able to manage its users.',
            ),
          ),
        ),
        displayName: v.optional(v.pipe(v.string(), v.description('Display name of the tenant.'))),
        emailPrivacyConfig: v.optional(GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema),
        enableAnonymousUser: v.optional(
          v.pipe(v.boolean(), v.description('Whether to enable anonymous user authentication.')),
        ),
        enableEmailLinkSignin: v.optional(
          v.pipe(v.boolean(), v.description('Whether to enable email link user authentication.')),
        ),
        hashConfig: v.optional(GoogleCloudIdentitytoolkitAdminV2HashConfigSchema),
        inheritance: v.optional(GoogleCloudIdentitytoolkitAdminV2InheritanceSchema),
        mfaConfig: v.optional(GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema),
        monitoring: v.optional(GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Resource name of a tenant. For example: "projects/{project-id}/tenants/{tenant-id}"',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        recaptchaConfig: v.optional(GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema),
        smsRegionConfig: v.optional(GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema),
        testPhoneNumbers: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'A map of pairs that can be used for MFA. The phone number should be in E.164 format (https://www.itu.int/rec/T-REC-E.164/) and a maximum of 10 pairs can be added (error will be thrown once exceeded).',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2TenantSchema),
  postV2ProjectIdentityPlatformInitializeAuth: oc
    .route({
      method: 'POST',
      path: '/v2/{project}/identityPlatform:initializeAuth',
      tags: ['projects'],
      description:
        'Initialize Identity Platform for a Cloud project. Identity Platform is an end-to-end authentication system for third-party users to access your apps and services. These could include mobile/web apps, games, APIs and beyond. This is the publicly available variant of EnableIdentityPlatform that is only available to billing-enabled projects.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponseSchema),
  postV2ResourceGetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/v2/{resource}:getIamPolicy',
      tags: ['projects'],
      description:
        'Gets the access control policy for a resource. An error is returned if the resource does not exist. An empty policy is returned if the resource exists but does not have a policy set on it. Caller must have the right Google IAM permission on the resource.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        resource: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        options: v.optional(GoogleIamV1GetPolicyOptionsSchema),
      }),
    )
    .output(GoogleIamV1PolicySchema),
  postV2ResourceSetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/v2/{resource}:setIamPolicy',
      tags: ['projects'],
      description:
        'Sets the access control policy for a resource. If the policy exists, it is replaced. Caller must have the right Google IAM permission on the resource.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        resource: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        policy: v.optional(GoogleIamV1PolicySchema),
        updateMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
            ),
          ),
        ),
      }),
    )
    .output(GoogleIamV1PolicySchema),
  postV2ResourceTestIamPermissions: oc
    .route({
      method: 'POST',
      path: '/v2/{resource}:testIamPermissions',
      tags: ['projects'],
      description:
        "Returns the caller's permissions on a resource. An error is returned if the resource does not exist. A caller is not required to have Google IAM permission to make this request.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        resource: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
            ),
          ),
        ),
      }),
    )
    .output(GoogleIamV1TestIamPermissionsResponseSchema),
}

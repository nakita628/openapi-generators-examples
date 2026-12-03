import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v2Router = t.router({
  postV2AccountsMfaEnrollmentFinalize: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
        phoneVerificationInfo: GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema.meta({
          description: 'Verification info to authorize sending an SMS for phone verification.',
        }).exactOptional(),
        tenantId: z
          .string()
          .meta({
            description:
              'The ID of the Identity Platform tenant that the user enrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
          })
          .exactOptional(),
        totpVerificationInfo:
          GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema.meta({
            description: 'Verification information for TOTP.',
          }).exactOptional(),
      }),
    )
    .output(GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsMfaEnrollmentStart: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        idToken: z.string().meta({ description: "Required. User's ID token." }).exactOptional(),
        phoneEnrollmentInfo: GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema.meta({
          description: 'Verification info to authorize sending an SMS for phone verification.',
        }).exactOptional(),
        tenantId: z
          .string()
          .meta({
            description:
              'The ID of the Identity Platform tenant that the user enrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
          })
          .exactOptional(),
        totpEnrollmentInfo:
          GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema.meta({
            description: 'Sign-in info specific to TOTP auth.',
          }).exactOptional(),
      }),
    )
    .output(GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsMfaEnrollmentWithdraw: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsMfaSignInFinalize: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
        phoneVerificationInfo: GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema.meta({
          description: 'Proof of completion of the SMS based MFA challenge.',
        }).exactOptional(),
        tenantId: z
          .string()
          .meta({
            description:
              'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
          })
          .exactOptional(),
        totpVerificationInfo: GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema.meta({
          description: 'Proof of completion of the TOTP based MFA challenge.',
        }).exactOptional(),
      }),
    )
    .output(GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsMfaSignInStart: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
        phoneSignInInfo: GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema.meta({
          description: 'Verification info to authorize sending an SMS for phone verification.',
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsPasskeyEnrollmentFinalize: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        authenticatorRegistrationResponse:
          GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema.meta({
            description: 'Optional. The registration object from the authenticator.',
          }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsPasskeyEnrollmentStart: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsPasskeySignInFinalize: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        authenticatorAuthenticationResponse:
          GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema.meta({
            description: 'Required. The authentication response object from the authenticator.',
          }).exactOptional(),
        sessionId: z
          .string()
          .meta({
            description:
              'Optional. The session ID that was passed into StartPasskeySignIn, if any.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsPasskeySignInStart: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsRevokeToken: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DefaultSupportedIdps: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2RecaptchaConfig: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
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
        responseType: GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema.meta({
          description:
            'The response type to request for in the OAuth authorization flow. You can set either `id_token` or `code` to true, but not both. Setting both types to be simultaneously true (`{code: true, id_token: true}`) is not yet supported.',
        }).exactOptional(),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentDefaultSupportedIdpConfigs: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentDefaultSupportedIdpConfigs: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        idpId: z.string().exactOptional(),
        appleSignInConfig: GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema.meta({
          description: 'Additional config for Apple-based projects.',
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentInboundSamlConfigs: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentInboundSamlConfigs: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        inboundSamlConfigId: z.string().exactOptional(),
        displayName: z
          .string()
          .meta({ description: "The config's display name set by developers." })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'True if allows the user to sign in with the provider.' })
          .exactOptional(),
        idpConfig: GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema.meta({
          description:
            'The SAML IdP (Identity Provider) configuration when the project acts as the relying party.',
        }).exactOptional(),
        name: z
          .string()
          .meta({
            description:
              "The name of the InboundSamlConfig resource, for example: 'projects/my-awesome-project/inboundSamlConfigs/my-config-id'. Ignored during create requests.",
          })
          .exactOptional(),
        spConfig: GoogleCloudIdentitytoolkitAdminV2SpConfigSchema.meta({
          description:
            'The SAML SP (Service Provider) configuration when the project acts as the relying party to receive and accept an authentication assertion issued by a SAML identity provider.',
        }).exactOptional(),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentOauthIdpConfigs: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentOauthIdpConfigs: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
        responseType: GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema.meta({
          description:
            'The response type to request for in the OAuth authorization flow. You can set either `id_token` or `code` to true, but not both. Setting both types to be simultaneously true (`{code: true, id_token: true}`) is not yet supported.',
        }).exactOptional(),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentTenants: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2ListTenantsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentTenants: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
        client: GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema.meta({
          description:
            'Options related to how clients making requests on behalf of a project should be configured.',
        }).exactOptional(),
        disableAuth: z
          .boolean()
          .meta({
            description:
              'Whether authentication is disabled for the tenant. If true, the users under the disabled tenant are not allowed to sign-in. Admins of the disabled tenant are not able to manage its users.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Display name of the tenant.' })
          .exactOptional(),
        emailPrivacyConfig: GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema.meta({
          description: 'Configuration for settings related to email privacy and public visibility.',
        }).exactOptional(),
        enableAnonymousUser: z
          .boolean()
          .meta({ description: 'Whether to enable anonymous user authentication.' })
          .exactOptional(),
        enableEmailLinkSignin: z
          .boolean()
          .meta({ description: 'Whether to enable email link user authentication.' })
          .exactOptional(),
        hashConfig: GoogleCloudIdentitytoolkitAdminV2HashConfigSchema.meta({
          description:
            'Output only. Hash config information of a tenant for display on Pantheon. This can only be displayed on Pantheon to avoid the sensitive information to get accidentally leaked. Only returned in GetTenant response to restrict reading of this information. Requires firebaseauth.configs.getHashConfig permission on the agent project for returning this field.',
          readOnly: true,
        }).exactOptional(),
        inheritance: GoogleCloudIdentitytoolkitAdminV2InheritanceSchema.meta({
          description: 'Specify the settings that the tenant could inherit.',
        }).exactOptional(),
        mfaConfig: GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema.meta({
          description: 'The tenant-level configuration of MFA options.',
        }).exactOptional(),
        monitoring: GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema.meta({
          description: 'Configuration related to monitoring project activity.',
        }).exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. Resource name of a tenant. For example: "projects/{project-id}/tenants/{tenant-id}"',
            readOnly: true,
          })
          .exactOptional(),
        recaptchaConfig: GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema.meta({
          description: 'The tenant-level reCAPTCHA config.',
        }).exactOptional(),
        smsRegionConfig: GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema.meta({
          description: 'Configures which regions are enabled for SMS verification code sending.',
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ProjectIdentityPlatformInitializeAuth: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ResourceGetIamPolicy: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resource: z.string(),
        options: GoogleIamV1GetPolicyOptionsSchema.meta({
          description:
            'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
        }).exactOptional(),
      }),
    )
    .output(GoogleIamV1PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ResourceSetIamPolicy: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resource: z.string(),
        policy: GoogleIamV1PolicySchema.meta({
          description:
            'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ResourceTestIamPermissions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resource: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

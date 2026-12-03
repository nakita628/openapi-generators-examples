import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Display name which is entered by users to distinguish between different second factors with same type or different type.',
            }),
          ),
          idToken: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required. ID token.' }),
          ),
          phoneVerificationInfo: Schema.optionalKey(
            GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema.annotate({
              description: 'Verification info to authorize sending an SMS for phone verification.',
            }),
          ),
          tenantId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the Identity Platform tenant that the user enrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
            }),
          ),
          totpVerificationInfo: Schema.optionalKey(
            GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema.annotate({
              description: 'Verification information for TOTP.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponseSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsMfaEnrollmentStart: t.procedure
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
          idToken: Schema.optionalKey(
            Schema.String.annotate({ description: "Required. User's ID token." }),
          ),
          phoneEnrollmentInfo: Schema.optionalKey(
            GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema.annotate({
              description: 'Verification info to authorize sending an SMS for phone verification.',
            }),
          ),
          tenantId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the Identity Platform tenant that the user enrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
            }),
          ),
          totpEnrollmentInfo: Schema.optionalKey(
            GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema.annotate({
              description: 'Sign-in info specific to TOTP auth.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsMfaEnrollmentWithdraw: t.procedure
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
          idToken: Schema.optionalKey(
            Schema.String.annotate({ description: "Required. User's ID token." }),
          ),
          mfaEnrollmentId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. MFA enrollment id from a current MFA enrollment.',
            }),
          ),
          tenantId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the Identity Platform tenant that the user unenrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitV2WithdrawMfaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsMfaSignInFinalize: t.procedure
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
          mfaEnrollmentId: Schema.optionalKey(
            Schema.String.annotate({
              description: "The MFA enrollment ID from the user's list of current MFA enrollments.",
            }),
          ),
          mfaPendingCredential: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. Pending credential from first factor sign-in.',
            }),
          ),
          phoneVerificationInfo: Schema.optionalKey(
            GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema.annotate({
              description: 'Proof of completion of the SMS based MFA challenge.',
            }),
          ),
          tenantId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
            }),
          ),
          totpVerificationInfo: Schema.optionalKey(
            GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema.annotate({
              description: 'Proof of completion of the TOTP based MFA challenge.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsMfaSignInStart: t.procedure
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
          mfaEnrollmentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. MFA enrollment id from the user's list of current MFA enrollments.",
            }),
          ),
          mfaPendingCredential: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. Pending credential from first factor sign-in.',
            }),
          ),
          phoneSignInInfo: Schema.optionalKey(
            GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema.annotate({
              description: 'Verification info to authorize sending an SMS for phone verification.',
            }),
          ),
          tenantId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitV2StartMfaSignInResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsPasskeyEnrollmentFinalize: t.procedure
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
          authenticatorRegistrationResponse: Schema.optionalKey(
            GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema.annotate({
              description: 'Optional. The registration object from the authenticator.',
            }),
          ),
          idToken: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The GCIP ID token of the signed-in user',
            }),
          ),
          tenantId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsPasskeyEnrollmentStart: t.procedure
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
          idToken: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The GCIP ID token of the signed-in user',
            }),
          ),
          tenantId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponseSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsPasskeySignInFinalize: t.procedure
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
          authenticatorAuthenticationResponse: Schema.optionalKey(
            GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema.annotate({
              description: 'Required. The authentication response object from the authenticator.',
            }),
          ),
          sessionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The session ID that was passed into StartPasskeySignIn, if any.',
            }),
          ),
          tenantId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponseSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsPasskeySignInStart: t.procedure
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
          sessionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The developer can bind their own concept of a user session to this flow.',
            }),
          ),
          tenantId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitV2StartPasskeySignInResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsRevokeToken: t.procedure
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
          idToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. A valid Identity Platform ID token to link the account. If there was a successful token revocation request on the account and no tokens are generated after the revocation, the duplicate requests will be ignored and returned immediately.',
            }),
          ),
          providerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The idp provider for the token. Currently only supports Apple Idp. The format should be "apple.com".',
            }),
          ),
          redirectUri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The redirect URI provided in the initial authorization request made by the client to the IDP. The URI must use the HTTPS protocol, include a domain name, and can’t contain an IP address or localhost. Required if token_type is CODE.',
            }),
          ),
          tenantId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The token to be revoked. If an authorization_code is passed in, the API will first exchange the code for access token and then revoke the token exchanged.',
            }),
          ),
          tokenType: Schema.optionalKey(
            Schema.Literals([
              'TOKEN_TYPE_UNSPECIFIED',
              'REFRESH_TOKEN',
              'ACCESS_TOKEN',
              'CODE',
            ]).annotate({ description: 'Required. The type of the token to be revoked.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitV2RevokeTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DefaultSupportedIdps: t.procedure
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
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2RecaptchaConfig: t.procedure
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
          clientType: Schema.optionalKey(
            Schema.Literals([
              'CLIENT_TYPE_UNSPECIFIED',
              'CLIENT_TYPE_WEB',
              'CLIENT_TYPE_ANDROID',
              'CLIENT_TYPE_IOS',
            ]),
          ),
          tenantId: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(
            Schema.Literals(['RECAPTCHA_VERSION_UNSPECIFIED', 'RECAPTCHA_ENTERPRISE']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitV2RecaptchaConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Name: t.procedure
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2Name: t.procedure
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleProtobufEmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2Name: t.procedure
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
          updateMask: Schema.optionalKey(Schema.String),
          clientId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The client id of an OAuth client.' }),
          ),
          clientSecret: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The client secret of the OAuth client, to enable OIDC code flow.',
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: "The config's display name set by developers." }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'True if allows the user to sign in with the provider.',
            }),
          ),
          issuer: Schema.optionalKey(
            Schema.String.annotate({ description: 'For OIDC Idps, the issuer identifier.' }),
          ),
          responseType: Schema.optionalKey(
            GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema.annotate({
              description:
                'The response type to request for in the OAuth authorization flow. You can set either `id_token` or `code` to true, but not both. Setting both types to be simultaneously true (`{code: true, id_token: true}`) is not yet supported.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentDefaultSupportedIdpConfigs: t.procedure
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
          parent: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentDefaultSupportedIdpConfigs: t.procedure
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
          parent: Schema.String,
          idpId: Schema.optionalKey(Schema.String),
          appleSignInConfig: Schema.optionalKey(
            GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema.annotate({
              description: 'Additional config for Apple-based projects.',
            }),
          ),
          clientId: Schema.optionalKey(Schema.String.annotate({ description: 'OAuth client ID.' })),
          clientSecret: Schema.optionalKey(
            Schema.String.annotate({ description: 'OAuth client secret.' }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'True if allows the user to sign in with the provider.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the DefaultSupportedIdpConfig resource, for example: "projects/my-awesome-project/defaultSupportedIdpConfigs/google.com"',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentInboundSamlConfigs: t.procedure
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
          parent: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentInboundSamlConfigs: t.procedure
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
          parent: Schema.String,
          inboundSamlConfigId: Schema.optionalKey(Schema.String),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: "The config's display name set by developers." }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'True if allows the user to sign in with the provider.',
            }),
          ),
          idpConfig: Schema.optionalKey(
            GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema.annotate({
              description:
                'The SAML IdP (Identity Provider) configuration when the project acts as the relying party.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The name of the InboundSamlConfig resource, for example: 'projects/my-awesome-project/inboundSamlConfigs/my-config-id'. Ignored during create requests.",
            }),
          ),
          spConfig: Schema.optionalKey(
            GoogleCloudIdentitytoolkitAdminV2SpConfigSchema.annotate({
              description:
                'The SAML SP (Service Provider) configuration when the project acts as the relying party to receive and accept an authentication assertion issued by a SAML identity provider.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentOauthIdpConfigs: t.procedure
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
          parent: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentOauthIdpConfigs: t.procedure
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
          parent: Schema.String,
          oauthIdpConfigId: Schema.optionalKey(Schema.String),
          clientId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The client id of an OAuth client.' }),
          ),
          clientSecret: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The client secret of the OAuth client, to enable OIDC code flow.',
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: "The config's display name set by developers." }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'True if allows the user to sign in with the provider.',
            }),
          ),
          issuer: Schema.optionalKey(
            Schema.String.annotate({ description: 'For OIDC Idps, the issuer identifier.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The name of the OAuthIdpConfig resource, for example: 'projects/my-awesome-project/oauthIdpConfigs/oauth-config-id'. Ignored during create requests.",
            }),
          ),
          responseType: Schema.optionalKey(
            GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema.annotate({
              description:
                'The response type to request for in the OAuth authorization flow. You can set either `id_token` or `code` to true, but not both. Setting both types to be simultaneously true (`{code: true, id_token: true}`) is not yet supported.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentTenants: t.procedure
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
          parent: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitAdminV2ListTenantsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentTenants: t.procedure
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
          parent: Schema.String,
          allowPasswordSignup: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to allow email/password user authentication.',
            }),
          ),
          autodeleteAnonymousUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether anonymous users will be auto-deleted after a period of 30 days.',
            }),
          ),
          client: Schema.optionalKey(
            GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema.annotate({
              description:
                'Options related to how clients making requests on behalf of a project should be configured.',
            }),
          ),
          disableAuth: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether authentication is disabled for the tenant. If true, the users under the disabled tenant are not allowed to sign-in. Admins of the disabled tenant are not able to manage its users.',
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Display name of the tenant.' }),
          ),
          emailPrivacyConfig: Schema.optionalKey(
            GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema.annotate({
              description:
                'Configuration for settings related to email privacy and public visibility.',
            }),
          ),
          enableAnonymousUser: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to enable anonymous user authentication.',
            }),
          ),
          enableEmailLinkSignin: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to enable email link user authentication.',
            }),
          ),
          hashConfig: Schema.optionalKey(
            GoogleCloudIdentitytoolkitAdminV2HashConfigSchema.annotate({
              description:
                'Output only. Hash config information of a tenant for display on Pantheon. This can only be displayed on Pantheon to avoid the sensitive information to get accidentally leaked. Only returned in GetTenant response to restrict reading of this information. Requires firebaseauth.configs.getHashConfig permission on the agent project for returning this field.',
              readOnly: true,
            }),
          ),
          inheritance: Schema.optionalKey(
            GoogleCloudIdentitytoolkitAdminV2InheritanceSchema.annotate({
              description: 'Specify the settings that the tenant could inherit.',
            }),
          ),
          mfaConfig: Schema.optionalKey(
            GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema.annotate({
              description: 'The tenant-level configuration of MFA options.',
            }),
          ),
          monitoring: Schema.optionalKey(
            GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema.annotate({
              description: 'Configuration related to monitoring project activity.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Resource name of a tenant. For example: "projects/{project-id}/tenants/{tenant-id}"',
              readOnly: true,
            }),
          ),
          recaptchaConfig: Schema.optionalKey(
            GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema.annotate({
              description: 'The tenant-level reCAPTCHA config.',
            }),
          ),
          smsRegionConfig: Schema.optionalKey(
            GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema.annotate({
              description:
                'Configures which regions are enabled for SMS verification code sending.',
            }),
          ),
          testPhoneNumbers: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'A map of pairs that can be used for MFA. The phone number should be in E.164 format (https://www.itu.int/rec/T-REC-E.164/) and a maximum of 10 pairs can be added (error will be thrown once exceeded).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleCloudIdentitytoolkitAdminV2TenantSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ProjectIdentityPlatformInitializeAuth: t.procedure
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
          project: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ResourceGetIamPolicy: t.procedure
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
          resource: Schema.String,
          options: Schema.optionalKey(
            GoogleIamV1GetPolicyOptionsSchema.annotate({
              description:
                'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleIamV1PolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ResourceSetIamPolicy: t.procedure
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
          resource: Schema.String,
          policy: Schema.optionalKey(
            GoogleIamV1PolicySchema.annotate({
              description:
                'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
            }),
          ),
          updateMask: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleIamV1PolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ResourceTestIamPermissions: t.procedure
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
          resource: Schema.String,
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleIamV1TestIamPermissionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

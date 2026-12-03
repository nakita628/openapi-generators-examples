import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2AccountsMfaEnrollmentFinalize: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          displayName: v.pipe(
            v.string(),
            v.description(
              'Display name which is entered by users to distinguish between different second factors with same type or different type.',
            ),
          ),
          idToken: v.pipe(v.string(), v.description('Required. ID token.')),
          phoneVerificationInfo: v.pipe(
            GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema,
            v.description('Verification info to authorize sending an SMS for phone verification.'),
          ),
          tenantId: v.pipe(
            v.string(),
            v.description(
              'The ID of the Identity Platform tenant that the user enrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
            ),
          ),
          totpVerificationInfo: v.pipe(
            GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema,
            v.description('Verification information for TOTP.'),
          ),
        }),
      ),
    )
    .output(GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsMfaEnrollmentStart: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          idToken: v.pipe(v.string(), v.description("Required. User's ID token.")),
          phoneEnrollmentInfo: v.pipe(
            GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema,
            v.description('Verification info to authorize sending an SMS for phone verification.'),
          ),
          tenantId: v.pipe(
            v.string(),
            v.description(
              'The ID of the Identity Platform tenant that the user enrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
            ),
          ),
          totpEnrollmentInfo: v.pipe(
            GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema,
            v.description('Sign-in info specific to TOTP auth.'),
          ),
        }),
      ),
    )
    .output(GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsMfaEnrollmentWithdraw: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          idToken: v.pipe(v.string(), v.description("Required. User's ID token.")),
          mfaEnrollmentId: v.pipe(
            v.string(),
            v.description('Required. MFA enrollment id from a current MFA enrollment.'),
          ),
          tenantId: v.pipe(
            v.string(),
            v.description(
              'The ID of the Identity Platform tenant that the user unenrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
            ),
          ),
        }),
      ),
    )
    .output(GoogleCloudIdentitytoolkitV2WithdrawMfaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsMfaSignInFinalize: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          mfaEnrollmentId: v.pipe(
            v.string(),
            v.description("The MFA enrollment ID from the user's list of current MFA enrollments."),
          ),
          mfaPendingCredential: v.pipe(
            v.string(),
            v.description('Required. Pending credential from first factor sign-in.'),
          ),
          phoneVerificationInfo: v.pipe(
            GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema,
            v.description('Proof of completion of the SMS based MFA challenge.'),
          ),
          tenantId: v.pipe(
            v.string(),
            v.description(
              'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
            ),
          ),
          totpVerificationInfo: v.pipe(
            GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema,
            v.description('Proof of completion of the TOTP based MFA challenge.'),
          ),
        }),
      ),
    )
    .output(GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsMfaSignInStart: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          mfaEnrollmentId: v.pipe(
            v.string(),
            v.description(
              "Required. MFA enrollment id from the user's list of current MFA enrollments.",
            ),
          ),
          mfaPendingCredential: v.pipe(
            v.string(),
            v.description('Required. Pending credential from first factor sign-in.'),
          ),
          phoneSignInInfo: v.pipe(
            GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema,
            v.description('Verification info to authorize sending an SMS for phone verification.'),
          ),
          tenantId: v.pipe(
            v.string(),
            v.description(
              'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
            ),
          ),
        }),
      ),
    )
    .output(GoogleCloudIdentitytoolkitV2StartMfaSignInResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsPasskeyEnrollmentFinalize: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          authenticatorRegistrationResponse: v.pipe(
            GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema,
            v.description('Optional. The registration object from the authenticator.'),
          ),
          idToken: v.pipe(
            v.string(),
            v.description('Required. The GCIP ID token of the signed-in user'),
          ),
          tenantId: v.pipe(
            v.string(),
            v.description(
              'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
            ),
          ),
        }),
      ),
    )
    .output(GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsPasskeyEnrollmentStart: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          idToken: v.pipe(
            v.string(),
            v.description('Required. The GCIP ID token of the signed-in user'),
          ),
          tenantId: v.pipe(
            v.string(),
            v.description(
              'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
            ),
          ),
        }),
      ),
    )
    .output(GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsPasskeySignInFinalize: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          authenticatorAuthenticationResponse: v.pipe(
            GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema,
            v.description('Required. The authentication response object from the authenticator.'),
          ),
          sessionId: v.pipe(
            v.string(),
            v.description(
              'Optional. The session ID that was passed into StartPasskeySignIn, if any.',
            ),
          ),
          tenantId: v.pipe(
            v.string(),
            v.description(
              'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
            ),
          ),
        }),
      ),
    )
    .output(GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsPasskeySignInStart: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          sessionId: v.pipe(
            v.string(),
            v.description(
              'Optional. The developer can bind their own concept of a user session to this flow.',
            ),
          ),
          tenantId: v.pipe(
            v.string(),
            v.description(
              'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
            ),
          ),
        }),
      ),
    )
    .output(GoogleCloudIdentitytoolkitV2StartPasskeySignInResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsRevokeToken: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          idToken: v.pipe(
            v.string(),
            v.description(
              'Required. A valid Identity Platform ID token to link the account. If there was a successful token revocation request on the account and no tokens are generated after the revocation, the duplicate requests will be ignored and returned immediately.',
            ),
          ),
          providerId: v.pipe(
            v.string(),
            v.description(
              'Required. The idp provider for the token. Currently only supports Apple Idp. The format should be "apple.com".',
            ),
          ),
          redirectUri: v.pipe(
            v.string(),
            v.description(
              'The redirect URI provided in the initial authorization request made by the client to the IDP. The URI must use the HTTPS protocol, include a domain name, and can’t contain an IP address or localhost. Required if token_type is CODE.',
            ),
          ),
          tenantId: v.pipe(
            v.string(),
            v.description(
              'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
            ),
          ),
          token: v.pipe(
            v.string(),
            v.description(
              'Required. The token to be revoked. If an authorization_code is passed in, the API will first exchange the code for access token and then revoke the token exchanged.',
            ),
          ),
          tokenType: v.pipe(
            v.picklist(['TOKEN_TYPE_UNSPECIFIED', 'REFRESH_TOKEN', 'ACCESS_TOKEN', 'CODE']),
            v.description('Required. The type of the token to be revoked.'),
          ),
        }),
      ),
    )
    .output(GoogleCloudIdentitytoolkitV2RevokeTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DefaultSupportedIdps: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
        }),
      ),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2RecaptchaConfig: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientType: v.picklist([
            'CLIENT_TYPE_UNSPECIFIED',
            'CLIENT_TYPE_WEB',
            'CLIENT_TYPE_ANDROID',
            'CLIENT_TYPE_IOS',
          ]),
          tenantId: v.string(),
          version: v.picklist(['RECAPTCHA_VERSION_UNSPECIFIED', 'RECAPTCHA_ENTERPRISE']),
        }),
      ),
    )
    .output(GoogleCloudIdentitytoolkitV2RecaptchaConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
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
        responseType: v.optional(
          v.pipe(
            GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema,
            v.description(
              'The response type to request for in the OAuth authorization flow. You can set either `id_token` or `code` to true, but not both. Setting both types to be simultaneously true (`{code: true, id_token: true}`) is not yet supported.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentDefaultSupportedIdpConfigs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentDefaultSupportedIdpConfigs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        idpId: v.optional(v.string()),
        appleSignInConfig: v.optional(
          v.pipe(
            GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema,
            v.description('Additional config for Apple-based projects.'),
          ),
        ),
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
    .output(GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentInboundSamlConfigs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentInboundSamlConfigs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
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
        idpConfig: v.optional(
          v.pipe(
            GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema,
            v.description(
              'The SAML IdP (Identity Provider) configuration when the project acts as the relying party.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The name of the InboundSamlConfig resource, for example: 'projects/my-awesome-project/inboundSamlConfigs/my-config-id'. Ignored during create requests.",
            ),
          ),
        ),
        spConfig: v.optional(
          v.pipe(
            GoogleCloudIdentitytoolkitAdminV2SpConfigSchema,
            v.description(
              'The SAML SP (Service Provider) configuration when the project acts as the relying party to receive and accept an authentication assertion issued by a SAML identity provider.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentOauthIdpConfigs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentOauthIdpConfigs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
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
        responseType: v.optional(
          v.pipe(
            GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema,
            v.description(
              'The response type to request for in the OAuth authorization flow. You can set either `id_token` or `code` to true, but not both. Setting both types to be simultaneously true (`{code: true, id_token: true}`) is not yet supported.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentTenants: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2ListTenantsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentTenants: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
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
        client: v.optional(
          v.pipe(
            GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema,
            v.description(
              'Options related to how clients making requests on behalf of a project should be configured.',
            ),
          ),
        ),
        disableAuth: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether authentication is disabled for the tenant. If true, the users under the disabled tenant are not allowed to sign-in. Admins of the disabled tenant are not able to manage its users.',
            ),
          ),
        ),
        displayName: v.optional(v.pipe(v.string(), v.description('Display name of the tenant.'))),
        emailPrivacyConfig: v.optional(
          v.pipe(
            GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema,
            v.description(
              'Configuration for settings related to email privacy and public visibility.',
            ),
          ),
        ),
        enableAnonymousUser: v.optional(
          v.pipe(v.boolean(), v.description('Whether to enable anonymous user authentication.')),
        ),
        enableEmailLinkSignin: v.optional(
          v.pipe(v.boolean(), v.description('Whether to enable email link user authentication.')),
        ),
        hashConfig: v.optional(
          v.pipe(
            GoogleCloudIdentitytoolkitAdminV2HashConfigSchema,
            v.description(
              'Output only. Hash config information of a tenant for display on Pantheon. This can only be displayed on Pantheon to avoid the sensitive information to get accidentally leaked. Only returned in GetTenant response to restrict reading of this information. Requires firebaseauth.configs.getHashConfig permission on the agent project for returning this field.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        inheritance: v.optional(
          v.pipe(
            GoogleCloudIdentitytoolkitAdminV2InheritanceSchema,
            v.description('Specify the settings that the tenant could inherit.'),
          ),
        ),
        mfaConfig: v.optional(
          v.pipe(
            GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema,
            v.description('The tenant-level configuration of MFA options.'),
          ),
        ),
        monitoring: v.optional(
          v.pipe(
            GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema,
            v.description('Configuration related to monitoring project activity.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Resource name of a tenant. For example: "projects/{project-id}/tenants/{tenant-id}"',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        recaptchaConfig: v.optional(
          v.pipe(
            GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema,
            v.description('The tenant-level reCAPTCHA config.'),
          ),
        ),
        smsRegionConfig: v.optional(
          v.pipe(
            GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema,
            v.description(
              'Configures which regions are enabled for SMS verification code sending.',
            ),
          ),
        ),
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
    .output(GoogleCloudIdentitytoolkitAdminV2TenantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ProjectIdentityPlatformInitializeAuth: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        project: v.string(),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ResourceGetIamPolicy: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resource: v.string(),
        options: v.optional(
          v.pipe(
            GoogleIamV1GetPolicyOptionsSchema,
            v.description(
              'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleIamV1PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ResourceSetIamPolicy: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resource: v.string(),
        policy: v.optional(
          v.pipe(
            GoogleIamV1PolicySchema,
            v.description(
              'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
            ),
          ),
        ),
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
    .output(GoogleIamV1PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ResourceTestIamPermissions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resource: v.string(),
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
    .output(GoogleIamV1TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

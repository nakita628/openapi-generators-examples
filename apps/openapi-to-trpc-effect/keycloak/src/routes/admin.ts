import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AbstractPolicyRepresentationSchema,
  AccessTokenSchema,
  AdminEventRepresentationSchema,
  ApplicationRepresentationSchema,
  AuthenticationExecutionExportRepresentationSchema,
  AuthenticationExecutionInfoRepresentationSchema,
  AuthenticationExecutionRepresentationSchema,
  AuthenticationFlowRepresentationSchema,
  AuthenticatorConfigInfoRepresentationSchema,
  AuthenticatorConfigRepresentationSchema,
  AuthorizationSchemaSchema,
  BruteForceStrategySchema,
  CertificateRepresentationSchema,
  ClientInitialAccessCreatePresentationSchema,
  ClientInitialAccessPresentationSchema,
  ClientPoliciesRepresentationSchema,
  ClientPolicyRepresentationSchema,
  ClientProfileRepresentationSchema,
  ClientProfilesRepresentationSchema,
  ClientRepresentationSchema,
  ClientScopeRepresentationSchema,
  ClientTemplateRepresentationSchema,
  ClientTypeRepresentationSchema,
  ClientTypesRepresentationSchema,
  ComponentRepresentationSchema,
  ComponentTypeRepresentationSchema,
  CompositesSchema,
  ConfigPropertyRepresentationSchema,
  CredentialRepresentationSchema,
  DecisionStrategySchema,
  EventRepresentationSchema,
  FederatedIdentityRepresentationSchema,
  GlobalRequestResultSchema,
  GroupRepresentationSchema,
  IDTokenSchema,
  IdentityProviderMapperRepresentationSchema,
  IdentityProviderRepresentationSchema,
  IssuedVerifiableCredentialRepresentationSchema,
  KeysMetadataRepresentationSchema,
  ManagementPermissionReferenceSchema,
  MappingsRepresentationSchema,
  MemberRepresentationSchema,
  MembershipTypeSchema,
  MultivaluedHashMapStringComponentExportRepresentationSchema,
  MultivaluedHashMapStringStringSchema,
  OAuthClientRepresentationSchema,
  OrganizationDomainRepresentationSchema,
  OrganizationIdentityProviderLinkRepresentationSchema,
  OrganizationInvitationRepresentationSchema,
  OrganizationRepresentationSchema,
  PolicyEnforcementModeSchema,
  PolicyEvaluationResponseSchema,
  PolicyProviderRepresentationSchema,
  PolicyRepresentationSchema,
  ProtocolMapperEvaluationRepresentationSchema,
  ProtocolMapperRepresentationSchema,
  RealmEventsConfigRepresentationSchema,
  RealmRepresentationSchema,
  RequiredActionConfigInfoRepresentationSchema,
  RequiredActionConfigRepresentationSchema,
  RequiredActionProviderRepresentationSchema,
  ResourceRepresentationSchema,
  ResourceServerRepresentationSchema,
  RoleRepresentationSchema,
  RolesRepresentationSchema,
  SamlExampleResponseSchema,
  ScopeMappingRepresentationSchema,
  ScopeRepresentationSchema,
  SocialLinkRepresentationSchema,
  UPAttributeSchema,
  UPConfigSchema,
  UPGroupSchema,
  UnmanagedAttributePolicySchema,
  UserConsentRepresentationSchema,
  UserFederationMapperRepresentationSchema,
  UserFederationProviderRepresentationSchema,
  UserProfileMetadataSchema,
  UserRepresentationSchema,
  UserSessionRepresentationSchema,
  UserVerifiableCredentialRepresentationSchema,
  WorkflowConcurrencyRepresentationSchema,
  WorkflowRepresentationSchema,
  WorkflowScheduleRepresentationSchema,
  WorkflowStateRepresentationSchema,
  WorkflowStepRepresentationSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdminRealms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          briefRepresentation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RealmRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealms: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealm: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(RealmRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.optionalKey(Schema.String),
          displayName: Schema.optionalKey(Schema.String),
          displayNameHtml: Schema.optionalKey(Schema.String),
          notBefore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          defaultSignatureAlgorithm: Schema.optionalKey(Schema.String),
          revokeRefreshToken: Schema.optionalKey(Schema.Boolean),
          refreshTokenMaxReuse: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          accessTokenLifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          accessTokenLifespanForImplicitFlow: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()),
          ),
          ssoSessionIdleTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ssoSessionMaxLifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ssoSessionIdleTimeoutRememberMe: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()),
          ),
          ssoSessionMaxLifespanRememberMe: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()),
          ),
          offlineSessionIdleTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offlineSessionMaxLifespanEnabled: Schema.optionalKey(Schema.Boolean),
          offlineSessionMaxLifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          clientSessionIdleTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          clientSessionMaxLifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          clientOfflineSessionIdleTimeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()),
          ),
          clientOfflineSessionMaxLifespan: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()),
          ),
          accessCodeLifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          accessCodeLifespanUserAction: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          accessCodeLifespanLogin: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          actionTokenGeneratedByAdminLifespan: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()),
          ),
          actionTokenGeneratedByUserLifespan: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()),
          ),
          oauth2DeviceCodeLifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          oauth2DevicePollingInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          enabled: Schema.optionalKey(Schema.Boolean),
          sslRequired: Schema.optionalKey(Schema.String),
          passwordCredentialGrantAllowed: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          registrationAllowed: Schema.optionalKey(Schema.Boolean),
          registrationEmailAsUsername: Schema.optionalKey(Schema.Boolean),
          rememberMe: Schema.optionalKey(Schema.Boolean),
          verifyEmail: Schema.optionalKey(Schema.Boolean),
          loginWithEmailAllowed: Schema.optionalKey(Schema.Boolean),
          duplicateEmailsAllowed: Schema.optionalKey(Schema.Boolean),
          resetPasswordAllowed: Schema.optionalKey(Schema.Boolean),
          editUsernameAllowed: Schema.optionalKey(Schema.Boolean),
          userCacheEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          realmCacheEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          bruteForceProtected: Schema.optionalKey(Schema.Boolean),
          permanentLockout: Schema.optionalKey(Schema.Boolean),
          maxTemporaryLockouts: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          bruteForceStrategy: Schema.optionalKey(BruteForceStrategySchema),
          maxFailureWaitSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minimumQuickLoginWaitSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          waitIncrementSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          quickLoginCheckMilliSeconds: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          maxDeltaTimeSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          failureFactor: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxSecondaryAuthFailures: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          privateKey: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
          publicKey: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
          certificate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
          codeSecret: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
          roles: Schema.optionalKey(RolesRepresentationSchema),
          groups: Schema.optionalKey(Schema.Array(GroupRepresentationSchema)),
          defaultRoles: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaDeprecated: true }),
          ),
          defaultRole: Schema.optionalKey(RoleRepresentationSchema),
          adminPermissionsClient: Schema.optionalKey(ClientRepresentationSchema),
          defaultGroups: Schema.optionalKey(Schema.Array(Schema.String)),
          requiredCredentials: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isUnique())
              .annotate({ jsonSchemaDeprecated: true }),
          ),
          passwordPolicy: Schema.optionalKey(Schema.String),
          otpPolicyType: Schema.optionalKey(Schema.String),
          otpPolicyAlgorithm: Schema.optionalKey(Schema.String),
          otpPolicyInitialCounter: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          otpPolicyDigits: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          otpPolicyLookAheadWindow: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          otpPolicyPeriod: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          otpPolicyCodeReusable: Schema.optionalKey(Schema.Boolean),
          otpSupportedApplications: Schema.optionalKey(Schema.Array(Schema.String)),
          localizationTexts: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.String)),
          ),
          webAuthnPolicyRpEntityName: Schema.optionalKey(Schema.String),
          webAuthnPolicySignatureAlgorithms: Schema.optionalKey(Schema.Array(Schema.String)),
          webAuthnPolicyRpId: Schema.optionalKey(Schema.String),
          webAuthnPolicyAttestationConveyancePreference: Schema.optionalKey(Schema.String),
          webAuthnPolicyAuthenticatorAttachment: Schema.optionalKey(Schema.String),
          webAuthnPolicyRequireResidentKey: Schema.optionalKey(Schema.String),
          webAuthnPolicyResidentKey: Schema.optionalKey(Schema.String),
          webAuthnPolicyUserVerificationRequirement: Schema.optionalKey(Schema.String),
          webAuthnPolicyCreateTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          webAuthnPolicyAvoidSameAuthenticatorRegister: Schema.optionalKey(Schema.Boolean),
          webAuthnPolicyAcceptableAaguids: Schema.optionalKey(Schema.Array(Schema.String)),
          webAuthnPolicyExtraOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
          webAuthnPolicyPasswordlessRpEntityName: Schema.optionalKey(Schema.String),
          webAuthnPolicyPasswordlessSignatureAlgorithms: Schema.optionalKey(
            Schema.Array(Schema.String),
          ),
          webAuthnPolicyPasswordlessRpId: Schema.optionalKey(Schema.String),
          webAuthnPolicyPasswordlessAttestationConveyancePreference: Schema.optionalKey(
            Schema.String,
          ),
          webAuthnPolicyPasswordlessAuthenticatorAttachment: Schema.optionalKey(Schema.String),
          webAuthnPolicyPasswordlessRequireResidentKey: Schema.optionalKey(Schema.String),
          webAuthnPolicyPasswordlessResidentKey: Schema.optionalKey(Schema.String),
          webAuthnPolicyPasswordlessUserVerificationRequirement: Schema.optionalKey(Schema.String),
          webAuthnPolicyPasswordlessCreateTimeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()),
          ),
          webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister: Schema.optionalKey(
            Schema.Boolean,
          ),
          webAuthnPolicyPasswordlessAcceptableAaguids: Schema.optionalKey(
            Schema.Array(Schema.String),
          ),
          webAuthnPolicyPasswordlessExtraOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
          webAuthnPolicyPasswordlessPasskeysEnabled: Schema.optionalKey(Schema.Boolean),
          webAuthnPolicyPasswordlessMediation: Schema.optionalKey(Schema.String),
          clientProfiles: Schema.optionalKey(ClientProfilesRepresentationSchema),
          clientPolicies: Schema.optionalKey(ClientPoliciesRepresentationSchema),
          users: Schema.optionalKey(Schema.Array(UserRepresentationSchema)),
          federatedUsers: Schema.optionalKey(Schema.Array(UserRepresentationSchema)),
          scopeMappings: Schema.optionalKey(Schema.Array(ScopeMappingRepresentationSchema)),
          clientScopeMappings: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(ScopeMappingRepresentationSchema)),
          ),
          clients: Schema.optionalKey(Schema.Array(ClientRepresentationSchema)),
          clientScopes: Schema.optionalKey(Schema.Array(ClientScopeRepresentationSchema)),
          defaultDefaultClientScopes: Schema.optionalKey(Schema.Array(Schema.String)),
          defaultOptionalClientScopes: Schema.optionalKey(Schema.Array(Schema.String)),
          browserSecurityHeaders: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          smtpServer: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          userFederationProviders: Schema.optionalKey(
            Schema.Array(UserFederationProviderRepresentationSchema),
          ),
          userFederationMappers: Schema.optionalKey(
            Schema.Array(UserFederationMapperRepresentationSchema),
          ),
          loginTheme: Schema.optionalKey(Schema.String),
          accountTheme: Schema.optionalKey(Schema.String),
          adminTheme: Schema.optionalKey(Schema.String),
          emailTheme: Schema.optionalKey(Schema.String),
          eventsEnabled: Schema.optionalKey(Schema.Boolean),
          eventsExpiration: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          eventsListeners: Schema.optionalKey(Schema.Array(Schema.String)),
          enabledEventTypes: Schema.optionalKey(Schema.Array(Schema.String)),
          adminEventsEnabled: Schema.optionalKey(Schema.Boolean),
          adminEventsDetailsEnabled: Schema.optionalKey(Schema.Boolean),
          identityProviders: Schema.optionalKey(Schema.Array(IdentityProviderRepresentationSchema)),
          identityProviderMappers: Schema.optionalKey(
            Schema.Array(IdentityProviderMapperRepresentationSchema),
          ),
          protocolMappers: Schema.optionalKey(Schema.Array(ProtocolMapperRepresentationSchema)),
          components: Schema.optionalKey(
            MultivaluedHashMapStringComponentExportRepresentationSchema,
          ),
          internationalizationEnabled: Schema.optionalKey(Schema.Boolean),
          supportedLocales: Schema.optionalKey(
            Schema.Array(Schema.String).check(Schema.isUnique()),
          ),
          defaultLocale: Schema.optionalKey(Schema.String),
          authenticationFlows: Schema.optionalKey(
            Schema.Array(AuthenticationFlowRepresentationSchema),
          ),
          authenticatorConfig: Schema.optionalKey(
            Schema.Array(AuthenticatorConfigRepresentationSchema),
          ),
          requiredActions: Schema.optionalKey(
            Schema.Array(RequiredActionProviderRepresentationSchema),
          ),
          browserFlow: Schema.optionalKey(Schema.String),
          registrationFlow: Schema.optionalKey(Schema.String),
          directGrantFlow: Schema.optionalKey(Schema.String),
          resetCredentialsFlow: Schema.optionalKey(Schema.String),
          clientAuthenticationFlow: Schema.optionalKey(Schema.String),
          dockerAuthenticationFlow: Schema.optionalKey(Schema.String),
          firstBrokerLoginFlow: Schema.optionalKey(Schema.String),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          keycloakVersion: Schema.optionalKey(Schema.String),
          userManagedAccessAllowed: Schema.optionalKey(Schema.Boolean),
          organizationsEnabled: Schema.optionalKey(Schema.Boolean),
          organizations: Schema.optionalKey(Schema.Array(OrganizationRepresentationSchema)),
          verifiableCredentialsEnabled: Schema.optionalKey(Schema.Boolean),
          adminPermissionsEnabled: Schema.optionalKey(Schema.Boolean),
          social: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
          updateProfileOnInitialSocialLogin: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          socialProviders: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({ jsonSchemaDeprecated: true }),
          ),
          applicationScopeMappings: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(ScopeMappingRepresentationSchema)).annotate({
              jsonSchemaDeprecated: true,
            }),
          ),
          applications: Schema.optionalKey(
            Schema.Array(ApplicationRepresentationSchema).annotate({ jsonSchemaDeprecated: true }),
          ),
          oauthClients: Schema.optionalKey(
            Schema.Array(OAuthClientRepresentationSchema).annotate({ jsonSchemaDeprecated: true }),
          ),
          clientTemplates: Schema.optionalKey(
            Schema.Array(ClientTemplateRepresentationSchema).annotate({
              jsonSchemaDeprecated: true,
            }),
          ),
          scimApiEnabled: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealm: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAdminEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          authClient: Schema.optionalKey(Schema.String),
          authIpAddress: Schema.optionalKey(Schema.String),
          authRealm: Schema.optionalKey(Schema.String),
          authUser: Schema.optionalKey(Schema.String),
          dateFrom: Schema.optionalKey(Schema.String),
          dateTo: Schema.optionalKey(Schema.String),
          direction: Schema.optionalKey(Schema.String),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          operationTypes: Schema.optionalKey(Schema.Array(Schema.String)),
          resourcePath: Schema.optionalKey(Schema.String),
          resourceTypes: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AdminEventRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAdminEvents: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAttackDetectionBruteForceUsers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAttackDetectionBruteForceUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, userId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAttackDetectionBruteForceUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, userId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationAuthenticatorProviders: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Record(Schema.String, Schema.Unknown))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationClientAuthenticatorProviders: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Record(Schema.String, Schema.Unknown))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.optionalKey(Schema.String),
          alias: Schema.optionalKey(Schema.String),
          config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationConfigDescriptionProviderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, providerId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorConfigInfoRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationConfigId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AuthenticatorConfigRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmAuthenticationConfigId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          alias: Schema.optionalKey(Schema.String),
          config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAuthenticationConfigId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationExecutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          authenticatorConfig: Schema.optionalKey(Schema.String),
          authenticator: Schema.optionalKey(Schema.String),
          authenticatorFlow: Schema.optionalKey(Schema.Boolean),
          requirement: Schema.optionalKey(Schema.String),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          autheticatorFlow: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          id: Schema.optionalKey(Schema.String),
          flowId: Schema.optionalKey(Schema.String),
          parentFlow: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationExecutionsExecutionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticationExecutionRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAuthenticationExecutionsExecutionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationExecutionsExecutionIdConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          executionId: Schema.String,
          id: Schema.optionalKey(Schema.String),
          alias: Schema.optionalKey(Schema.String),
          config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationExecutionsExecutionIdConfigId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, executionId: Schema.String, id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorConfigRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationExecutionsExecutionIdLowerPriority: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationExecutionsExecutionIdRaisePriority: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationFlows: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AuthenticationFlowRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationFlows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.optionalKey(Schema.String),
          alias: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          providerId: Schema.optionalKey(Schema.String),
          topLevel: Schema.optionalKey(Schema.Boolean),
          builtIn: Schema.optionalKey(Schema.Boolean),
          authenticationExecutions: Schema.optionalKey(
            Schema.Array(AuthenticationExecutionExportRepresentationSchema),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationFlowsFlowAliasCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          flowAlias: Schema.String,
          body: Schema.Record(Schema.String, Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationFlowsFlowAliasExecutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, flowAlias: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Array(AuthenticationExecutionInfoRepresentationSchema)),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmAuthenticationFlowsFlowAliasExecutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          flowAlias: Schema.String,
          id: Schema.optionalKey(Schema.String),
          requirement: Schema.optionalKey(Schema.String),
          displayName: Schema.optionalKey(Schema.String),
          alias: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          requirementChoices: Schema.optionalKey(Schema.Array(Schema.String)),
          configurable: Schema.optionalKey(Schema.Boolean),
          authenticationFlow: Schema.optionalKey(Schema.Boolean),
          providerId: Schema.optionalKey(Schema.String),
          authenticationConfig: Schema.optionalKey(Schema.String),
          flowId: Schema.optionalKey(Schema.String),
          level: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          index: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsExecution: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          flowAlias: Schema.String,
          body: Schema.Record(Schema.String, Schema.Unknown),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationFlowsFlowAliasExecutionsFlow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          flowAlias: Schema.String,
          body: Schema.Record(Schema.String, Schema.Unknown),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationFlowsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AuthenticationFlowRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmAuthenticationFlowsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          alias: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          providerId: Schema.optionalKey(Schema.String),
          topLevel: Schema.optionalKey(Schema.Boolean),
          builtIn: Schema.optionalKey(Schema.Boolean),
          authenticationExecutions: Schema.optionalKey(
            Schema.Array(AuthenticationExecutionExportRepresentationSchema),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAuthenticationFlowsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationFormActionProviders: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Record(Schema.String, Schema.Unknown))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationFormProviders: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Record(Schema.String, Schema.Unknown))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationPerClientConfigDescription: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Array(ConfigPropertyRepresentationSchema)),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationRegisterRequiredAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, body: Schema.Record(Schema.String, Schema.String) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationRequiredActions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(RequiredActionProviderRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationRequiredActionsAlias: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })))
    .output(Schema.toStandardSchemaV1(RequiredActionProviderRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmAuthenticationRequiredActionsAlias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          alias: Schema.String,
          name: Schema.optionalKey(Schema.String),
          providerId: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
          defaultAction: Schema.optionalKey(Schema.Boolean),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAuthenticationRequiredActionsAlias: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationRequiredActionsAliasConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })))
    .output(Schema.toStandardSchemaV1(RequiredActionConfigRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmAuthenticationRequiredActionsAliasConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          alias: Schema.String,
          config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmAuthenticationRequiredActionsAliasConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationRequiredActionsAliasConfigDescription: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })))
    .output(Schema.toStandardSchemaV1(RequiredActionConfigInfoRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationRequiredActionsAliasLowerPriority: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmAuthenticationRequiredActionsAliasRaisePriority: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmAuthenticationUnregisteredRequiredActions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Record(Schema.String, Schema.String))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientDescriptionConverter: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, body: Schema.String })))
    .output(Schema.toStandardSchemaV1(ClientRepresentationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientPoliciesPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'include-global-policies': Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientPoliciesRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientPoliciesPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          policies: Schema.optionalKey(Schema.Array(ClientPolicyRepresentationSchema)),
          globalPolicies: Schema.optionalKey(Schema.Array(ClientPolicyRepresentationSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientPoliciesProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'include-global-profiles': Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientProfilesRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientPoliciesProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          profiles: Schema.optionalKey(Schema.Array(ClientProfileRepresentationSchema)),
          globalProfiles: Schema.optionalKey(Schema.Array(ClientProfileRepresentationSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientRegistrationPolicyProviders: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ComponentTypeRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ClientScopeRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientScopes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          protocol: Schema.optionalKey(Schema.String),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          protocolMappers: Schema.optionalKey(Schema.Array(ProtocolMapperRepresentationSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientScopesClientScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          protocol: Schema.optionalKey(Schema.String),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          protocolMappers: Schema.optionalKey(Schema.Array(ProtocolMapperRepresentationSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientScopesClientScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersAddModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          body: Schema.Array(ProtocolMapperRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          protocol: Schema.optionalKey(Schema.String),
          protocolMapper: Schema.optionalKey(Schema.String),
          consentRequired: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          consentText: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
          config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          id: Schema.String,
          name: Schema.optionalKey(Schema.String),
          protocol: Schema.optionalKey(Schema.String),
          protocolMapper: Schema.optionalKey(Schema.String),
          consentRequired: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          consentText: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
          config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientScopesClientScopeIdProtocolMappersModelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdProtocolMappersProtocolProtocol: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          protocol: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MappingsRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          client: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          client: Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          client: Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientAvailable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          client: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsClientsClientComposite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          client: Schema.String,
          briefRepresentation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmAvailable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientScopesClientScopeIdScopeMappingsRealmComposite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          briefRepresentation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientSessionStats: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Record(Schema.String, Schema.String))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ClientScopeRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          protocol: Schema.optionalKey(Schema.String),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          protocolMappers: Schema.optionalKey(Schema.Array(ProtocolMapperRepresentationSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientTemplatesClientScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          protocol: Schema.optionalKey(Schema.String),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          protocolMappers: Schema.optionalKey(Schema.Array(ProtocolMapperRepresentationSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientTemplatesClientScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersAddModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          body: Schema.Array(ProtocolMapperRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          protocol: Schema.optionalKey(Schema.String),
          protocolMapper: Schema.optionalKey(Schema.String),
          consentRequired: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          consentText: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
          config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          id: Schema.String,
          name: Schema.optionalKey(Schema.String),
          protocol: Schema.optionalKey(Schema.String),
          protocolMapper: Schema.optionalKey(Schema.String),
          consentRequired: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          consentText: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
          config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersModelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdProtocolMappersProtocolProtocol: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          protocol: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MappingsRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          client: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          client: Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          client: Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientAvailable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          client: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsClientsClientComposite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          client: Schema.String,
          briefRepresentation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmAvailable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-scope-id': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTemplatesClientScopeIdScopeMappingsRealmComposite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-scope-id': Schema.String,
          briefRepresentation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientTypes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(ClientTypesRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-types': Schema.optionalKey(Schema.Array(ClientTypeRepresentationSchema)),
          'global-client-types': Schema.optionalKey(Schema.Array(ClientTypeRepresentationSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          clientId: Schema.optionalKey(Schema.String),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          q: Schema.optionalKey(Schema.String),
          search: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          viewableOnly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ClientRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.optionalKey(Schema.String),
          clientId: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          rootUrl: Schema.optionalKey(Schema.String),
          adminUrl: Schema.optionalKey(Schema.String),
          baseUrl: Schema.optionalKey(Schema.String),
          surrogateAuthRequired: Schema.optionalKey(Schema.Boolean),
          enabled: Schema.optionalKey(Schema.Boolean),
          alwaysDisplayInConsole: Schema.optionalKey(Schema.Boolean),
          clientAuthenticatorType: Schema.optionalKey(Schema.String),
          secret: Schema.optionalKey(Schema.String),
          registrationAccessToken: Schema.optionalKey(Schema.String),
          defaultRoles: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaDeprecated: true }),
          ),
          redirectUris: Schema.optionalKey(Schema.Array(Schema.String)),
          webOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
          notBefore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          bearerOnly: Schema.optionalKey(Schema.Boolean),
          consentRequired: Schema.optionalKey(Schema.Boolean),
          standardFlowEnabled: Schema.optionalKey(Schema.Boolean),
          implicitFlowEnabled: Schema.optionalKey(Schema.Boolean),
          directAccessGrantsEnabled: Schema.optionalKey(Schema.Boolean),
          serviceAccountsEnabled: Schema.optionalKey(Schema.Boolean),
          authorizationServicesEnabled: Schema.optionalKey(Schema.Boolean),
          directGrantsOnly: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          publicClient: Schema.optionalKey(Schema.Boolean),
          frontchannelLogout: Schema.optionalKey(Schema.Boolean),
          protocol: Schema.optionalKey(Schema.String),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          authenticationFlowBindingOverrides: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String),
          ),
          fullScopeAllowed: Schema.optionalKey(Schema.Boolean),
          nodeReRegistrationTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          registeredNodes: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
          ),
          protocolMappers: Schema.optionalKey(Schema.Array(ProtocolMapperRepresentationSchema)),
          clientTemplate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaDeprecated: true }),
          ),
          useTemplateConfig: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          useTemplateScope: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          useTemplateMappers: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          defaultClientScopes: Schema.optionalKey(Schema.Array(Schema.String)),
          optionalClientScopes: Schema.optionalKey(Schema.Array(Schema.String)),
          authorizationSettings: Schema.optionalKey(ResourceServerRepresentationSchema),
          access: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
          origin: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsInitialAccess: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ClientInitialAccessPresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsInitialAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          expiration: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          webOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientInitialAccessCreatePresentationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsInitialAccessId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          id: Schema.optionalKey(Schema.String),
          clientId: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          rootUrl: Schema.optionalKey(Schema.String),
          adminUrl: Schema.optionalKey(Schema.String),
          baseUrl: Schema.optionalKey(Schema.String),
          surrogateAuthRequired: Schema.optionalKey(Schema.Boolean),
          enabled: Schema.optionalKey(Schema.Boolean),
          alwaysDisplayInConsole: Schema.optionalKey(Schema.Boolean),
          clientAuthenticatorType: Schema.optionalKey(Schema.String),
          secret: Schema.optionalKey(Schema.String),
          registrationAccessToken: Schema.optionalKey(Schema.String),
          defaultRoles: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaDeprecated: true }),
          ),
          redirectUris: Schema.optionalKey(Schema.Array(Schema.String)),
          webOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
          notBefore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          bearerOnly: Schema.optionalKey(Schema.Boolean),
          consentRequired: Schema.optionalKey(Schema.Boolean),
          standardFlowEnabled: Schema.optionalKey(Schema.Boolean),
          implicitFlowEnabled: Schema.optionalKey(Schema.Boolean),
          directAccessGrantsEnabled: Schema.optionalKey(Schema.Boolean),
          serviceAccountsEnabled: Schema.optionalKey(Schema.Boolean),
          authorizationServicesEnabled: Schema.optionalKey(Schema.Boolean),
          directGrantsOnly: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          publicClient: Schema.optionalKey(Schema.Boolean),
          frontchannelLogout: Schema.optionalKey(Schema.Boolean),
          protocol: Schema.optionalKey(Schema.String),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          authenticationFlowBindingOverrides: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String),
          ),
          fullScopeAllowed: Schema.optionalKey(Schema.Boolean),
          nodeReRegistrationTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          registeredNodes: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
          ),
          protocolMappers: Schema.optionalKey(Schema.Array(ProtocolMapperRepresentationSchema)),
          clientTemplate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaDeprecated: true }),
          ),
          useTemplateConfig: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          useTemplateScope: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          useTemplateMappers: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          defaultClientScopes: Schema.optionalKey(Schema.Array(Schema.String)),
          optionalClientScopes: Schema.optionalKey(Schema.Array(Schema.String)),
          authorizationSettings: Schema.optionalKey(ResourceServerRepresentationSchema),
          access: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
          origin: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceServerRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidAuthzResourceServer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          id: Schema.optionalKey(Schema.String),
          clientId: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          allowRemoteResourceManagement: Schema.optionalKey(Schema.Boolean),
          policyEnforcementMode: Schema.optionalKey(PolicyEnforcementModeSchema),
          resources: Schema.optionalKey(Schema.Array(ResourceRepresentationSchema)),
          policies: Schema.optionalKey(Schema.Array(PolicyRepresentationSchema)),
          scopes: Schema.optionalKey(Schema.Array(ScopeRepresentationSchema)),
          decisionStrategy: Schema.optionalKey(DecisionStrategySchema),
          authorizationSchema: Schema.optionalKey(AuthorizationSchemaSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          id: Schema.optionalKey(Schema.String),
          clientId: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          allowRemoteResourceManagement: Schema.optionalKey(Schema.Boolean),
          policyEnforcementMode: Schema.optionalKey(PolicyEnforcementModeSchema),
          resources: Schema.optionalKey(Schema.Array(ResourceRepresentationSchema)),
          policies: Schema.optionalKey(Schema.Array(PolicyRepresentationSchema)),
          scopes: Schema.optionalKey(Schema.Array(ScopeRepresentationSchema)),
          decisionStrategy: Schema.optionalKey(DecisionStrategySchema),
          authorizationSchema: Schema.optionalKey(AuthorizationSchemaSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermission: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          fields: Schema.optionalKey(Schema.String),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          permission: Schema.optionalKey(Schema.Boolean),
          policyId: Schema.optionalKey(Schema.String),
          resource: Schema.optionalKey(Schema.String),
          resourceType: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AbstractPolicyRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermission: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, body: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionEvaluate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          context: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.String)),
          ),
          resources: Schema.optionalKey(Schema.Array(ResourceRepresentationSchema)),
          resourceType: Schema.optionalKey(Schema.String),
          clientId: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
          roleIds: Schema.optionalKey(Schema.Array(Schema.String)),
          entitlements: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicyEvaluationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PolicyProviderRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPermissionSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          fields: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AbstractPolicyRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          fields: Schema.optionalKey(Schema.String),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          permission: Schema.optionalKey(Schema.Boolean),
          policyId: Schema.optionalKey(Schema.String),
          resource: Schema.optionalKey(Schema.String),
          resourceType: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AbstractPolicyRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, body: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyEvaluate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          context: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.String)),
          ),
          resources: Schema.optionalKey(Schema.Array(ResourceRepresentationSchema)),
          resourceType: Schema.optionalKey(Schema.String),
          clientId: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
          roleIds: Schema.optionalKey(Schema.Array(Schema.String)),
          entitlements: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicyEvaluationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicyProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PolicyProviderRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerPolicySearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          fields: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AbstractPolicyRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          _id: Schema.optionalKey(Schema.String),
          deep: Schema.optionalKey(Schema.Boolean),
          exactName: Schema.optionalKey(Schema.Boolean),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          matchingUri: Schema.optionalKey(Schema.Boolean),
          max: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          uri: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ResourceRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          _id: Schema.optionalKey(Schema.String),
          deep: Schema.optionalKey(Schema.Boolean),
          exactName: Schema.optionalKey(Schema.Boolean),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          matchingUri: Schema.optionalKey(Schema.Boolean),
          max: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          uri: Schema.optionalKey(Schema.String),
          uris: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          scopes: Schema.optionalKey(
            Schema.Array(ScopeRepresentationSchema).check(Schema.isUnique()),
          ),
          icon_uri: Schema.optionalKey(Schema.String),
          ownerManagedAccess: Schema.optionalKey(Schema.Boolean),
          displayName: Schema.optionalKey(Schema.String),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
          scopesUma: Schema.optionalKey(
            Schema.Array(ScopeRepresentationSchema).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceRepresentationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          _id: Schema.optionalKey(Schema.String),
          deep: Schema.optionalKey(Schema.Boolean),
          exactName: Schema.optionalKey(Schema.Boolean),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          matchingUri: Schema.optionalKey(Schema.Boolean),
          max: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          uri: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          _id: Schema.optionalKey(Schema.String),
          deep: Schema.optionalKey(Schema.Boolean),
          exactName: Schema.optionalKey(Schema.Boolean),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          matchingUri: Schema.optionalKey(Schema.Boolean),
          max: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          uri: Schema.optionalKey(Schema.String),
          'resource-id': Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          _id: Schema.optionalKey(Schema.String),
          deep: Schema.optionalKey(Schema.Boolean),
          exactName: Schema.optionalKey(Schema.Boolean),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          matchingUri: Schema.optionalKey(Schema.Boolean),
          max: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          uri: Schema.optionalKey(Schema.String),
          'resource-id': Schema.String,
          uris: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          scopes: Schema.optionalKey(
            Schema.Array(ScopeRepresentationSchema).check(Schema.isUnique()),
          ),
          icon_uri: Schema.optionalKey(Schema.String),
          ownerManagedAccess: Schema.optionalKey(Schema.Boolean),
          displayName: Schema.optionalKey(Schema.String),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
          scopesUma: Schema.optionalKey(
            Schema.Array(ScopeRepresentationSchema).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          _id: Schema.optionalKey(Schema.String),
          deep: Schema.optionalKey(Schema.Boolean),
          exactName: Schema.optionalKey(Schema.Boolean),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          matchingUri: Schema.optionalKey(Schema.Boolean),
          max: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          uri: Schema.optionalKey(Schema.String),
          'resource-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          _id: Schema.optionalKey(Schema.String),
          deep: Schema.optionalKey(Schema.Boolean),
          exactName: Schema.optionalKey(Schema.Boolean),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          matchingUri: Schema.optionalKey(Schema.Boolean),
          max: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          uri: Schema.optionalKey(Schema.String),
          'resource-id': Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          _id: Schema.optionalKey(Schema.String),
          deep: Schema.optionalKey(Schema.Boolean),
          exactName: Schema.optionalKey(Schema.Boolean),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          matchingUri: Schema.optionalKey(Schema.Boolean),
          max: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          uri: Schema.optionalKey(Schema.String),
          'resource-id': Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PolicyRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerResourceResourceIdScopes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          _id: Schema.optionalKey(Schema.String),
          deep: Schema.optionalKey(Schema.Boolean),
          exactName: Schema.optionalKey(Schema.Boolean),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          matchingUri: Schema.optionalKey(Schema.Boolean),
          max: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          uri: Schema.optionalKey(Schema.String),
          'resource-id': Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScopeRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScope: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.String),
          scopeId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScopeRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidAuthzResourceServerScope: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          iconUri: Schema.optionalKey(Schema.String),
          policies: Schema.optionalKey(Schema.Array(PolicyRepresentationSchema)),
          resources: Schema.optionalKey(Schema.Array(ResourceRepresentationSchema)),
          displayName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScopeRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'scope-id': Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'scope-id': Schema.String,
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          iconUri: Schema.optionalKey(Schema.String),
          policies: Schema.optionalKey(Schema.Array(PolicyRepresentationSchema)),
          resources: Schema.optionalKey(Schema.Array(ResourceRepresentationSchema)),
          displayName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'scope-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'scope-id': Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PolicyRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerScopeScopeIdResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'scope-id': Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ResourceRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidAuthzResourceServerSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceServerRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidCertificatesAttr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, attr: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CertificateRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidCertificatesAttrDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          attr: Schema.String,
          realmCertificate: Schema.optionalKey(Schema.Boolean),
          storePassword: Schema.optionalKey(Schema.String),
          keyPassword: Schema.optionalKey(Schema.String),
          keyAlias: Schema.optionalKey(Schema.String),
          realmAlias: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.String),
          keySize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          validity: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, attr: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CertificateRepresentationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidCertificatesAttrGenerateAndDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          attr: Schema.String,
          realmCertificate: Schema.optionalKey(Schema.Boolean),
          storePassword: Schema.optionalKey(Schema.String),
          keyPassword: Schema.optionalKey(Schema.String),
          keyAlias: Schema.optionalKey(Schema.String),
          realmAlias: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.String),
          keySize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          validity: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidCertificatesAttrUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, attr: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CertificateRepresentationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidCertificatesAttrUploadCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, attr: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CertificateRepresentationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidClientSecret: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CredentialRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidClientSecret: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CredentialRepresentationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidClientSecretRotated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CredentialRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidClientSecretRotated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidDefaultClientScopes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ClientScopeRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          clientScopeId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidDefaultClientScopesClientScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          clientScopeId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleAccessToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          audience: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccessTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleIdToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          audience: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IDTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleSamlResponse: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          audience: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SamlExampleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesGenerateExampleUserinfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          scope: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesProtocolMappers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          scope: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperEvaluationRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdGranted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          roleContainerId: Schema.String,
          scope: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidEvaluateScopesScopeMappingsRoleContainerIdNotGranted:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            realm: Schema.String,
            'client-uuid': Schema.String,
            roleContainerId: Schema.String,
            scope: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAdminRealmsRealmClientsClientUuidInstallationProvidersProviderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          providerId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidManagementPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidManagementPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          enabled: Schema.optionalKey(Schema.Boolean),
          resource: Schema.optionalKey(Schema.String),
          scopePermissions: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidNodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          body: Schema.Record(Schema.String, Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidNodesNode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, node: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidOfflineSessionCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(
          Schema.String,
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidOfflineSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSessionRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidOptionalClientScopes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ClientScopeRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          clientScopeId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidOptionalClientScopesClientScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          clientScopeId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidProtocolMappersAddModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          body: Schema.Array(ProtocolMapperRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidProtocolMappersModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidProtocolMappersModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          protocol: Schema.optionalKey(Schema.String),
          protocolMapper: Schema.optionalKey(Schema.String),
          consentRequired: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          consentText: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
          config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidProtocolMappersModelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidProtocolMappersModelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          id: Schema.String,
          name: Schema.optionalKey(Schema.String),
          protocol: Schema.optionalKey(Schema.String),
          protocolMapper: Schema.optionalKey(Schema.String),
          consentRequired: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          consentText: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
          config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidProtocolMappersModelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String, id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidProtocolMappersProtocolProtocol: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          protocol: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidPushRevocation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalRequestResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidRegistrationAccessToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientRepresentationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          briefRepresentation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          search: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          scopeParamRequired: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          composite: Schema.optionalKey(Schema.Boolean),
          composites: Schema.optionalKey(CompositesSchema),
          clientRole: Schema.optionalKey(Schema.Boolean),
          containerId: Schema.optionalKey(Schema.String),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'role-name': Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidRolesRoleName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'role-name': Schema.String,
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          scopeParamRequired: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          composite: Schema.optionalKey(Schema.Boolean),
          composites: Schema.optionalKey(CompositesSchema),
          clientRole: Schema.optionalKey(Schema.Boolean),
          containerId: Schema.optionalKey(Schema.String),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidRolesRoleName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'role-name': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameComposites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'role-name': Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidRolesRoleNameComposites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'role-name': Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidRolesRoleNameComposites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'role-name': Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesClientsTargetClientUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'role-name': Schema.String,
          targetClientUuid: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameCompositesRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'role-name': Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'role-name': Schema.String,
          briefRepresentation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'role-name': Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmClientsClientUuidRolesRoleNameManagementPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'role-name': Schema.String,
          enabled: Schema.optionalKey(Schema.Boolean),
          resource: Schema.optionalKey(Schema.String),
          scopePermissions: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidRolesRoleNameUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          'role-name': Schema.String,
          briefRepresentation: Schema.optionalKey(Schema.Boolean),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MappingsRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          client: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidScopeMappingsClientsClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          client: Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidScopeMappingsClientsClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          client: Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientAvailable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          client: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappingsClientsClientComposite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          client: Schema.String,
          briefRepresentation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappingsRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmClientsClientUuidScopeMappingsRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmClientsClientUuidScopeMappingsRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappingsRealmAvailable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidScopeMappingsRealmComposite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          briefRepresentation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidServiceAccountUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidSessionCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(
          Schema.String,
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidTestNodesAvailable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'client-uuid': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalRequestResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmClientsClientUuidUserSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'client-uuid': Schema.String,
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSessionRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmComponents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          name: Schema.optionalKey(Schema.String),
          parent: Schema.optionalKey(Schema.String),
          providerId: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ComponentRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmComponents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          providerId: Schema.optionalKey(Schema.String),
          providerType: Schema.optionalKey(Schema.String),
          parentId: Schema.optionalKey(Schema.String),
          subType: Schema.optionalKey(Schema.String),
          config: Schema.optionalKey(MultivaluedHashMapStringStringSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmComponentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ComponentRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmComponentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          name: Schema.optionalKey(Schema.String),
          providerId: Schema.optionalKey(Schema.String),
          providerType: Schema.optionalKey(Schema.String),
          parentId: Schema.optionalKey(Schema.String),
          subType: Schema.optionalKey(Schema.String),
          config: Schema.optionalKey(MultivaluedHashMapStringStringSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmComponentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmComponentsIdSubComponentTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ComponentTypeRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmCredentialRegistrators: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmDefaultDefaultClientScopes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ClientScopeRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmDefaultDefaultClientScopesClientScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, clientScopeId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmDefaultDefaultClientScopesClientScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, clientScopeId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmDefaultGroups: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmDefaultGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, groupId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmDefaultGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, groupId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmDefaultOptionalClientScopes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ClientScopeRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmDefaultOptionalClientScopesClientScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, clientScopeId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmDefaultOptionalClientScopesClientScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, clientScopeId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          client: Schema.optionalKey(Schema.String),
          dateFrom: Schema.optionalKey(Schema.String),
          dateTo: Schema.optionalKey(Schema.String),
          direction: Schema.optionalKey(Schema.String),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ipAddress: Schema.optionalKey(Schema.String),
          max: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          type: Schema.optionalKey(Schema.Array(Schema.String)),
          user: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EventRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmEvents: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmEventsConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(RealmEventsConfigRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmEventsConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          eventsEnabled: Schema.optionalKey(Schema.Boolean),
          eventsExpiration: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          eventsListeners: Schema.optionalKey(Schema.Array(Schema.String)),
          enabledEventTypes: Schema.optionalKey(Schema.Array(Schema.String)),
          adminEventsEnabled: Schema.optionalKey(Schema.Boolean),
          adminEventsDetailsEnabled: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupByPathPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, path: Schema.String.check(Schema.isPattern(/.*/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          briefRepresentation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          exact: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          populateHierarchy: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          q: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          subGroupsCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          parentId: Schema.optionalKey(Schema.String),
          subGroupCount: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          subGroups: Schema.optionalKey(Schema.Array(GroupRepresentationSchema)),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
          realmRoles: Schema.optionalKey(Schema.Array(Schema.String)),
          clientRoles: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(Schema.String)),
          ),
          access: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          search: Schema.optionalKey(Schema.String),
          top: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(
          Schema.String,
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'group-id': Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'group-id': Schema.String,
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          parentId: Schema.optionalKey(Schema.String),
          subGroupCount: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          subGroups: Schema.optionalKey(Schema.Array(GroupRepresentationSchema)),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
          realmRoles: Schema.optionalKey(Schema.Array(Schema.String)),
          clientRoles: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(Schema.String)),
          ),
          access: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'group-id': Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdChildren: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'group-id': Schema.String,
          briefRepresentation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          exact: Schema.optionalKey(Schema.Boolean),
          first: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          max: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          search: Schema.optionalKey(Schema.String),
          subGroupsCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmGroupsGroupIdChildren: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'group-id': Schema.String,
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          parentId: Schema.optionalKey(Schema.String),
          subGroupCount: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          subGroups: Schema.optionalKey(Schema.Array(GroupRepresentationSchema)),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
          realmRoles: Schema.optionalKey(Schema.Array(Schema.String)),
          clientRoles: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(Schema.String)),
          ),
          access: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdManagementPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'group-id': Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmGroupsGroupIdManagementPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'group-id': Schema.String,
          enabled: Schema.optionalKey(Schema.Boolean),
          resource: Schema.optionalKey(Schema.String),
          scopePermissions: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'group-id': Schema.String,
          briefRepresentation: Schema.optionalKey(Schema.Boolean),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappings: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'group-id': Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(MappingsRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'group-id': Schema.String,
          'client-id': Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'group-id': Schema.String,
          'client-id': Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'group-id': Schema.String,
          'client-id': Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdAvailable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'group-id': Schema.String,
          'client-id': Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsClientsClientIdComposite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'group-id': Schema.String,
          'client-id': Schema.String,
          briefRepresentation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'group-id': Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmGroupsGroupIdRoleMappingsRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'group-id': Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmGroupsGroupIdRoleMappingsRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'group-id': Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmAvailable: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'group-id': Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmGroupsGroupIdRoleMappingsRealmComposite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'group-id': Schema.String,
          briefRepresentation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmIdentityProviderImportConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, body: Schema.Record(Schema.String, Schema.Unknown) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          briefRepresentation: Schema.optionalKey(Schema.Boolean),
          capability: Schema.optionalKey(Schema.String),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          realmOnly: Schema.optionalKey(Schema.Boolean),
          search: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IdentityProviderRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmIdentityProviderInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          alias: Schema.optionalKey(Schema.String),
          displayName: Schema.optionalKey(Schema.String),
          internalId: Schema.optionalKey(Schema.String),
          providerId: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
          updateProfileFirstLoginMode: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaDeprecated: true }),
          ),
          trustEmail: Schema.optionalKey(Schema.Boolean),
          storeToken: Schema.optionalKey(Schema.Boolean),
          addReadTokenRoleOnCreate: Schema.optionalKey(Schema.Boolean),
          authenticateByDefault: Schema.optionalKey(Schema.Boolean),
          linkOnly: Schema.optionalKey(Schema.Boolean),
          hideOnLogin: Schema.optionalKey(Schema.Boolean),
          firstBrokerLoginFlowAlias: Schema.optionalKey(Schema.String),
          postBrokerLoginFlowAlias: Schema.optionalKey(Schema.String),
          organizationLinks: Schema.optionalKey(
            Schema.Array(OrganizationIdentityProviderLinkRepresentationSchema),
          ),
          config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          types: Schema.optionalKey(Schema.Array(Schema.String)),
          updateProfileFirstLogin: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          organizationId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaDeprecated: true, writeOnly: true }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAlias: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })))
    .output(Schema.toStandardSchemaV1(IdentityProviderRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmIdentityProviderInstancesAlias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          alias: Schema.String,
          displayName: Schema.optionalKey(Schema.String),
          internalId: Schema.optionalKey(Schema.String),
          providerId: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
          updateProfileFirstLoginMode: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaDeprecated: true }),
          ),
          trustEmail: Schema.optionalKey(Schema.Boolean),
          storeToken: Schema.optionalKey(Schema.Boolean),
          addReadTokenRoleOnCreate: Schema.optionalKey(Schema.Boolean),
          authenticateByDefault: Schema.optionalKey(Schema.Boolean),
          linkOnly: Schema.optionalKey(Schema.Boolean),
          hideOnLogin: Schema.optionalKey(Schema.Boolean),
          firstBrokerLoginFlowAlias: Schema.optionalKey(Schema.String),
          postBrokerLoginFlowAlias: Schema.optionalKey(Schema.String),
          organizationLinks: Schema.optionalKey(
            Schema.Array(OrganizationIdentityProviderLinkRepresentationSchema),
          ),
          config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          types: Schema.optionalKey(Schema.Array(Schema.String)),
          updateProfileFirstLogin: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          organizationId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaDeprecated: true, writeOnly: true }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmIdentityProviderInstancesAlias: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAliasExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          alias: Schema.String,
          format: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })))
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmIdentityProviderInstancesAliasManagementPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          alias: Schema.String,
          enabled: Schema.optionalKey(Schema.Boolean),
          resource: Schema.optionalKey(Schema.String),
          scopePermissions: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAliasMapperTypes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAliasMappers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(IdentityProviderMapperRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmIdentityProviderInstancesAliasMappers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          alias: Schema.String,
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          identityProviderAlias: Schema.optionalKey(Schema.String),
          identityProviderMapper: Schema.optionalKey(Schema.String),
          config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAliasMappersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, alias: Schema.String, id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdentityProviderMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmIdentityProviderInstancesAliasMappersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          alias: Schema.String,
          id: Schema.String,
          name: Schema.optionalKey(Schema.String),
          identityProviderAlias: Schema.optionalKey(Schema.String),
          identityProviderMapper: Schema.optionalKey(Schema.String),
          config: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmIdentityProviderInstancesAliasMappersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, alias: Schema.String, id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderInstancesAliasReloadKeys: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmIdentityProviderProvidersProviderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, provider_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmIdentityProviderUploadCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(CertificateRepresentationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmKeys: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(KeysMetadataRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmLocalization: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmLocalizationLocale: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          locale: Schema.String,
          useRealmDefaultLocaleFallback: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmLocalizationLocale: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          locale: Schema.String,
          body: Schema.Record(Schema.String, Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmLocalizationLocale: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, locale: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmLocalizationLocaleKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, key: Schema.String, locale: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmLocalizationLocaleKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, key: Schema.String, locale: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmLocalizationLocaleKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, key: Schema.String, locale: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmLogoutAll: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(GlobalRequestResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          briefRepresentation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          exact: Schema.optionalKey(Schema.Boolean),
          first: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          identityProvider: Schema.optionalKey(Schema.String),
          max: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          q: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OrganizationRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          alias: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
          description: Schema.optionalKey(Schema.String),
          redirectUrl: Schema.optionalKey(Schema.String),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
          domains: Schema.optionalKey(
            Schema.Array(OrganizationDomainRepresentationSchema).check(Schema.isUnique()),
          ),
          members: Schema.optionalKey(Schema.Array(MemberRepresentationSchema)),
          identityProviders: Schema.optionalKey(Schema.Array(IdentityProviderRepresentationSchema)),
          groups: Schema.optionalKey(Schema.Array(GroupRepresentationSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          exact: Schema.optionalKey(Schema.Boolean),
          identityProvider: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsMembersMemberIdOrganizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'member-id': Schema.String,
          briefRepresentation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OrganizationRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'org-id': Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(OrganizationRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmOrganizationsOrgId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          alias: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
          description: Schema.optionalKey(Schema.String),
          redirectUrl: Schema.optionalKey(Schema.String),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
          domains: Schema.optionalKey(
            Schema.Array(OrganizationDomainRepresentationSchema).check(Schema.isUnique()),
          ),
          members: Schema.optionalKey(Schema.Array(MemberRepresentationSchema)),
          identityProviders: Schema.optionalKey(Schema.Array(IdentityProviderRepresentationSchema)),
          groups: Schema.optionalKey(Schema.Array(GroupRepresentationSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'org-id': Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          briefRepresentation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          exact: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          populateHierarchy: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          q: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          subGroupsCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          parentId: Schema.optionalKey(Schema.String),
          subGroupCount: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          subGroups: Schema.optionalKey(Schema.Array(GroupRepresentationSchema)),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
          realmRoles: Schema.optionalKey(Schema.Array(Schema.String)),
          clientRoles: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(Schema.String)),
          ),
          access: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupByPathPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          path: Schema.String.check(Schema.isPattern(/.*/)),
          briefRepresentation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          subGroupsCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'group-id': Schema.String,
          subGroupsCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmOrganizationsOrgIdGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'group-id': Schema.String,
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          parentId: Schema.optionalKey(Schema.String),
          subGroupCount: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          subGroups: Schema.optionalKey(Schema.Array(GroupRepresentationSchema)),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
          realmRoles: Schema.optionalKey(Schema.Array(Schema.String)),
          clientRoles: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(Schema.String)),
          ),
          access: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildren: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'group-id': Schema.String,
          exact: Schema.optionalKey(Schema.Boolean),
          first: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          max: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          search: Schema.optionalKey(Schema.String),
          subGroupsCount: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdChildren: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'group-id': Schema.String,
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          parentId: Schema.optionalKey(Schema.String),
          subGroupCount: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          subGroups: Schema.optionalKey(Schema.Array(GroupRepresentationSchema)),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
          realmRoles: Schema.optionalKey(Schema.Array(Schema.String)),
          clientRoles: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(Schema.String)),
          ),
          access: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'group-id': Schema.String,
          briefRepresentation: Schema.optionalKey(Schema.Boolean),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MemberRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'group-id': Schema.String,
          userId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdMembersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'group-id': Schema.String,
          userId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MappingsRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'group-id': Schema.String,
          'client-id': Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'group-id': Schema.String,
          'client-id': Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'group-id': Schema.String,
          'client-id': Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdAvailable:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            realm: Schema.String,
            'org-id': Schema.String,
            'group-id': Schema.String,
            'client-id': Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsClientsClientIdComposite:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            realm: Schema.String,
            'org-id': Schema.String,
            'group-id': Schema.String,
            'client-id': Schema.String,
            briefRepresentation: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(true)),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'group-id': Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'group-id': Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmAvailable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, 'group-id': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdGroupsGroupIdRoleMappingsRealmComposite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'group-id': Schema.String,
          briefRepresentation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdIdentityProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'org-id': Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IdentityProviderRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdIdentityProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, body: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAlias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, alias: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdentityProviderRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAlias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          alias: Schema.String,
          organizationId: Schema.optionalKey(Schema.String),
          autoMembership: Schema.optionalKey(Schema.Boolean),
          membershipType: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAlias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, alias: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdIdentityProvidersAliasGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          alias: Schema.String,
          briefRepresentation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          exact: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          q: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          subGroupsCount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          email: Schema.optionalKey(Schema.String),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          firstName: Schema.optionalKey(Schema.String),
          lastName: Schema.optionalKey(Schema.String),
          max: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          search: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OrganizationInvitationRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdInvitationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationInvitationRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdInvitationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdInvitationsIdResend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          briefRepresentation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          exact: Schema.optionalKey(Schema.Boolean),
          first: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          max: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          membershipType: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MemberRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'org-id': Schema.String, body: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdMembersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'org-id': Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdMembersInviteExistingUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'org-id': Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmOrganizationsOrgIdMembersInviteUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          client_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdMembersMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'member-id': Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmOrganizationsOrgIdMembersMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'member-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'member-id': Schema.String,
          briefRepresentation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmOrganizationsOrgIdMembersMemberIdMembershipType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'member-id': Schema.String,
          body: MembershipTypeSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmOrganizationsOrgIdMembersMemberIdOrganizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'org-id': Schema.String,
          'member-id': Schema.String,
          briefRepresentation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OrganizationRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmPartialExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          exportClients: Schema.optionalKey(Schema.Boolean),
          exportGroupsAndRoles: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RealmRepresentationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmPartialImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, body: Schema.instanceOf(File) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmPushRevocation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(GlobalRequestResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          briefRepresentation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          search: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          scopeParamRequired: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          composite: Schema.optionalKey(Schema.Boolean),
          composites: Schema.optionalKey(CompositesSchema),
          clientRole: Schema.optionalKey(Schema.Boolean),
          containerId: Schema.optionalKey(Schema.String),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesByIdRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'role-id': Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmRolesByIdRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'role-id': Schema.String,
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          scopeParamRequired: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          composite: Schema.optionalKey(Schema.Boolean),
          composites: Schema.optionalKey(CompositesSchema),
          clientRole: Schema.optionalKey(Schema.Boolean),
          containerId: Schema.optionalKey(Schema.String),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmRolesByIdRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'role-id': Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesByIdRoleIdComposites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'role-id': Schema.String,
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmRolesByIdRoleIdComposites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'role-id': Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmRolesByIdRoleIdComposites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'role-id': Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesByIdRoleIdCompositesClientsClientUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          clientUuid: Schema.String,
          'role-id': Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesByIdRoleIdCompositesRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'role-id': Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesByIdRoleIdManagementPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'role-id': Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmRolesByIdRoleIdManagementPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'role-id': Schema.String,
          enabled: Schema.optionalKey(Schema.Boolean),
          resource: Schema.optionalKey(Schema.String),
          scopePermissions: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmRolesRoleName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'role-name': Schema.String,
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          scopeParamRequired: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          composite: Schema.optionalKey(Schema.Boolean),
          composites: Schema.optionalKey(CompositesSchema),
          clientRole: Schema.optionalKey(Schema.Boolean),
          containerId: Schema.optionalKey(Schema.String),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmRolesRoleName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleNameComposites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmRolesRoleNameComposites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'role-name': Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmRolesRoleNameComposites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'role-name': Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleNameCompositesClientsTargetClientUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'role-name': Schema.String,
          targetClientUuid: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleNameCompositesRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleNameGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'role-name': Schema.String,
          briefRepresentation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleNameManagementPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmRolesRoleNameManagementPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'role-name': Schema.String,
          enabled: Schema.optionalKey(Schema.Boolean),
          resource: Schema.optionalKey(Schema.String),
          scopePermissions: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmRolesRoleNameUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'role-name': Schema.String,
          briefRepresentation: Schema.optionalKey(Schema.Boolean),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmSessionsSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          session: Schema.String,
          isOffline: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmTestSMTPConnection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, body: Schema.Record(Schema.String, Schema.String) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          briefRepresentation: Schema.optionalKey(Schema.Boolean),
          createdAfter: Schema.optionalKey(Schema.String),
          createdBefore: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          emailVerified: Schema.optionalKey(Schema.Boolean),
          enabled: Schema.optionalKey(Schema.Boolean),
          exact: Schema.optionalKey(Schema.Boolean),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          firstName: Schema.optionalKey(Schema.String),
          idpAlias: Schema.optionalKey(Schema.String),
          idpUserId: Schema.optionalKey(Schema.String),
          lastName: Schema.optionalKey(Schema.String),
          max: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          q: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          firstName: Schema.optionalKey(Schema.String),
          lastName: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          emailVerified: Schema.optionalKey(Schema.Boolean),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
          userProfileMetadata: Schema.optionalKey(UserProfileMetadataSchema),
          enabled: Schema.optionalKey(Schema.Boolean),
          self: Schema.optionalKey(Schema.String),
          origin: Schema.optionalKey(Schema.String),
          createdTimestamp: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          totp: Schema.optionalKey(Schema.Boolean),
          federationLink: Schema.optionalKey(Schema.String),
          serviceAccountClientId: Schema.optionalKey(Schema.String),
          credentials: Schema.optionalKey(Schema.Array(CredentialRepresentationSchema)),
          disableableCredentialTypes: Schema.optionalKey(
            Schema.Array(Schema.String).check(Schema.isUnique()),
          ),
          requiredActions: Schema.optionalKey(Schema.Array(Schema.String)),
          federatedIdentities: Schema.optionalKey(
            Schema.Array(FederatedIdentityRepresentationSchema),
          ),
          realmRoles: Schema.optionalKey(Schema.Array(Schema.String)),
          clientRoles: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(Schema.String)),
          ),
          clientConsents: Schema.optionalKey(Schema.Array(UserConsentRepresentationSchema)),
          notBefore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          verifiableCredentials: Schema.optionalKey(
            Schema.Array(UserVerifiableCredentialRepresentationSchema),
          ),
          issuedVerifiableCredentials: Schema.optionalKey(
            Schema.Array(IssuedVerifiableCredentialRepresentationSchema),
          ),
          applicationRoles: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
              jsonSchemaDeprecated: true,
            }),
          ),
          socialLinks: Schema.optionalKey(
            Schema.Array(SocialLinkRepresentationSchema).annotate({ jsonSchemaDeprecated: true }),
          ),
          groups: Schema.optionalKey(Schema.Array(Schema.String)),
          access: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersManagementPermissions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersManagementPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          enabled: Schema.optionalKey(Schema.Boolean),
          resource: Schema.optionalKey(Schema.String),
          scopePermissions: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          createdAfter: Schema.optionalKey(Schema.String),
          createdBefore: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          emailVerified: Schema.optionalKey(Schema.Boolean),
          enabled: Schema.optionalKey(Schema.Boolean),
          exact: Schema.optionalKey(Schema.Boolean),
          firstName: Schema.optionalKey(Schema.String),
          idpAlias: Schema.optionalKey(Schema.String),
          idpUserId: Schema.optionalKey(Schema.String),
          lastName: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersProfile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(UPConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersProfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          attributes: Schema.optionalKey(Schema.Array(UPAttributeSchema)),
          groups: Schema.optionalKey(Schema.Array(UPGroupSchema)),
          unmanagedAttributePolicy: Schema.optionalKey(UnmanagedAttributePolicySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UPConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersProfileMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserProfileMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          userProfileMetadata: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          id: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          firstName: Schema.optionalKey(Schema.String),
          lastName: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          emailVerified: Schema.optionalKey(Schema.Boolean),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
          userProfileMetadata: Schema.optionalKey(UserProfileMetadataSchema),
          enabled: Schema.optionalKey(Schema.Boolean),
          self: Schema.optionalKey(Schema.String),
          origin: Schema.optionalKey(Schema.String),
          createdTimestamp: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          totp: Schema.optionalKey(Schema.Boolean),
          federationLink: Schema.optionalKey(Schema.String),
          serviceAccountClientId: Schema.optionalKey(Schema.String),
          credentials: Schema.optionalKey(Schema.Array(CredentialRepresentationSchema)),
          disableableCredentialTypes: Schema.optionalKey(
            Schema.Array(Schema.String).check(Schema.isUnique()),
          ),
          requiredActions: Schema.optionalKey(Schema.Array(Schema.String)),
          federatedIdentities: Schema.optionalKey(
            Schema.Array(FederatedIdentityRepresentationSchema),
          ),
          realmRoles: Schema.optionalKey(Schema.Array(Schema.String)),
          clientRoles: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(Schema.String)),
          ),
          clientConsents: Schema.optionalKey(Schema.Array(UserConsentRepresentationSchema)),
          notBefore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          verifiableCredentials: Schema.optionalKey(
            Schema.Array(UserVerifiableCredentialRepresentationSchema),
          ),
          issuedVerifiableCredentials: Schema.optionalKey(
            Schema.Array(IssuedVerifiableCredentialRepresentationSchema),
          ),
          applicationRoles: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
              jsonSchemaDeprecated: true,
            }),
          ),
          socialLinks: Schema.optionalKey(
            Schema.Array(SocialLinkRepresentationSchema).annotate({ jsonSchemaDeprecated: true }),
          ),
          groups: Schema.optionalKey(Schema.Array(Schema.String)),
          access: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdConfiguredUserStorageCredentialTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdConsents: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Record(Schema.String, Schema.Unknown))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserIdConsentsClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'user-id': Schema.String, client: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CredentialRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserIdCredentialsCredentialId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          credentialId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveAfterNewPreviousCredentialId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            realm: Schema.String,
            'user-id': Schema.String,
            credentialId: Schema.String,
            newPreviousCredentialId: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAdminRealmsRealmUsersUserIdCredentialsCredentialIdMoveToFirst: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          credentialId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdCredentialsCredentialIdUserLabel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          credentialId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdDisableCredentialTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          body: Schema.Array(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdExecuteActionsEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          client_id: Schema.optionalKey(Schema.String),
          lifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          redirect_uri: Schema.optionalKey(Schema.String),
          body: Schema.Array(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdFederatedIdentity: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FederatedIdentityRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsersUserIdFederatedIdentityProvider: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          provider: Schema.String,
          identityProvider: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
          userName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserIdFederatedIdentityProvider: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'user-id': Schema.String, provider: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          briefRepresentation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdGroupsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(
          Schema.String,
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'user-id': Schema.String, groupId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserIdGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'user-id': Schema.String, groupId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsersUserIdImpersonation: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsersUserIdLogout: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdOfflineSessionsClientUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          clientUuid: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSessionRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdResetPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          id: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          userLabel: Schema.optionalKey(Schema.String),
          createdDate: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          secretData: Schema.optionalKey(Schema.String),
          credentialData: Schema.optionalKey(Schema.String),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          value: Schema.optionalKey(Schema.String),
          temporary: Schema.optionalKey(Schema.Boolean),
          device: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
          hashedSaltedValue: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaDeprecated: true }),
          ),
          salt: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
          hashIterations: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaDeprecated: true }),
          ),
          counter: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaDeprecated: true }),
          ),
          algorithm: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
          digits: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaDeprecated: true }),
          ),
          period: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaDeprecated: true }),
          ),
          config: Schema.optionalKey(
            MultivaluedHashMapStringStringSchema.annotate({ jsonSchemaDeprecated: true }),
          ),
          federationLink: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdResetPasswordEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          client_id: Schema.optionalKey(Schema.String),
          redirect_uri: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappings: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(MappingsRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          'client-id': Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsersUserIdRoleMappingsClientsClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          'client-id': Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserIdRoleMappingsClientsClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          'client-id': Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdAvailable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          'client-id': Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappingsClientsClientIdComposite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          'client-id': Schema.String,
          briefRepresentation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappingsRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmUsersUserIdRoleMappingsRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmUsersUserIdRoleMappingsRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappingsRealmAvailable: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdRoleMappingsRealmComposite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          briefRepresentation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmUsersUserIdSendVerifyEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'user-id': Schema.String,
          client_id: Schema.optionalKey(Schema.String),
          lifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          redirect_uri: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSessionRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmUsersUserIdUnmanagedAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'user-id': Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Array(Schema.String))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmWorkflows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          exact: Schema.optionalKey(Schema.Boolean),
          first: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          max: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmWorkflows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
          on: Schema.optionalKey(Schema.String),
          schedule: Schema.optionalKey(WorkflowScheduleRepresentationSchema),
          concurrency: Schema.optionalKey(WorkflowConcurrencyRepresentationSchema),
          if: Schema.optionalKey(Schema.String),
          steps: Schema.optionalKey(Schema.Array(WorkflowStepRepresentationSchema)),
          state: Schema.optionalKey(WorkflowStateRepresentationSchema),
          with: Schema.optionalKey(MultivaluedHashMapStringStringSchema),
          cancelInProgress: Schema.optionalKey(Schema.String),
          restartInProgress: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmWorkflowsMigrate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          from: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmWorkflowsScheduledResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'resource-id': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRealmsRealmWorkflowsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          includeId: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminRealmsRealmWorkflowsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          name: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
          on: Schema.optionalKey(Schema.String),
          schedule: Schema.optionalKey(WorkflowScheduleRepresentationSchema),
          concurrency: Schema.optionalKey(WorkflowConcurrencyRepresentationSchema),
          if: Schema.optionalKey(Schema.String),
          steps: Schema.optionalKey(Schema.Array(WorkflowStepRepresentationSchema)),
          state: Schema.optionalKey(WorkflowStateRepresentationSchema),
          with: Schema.optionalKey(MultivaluedHashMapStringStringSchema),
          cancelInProgress: Schema.optionalKey(Schema.String),
          restartInProgress: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRealmsRealmWorkflowsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmWorkflowsIdActivateTypeResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          resourceId: Schema.String,
          type: Schema.Struct({}),
          notBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRealmsRealmWorkflowsIdDeactivateTypeResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          resourceId: Schema.String,
          type: Schema.Struct({}),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

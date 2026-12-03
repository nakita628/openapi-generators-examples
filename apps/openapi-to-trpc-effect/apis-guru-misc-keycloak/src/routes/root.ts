import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  AccessTokenSchema,
  AdminEventRepresentationSchema,
  AuthenticationExecutionExportRepresentationSchema,
  AuthenticationFlowRepresentationSchema,
  AuthenticatorConfigInfoRepresentationSchema,
  AuthenticatorConfigRepresentationSchema,
  CertificateRepresentationSchema,
  ClientInitialAccessPresentationSchema,
  ClientRepresentationSchema,
  ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema,
  ClientScopeRepresentationSchema,
  ComponentRepresentationSchema,
  ComponentTypeRepresentationSchema,
  CredentialRepresentationSchema,
  EventRepresentationSchema,
  FederatedIdentityRepresentationSchema,
  GlobalRequestResultSchema,
  GroupRepresentationSchema,
  IdentityProviderMapperRepresentationSchema,
  IdentityProviderRepresentationSchema,
  KeysMetadataRepresentationSchema,
  ManagementPermissionReferenceSchema,
  MappingsRepresentationSchema,
  MultivaluedHashMapSchema,
  ProtocolMapperRepresentationSchema,
  RealmEventsConfigRepresentationSchema,
  RealmRepresentationSchema,
  RequiredActionProviderRepresentationSchema,
  ResourceServerRepresentationSchema,
  RoleRepresentationCompositesSchema,
  RoleRepresentationSchema,
  RolesRepresentationSchema,
  ScopeMappingRepresentationSchema,
  ServerInfoRepresentationSchema,
  SynchronizationResultSchema,
  UserConsentRepresentationSchema,
  UserFederationMapperRepresentationSchema,
  UserFederationProviderRepresentationSchema,
  UserRepresentationSchema,
  UserSessionRepresentationSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure.output(Schema.toStandardSchemaV1(ServerInfoRepresentationSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post: t.procedure.input(Schema.toStandardSchemaV1(RealmRepresentationSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIdName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealm: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(RealmRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          accessCodeLifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          accessCodeLifespanLogin: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          accessCodeLifespanUserAction: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          accessTokenLifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          accessTokenLifespanForImplicitFlow: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()),
          ),
          accountTheme: Schema.optionalKey(Schema.String),
          actionTokenGeneratedByAdminLifespan: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()),
          ),
          actionTokenGeneratedByUserLifespan: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()),
          ),
          adminEventsDetailsEnabled: Schema.optionalKey(Schema.Boolean),
          adminEventsEnabled: Schema.optionalKey(Schema.Boolean),
          adminTheme: Schema.optionalKey(Schema.String),
          attributes: Schema.optionalKey(Schema.Unknown),
          authenticationFlows: Schema.optionalKey(
            Schema.Array(AuthenticationFlowRepresentationSchema),
          ),
          authenticatorConfig: Schema.optionalKey(
            Schema.Array(AuthenticatorConfigRepresentationSchema),
          ),
          browserFlow: Schema.optionalKey(Schema.String),
          browserSecurityHeaders: Schema.optionalKey(Schema.Unknown),
          bruteForceProtected: Schema.optionalKey(Schema.Boolean),
          clientAuthenticationFlow: Schema.optionalKey(Schema.String),
          clientScopeMappings: Schema.optionalKey(Schema.Unknown),
          clientScopes: Schema.optionalKey(Schema.Array(ClientScopeRepresentationSchema)),
          clientSessionIdleTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          clientSessionMaxLifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          clients: Schema.optionalKey(Schema.Array(ClientRepresentationSchema)),
          components: Schema.optionalKey(MultivaluedHashMapSchema),
          defaultDefaultClientScopes: Schema.optionalKey(Schema.Array(Schema.String)),
          defaultGroups: Schema.optionalKey(Schema.Array(Schema.String)),
          defaultLocale: Schema.optionalKey(Schema.String),
          defaultOptionalClientScopes: Schema.optionalKey(Schema.Array(Schema.String)),
          defaultRoles: Schema.optionalKey(Schema.Array(Schema.String)),
          defaultSignatureAlgorithm: Schema.optionalKey(Schema.String),
          directGrantFlow: Schema.optionalKey(Schema.String),
          displayName: Schema.optionalKey(Schema.String),
          displayNameHtml: Schema.optionalKey(Schema.String),
          dockerAuthenticationFlow: Schema.optionalKey(Schema.String),
          duplicateEmailsAllowed: Schema.optionalKey(Schema.Boolean),
          editUsernameAllowed: Schema.optionalKey(Schema.Boolean),
          emailTheme: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
          enabledEventTypes: Schema.optionalKey(Schema.Array(Schema.String)),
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
          failureFactor: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          federatedUsers: Schema.optionalKey(Schema.Array(UserRepresentationSchema)),
          groups: Schema.optionalKey(Schema.Array(GroupRepresentationSchema)),
          id: Schema.optionalKey(Schema.String),
          identityProviderMappers: Schema.optionalKey(
            Schema.Array(IdentityProviderMapperRepresentationSchema),
          ),
          identityProviders: Schema.optionalKey(Schema.Array(IdentityProviderRepresentationSchema)),
          internationalizationEnabled: Schema.optionalKey(Schema.Boolean),
          keycloakVersion: Schema.optionalKey(Schema.String),
          loginTheme: Schema.optionalKey(Schema.String),
          loginWithEmailAllowed: Schema.optionalKey(Schema.Boolean),
          maxDeltaTimeSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxFailureWaitSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minimumQuickLoginWaitSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          notBefore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offlineSessionIdleTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offlineSessionMaxLifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offlineSessionMaxLifespanEnabled: Schema.optionalKey(Schema.Boolean),
          otpPolicyAlgorithm: Schema.optionalKey(Schema.String),
          otpPolicyDigits: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          otpPolicyInitialCounter: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          otpPolicyLookAheadWindow: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          otpPolicyPeriod: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          otpPolicyType: Schema.optionalKey(Schema.String),
          otpSupportedApplications: Schema.optionalKey(Schema.Array(Schema.String)),
          passwordPolicy: Schema.optionalKey(Schema.String),
          permanentLockout: Schema.optionalKey(Schema.Boolean),
          protocolMappers: Schema.optionalKey(Schema.Array(ProtocolMapperRepresentationSchema)),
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
          refreshTokenMaxReuse: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          registrationAllowed: Schema.optionalKey(Schema.Boolean),
          registrationEmailAsUsername: Schema.optionalKey(Schema.Boolean),
          registrationFlow: Schema.optionalKey(Schema.String),
          rememberMe: Schema.optionalKey(Schema.Boolean),
          requiredActions: Schema.optionalKey(
            Schema.Array(RequiredActionProviderRepresentationSchema),
          ),
          resetCredentialsFlow: Schema.optionalKey(Schema.String),
          resetPasswordAllowed: Schema.optionalKey(Schema.Boolean),
          revokeRefreshToken: Schema.optionalKey(Schema.Boolean),
          roles: Schema.optionalKey(RolesRepresentationSchema),
          scopeMappings: Schema.optionalKey(Schema.Array(ScopeMappingRepresentationSchema)),
          smtpServer: Schema.optionalKey(Schema.Unknown),
          sslRequired: Schema.optionalKey(Schema.String),
          ssoSessionIdleTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ssoSessionIdleTimeoutRememberMe: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()),
          ),
          ssoSessionMaxLifespan: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ssoSessionMaxLifespanRememberMe: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()),
          ),
          supportedLocales: Schema.optionalKey(Schema.Array(Schema.String)),
          userFederationMappers: Schema.optionalKey(
            Schema.Array(UserFederationMapperRepresentationSchema),
          ),
          userFederationProviders: Schema.optionalKey(
            Schema.Array(UserFederationProviderRepresentationSchema),
          ),
          userManagedAccessAllowed: Schema.optionalKey(Schema.Boolean),
          users: Schema.optionalKey(Schema.Array(UserRepresentationSchema)),
          verifyEmail: Schema.optionalKey(Schema.Boolean),
          waitIncrementSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          webAuthnPolicyAcceptableAaguids: Schema.optionalKey(Schema.Array(Schema.String)),
          webAuthnPolicyAttestationConveyancePreference: Schema.optionalKey(Schema.String),
          webAuthnPolicyAuthenticatorAttachment: Schema.optionalKey(Schema.String),
          webAuthnPolicyAvoidSameAuthenticatorRegister: Schema.optionalKey(Schema.Boolean),
          webAuthnPolicyCreateTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          webAuthnPolicyPasswordlessAcceptableAaguids: Schema.optionalKey(
            Schema.Array(Schema.String),
          ),
          webAuthnPolicyPasswordlessAttestationConveyancePreference: Schema.optionalKey(
            Schema.String,
          ),
          webAuthnPolicyPasswordlessAuthenticatorAttachment: Schema.optionalKey(Schema.String),
          webAuthnPolicyPasswordlessAvoidSameAuthenticatorRegister: Schema.optionalKey(
            Schema.Boolean,
          ),
          webAuthnPolicyPasswordlessCreateTimeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()),
          ),
          webAuthnPolicyPasswordlessRequireResidentKey: Schema.optionalKey(Schema.String),
          webAuthnPolicyPasswordlessRpEntityName: Schema.optionalKey(Schema.String),
          webAuthnPolicyPasswordlessRpId: Schema.optionalKey(Schema.String),
          webAuthnPolicyPasswordlessSignatureAlgorithms: Schema.optionalKey(
            Schema.Array(Schema.String),
          ),
          webAuthnPolicyPasswordlessUserVerificationRequirement: Schema.optionalKey(Schema.String),
          webAuthnPolicyRequireResidentKey: Schema.optionalKey(Schema.String),
          webAuthnPolicyRpEntityName: Schema.optionalKey(Schema.String),
          webAuthnPolicyRpId: Schema.optionalKey(Schema.String),
          webAuthnPolicySignatureAlgorithms: Schema.optionalKey(Schema.Array(Schema.String)),
          webAuthnPolicyUserVerificationRequirement: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealm: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAdminEvents: t.procedure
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
  deleteRealmAdminEvents: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmAttackDetectionBruteForceUsers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAttackDetectionBruteForceUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, userId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmAttackDetectionBruteForceUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, userId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationAuthenticatorProviders: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationClientAuthenticatorProviders: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationConfigDescriptionProviderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, providerId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(AuthenticatorConfigInfoRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationConfigId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AuthenticatorConfigRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmAuthenticationConfigId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          alias: Schema.optionalKey(Schema.String),
          config: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmAuthenticationConfigId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationExecutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          authenticator: Schema.optionalKey(Schema.String),
          authenticatorConfig: Schema.optionalKey(Schema.String),
          authenticatorFlow: Schema.optionalKey(Schema.Boolean),
          autheticatorFlow: Schema.optionalKey(Schema.Boolean),
          flowId: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          parentFlow: Schema.optionalKey(Schema.String),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          requirement: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationExecutionsExecutionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmAuthenticationExecutionsExecutionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationExecutionsExecutionIdConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          executionId: Schema.String,
          alias: Schema.optionalKey(Schema.String),
          config: Schema.optionalKey(Schema.Unknown),
          id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationExecutionsExecutionIdLowerPriority: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationExecutionsExecutionIdRaisePriority: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, executionId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationFlows: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AuthenticationFlowRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationFlows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          alias: Schema.optionalKey(Schema.String),
          authenticationExecutions: Schema.optionalKey(
            Schema.Array(AuthenticationExecutionExportRepresentationSchema),
          ),
          builtIn: Schema.optionalKey(Schema.Boolean),
          description: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          providerId: Schema.optionalKey(Schema.String),
          topLevel: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationFlowsFlowAliasCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, flowAlias: Schema.String, body: Schema.Unknown }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationFlowsFlowAliasExecutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, flowAlias: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmAuthenticationFlowsFlowAliasExecutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          flowAlias: Schema.String,
          alias: Schema.optionalKey(Schema.String),
          authenticationConfig: Schema.optionalKey(Schema.String),
          authenticationFlow: Schema.optionalKey(Schema.Boolean),
          configurable: Schema.optionalKey(Schema.Boolean),
          displayName: Schema.optionalKey(Schema.String),
          flowId: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          index: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          level: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          providerId: Schema.optionalKey(Schema.String),
          requirement: Schema.optionalKey(Schema.String),
          requirementChoices: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationFlowsFlowAliasExecutionsExecution: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, flowAlias: Schema.String, body: Schema.Unknown }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationFlowsFlowAliasExecutionsFlow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, flowAlias: Schema.String, body: Schema.Unknown }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationFlowsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AuthenticationFlowRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmAuthenticationFlowsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          alias: Schema.optionalKey(Schema.String),
          authenticationExecutions: Schema.optionalKey(
            Schema.Array(AuthenticationExecutionExportRepresentationSchema),
          ),
          builtIn: Schema.optionalKey(Schema.Boolean),
          description: Schema.optionalKey(Schema.String),
          providerId: Schema.optionalKey(Schema.String),
          topLevel: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmAuthenticationFlowsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationFormActionProviders: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationFormProviders: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationPerClientConfigDescription: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationRegisterRequiredAction: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, body: Schema.Unknown })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationRequiredActions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(RequiredActionProviderRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationRequiredActionsAlias: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })))
    .output(Schema.toStandardSchemaV1(RequiredActionProviderRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmAuthenticationRequiredActionsAlias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          alias: Schema.String,
          config: Schema.optionalKey(Schema.Unknown),
          defaultAction: Schema.optionalKey(Schema.Boolean),
          enabled: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          providerId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmAuthenticationRequiredActionsAlias: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationRequiredActionsAliasLowerPriority: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmAuthenticationRequiredActionsAliasRaisePriority: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmAuthenticationUnregisteredRequiredActions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClearKeysCache: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClearRealmCache: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClearUserCache: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientDescriptionConverter: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(ClientRepresentationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientRegistrationPolicyProviders: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ComponentTypeRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ClientScopeRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientScopes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          attributes: Schema.optionalKey(Schema.Unknown),
          description: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          protocol: Schema.optionalKey(Schema.String),
          protocolMappers: Schema.optionalKey(Schema.Array(ProtocolMapperRepresentationSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesId1ProtocolMappersModelsId2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id1: Schema.String, id2: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientScopesId1ProtocolMappersModelsId2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id1: Schema.String,
          id2: Schema.String,
          config: Schema.optionalKey(Schema.Unknown),
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          protocol: Schema.optionalKey(Schema.String),
          protocolMapper: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientScopesId1ProtocolMappersModelsId2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id1: Schema.String, id2: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ClientScopeRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientScopesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          attributes: Schema.optionalKey(Schema.Unknown),
          description: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          protocol: Schema.optionalKey(Schema.String),
          protocolMappers: Schema.optionalKey(Schema.Array(ProtocolMapperRepresentationSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientScopesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientScopesIdProtocolMappersAddModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          body: Schema.Array(ProtocolMapperRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdProtocolMappersModels: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientScopesIdProtocolMappersModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          config: Schema.optionalKey(Schema.Unknown),
          name: Schema.optionalKey(Schema.String),
          protocol: Schema.optionalKey(Schema.String),
          protocolMapper: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdProtocolMappersProtocolProtocol: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, protocol: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MappingsRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappingsClientsClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientScopesIdScopeMappingsClientsClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          client: Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientScopesIdScopeMappingsClientsClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          client: Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappingsClientsClientAvailable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappingsClientsClientComposite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappingsRealm: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientScopesIdScopeMappingsRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientScopesIdScopeMappingsRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappingsRealmAvailable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientScopesIdScopeMappingsRealmComposite: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientSessionStats: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          clientId: Schema.optionalKey(Schema.String),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          search: Schema.optionalKey(Schema.Boolean),
          viewableOnly: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ClientRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          access: Schema.optionalKey(Schema.Unknown),
          adminUrl: Schema.optionalKey(Schema.String),
          alwaysDisplayInConsole: Schema.optionalKey(Schema.Boolean),
          attributes: Schema.optionalKey(Schema.Unknown),
          authenticationFlowBindingOverrides: Schema.optionalKey(Schema.Unknown),
          authorizationServicesEnabled: Schema.optionalKey(Schema.Boolean),
          authorizationSettings: Schema.optionalKey(ResourceServerRepresentationSchema),
          baseUrl: Schema.optionalKey(Schema.String),
          bearerOnly: Schema.optionalKey(Schema.Boolean),
          clientAuthenticatorType: Schema.optionalKey(Schema.String),
          clientId: Schema.optionalKey(Schema.String),
          consentRequired: Schema.optionalKey(Schema.Boolean),
          defaultClientScopes: Schema.optionalKey(Schema.Array(Schema.String)),
          defaultRoles: Schema.optionalKey(Schema.Array(Schema.String)),
          description: Schema.optionalKey(Schema.String),
          directAccessGrantsEnabled: Schema.optionalKey(Schema.Boolean),
          enabled: Schema.optionalKey(Schema.Boolean),
          frontchannelLogout: Schema.optionalKey(Schema.Boolean),
          fullScopeAllowed: Schema.optionalKey(Schema.Boolean),
          id: Schema.optionalKey(Schema.String),
          implicitFlowEnabled: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          nodeReRegistrationTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          notBefore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          optionalClientScopes: Schema.optionalKey(Schema.Array(Schema.String)),
          origin: Schema.optionalKey(Schema.String),
          protocol: Schema.optionalKey(Schema.String),
          protocolMappers: Schema.optionalKey(Schema.Array(ProtocolMapperRepresentationSchema)),
          publicClient: Schema.optionalKey(Schema.Boolean),
          redirectUris: Schema.optionalKey(Schema.Array(Schema.String)),
          registeredNodes: Schema.optionalKey(Schema.Unknown),
          registrationAccessToken: Schema.optionalKey(Schema.String),
          rootUrl: Schema.optionalKey(Schema.String),
          secret: Schema.optionalKey(Schema.String),
          serviceAccountsEnabled: Schema.optionalKey(Schema.Boolean),
          standardFlowEnabled: Schema.optionalKey(Schema.Boolean),
          surrogateAuthRequired: Schema.optionalKey(Schema.Boolean),
          webOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsInitialAccess: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ClientInitialAccessPresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsInitialAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          expiration: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientInitialAccessPresentationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsInitialAccessId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsId1ProtocolMappersModelsId2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id1: Schema.String, id2: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProtocolMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsId1ProtocolMappersModelsId2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id1: Schema.String,
          id2: Schema.String,
          config: Schema.optionalKey(Schema.Unknown),
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          protocol: Schema.optionalKey(Schema.String),
          protocolMapper: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsId1ProtocolMappersModelsId2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id1: Schema.String, id2: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ClientRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          access: Schema.optionalKey(Schema.Unknown),
          adminUrl: Schema.optionalKey(Schema.String),
          alwaysDisplayInConsole: Schema.optionalKey(Schema.Boolean),
          attributes: Schema.optionalKey(Schema.Unknown),
          authenticationFlowBindingOverrides: Schema.optionalKey(Schema.Unknown),
          authorizationServicesEnabled: Schema.optionalKey(Schema.Boolean),
          authorizationSettings: Schema.optionalKey(ResourceServerRepresentationSchema),
          baseUrl: Schema.optionalKey(Schema.String),
          bearerOnly: Schema.optionalKey(Schema.Boolean),
          clientAuthenticatorType: Schema.optionalKey(Schema.String),
          clientId: Schema.optionalKey(Schema.String),
          consentRequired: Schema.optionalKey(Schema.Boolean),
          defaultClientScopes: Schema.optionalKey(Schema.Array(Schema.String)),
          defaultRoles: Schema.optionalKey(Schema.Array(Schema.String)),
          description: Schema.optionalKey(Schema.String),
          directAccessGrantsEnabled: Schema.optionalKey(Schema.Boolean),
          enabled: Schema.optionalKey(Schema.Boolean),
          frontchannelLogout: Schema.optionalKey(Schema.Boolean),
          fullScopeAllowed: Schema.optionalKey(Schema.Boolean),
          implicitFlowEnabled: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          nodeReRegistrationTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          notBefore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          optionalClientScopes: Schema.optionalKey(Schema.Array(Schema.String)),
          origin: Schema.optionalKey(Schema.String),
          protocol: Schema.optionalKey(Schema.String),
          protocolMappers: Schema.optionalKey(Schema.Array(ProtocolMapperRepresentationSchema)),
          publicClient: Schema.optionalKey(Schema.Boolean),
          redirectUris: Schema.optionalKey(Schema.Array(Schema.String)),
          registeredNodes: Schema.optionalKey(Schema.Unknown),
          registrationAccessToken: Schema.optionalKey(Schema.String),
          rootUrl: Schema.optionalKey(Schema.String),
          secret: Schema.optionalKey(Schema.String),
          serviceAccountsEnabled: Schema.optionalKey(Schema.Boolean),
          standardFlowEnabled: Schema.optionalKey(Schema.Boolean),
          surrogateAuthRequired: Schema.optionalKey(Schema.Boolean),
          webOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdCertificatesAttr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, attr: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CertificateRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdCertificatesAttrDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          attr: Schema.String,
          format: Schema.optionalKey(Schema.String),
          keyAlias: Schema.optionalKey(Schema.String),
          keyPassword: Schema.optionalKey(Schema.String),
          realmAlias: Schema.optionalKey(Schema.String),
          realmCertificate: Schema.optionalKey(Schema.Boolean),
          storePassword: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdCertificatesAttrGenerate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, attr: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CertificateRepresentationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdCertificatesAttrGenerateAndDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          attr: Schema.String,
          format: Schema.optionalKey(Schema.String),
          keyAlias: Schema.optionalKey(Schema.String),
          keyPassword: Schema.optionalKey(Schema.String),
          realmAlias: Schema.optionalKey(Schema.String),
          realmCertificate: Schema.optionalKey(Schema.Boolean),
          storePassword: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdCertificatesAttrUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, attr: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CertificateRepresentationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdCertificatesAttrUploadCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, attr: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CertificateRepresentationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdClientSecret: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CredentialRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdClientSecret: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CredentialRepresentationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdDefaultClientScopes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ClientScopeRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsIdDefaultClientScopesClientScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, clientScopeId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdDefaultClientScopesClientScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, clientScopeId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdEvaluateScopesGenerateExampleAccessToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          scope: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccessTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdEvaluateScopesProtocolMappers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          scope: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(ClientScopeEvaluateResourceProtocolMapperEvaluationRepresentationSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdGranted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          roleContainerId: Schema.String,
          scope: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdNotGranted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          roleContainerId: Schema.String,
          scope: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdInstallationProvidersProviderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, providerId: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdManagementPermissions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsIdManagementPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          enabled: Schema.optionalKey(Schema.Boolean),
          resource: Schema.optionalKey(Schema.String),
          scopePermissions: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdNodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, body: Schema.Unknown }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdNodesNode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, node: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdOfflineSessionCount: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdOfflineSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSessionRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdOptionalClientScopes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ClientScopeRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsIdOptionalClientScopesClientScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, clientScopeId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdOptionalClientScopesClientScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, clientScopeId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdProtocolMappersAddModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          body: Schema.Array(ProtocolMapperRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdProtocolMappersModels: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdProtocolMappersModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          config: Schema.optionalKey(Schema.Unknown),
          name: Schema.optionalKey(Schema.String),
          protocol: Schema.optionalKey(Schema.String),
          protocolMapper: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdProtocolMappersProtocolProtocol: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, protocol: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProtocolMapperRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdPushRevocation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GlobalRequestResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdRegistrationAccessToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ClientRepresentationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          briefRepresentation: Schema.optionalKey(Schema.Boolean),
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
  postRealmClientsIdRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          attributes: Schema.optionalKey(Schema.Unknown),
          clientRole: Schema.optionalKey(Schema.Boolean),
          composite: Schema.optionalKey(Schema.Boolean),
          composites: Schema.optionalKey(RoleRepresentationCompositesSchema),
          containerId: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRolesRoleName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, 'role-name': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsIdRolesRoleName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          'role-name': Schema.String,
          attributes: Schema.optionalKey(Schema.Unknown),
          clientRole: Schema.optionalKey(Schema.Boolean),
          composite: Schema.optionalKey(Schema.Boolean),
          composites: Schema.optionalKey(RoleRepresentationCompositesSchema),
          containerId: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdRolesRoleName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, 'role-name': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRolesRoleNameComposites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, 'role-name': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdRolesRoleNameComposites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          'role-name': Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdRolesRoleNameComposites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          'role-name': Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRolesRoleNameCompositesClientsClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          'role-name': Schema.String,
          client: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRolesRoleNameCompositesRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, 'role-name': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRolesRoleNameGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          'role-name': Schema.String,
          briefRepresentation: Schema.optionalKey(Schema.Boolean),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRolesRoleNameManagementPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, 'role-name': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmClientsIdRolesRoleNameManagementPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          'role-name': Schema.String,
          enabled: Schema.optionalKey(Schema.Boolean),
          resource: Schema.optionalKey(Schema.String),
          scopePermissions: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdRolesRoleNameUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          'role-name': Schema.String,
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdScopeMappings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MappingsRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdScopeMappingsClientsClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdScopeMappingsClientsClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          client: Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdScopeMappingsClientsClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          client: Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdScopeMappingsClientsClientAvailable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdScopeMappingsClientsClientComposite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdScopeMappingsRealm: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmClientsIdScopeMappingsRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmClientsIdScopeMappingsRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdScopeMappingsRealmAvailable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdScopeMappingsRealmComposite: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdServiceAccountUser: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdSessionCount: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdTestNodesAvailable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GlobalRequestResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmClientsIdUserSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSessionRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmComponents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          name: Schema.optionalKey(Schema.String),
          parent: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ComponentRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmComponents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          config: Schema.optionalKey(MultivaluedHashMapSchema),
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          parentId: Schema.optionalKey(Schema.String),
          providerId: Schema.optionalKey(Schema.String),
          providerType: Schema.optionalKey(Schema.String),
          subType: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmComponentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ComponentRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmComponentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          config: Schema.optionalKey(MultivaluedHashMapSchema),
          name: Schema.optionalKey(Schema.String),
          parentId: Schema.optionalKey(Schema.String),
          providerId: Schema.optionalKey(Schema.String),
          providerType: Schema.optionalKey(Schema.String),
          subType: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmComponentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmComponentsIdSubComponentTypes: t.procedure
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
  getRealmCredentialRegistrators: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmDefaultDefaultClientScopes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ClientScopeRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmDefaultDefaultClientScopesClientScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, clientScopeId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmDefaultDefaultClientScopesClientScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, clientScopeId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmDefaultGroups: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmDefaultGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, groupId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmDefaultGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, groupId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmDefaultOptionalClientScopes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ClientScopeRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmDefaultOptionalClientScopesClientScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, clientScopeId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmDefaultOptionalClientScopesClientScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, clientScopeId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          client: Schema.optionalKey(Schema.String),
          dateFrom: Schema.optionalKey(Schema.String),
          dateTo: Schema.optionalKey(Schema.String),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ipAddress: Schema.optionalKey(Schema.String),
          max: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          type: Schema.optionalKey(Schema.Array(Schema.String)),
          user: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EventRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmEvents: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmEventsConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(RealmEventsConfigRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmEventsConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          adminEventsDetailsEnabled: Schema.optionalKey(Schema.Boolean),
          adminEventsEnabled: Schema.optionalKey(Schema.Boolean),
          enabledEventTypes: Schema.optionalKey(Schema.Array(Schema.String)),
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
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupByPathPath: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, path: Schema.String })))
    .output(Schema.toStandardSchemaV1(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          briefRepresentation: Schema.optionalKey(Schema.Boolean),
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
  postRealmGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          access: Schema.optionalKey(Schema.Unknown),
          attributes: Schema.optionalKey(Schema.Unknown),
          clientRoles: Schema.optionalKey(Schema.Unknown),
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          realmRoles: Schema.optionalKey(Schema.Array(Schema.String)),
          subGroups: Schema.optionalKey(Schema.Array(GroupRepresentationSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          search: Schema.optionalKey(Schema.String),
          top: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GroupRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          access: Schema.optionalKey(Schema.Unknown),
          attributes: Schema.optionalKey(Schema.Unknown),
          clientRoles: Schema.optionalKey(Schema.Unknown),
          name: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          realmRoles: Schema.optionalKey(Schema.Array(Schema.String)),
          subGroups: Schema.optionalKey(Schema.Array(GroupRepresentationSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmGroupsIdChildren: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          access: Schema.optionalKey(Schema.Unknown),
          attributes: Schema.optionalKey(Schema.Unknown),
          clientRoles: Schema.optionalKey(Schema.Unknown),
          name: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          realmRoles: Schema.optionalKey(Schema.Array(Schema.String)),
          subGroups: Schema.optionalKey(Schema.Array(GroupRepresentationSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdManagementPermissions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmGroupsIdManagementPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          enabled: Schema.optionalKey(Schema.Boolean),
          resource: Schema.optionalKey(Schema.String),
          scopePermissions: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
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
  getRealmGroupsIdRoleMappings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MappingsRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdRoleMappingsClientsClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmGroupsIdRoleMappingsClientsClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          client: Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmGroupsIdRoleMappingsClientsClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          client: Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdRoleMappingsClientsClientAvailable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdRoleMappingsClientsClientComposite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdRoleMappingsRealm: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmGroupsIdRoleMappingsRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmGroupsIdRoleMappingsRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdRoleMappingsRealmAvailable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmGroupsIdRoleMappingsRealmComposite: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmIdentityProviderImportConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderInstances: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(IdentityProviderRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmIdentityProviderInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          addReadTokenRoleOnCreate: Schema.optionalKey(Schema.Boolean),
          alias: Schema.optionalKey(Schema.String),
          config: Schema.optionalKey(Schema.Unknown),
          displayName: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
          firstBrokerLoginFlowAlias: Schema.optionalKey(Schema.String),
          internalId: Schema.optionalKey(Schema.String),
          linkOnly: Schema.optionalKey(Schema.Boolean),
          postBrokerLoginFlowAlias: Schema.optionalKey(Schema.String),
          providerId: Schema.optionalKey(Schema.String),
          storeToken: Schema.optionalKey(Schema.Boolean),
          trustEmail: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderInstancesAlias: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })))
    .output(Schema.toStandardSchemaV1(IdentityProviderRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmIdentityProviderInstancesAlias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          alias: Schema.String,
          addReadTokenRoleOnCreate: Schema.optionalKey(Schema.Boolean),
          config: Schema.optionalKey(Schema.Unknown),
          displayName: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
          firstBrokerLoginFlowAlias: Schema.optionalKey(Schema.String),
          internalId: Schema.optionalKey(Schema.String),
          linkOnly: Schema.optionalKey(Schema.Boolean),
          postBrokerLoginFlowAlias: Schema.optionalKey(Schema.String),
          providerId: Schema.optionalKey(Schema.String),
          storeToken: Schema.optionalKey(Schema.Boolean),
          trustEmail: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmIdentityProviderInstancesAlias: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderInstancesAliasExport: t.procedure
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
  getRealmIdentityProviderInstancesAliasManagementPermissions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })))
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmIdentityProviderInstancesAliasManagementPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          alias: Schema.String,
          enabled: Schema.optionalKey(Schema.Boolean),
          resource: Schema.optionalKey(Schema.String),
          scopePermissions: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderInstancesAliasMapperTypes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderInstancesAliasMappers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, alias: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(IdentityProviderMapperRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmIdentityProviderInstancesAliasMappers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          alias: Schema.String,
          config: Schema.optionalKey(Schema.Unknown),
          id: Schema.optionalKey(Schema.String),
          identityProviderAlias: Schema.optionalKey(Schema.String),
          identityProviderMapper: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderInstancesAliasMappersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, alias: Schema.String, id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdentityProviderMapperRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmIdentityProviderInstancesAliasMappersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          alias: Schema.String,
          id: Schema.String,
          config: Schema.optionalKey(Schema.Unknown),
          identityProviderAlias: Schema.optionalKey(Schema.String),
          identityProviderMapper: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmIdentityProviderInstancesAliasMappersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, alias: Schema.String, id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmIdentityProviderProvidersProviderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, provider_id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmKeys: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(KeysMetadataRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmLogoutAll: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmPartialExport: t.procedure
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
  postRealmPartialImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          clients: Schema.optionalKey(Schema.Array(ClientRepresentationSchema)),
          groups: Schema.optionalKey(Schema.Array(GroupRepresentationSchema)),
          identityProviders: Schema.optionalKey(Schema.Array(IdentityProviderRepresentationSchema)),
          ifResourceExists: Schema.optionalKey(Schema.String),
          policy: Schema.optionalKey(Schema.Literals(['SKIP', 'OVERWRITE', 'FAIL'])),
          roles: Schema.optionalKey(RolesRepresentationSchema),
          users: Schema.optionalKey(Schema.Array(UserRepresentationSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmPushRevocation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          briefRepresentation: Schema.optionalKey(Schema.Boolean),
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
  postRealmRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          attributes: Schema.optionalKey(Schema.Unknown),
          clientRole: Schema.optionalKey(Schema.Boolean),
          composite: Schema.optionalKey(Schema.Boolean),
          composites: Schema.optionalKey(RoleRepresentationCompositesSchema),
          containerId: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesByIdRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'role-id': Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmRolesByIdRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'role-id': Schema.String,
          attributes: Schema.optionalKey(Schema.Unknown),
          clientRole: Schema.optionalKey(Schema.Boolean),
          composite: Schema.optionalKey(Schema.Boolean),
          composites: Schema.optionalKey(RoleRepresentationCompositesSchema),
          containerId: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmRolesByIdRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'role-id': Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesByIdRoleIdComposites: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'role-id': Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmRolesByIdRoleIdComposites: t.procedure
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
  deleteRealmRolesByIdRoleIdComposites: t.procedure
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
  getRealmRolesByIdRoleIdCompositesClientsClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-id': Schema.String, client: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesByIdRoleIdCompositesRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'role-id': Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesByIdRoleIdManagementPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, 'role-id': Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmRolesByIdRoleIdManagementPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'role-id': Schema.String,
          enabled: Schema.optionalKey(Schema.Boolean),
          resource: Schema.optionalKey(Schema.String),
          scopePermissions: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesRoleName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmRolesRoleName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'role-name': Schema.String,
          attributes: Schema.optionalKey(Schema.Unknown),
          clientRole: Schema.optionalKey(Schema.Boolean),
          composite: Schema.optionalKey(Schema.Boolean),
          composites: Schema.optionalKey(RoleRepresentationCompositesSchema),
          containerId: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmRolesRoleName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesRoleNameComposites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmRolesRoleNameComposites: t.procedure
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
  deleteRealmRolesRoleNameComposites: t.procedure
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
  getRealmRolesRoleNameCompositesClientsClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String, client: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesRoleNameCompositesRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesRoleNameGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'role-name': Schema.String,
          briefRepresentation: Schema.optionalKey(Schema.Boolean),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesRoleNameManagementPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, 'role-name': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmRolesRoleNameManagementPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'role-name': Schema.String,
          enabled: Schema.optionalKey(Schema.Boolean),
          resource: Schema.optionalKey(Schema.String),
          scopePermissions: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmRolesRoleNameUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          'role-name': Schema.String,
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmSessionsSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, session: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmTestLDAPConnection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          action: Schema.optionalKey(Schema.String),
          bindCredential: Schema.optionalKey(Schema.String),
          bindDn: Schema.optionalKey(Schema.String),
          componentId: Schema.optionalKey(Schema.String),
          connectionTimeout: Schema.optionalKey(Schema.String),
          connectionUrl: Schema.optionalKey(Schema.String),
          startTls: Schema.optionalKey(Schema.String),
          useTruststoreSpi: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmTestSMTPConnection: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, body: Schema.Unknown })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUserStorageIdName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUserStorageIdRemoveImportedUsers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUserStorageIdSync: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          action: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SynchronizationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUserStorageIdUnlinkUsers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUserStorageParentIdMappersIdSync: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          parentId: Schema.String,
          id: Schema.String,
          direction: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SynchronizationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          briefRepresentation: Schema.optionalKey(Schema.Boolean),
          email: Schema.optionalKey(Schema.String),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          firstName: Schema.optionalKey(Schema.String),
          lastName: Schema.optionalKey(Schema.String),
          max: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          search: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          access: Schema.optionalKey(Schema.Unknown),
          attributes: Schema.optionalKey(Schema.Unknown),
          clientConsents: Schema.optionalKey(Schema.Array(UserConsentRepresentationSchema)),
          clientRoles: Schema.optionalKey(Schema.Unknown),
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
          credentials: Schema.optionalKey(Schema.Array(CredentialRepresentationSchema)),
          disableableCredentialTypes: Schema.optionalKey(Schema.Array(Schema.String)),
          email: Schema.optionalKey(Schema.String),
          emailVerified: Schema.optionalKey(Schema.Boolean),
          enabled: Schema.optionalKey(Schema.Boolean),
          federatedIdentities: Schema.optionalKey(
            Schema.Array(FederatedIdentityRepresentationSchema),
          ),
          federationLink: Schema.optionalKey(Schema.String),
          firstName: Schema.optionalKey(Schema.String),
          groups: Schema.optionalKey(Schema.Array(Schema.String)),
          id: Schema.optionalKey(Schema.String),
          lastName: Schema.optionalKey(Schema.String),
          notBefore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          origin: Schema.optionalKey(Schema.String),
          realmRoles: Schema.optionalKey(Schema.Array(Schema.String)),
          requiredActions: Schema.optionalKey(Schema.Array(Schema.String)),
          self: Schema.optionalKey(Schema.String),
          serviceAccountClientId: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersManagementPermissions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String })))
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersManagementPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          enabled: Schema.optionalKey(Schema.Boolean),
          resource: Schema.optionalKey(Schema.String),
          scopePermissions: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagementPermissionReferenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          email: Schema.optionalKey(Schema.String),
          firstName: Schema.optionalKey(Schema.String),
          lastName: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          access: Schema.optionalKey(Schema.Unknown),
          attributes: Schema.optionalKey(Schema.Unknown),
          clientConsents: Schema.optionalKey(Schema.Array(UserConsentRepresentationSchema)),
          clientRoles: Schema.optionalKey(Schema.Unknown),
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
          credentials: Schema.optionalKey(Schema.Array(CredentialRepresentationSchema)),
          disableableCredentialTypes: Schema.optionalKey(Schema.Array(Schema.String)),
          email: Schema.optionalKey(Schema.String),
          emailVerified: Schema.optionalKey(Schema.Boolean),
          enabled: Schema.optionalKey(Schema.Boolean),
          federatedIdentities: Schema.optionalKey(
            Schema.Array(FederatedIdentityRepresentationSchema),
          ),
          federationLink: Schema.optionalKey(Schema.String),
          firstName: Schema.optionalKey(Schema.String),
          groups: Schema.optionalKey(Schema.Array(Schema.String)),
          lastName: Schema.optionalKey(Schema.String),
          notBefore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          origin: Schema.optionalKey(Schema.String),
          realmRoles: Schema.optionalKey(Schema.Array(Schema.String)),
          requiredActions: Schema.optionalKey(Schema.Array(Schema.String)),
          self: Schema.optionalKey(Schema.String),
          serviceAccountClientId: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmUsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdConfiguredUserStorageCredentialTypes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdConsents: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmUsersIdConsentsClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CredentialRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmUsersIdCredentialsCredentialId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, credentialId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdCredentialsCredentialIdMoveAfterNewPreviousCredentialId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          credentialId: Schema.String,
          newPreviousCredentialId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdCredentialsCredentialIdMoveToFirst: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, credentialId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersIdCredentialsCredentialIdUserLabel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, credentialId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersIdDisableCredentialTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          body: Schema.Array(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersIdExecuteActionsEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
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
  getRealmUsersIdFederatedIdentity: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(FederatedIdentityRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdFederatedIdentityProvider: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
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
  deleteRealmUsersIdFederatedIdentityProvider: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, provider: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          briefRepresentation: Schema.optionalKey(Schema.Boolean),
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
  getRealmUsersIdGroupsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersIdGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, groupId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmUsersIdGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, groupId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdImpersonation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdLogout: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdOfflineSessionsClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, clientId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSessionRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersIdResetPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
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
          credentialData: Schema.optionalKey(Schema.String),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          secretData: Schema.optionalKey(Schema.String),
          temporary: Schema.optionalKey(Schema.Boolean),
          type: Schema.optionalKey(Schema.String),
          userLabel: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MappingsRepresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappingsClientsClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdRoleMappingsClientsClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          client: Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmUsersIdRoleMappingsClientsClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          client: Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappingsClientsClientAvailable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappingsClientsClientComposite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ realm: Schema.String, id: Schema.String, client: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappingsRealm: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRealmUsersIdRoleMappingsRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRealmUsersIdRoleMappingsRealm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          body: Schema.Array(RoleRepresentationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappingsRealmAvailable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdRoleMappingsRealmComposite: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRealmUsersIdSendVerifyEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm: Schema.String,
          id: Schema.String,
          client_id: Schema.optionalKey(Schema.String),
          redirect_uri: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRealmUsersIdSessions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ realm: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSessionRepresentationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

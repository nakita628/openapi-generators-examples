import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  APIKeyRequestSchema,
  APIKeyResponseSchema,
  APIKeySchema,
  ActionDataSchema,
  ActionRequestSchema,
  ActionResponseSchema,
  ApplicationOAuthScopeResponseSchema,
  ApplicationOAuthScopeSchema,
  ApplicationRequestSchema,
  ApplicationResponseSchema,
  ApplicationRoleSchema,
  ApplicationSchema,
  ApplicationSearchRequestSchema,
  ApplicationSearchResponseSchema,
  AuditLogRequestSchema,
  AuditLogResponseSchema,
  AuditLogSearchRequestSchema,
  AuditLogSearchResponseSchema,
  BaseConnectorConfigurationSchema,
  BaseMessengerConfigurationSchema,
  ChangePasswordRequestSchema,
  ChangePasswordResponseSchema,
  CimdClientRegistrationResponseSchema,
  CimdClientRegistrationSearchRequestSchema,
  CimdClientRegistrationSearchResponseSchema,
  CimdDomainOAuthScopeResponseSchema,
  CimdDomainOAuthScopeSchema,
  CimdDomainRequestSchema,
  CimdDomainResponseSchema,
  CimdDomainSchema,
  CimdDomainSearchRequestSchema,
  CimdDomainSearchResponseSchema,
  ConnectorRequestSchema,
  ConnectorResponseSchema,
  ConsentRequestSchema,
  ConsentResponseSchema,
  ConsentSchema,
  ConsentSearchRequestSchema,
  ConsentSearchResponseSchema,
  DailyActiveUserReportResponseSchema,
  EmailAddressSchema,
  EmailTemplateRequestSchema,
  EmailTemplateResponseSchema,
  EmailTemplateSchema,
  EmailTemplateSearchRequestSchema,
  EmailTemplateSearchResponseSchema,
  EntityGrantResponseSchema,
  EntityGrantSchema,
  EntityGrantSearchRequestSchema,
  EntityGrantSearchResponseSchema,
  EntityRequestSchema,
  EntityResponseSchema,
  EntitySchema,
  EntitySearchRequestSchema,
  EntitySearchResponseSchema,
  EntityTypePermissionSchema,
  EntityTypeRequestSchema,
  EntityTypeResponseSchema,
  EntityTypeSchema,
  EntityTypeSearchRequestSchema,
  EntityTypeSearchResponseSchema,
  EventInfoSchema,
  EventLogResponseSchema,
  EventLogSearchRequestSchema,
  EventLogSearchResponseSchema,
  FamilyEmailRequestSchema,
  FamilyMemberSchema,
  FamilyRequestSchema,
  FamilyResponseSchema,
  ForgotPasswordRequestSchema,
  ForgotPasswordResponseSchema,
  FormFieldRequestSchema,
  FormFieldResponseSchema,
  FormFieldSchema,
  FormRequestSchema,
  FormResponseSchema,
  FormSchema,
  GroupMemberSearchRequestSchema,
  GroupMemberSearchResponseSchema,
  GroupRequestSchema,
  GroupResponseSchema,
  GroupSchema,
  GroupSearchRequestSchema,
  GroupSearchResponseSchema,
  IPAccessControlListRequestSchema,
  IPAccessControlListResponseSchema,
  IPAccessControlListSchema,
  IPAccessControlListSearchRequestSchema,
  IPAccessControlListSearchResponseSchema,
  IdentityProviderConnectionTestRequestSchema,
  IdentityProviderConnectionTestResponseSchema,
  IdentityProviderFieldSchema,
  IdentityProviderLinkRequestSchema,
  IdentityProviderLinkResponseSchema,
  IdentityProviderLoginRequestSchema,
  IdentityProviderPendingLinkResponseSchema,
  IdentityProviderRequestSchema,
  IdentityProviderResponseSchema,
  IdentityProviderSearchRequestSchema,
  IdentityProviderSearchResponseSchema,
  IdentityProviderStartLoginRequestSchema,
  IdentityProviderStartLoginResponseSchema,
  ImportRequestSchema,
  IntegrationRequestSchema,
  IntegrationResponseSchema,
  IssueResponseSchema,
  JWTRefreshResponseSchema,
  JWTVendRequestSchema,
  JWTVendResponseSchema,
  KeyRequestSchema,
  KeyResponseSchema,
  KeySchema,
  KeySearchRequestSchema,
  KeySearchResponseSchema,
  LambdaRequestSchema,
  LambdaResponseSchema,
  LambdaSchema,
  LambdaSearchRequestSchema,
  LambdaSearchResponseSchema,
  LocaleSchema,
  LoginPingRequestSchema,
  LoginRecordSearchRequestSchema,
  LoginRecordSearchResponseSchema,
  LoginReportResponseSchema,
  LoginRequestSchema,
  LoginResponseSchema,
  LookupResponseSchema,
  MemberDeleteRequestSchema,
  MemberRequestSchema,
  MemberResponseSchema,
  MessageTemplateRequestSchema,
  MessageTemplateResponseSchema,
  MessageTemplateSchema,
  MessageTypeSchema,
  MessengerRequestSchema,
  MessengerResponseSchema,
  MonthlyActiveUserReportResponseSchema,
  OAuthConfigurationResponseSchema,
  PasswordTypeSchema,
  PasswordValidationRulesResponseSchema,
  PasswordlessLoginRequestSchema,
  PasswordlessSendRequestSchema,
  PasswordlessStartRequestSchema,
  PasswordlessStartResponseSchema,
  PendingResponseSchema,
  PreviewMessageTemplateRequestSchema,
  PreviewMessageTemplateResponseSchema,
  PreviewRequestSchema,
  PreviewResponseSchema,
  PublicKeyResponseSchema,
  ReactorMetricsResponseSchema,
  ReactorRequestSchema,
  ReactorResponseSchema,
  RecentLoginResponseSchema,
  RefreshRequestSchema,
  RefreshTokenImportRequestSchema,
  RefreshTokenResponseSchema,
  RegistrationReportResponseSchema,
  RegistrationRequestSchema,
  RegistrationResponseSchema,
  ReindexRequestSchema,
  SearchRequestSchema,
  SearchResponseSchema,
  SecretResponseSchema,
  SendResponseSchema,
  SendSetPasswordIdentityTypeSchema,
  StatusResponseSchema,
  SystemConfigurationRequestSchema,
  SystemConfigurationResponseSchema,
  TenantManagerConfigurationRequestSchema,
  TenantManagerConfigurationResponseSchema,
  TenantManagerIdentityProviderTypeConfigurationResponseSchema,
  TenantManagerIdentityProviderTypeConfigurationSchema,
  TenantRequestSchema,
  TenantResponseSchema,
  TenantSchema,
  TenantSearchRequestSchema,
  TenantSearchResponseSchema,
  ThemeRequestSchema,
  ThemeResponseSchema,
  ThemeSchema,
  ThemeSearchRequestSchema,
  ThemeSearchResponseSchema,
  TotalsReportResponseSchema,
  TwoFactorLoginRequestSchema,
  TwoFactorRecoveryCodeResponseSchema,
  TwoFactorResponseSchema,
  TwoFactorSendRequestSchema,
  TwoFactorStartRequestSchema,
  TwoFactorStartResponseSchema,
  TwoFactorStatusRequestSchema,
  TwoFactorStatusResponseSchema,
  UserActionReasonRequestSchema,
  UserActionReasonResponseSchema,
  UserActionReasonSchema,
  UserActionRequestSchema,
  UserActionResponseSchema,
  UserActionSchema,
  UserCommentRequestSchema,
  UserCommentResponseSchema,
  UserCommentSearchRequestSchema,
  UserCommentSearchResponseSchema,
  UserConsentRequestSchema,
  UserConsentResponseSchema,
  UserConsentSchema,
  UserDeleteResponseSchema,
  UserRegistrationSchema,
  UserRequestSchema,
  UserResponseSchema,
  UserSchema,
  ValidateResponseSchema,
  VerifyCompleteRequestSchema,
  VerifyCompleteResponseSchema,
  VerifyEmailRequestSchema,
  VerifyEmailResponseSchema,
  VerifyRegistrationRequestSchema,
  VerifyRegistrationResponseSchema,
  VerifyRequestSchema,
  VerifySendRequestSchema,
  VerifyStartRequestSchema,
  VerifyStartResponseSchema,
  VersionResponseSchema,
  WebAuthnAssertResponseSchema,
  WebAuthnCredentialImportRequestSchema,
  WebAuthnCredentialResponseSchema,
  WebAuthnLoginRequestSchema,
  WebAuthnRegisterCompleteRequestSchema,
  WebAuthnRegisterCompleteResponseSchema,
  WebAuthnRegisterStartRequestSchema,
  WebAuthnRegisterStartResponseSchema,
  WebAuthnStartRequestSchema,
  WebAuthnStartResponseSchema,
  WebhookAttemptLogResponseSchema,
  WebhookEventLogResponseSchema,
  WebhookEventLogSearchRequestSchema,
  WebhookEventLogSearchResponseSchema,
  WebhookRequestSchema,
  WebhookResponseSchema,
  WebhookSchema,
  WebhookSearchRequestSchema,
  WebhookSearchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiApiKey: t.procedure
    .input(Schema.toStandardSchemaV1(APIKeyRequestSchema))
    .output(Schema.toStandardSchemaV1(APIKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiApiKeyKeyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ keyId: Schema.String })))
    .output(Schema.toStandardSchemaV1(APIKeyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiApiKeyKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keyId: Schema.String,
          apiKey: Schema.optionalKey(APIKeySchema),
          sourceKeyId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApiKeyKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keyId: Schema.String,
          apiKey: Schema.optionalKey(APIKeySchema),
          sourceKeyId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiApiKeyKeyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ keyId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiApiKeyKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keyId: Schema.String,
          apiKey: Schema.optionalKey(APIKeySchema),
          sourceKeyId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiApplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ inactive: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(ApplicationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplication: t.procedure
    .input(Schema.toStandardSchemaV1(ApplicationRequestSchema))
    .output(Schema.toStandardSchemaV1(ApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplicationSearch: t.procedure
    .input(Schema.toStandardSchemaV1(ApplicationSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(ApplicationSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiApplicationApplicationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ applicationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApplicationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiApplicationApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.String,
          reactivate: Schema.optionalKey(Schema.String),
          application: Schema.optionalKey(ApplicationSchema),
          role: Schema.optionalKey(ApplicationRoleSchema),
          sourceApplicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplicationApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.String,
          application: Schema.optionalKey(ApplicationSchema),
          role: Schema.optionalKey(ApplicationRoleSchema),
          sourceApplicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiApplicationApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hardDelete: Schema.optionalKey(Schema.String),
          applicationId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiApplicationApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.String,
          application: Schema.optionalKey(ApplicationSchema),
          role: Schema.optionalKey(ApplicationRoleSchema),
          sourceApplicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiApplicationApplicationIdOauthConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ applicationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OAuthConfigurationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplicationApplicationIdRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.String,
          application: Schema.optionalKey(ApplicationSchema),
          role: Schema.optionalKey(ApplicationRoleSchema),
          sourceApplicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiApplicationApplicationIdRoleRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.String,
          roleId: Schema.String,
          application: Schema.optionalKey(ApplicationSchema),
          role: Schema.optionalKey(ApplicationRoleSchema),
          sourceApplicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplicationApplicationIdRoleRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.String,
          roleId: Schema.String,
          application: Schema.optionalKey(ApplicationSchema),
          role: Schema.optionalKey(ApplicationRoleSchema),
          sourceApplicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiApplicationApplicationIdRoleRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationId: Schema.String, roleId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiApplicationApplicationIdRoleRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.String,
          roleId: Schema.String,
          application: Schema.optionalKey(ApplicationSchema),
          role: Schema.optionalKey(ApplicationRoleSchema),
          sourceApplicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplicationApplicationIdScope: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.String,
          scope: Schema.optionalKey(ApplicationOAuthScopeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationOAuthScopeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiApplicationApplicationIdScopeScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationId: Schema.String, scopeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationOAuthScopeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiApplicationApplicationIdScopeScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.String,
          scopeId: Schema.String,
          scope: Schema.optionalKey(ApplicationOAuthScopeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationOAuthScopeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplicationApplicationIdScopeScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.String,
          scopeId: Schema.String,
          scope: Schema.optionalKey(ApplicationOAuthScopeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationOAuthScopeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiApplicationApplicationIdScopeScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationId: Schema.String, scopeId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiApplicationApplicationIdScopeScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.String,
          scopeId: Schema.String,
          scope: Schema.optionalKey(ApplicationOAuthScopeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationOAuthScopeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCimdDomain: t.procedure
    .output(Schema.toStandardSchemaV1(CimdDomainResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCimdDomain: t.procedure
    .input(Schema.toStandardSchemaV1(CimdDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(CimdDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCimdDomainSearch: t.procedure
    .input(Schema.toStandardSchemaV1(CimdDomainSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(CimdDomainSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCimdDomainDomainId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String })))
    .output(Schema.toStandardSchemaV1(CimdDomainResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCimdDomainDomainId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ domainId: Schema.String, domain: Schema.optionalKey(CimdDomainSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CimdDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCimdDomainDomainId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ domainId: Schema.String, domain: Schema.optionalKey(CimdDomainSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CimdDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCimdDomainDomainId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCimdDomainDomainId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ domainId: Schema.String, domain: Schema.optionalKey(CimdDomainSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CimdDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCimdDomainDomainIdScope: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainId: Schema.String,
          scope: Schema.optionalKey(CimdDomainOAuthScopeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CimdDomainOAuthScopeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCimdDomainDomainIdScopeScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String, scopeId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(CimdDomainOAuthScopeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCimdDomainDomainIdScopeScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainId: Schema.String,
          scopeId: Schema.String,
          scope: Schema.optionalKey(CimdDomainOAuthScopeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CimdDomainOAuthScopeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCimdDomainDomainIdScopeScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainId: Schema.String,
          scopeId: Schema.String,
          scope: Schema.optionalKey(CimdDomainOAuthScopeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CimdDomainOAuthScopeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCimdDomainDomainIdScopeScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String, scopeId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCimdDomainDomainIdScopeScopeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainId: Schema.String,
          scopeId: Schema.String,
          scope: Schema.optionalKey(CimdDomainOAuthScopeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CimdDomainOAuthScopeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCimdRegistrationSearch: t.procedure
    .input(Schema.toStandardSchemaV1(CimdClientRegistrationSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(CimdClientRegistrationSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCimdRegistrationRegistrationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ registrationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(CimdClientRegistrationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCimdRegistrationRegistrationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ registrationId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConnector: t.procedure
    .output(Schema.toStandardSchemaV1(ConnectorResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConnector: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectorRequestSchema))
    .output(Schema.toStandardSchemaV1(ConnectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConnectorConnectorId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ connectorId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ConnectorResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiConnectorConnectorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectorId: Schema.String,
          connector: Schema.optionalKey(BaseConnectorConfigurationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConnectorConnectorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectorId: Schema.String,
          connector: Schema.optionalKey(BaseConnectorConfigurationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiConnectorConnectorId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ connectorId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiConnectorConnectorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectorId: Schema.String,
          connector: Schema.optionalKey(BaseConnectorConfigurationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConsent: t.procedure.output(Schema.toStandardSchemaV1(ConsentResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiConsent: t.procedure
    .input(Schema.toStandardSchemaV1(ConsentRequestSchema))
    .output(Schema.toStandardSchemaV1(ConsentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConsentSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          numberOfResults: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          startRow: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsentSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConsentSearch: t.procedure
    .input(Schema.toStandardSchemaV1(ConsentSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(ConsentSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConsentConsentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ consentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ConsentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiConsentConsentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ consentId: Schema.String, consent: Schema.optionalKey(ConsentSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConsentConsentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ consentId: Schema.String, consent: Schema.optionalKey(ConsentSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiConsentConsentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ consentId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiConsentConsentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ consentId: Schema.String, consent: Schema.optionalKey(ConsentSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEmailSendEmailTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          emailTemplateId: Schema.String,
          applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          bccAddresses: Schema.optionalKey(Schema.Array(Schema.String)),
          ccAddresses: Schema.optionalKey(Schema.Array(Schema.String)),
          preferredLanguages: Schema.optionalKey(Schema.Array(LocaleSchema)),
          requestData: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          toAddresses: Schema.optionalKey(Schema.Array(EmailAddressSchema)),
          userIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SendResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEmailTemplate: t.procedure
    .output(Schema.toStandardSchemaV1(EmailTemplateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEmailTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(EmailTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(EmailTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEmailTemplatePreview: t.procedure
    .input(Schema.toStandardSchemaV1(PreviewRequestSchema))
    .output(Schema.toStandardSchemaV1(PreviewResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEmailTemplateSearch: t.procedure
    .input(Schema.toStandardSchemaV1(EmailTemplateSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(EmailTemplateSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEmailTemplateEmailTemplateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ emailTemplateId: Schema.String })))
    .output(Schema.toStandardSchemaV1(EmailTemplateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiEmailTemplateEmailTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          emailTemplateId: Schema.String,
          emailTemplate: Schema.optionalKey(EmailTemplateSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmailTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEmailTemplateEmailTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          emailTemplateId: Schema.String,
          emailTemplate: Schema.optionalKey(EmailTemplateSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmailTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiEmailTemplateEmailTemplateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ emailTemplateId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiEmailTemplateEmailTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          emailTemplateId: Schema.String,
          emailTemplate: Schema.optionalKey(EmailTemplateSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmailTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEntity: t.procedure
    .input(Schema.toStandardSchemaV1(EntityRequestSchema))
    .output(Schema.toStandardSchemaV1(EntityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntityGrantSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entityId: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
          numberOfResults: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          startRow: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityGrantSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEntityGrantSearch: t.procedure
    .input(Schema.toStandardSchemaV1(EntityGrantSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(EntityGrantSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntitySearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(EntitySearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiEntitySearch: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiEntitySearch: t.procedure
    .input(Schema.toStandardSchemaV1(EntitySearchRequestSchema))
    .output(Schema.toStandardSchemaV1(EntitySearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntityType: t.procedure
    .output(Schema.toStandardSchemaV1(EntityTypeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEntityType: t.procedure
    .input(Schema.toStandardSchemaV1(EntityTypeRequestSchema))
    .output(Schema.toStandardSchemaV1(EntityTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntityTypeSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          numberOfResults: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          startRow: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityTypeSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEntityTypeSearch: t.procedure
    .input(Schema.toStandardSchemaV1(EntityTypeSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(EntityTypeSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntityTypeEntityTypeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ entityTypeId: Schema.String })))
    .output(Schema.toStandardSchemaV1(EntityTypeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiEntityTypeEntityTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entityTypeId: Schema.String,
          entityType: Schema.optionalKey(EntityTypeSchema),
          permission: Schema.optionalKey(EntityTypePermissionSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEntityTypeEntityTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entityTypeId: Schema.String,
          entityType: Schema.optionalKey(EntityTypeSchema),
          permission: Schema.optionalKey(EntityTypePermissionSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiEntityTypeEntityTypeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ entityTypeId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiEntityTypeEntityTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entityTypeId: Schema.String,
          entityType: Schema.optionalKey(EntityTypeSchema),
          permission: Schema.optionalKey(EntityTypePermissionSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEntityTypeEntityTypeIdPermission: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entityTypeId: Schema.String,
          entityType: Schema.optionalKey(EntityTypeSchema),
          permission: Schema.optionalKey(EntityTypePermissionSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiEntityTypeEntityTypeIdPermissionPermissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entityTypeId: Schema.String,
          permissionId: Schema.String,
          entityType: Schema.optionalKey(EntityTypeSchema),
          permission: Schema.optionalKey(EntityTypePermissionSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEntityTypeEntityTypeIdPermissionPermissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entityTypeId: Schema.String,
          permissionId: Schema.String,
          entityType: Schema.optionalKey(EntityTypeSchema),
          permission: Schema.optionalKey(EntityTypePermissionSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiEntityTypeEntityTypeIdPermissionPermissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ entityTypeId: Schema.String, permissionId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiEntityTypeEntityTypeIdPermissionPermissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entityTypeId: Schema.String,
          permissionId: Schema.String,
          entityType: Schema.optionalKey(EntityTypeSchema),
          permission: Schema.optionalKey(EntityTypePermissionSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntityEntityId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ entityId: Schema.String })))
    .output(Schema.toStandardSchemaV1(EntityResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiEntityEntityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ entityId: Schema.String, entity: Schema.optionalKey(EntitySchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEntityEntityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ entityId: Schema.String, entity: Schema.optionalKey(EntitySchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiEntityEntityId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ entityId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiEntityEntityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ entityId: Schema.String, entity: Schema.optionalKey(EntitySchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntityEntityIdGrant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipientEntityId: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
          entityId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityGrantResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEntityEntityIdGrant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ entityId: Schema.String, grant: Schema.optionalKey(EntityGrantSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiEntityEntityIdGrant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipientEntityId: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
          entityId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiForm: t.procedure.output(Schema.toStandardSchemaV1(FormResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiForm: t.procedure
    .input(Schema.toStandardSchemaV1(FormRequestSchema))
    .output(Schema.toStandardSchemaV1(FormResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFormField: t.procedure
    .output(Schema.toStandardSchemaV1(FormFieldResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFormField: t.procedure
    .input(Schema.toStandardSchemaV1(FormFieldRequestSchema))
    .output(Schema.toStandardSchemaV1(FormFieldResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFormFieldFieldId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String })))
    .output(Schema.toStandardSchemaV1(FormFieldResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiFormFieldFieldId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          field: Schema.optionalKey(FormFieldSchema),
          fields: Schema.optionalKey(Schema.Array(FormFieldSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FormFieldResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFormFieldFieldId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          field: Schema.optionalKey(FormFieldSchema),
          fields: Schema.optionalKey(Schema.Array(FormFieldSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FormFieldResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiFormFieldFieldId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiFormFieldFieldId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          field: Schema.optionalKey(FormFieldSchema),
          fields: Schema.optionalKey(Schema.Array(FormFieldSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FormFieldResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFormFormId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ formId: Schema.String })))
    .output(Schema.toStandardSchemaV1(FormResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiFormFormId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ formId: Schema.String, form: Schema.optionalKey(FormSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FormResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFormFormId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ formId: Schema.String, form: Schema.optionalKey(FormSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FormResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiFormFormId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ formId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiFormFormId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ formId: Schema.String, form: Schema.optionalKey(FormSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FormResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroup: t.procedure.output(Schema.toStandardSchemaV1(GroupResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiGroup: t.procedure
    .input(Schema.toStandardSchemaV1(GroupRequestSchema))
    .output(Schema.toStandardSchemaV1(GroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiGroupMember: t.procedure
    .input(Schema.toStandardSchemaV1(MemberRequestSchema))
    .output(Schema.toStandardSchemaV1(MemberResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiGroupMember: t.procedure
    .input(Schema.toStandardSchemaV1(MemberRequestSchema))
    .output(Schema.toStandardSchemaV1(MemberResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiGroupMember: t.procedure
    .input(Schema.toStandardSchemaV1(MemberDeleteRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiGroupMemberSearch: t.procedure
    .input(Schema.toStandardSchemaV1(GroupMemberSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(GroupMemberSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiGroupSearch: t.procedure
    .input(Schema.toStandardSchemaV1(GroupSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(GroupSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroupGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiGroupGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String,
          group: Schema.optionalKey(GroupSchema),
          roleIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiGroupGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String,
          group: Schema.optionalKey(GroupSchema),
          roleIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiGroupGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiGroupGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String,
          group: Schema.optionalKey(GroupSchema),
          roleIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHealth: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiIdentityProvider: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(IdentityProviderResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityProvider: t.procedure
    .input(Schema.toStandardSchemaV1(IdentityProviderRequestSchema))
    .output(Schema.toStandardSchemaV1(IdentityProviderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIdentityProviderLink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identityProviderId: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
          identityProviderUserId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdentityProviderLinkResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityProviderLink: t.procedure
    .input(Schema.toStandardSchemaV1(IdentityProviderLinkRequestSchema))
    .output(Schema.toStandardSchemaV1(IdentityProviderLinkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiIdentityProviderLink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identityProviderId: Schema.optionalKey(Schema.String),
          identityProviderUserId: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdentityProviderLinkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIdentityProviderLinkPendingPendingLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.optionalKey(Schema.String), pendingLinkId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdentityProviderPendingLinkResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityProviderLogin: t.procedure
    .input(Schema.toStandardSchemaV1(IdentityProviderLoginRequestSchema))
    .output(Schema.toStandardSchemaV1(LoginResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIdentityProviderLookup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.optionalKey(Schema.String),
          tenantId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LookupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIdentityProviderSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          numberOfResults: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          startRow: Schema.optionalKey(Schema.String),
          tenantId: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdentityProviderSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityProviderSearch: t.procedure
    .input(Schema.toStandardSchemaV1(IdentityProviderSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(IdentityProviderSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityProviderStart: t.procedure
    .input(Schema.toStandardSchemaV1(IdentityProviderStartLoginRequestSchema))
    .output(Schema.toStandardSchemaV1(IdentityProviderStartLoginResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIdentityProviderTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionTestId: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdentityProviderConnectionTestResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityProviderTest: t.procedure
    .input(Schema.toStandardSchemaV1(IdentityProviderConnectionTestRequestSchema))
    .output(Schema.toStandardSchemaV1(IdentityProviderConnectionTestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIdentityProviderIdentityProviderId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ identityProviderId: Schema.String })))
    .output(Schema.toStandardSchemaV1(IdentityProviderResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiIdentityProviderIdentityProviderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identityProviderId: Schema.String,
          identityProvider: Schema.optionalKey(IdentityProviderFieldSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdentityProviderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityProviderIdentityProviderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identityProviderId: Schema.String,
          identityProvider: Schema.optionalKey(IdentityProviderFieldSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdentityProviderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiIdentityProviderIdentityProviderId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ identityProviderId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiIdentityProviderIdentityProviderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identityProviderId: Schema.String,
          identityProvider: Schema.optionalKey(IdentityProviderFieldSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdentityProviderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityVerify: t.procedure
    .input(Schema.toStandardSchemaV1(VerifyRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityVerifyComplete: t.procedure
    .input(Schema.toStandardSchemaV1(VerifyCompleteRequestSchema))
    .output(Schema.toStandardSchemaV1(VerifyCompleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityVerifySend: t.procedure
    .input(Schema.toStandardSchemaV1(VerifySendRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityVerifyStart: t.procedure
    .input(Schema.toStandardSchemaV1(VerifyStartRequestSchema))
    .output(Schema.toStandardSchemaV1(VerifyStartResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIntegration: t.procedure
    .output(Schema.toStandardSchemaV1(IntegrationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiIntegration: t.procedure
    .input(Schema.toStandardSchemaV1(IntegrationRequestSchema))
    .output(Schema.toStandardSchemaV1(IntegrationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiIntegration: t.procedure
    .input(Schema.toStandardSchemaV1(IntegrationRequestSchema))
    .output(Schema.toStandardSchemaV1(IntegrationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIpAcl: t.procedure
    .input(Schema.toStandardSchemaV1(IPAccessControlListRequestSchema))
    .output(Schema.toStandardSchemaV1(IPAccessControlListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIpAclSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          numberOfResults: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          startRow: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IPAccessControlListSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIpAclSearch: t.procedure
    .input(Schema.toStandardSchemaV1(IPAccessControlListSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(IPAccessControlListSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiIpAclAccessControlListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accessControlListId: Schema.String,
          ipAccessControlList: Schema.optionalKey(IPAccessControlListSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IPAccessControlListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIpAclAccessControlListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accessControlListId: Schema.String,
          ipAccessControlList: Schema.optionalKey(IPAccessControlListSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IPAccessControlListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiIpAclAccessControlListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accessControlListId: Schema.String,
          ipAccessControlList: Schema.optionalKey(IPAccessControlListSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IPAccessControlListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIpAclIpAccessControlListId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ipAccessControlListId: Schema.String })))
    .output(Schema.toStandardSchemaV1(IPAccessControlListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiIpAclIpAccessControlListId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ipAccessControlListId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJwtIssue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.optionalKey(Schema.String),
          refreshToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJwtPublicKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.optionalKey(Schema.String),
          kid: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicKeyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJwtReconcile: t.procedure
    .input(Schema.toStandardSchemaV1(IdentityProviderLoginRequestSchema))
    .output(Schema.toStandardSchemaV1(LoginResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJwtRefresh: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(RefreshTokenResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJwtRefresh: t.procedure
    .input(Schema.toStandardSchemaV1(RefreshRequestSchema))
    .output(Schema.toStandardSchemaV1(JWTRefreshResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiJwtRefresh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          applicationId: Schema.optionalKey(Schema.String),
          token: Schema.optionalKey(Schema.String),
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJwtRefreshTokenId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String })))
    .output(Schema.toStandardSchemaV1(RefreshTokenResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiJwtRefreshTokenId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJwtValidate: t.procedure
    .output(Schema.toStandardSchemaV1(ValidateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJwtVend: t.procedure
    .input(Schema.toStandardSchemaV1(JWTVendRequestSchema))
    .output(Schema.toStandardSchemaV1(JWTVendResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKey: t.procedure.output(Schema.toStandardSchemaV1(KeyResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiKeyGenerate: t.procedure
    .input(Schema.toStandardSchemaV1(KeyRequestSchema))
    .output(Schema.toStandardSchemaV1(KeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeyGenerateKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ keyId: Schema.String, key: Schema.optionalKey(KeySchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeyImport: t.procedure
    .input(Schema.toStandardSchemaV1(KeyRequestSchema))
    .output(Schema.toStandardSchemaV1(KeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeyImportKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ keyId: Schema.String, key: Schema.optionalKey(KeySchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeySearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          algorithm: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          numberOfResults: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          startRow: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KeySearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeySearch: t.procedure
    .input(Schema.toStandardSchemaV1(KeySearchRequestSchema))
    .output(Schema.toStandardSchemaV1(KeySearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeyKeyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ keyId: Schema.String })))
    .output(Schema.toStandardSchemaV1(KeyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiKeyKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ keyId: Schema.String, key: Schema.optionalKey(KeySchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiKeyKeyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ keyId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLambda: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(LambdaResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLambda: t.procedure
    .input(Schema.toStandardSchemaV1(LambdaRequestSchema))
    .output(Schema.toStandardSchemaV1(LambdaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLambdaSearch: t.procedure
    .input(Schema.toStandardSchemaV1(LambdaSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(LambdaSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLambdaLambdaId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ lambdaId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LambdaResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLambdaLambdaId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ lambdaId: Schema.String, lambda: Schema.optionalKey(LambdaSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LambdaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLambdaLambdaId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ lambdaId: Schema.String, lambda: Schema.optionalKey(LambdaSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LambdaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLambdaLambdaId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ lambdaId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLambdaLambdaId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ lambdaId: Schema.String, lambda: Schema.optionalKey(LambdaSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LambdaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLogin: t.procedure
    .input(Schema.toStandardSchemaV1(LoginPingRequestSchema))
    .output(Schema.toStandardSchemaV1(LoginResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogin: t.procedure
    .input(Schema.toStandardSchemaV1(LoginRequestSchema))
    .output(Schema.toStandardSchemaV1(LoginResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLoginUserIdApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ipAddress: Schema.optionalKey(Schema.String),
          userId: Schema.String,
          applicationId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoginResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogout: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          global: Schema.optionalKey(Schema.String),
          refreshToken: Schema.optionalKey(Schema.String),
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMessageTemplate: t.procedure
    .output(Schema.toStandardSchemaV1(MessageTemplateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMessageTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(MessageTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(MessageTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMessageTemplatePreview: t.procedure
    .input(Schema.toStandardSchemaV1(PreviewMessageTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(PreviewMessageTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMessageTemplateMessageTemplateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ messageTemplateId: Schema.String })))
    .output(Schema.toStandardSchemaV1(MessageTemplateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMessageTemplateMessageTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageTemplateId: Schema.String,
          messageTemplate: Schema.optionalKey(MessageTemplateSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMessageTemplateMessageTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageTemplateId: Schema.String,
          messageTemplate: Schema.optionalKey(MessageTemplateSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMessageTemplateMessageTemplateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ messageTemplateId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMessageTemplateMessageTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageTemplateId: Schema.String,
          messageTemplate: Schema.optionalKey(MessageTemplateSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMessenger: t.procedure
    .output(Schema.toStandardSchemaV1(MessengerResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMessenger: t.procedure
    .input(Schema.toStandardSchemaV1(MessengerRequestSchema))
    .output(Schema.toStandardSchemaV1(MessengerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMessengerMessengerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ messengerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(MessengerResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMessengerMessengerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messengerId: Schema.String,
          messenger: Schema.optionalKey(BaseMessengerConfigurationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessengerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMessengerMessengerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messengerId: Schema.String,
          messenger: Schema.optionalKey(BaseMessengerConfigurationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessengerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMessengerMessengerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ messengerId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMessengerMessengerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messengerId: Schema.String,
          messenger: Schema.optionalKey(BaseMessengerConfigurationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessengerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPasswordlessLogin: t.procedure
    .input(Schema.toStandardSchemaV1(PasswordlessLoginRequestSchema))
    .output(Schema.toStandardSchemaV1(LoginResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPasswordlessSend: t.procedure
    .input(Schema.toStandardSchemaV1(PasswordlessSendRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPasswordlessStart: t.procedure
    .input(Schema.toStandardSchemaV1(PasswordlessStartRequestSchema))
    .output(Schema.toStandardSchemaV1(PasswordlessStartResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReactor: t.procedure.output(Schema.toStandardSchemaV1(ReactorResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiReactor: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiReactor: t.procedure
    .input(Schema.toStandardSchemaV1(ReactorRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReactor: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiReactorMetrics: t.procedure
    .output(Schema.toStandardSchemaV1(ReactorMetricsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReportDailyActiveUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DailyActiveUserReportResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReportLogin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.optionalKey(Schema.String),
          loginId: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          loginIdTypes: Schema.optionalKey(Schema.Array(Schema.String)),
          userId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LoginReportResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReportMonthlyActiveUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonthlyActiveUserReportResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReportRegistration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegistrationReportResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReportTotals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ excludes: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TotalsReportResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatus: t.procedure.output(Schema.toStandardSchemaV1(StatusResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSystemConfiguration: t.procedure
    .output(Schema.toStandardSchemaV1(SystemConfigurationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiSystemConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(SystemConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(SystemConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSystemConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(SystemConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(SystemConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSystemAuditLog: t.procedure
    .input(Schema.toStandardSchemaV1(AuditLogRequestSchema))
    .output(Schema.toStandardSchemaV1(AuditLogResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSystemAuditLogSearch: t.procedure
    .input(Schema.toStandardSchemaV1(AuditLogSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(AuditLogSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSystemAuditLogAuditLogId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ auditLogId: Schema.String })))
    .output(Schema.toStandardSchemaV1(AuditLogResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSystemEventLogSearch: t.procedure
    .input(Schema.toStandardSchemaV1(EventLogSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(EventLogSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSystemEventLogEventLogId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ eventLogId: Schema.String })))
    .output(Schema.toStandardSchemaV1(EventLogResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSystemLoginRecordSearch: t.procedure
    .input(Schema.toStandardSchemaV1(LoginRecordSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(LoginRecordSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSystemReindex: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSystemReindex: t.procedure
    .input(Schema.toStandardSchemaV1(ReindexRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSystemVersion: t.procedure
    .output(Schema.toStandardSchemaV1(VersionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSystemWebhookAttemptLogWebhookAttemptLogId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webhookAttemptLogId: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebhookAttemptLogResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSystemWebhookEventLogSearch: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookEventLogSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(WebhookEventLogSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSystemWebhookEventLogWebhookEventLogId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webhookEventLogId: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebhookEventLogResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTenant: t.procedure.output(Schema.toStandardSchemaV1(TenantResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiTenant: t.procedure
    .input(Schema.toStandardSchemaV1(TenantRequestSchema))
    .output(Schema.toStandardSchemaV1(TenantResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTenantManager: t.procedure
    .output(Schema.toStandardSchemaV1(TenantManagerConfigurationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTenantManager: t.procedure
    .input(Schema.toStandardSchemaV1(TenantManagerConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(TenantManagerConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTenantManager: t.procedure
    .input(Schema.toStandardSchemaV1(TenantManagerConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(TenantManagerConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTenantManagerIdentityProviderType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String,
          typeConfiguration: Schema.optionalKey(
            TenantManagerIdentityProviderTypeConfigurationSchema,
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TenantManagerIdentityProviderTypeConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTenantManagerIdentityProviderType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String,
          typeConfiguration: Schema.optionalKey(
            TenantManagerIdentityProviderTypeConfigurationSchema,
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TenantManagerIdentityProviderTypeConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTenantManagerIdentityProviderType: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTenantManagerIdentityProviderType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String,
          typeConfiguration: Schema.optionalKey(
            TenantManagerIdentityProviderTypeConfigurationSchema,
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TenantManagerIdentityProviderTypeConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTenantPasswordValidationRules: t.procedure
    .output(Schema.toStandardSchemaV1(PasswordValidationRulesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTenantPasswordValidationRulesTenantId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tenantId: Schema.String })))
    .output(Schema.toStandardSchemaV1(PasswordValidationRulesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTenantSearch: t.procedure
    .input(Schema.toStandardSchemaV1(TenantSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(TenantSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTenantTenantId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tenantId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TenantResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTenantTenantId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenantId: Schema.String,
          sourceTenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          tenant: Schema.optionalKey(TenantSchema),
          webhookIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TenantResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTenantTenantId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenantId: Schema.String,
          sourceTenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          tenant: Schema.optionalKey(TenantSchema),
          webhookIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TenantResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTenantTenantId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenantId: Schema.String,
          async: Schema.optionalKey(Schema.String),
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTenantTenantId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenantId: Schema.String,
          sourceTenantId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          tenant: Schema.optionalKey(TenantSchema),
          webhookIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TenantResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTheme: t.procedure.output(Schema.toStandardSchemaV1(ThemeResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiTheme: t.procedure
    .input(Schema.toStandardSchemaV1(ThemeRequestSchema))
    .output(Schema.toStandardSchemaV1(ThemeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiThemeSearch: t.procedure
    .input(Schema.toStandardSchemaV1(ThemeSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(ThemeSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiThemeThemeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ themeId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ThemeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiThemeThemeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          themeId: Schema.String,
          sourceThemeId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          theme: Schema.optionalKey(ThemeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ThemeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiThemeThemeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          themeId: Schema.String,
          sourceThemeId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          theme: Schema.optionalKey(ThemeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ThemeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiThemeThemeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ themeId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiThemeThemeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          themeId: Schema.String,
          sourceThemeId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          theme: Schema.optionalKey(ThemeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ThemeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTwoFactorLogin: t.procedure
    .input(Schema.toStandardSchemaV1(TwoFactorLoginRequestSchema))
    .output(Schema.toStandardSchemaV1(LoginResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTwoFactorSecret: t.procedure
    .output(Schema.toStandardSchemaV1(SecretResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTwoFactorSend: t.procedure
    .input(Schema.toStandardSchemaV1(TwoFactorSendRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTwoFactorSendTwoFactorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          twoFactorId: Schema.String,
          applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          email: Schema.optionalKey(Schema.String),
          messageType: Schema.optionalKey(MessageTypeSchema),
          method: Schema.optionalKey(Schema.String),
          methodId: Schema.optionalKey(Schema.String),
          mobilePhone: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTwoFactorStart: t.procedure
    .input(Schema.toStandardSchemaV1(TwoFactorStartRequestSchema))
    .output(Schema.toStandardSchemaV1(TwoFactorStartResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTwoFactorStatus: t.procedure
    .input(Schema.toStandardSchemaV1(TwoFactorStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(TwoFactorStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTwoFactorStatusTwoFactorTrustId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          applicationId: Schema.optionalKey(Schema.String),
          twoFactorTrustId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TwoFactorStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          verificationId: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          loginId: Schema.optionalKey(Schema.String),
          loginIdTypes: Schema.optionalKey(Schema.Array(Schema.String)),
          email: Schema.optionalKey(Schema.String),
          changePasswordId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUser: t.procedure
    .input(Schema.toStandardSchemaV1(UserRequestSchema))
    .output(Schema.toStandardSchemaV1(UserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ inactive: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(UserActionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserAction: t.procedure
    .input(Schema.toStandardSchemaV1(UserActionRequestSchema))
    .output(Schema.toStandardSchemaV1(UserActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserActionReason: t.procedure
    .output(Schema.toStandardSchemaV1(UserActionReasonResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserActionReason: t.procedure
    .input(Schema.toStandardSchemaV1(UserActionReasonRequestSchema))
    .output(Schema.toStandardSchemaV1(UserActionReasonResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserActionReasonUserActionReasonId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userActionReasonId: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserActionReasonResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserActionReasonUserActionReasonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userActionReasonId: Schema.String,
          userActionReason: Schema.optionalKey(UserActionReasonSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserActionReasonResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserActionReasonUserActionReasonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userActionReasonId: Schema.String,
          userActionReason: Schema.optionalKey(UserActionReasonSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserActionReasonResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserActionReasonUserActionReasonId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userActionReasonId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUserActionReasonUserActionReasonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userActionReasonId: Schema.String,
          userActionReason: Schema.optionalKey(UserActionReasonSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserActionReasonResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserActionUserActionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userActionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserActionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserActionUserActionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userActionId: Schema.String,
          reactivate: Schema.optionalKey(Schema.String),
          userAction: Schema.optionalKey(UserActionSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserActionUserActionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userActionId: Schema.String,
          userAction: Schema.optionalKey(UserActionSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserActionUserActionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hardDelete: Schema.optionalKey(Schema.String),
          userActionId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUserActionUserActionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userActionId: Schema.String,
          userAction: Schema.optionalKey(UserActionSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(Schema.String),
          preventingLogin: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserAction: t.procedure
    .input(Schema.toStandardSchemaV1(ActionRequestSchema))
    .output(Schema.toStandardSchemaV1(ActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserActionActionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ actionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ActionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserActionActionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actionId: Schema.String,
          action: Schema.optionalKey(ActionDataSchema),
          broadcast: Schema.optionalKey(Schema.Boolean),
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserActionActionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actionId: Schema.String,
          action: Schema.optionalKey(ActionDataSchema),
          broadcast: Schema.optionalKey(Schema.Boolean),
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          hardDelete: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          query: Schema.optionalKey(Schema.String),
          queryString: Schema.optionalKey(Schema.String),
          userIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserChangePassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          loginId: Schema.optionalKey(Schema.String),
          loginIdTypes: Schema.optionalKey(Schema.Array(Schema.String)),
          ipAddress: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserChangePassword: t.procedure
    .input(Schema.toStandardSchemaV1(ChangePasswordRequestSchema))
    .output(Schema.toStandardSchemaV1(ChangePasswordResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserChangePasswordChangePasswordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ipAddress: Schema.optionalKey(Schema.String),
          changePasswordId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserChangePasswordChangePasswordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          changePasswordId: Schema.String,
          applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          currentPassword: Schema.optionalKey(Schema.String),
          loginId: Schema.optionalKey(Schema.String),
          loginIdTypes: Schema.optionalKey(Schema.Array(Schema.String)),
          password: Schema.optionalKey(Schema.String),
          refreshToken: Schema.optionalKey(Schema.String),
          trustChallenge: Schema.optionalKey(Schema.String),
          trustToken: Schema.optionalKey(Schema.String),
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChangePasswordResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserComment: t.procedure
    .input(Schema.toStandardSchemaV1(UserCommentRequestSchema))
    .output(Schema.toStandardSchemaV1(UserCommentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserCommentSearch: t.procedure
    .input(Schema.toStandardSchemaV1(UserCommentSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(UserCommentSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserCommentUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserCommentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserConsent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(UserConsentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserConsent: t.procedure
    .input(Schema.toStandardSchemaV1(UserConsentRequestSchema))
    .output(Schema.toStandardSchemaV1(UserConsentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserConsentUserConsentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userConsentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserConsentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserConsentUserConsentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userConsentId: Schema.String,
          userConsent: Schema.optionalKey(UserConsentSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserConsentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserConsentUserConsentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userConsentId: Schema.String,
          userConsent: Schema.optionalKey(UserConsentSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserConsentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserConsentUserConsentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userConsentId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUserConsentUserConsentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userConsentId: Schema.String,
          userConsent: Schema.optionalKey(UserConsentSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserConsentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserFamily: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(FamilyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserFamily: t.procedure
    .input(Schema.toStandardSchemaV1(FamilyRequestSchema))
    .output(Schema.toStandardSchemaV1(FamilyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserFamilyPending: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ parentEmail: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(PendingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserFamilyRequest: t.procedure
    .input(Schema.toStandardSchemaV1(FamilyEmailRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserFamilyFamilyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ familyId: Schema.String })))
    .output(Schema.toStandardSchemaV1(FamilyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserFamilyFamilyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          familyId: Schema.String,
          familyMember: Schema.optionalKey(FamilyMemberSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FamilyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserFamilyFamilyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          familyId: Schema.String,
          familyMember: Schema.optionalKey(FamilyMemberSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FamilyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserFamilyFamilyIdUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ familyId: Schema.String, userId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserForgotPassword: t.procedure
    .input(Schema.toStandardSchemaV1(ForgotPasswordRequestSchema))
    .output(Schema.toStandardSchemaV1(ForgotPasswordResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserImport: t.procedure
    .input(Schema.toStandardSchemaV1(ImportRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserRecentLogin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RecentLoginResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserRefreshTokenImport: t.procedure
    .input(Schema.toStandardSchemaV1(RefreshTokenImportRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserRegistration: t.procedure
    .input(Schema.toStandardSchemaV1(RegistrationRequestSchema))
    .output(Schema.toStandardSchemaV1(RegistrationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserRegistrationUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          disableDomainBlock: Schema.optionalKey(Schema.Boolean),
          generateAuthenticationToken: Schema.optionalKey(Schema.Boolean),
          registration: Schema.optionalKey(UserRegistrationSchema),
          sendSetPasswordEmail: Schema.optionalKey(Schema.Boolean),
          sendSetPasswordIdentityType: Schema.optionalKey(SendSetPasswordIdentityTypeSchema),
          skipRegistrationVerification: Schema.optionalKey(Schema.Boolean),
          skipVerification: Schema.optionalKey(Schema.Boolean),
          user: Schema.optionalKey(UserSchema),
          verificationIds: Schema.optionalKey(Schema.Array(Schema.String)),
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegistrationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserRegistrationUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          disableDomainBlock: Schema.optionalKey(Schema.Boolean),
          generateAuthenticationToken: Schema.optionalKey(Schema.Boolean),
          registration: Schema.optionalKey(UserRegistrationSchema),
          sendSetPasswordEmail: Schema.optionalKey(Schema.Boolean),
          sendSetPasswordIdentityType: Schema.optionalKey(SendSetPasswordIdentityTypeSchema),
          skipRegistrationVerification: Schema.optionalKey(Schema.Boolean),
          skipVerification: Schema.optionalKey(Schema.Boolean),
          user: Schema.optionalKey(UserSchema),
          verificationIds: Schema.optionalKey(Schema.Array(Schema.String)),
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegistrationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUserRegistrationUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          disableDomainBlock: Schema.optionalKey(Schema.Boolean),
          generateAuthenticationToken: Schema.optionalKey(Schema.Boolean),
          registration: Schema.optionalKey(UserRegistrationSchema),
          sendSetPasswordEmail: Schema.optionalKey(Schema.Boolean),
          sendSetPasswordIdentityType: Schema.optionalKey(SendSetPasswordIdentityTypeSchema),
          skipRegistrationVerification: Schema.optionalKey(Schema.Boolean),
          skipVerification: Schema.optionalKey(Schema.Boolean),
          user: Schema.optionalKey(UserSchema),
          verificationIds: Schema.optionalKey(Schema.Array(Schema.String)),
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegistrationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserRegistrationUserIdApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, applicationId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegistrationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserRegistrationUserIdApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          applicationId: Schema.String,
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserSearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(SearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserSearch: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUserSearch: t.procedure
    .input(Schema.toStandardSchemaV1(SearchRequestSchema))
    .output(Schema.toStandardSchemaV1(SearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserTwoFactorRecoveryCodeUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TwoFactorRecoveryCodeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserTwoFactorRecoveryCodeUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TwoFactorRecoveryCodeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserTwoFactorUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          methodId: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserTwoFactorUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          authenticatorId: Schema.optionalKey(Schema.String),
          code: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          method: Schema.optionalKey(Schema.String),
          mobilePhone: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          secret: Schema.optionalKey(Schema.String),
          secretBase32Encoded: Schema.optionalKey(Schema.String),
          twoFactorId: Schema.optionalKey(Schema.String),
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TwoFactorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserTwoFactorUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          methodId: Schema.optionalKey(Schema.String),
          code: Schema.optionalKey(Schema.String),
          applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserVerifyEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          sendVerifyEmail: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VerifyEmailResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserVerifyEmail: t.procedure
    .input(Schema.toStandardSchemaV1(VerifyEmailRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserVerifyRegistration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String),
          applicationId: Schema.optionalKey(Schema.String),
          sendVerifyPasswordEmail: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VerifyRegistrationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserVerifyRegistration: t.procedure
    .input(Schema.toStandardSchemaV1(VerifyRegistrationRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          reactivate: Schema.optionalKey(Schema.String),
          applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          currentPassword: Schema.optionalKey(Schema.String),
          disableDomainBlock: Schema.optionalKey(Schema.Boolean),
          passwordFieldType: Schema.optionalKey(PasswordTypeSchema),
          sendSetPasswordEmail: Schema.optionalKey(Schema.Boolean),
          sendSetPasswordIdentityType: Schema.optionalKey(SendSetPasswordIdentityTypeSchema),
          skipVerification: Schema.optionalKey(Schema.Boolean),
          user: Schema.optionalKey(UserSchema),
          verificationIds: Schema.optionalKey(Schema.Array(Schema.String)),
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          currentPassword: Schema.optionalKey(Schema.String),
          disableDomainBlock: Schema.optionalKey(Schema.Boolean),
          passwordFieldType: Schema.optionalKey(PasswordTypeSchema),
          sendSetPasswordEmail: Schema.optionalKey(Schema.Boolean),
          sendSetPasswordIdentityType: Schema.optionalKey(SendSetPasswordIdentityTypeSchema),
          skipVerification: Schema.optionalKey(Schema.Boolean),
          user: Schema.optionalKey(UserSchema),
          verificationIds: Schema.optionalKey(Schema.Array(Schema.String)),
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          hardDelete: Schema.optionalKey(Schema.String),
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUserUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          applicationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          currentPassword: Schema.optionalKey(Schema.String),
          disableDomainBlock: Schema.optionalKey(Schema.Boolean),
          passwordFieldType: Schema.optionalKey(PasswordTypeSchema),
          sendSetPasswordEmail: Schema.optionalKey(Schema.Boolean),
          sendSetPasswordIdentityType: Schema.optionalKey(SendSetPasswordIdentityTypeSchema),
          skipVerification: Schema.optionalKey(Schema.Boolean),
          user: Schema.optionalKey(UserSchema),
          verificationIds: Schema.optionalKey(Schema.Array(Schema.String)),
          eventInfo: Schema.optionalKey(EventInfoSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebauthn: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(WebAuthnCredentialResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiWebauthn: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebauthnAssert: t.procedure
    .input(Schema.toStandardSchemaV1(WebAuthnLoginRequestSchema))
    .output(Schema.toStandardSchemaV1(WebAuthnAssertResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebauthnImport: t.procedure
    .input(Schema.toStandardSchemaV1(WebAuthnCredentialImportRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebauthnLogin: t.procedure
    .input(Schema.toStandardSchemaV1(WebAuthnLoginRequestSchema))
    .output(Schema.toStandardSchemaV1(LoginResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebauthnRegisterComplete: t.procedure
    .input(Schema.toStandardSchemaV1(WebAuthnRegisterCompleteRequestSchema))
    .output(Schema.toStandardSchemaV1(WebAuthnRegisterCompleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebauthnRegisterStart: t.procedure
    .input(Schema.toStandardSchemaV1(WebAuthnRegisterStartRequestSchema))
    .output(Schema.toStandardSchemaV1(WebAuthnRegisterStartResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebauthnStart: t.procedure
    .input(Schema.toStandardSchemaV1(WebAuthnStartRequestSchema))
    .output(Schema.toStandardSchemaV1(WebAuthnStartResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebauthnId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebAuthnCredentialResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiWebauthnId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhook: t.procedure.output(Schema.toStandardSchemaV1(WebhookResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiWebhook: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookRequestSchema))
    .output(Schema.toStandardSchemaV1(WebhookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhookSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(Schema.String),
          numberOfResults: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          startRow: Schema.optionalKey(Schema.String),
          tenantId: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebhookSearch: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(WebhookSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhookWebhookId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebhookResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiWebhookWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhookId: Schema.String, webhook: Schema.optionalKey(WebhookSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebhookWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhookId: Schema.String, webhook: Schema.optionalKey(WebhookSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiWebhookWebhookId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiWebhookWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhookId: Schema.String, webhook: Schema.optionalKey(WebhookSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(APIKeyRequestSchema)
    .output(APIKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiApiKeyKeyId: t.procedure
    .input(z.object({ keyId: z.string() }))
    .output(APIKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiApiKeyKeyId: t.procedure
    .input(
      z.object({
        keyId: z.string(),
        apiKey: APIKeySchema.exactOptional(),
        sourceKeyId: z.uuid().exactOptional(),
      }),
    )
    .output(APIKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApiKeyKeyId: t.procedure
    .input(
      z.object({
        keyId: z.string(),
        apiKey: APIKeySchema.exactOptional(),
        sourceKeyId: z.uuid().exactOptional(),
      }),
    )
    .output(APIKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiApiKeyKeyId: t.procedure.input(z.object({ keyId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiApiKeyKeyId: t.procedure
    .input(
      z.object({
        keyId: z.string(),
        apiKey: APIKeySchema.exactOptional(),
        sourceKeyId: z.uuid().exactOptional(),
      }),
    )
    .output(APIKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiApplication: t.procedure
    .input(z.object({ inactive: z.string().exactOptional() }))
    .output(ApplicationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplication: t.procedure
    .input(ApplicationRequestSchema)
    .output(ApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplicationSearch: t.procedure
    .input(ApplicationSearchRequestSchema)
    .output(ApplicationSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiApplicationApplicationId: t.procedure
    .input(z.object({ applicationId: z.string() }))
    .output(ApplicationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiApplicationApplicationId: t.procedure
    .input(
      z.object({
        applicationId: z.string(),
        reactivate: z.string().exactOptional(),
        application: ApplicationSchema.exactOptional(),
        role: ApplicationRoleSchema.exactOptional(),
        sourceApplicationId: z.uuid().exactOptional(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .output(ApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplicationApplicationId: t.procedure
    .input(
      z.object({
        applicationId: z.string(),
        application: ApplicationSchema.exactOptional(),
        role: ApplicationRoleSchema.exactOptional(),
        sourceApplicationId: z.uuid().exactOptional(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .output(ApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiApplicationApplicationId: t.procedure
    .input(z.object({ hardDelete: z.string().exactOptional(), applicationId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiApplicationApplicationId: t.procedure
    .input(
      z.object({
        applicationId: z.string(),
        application: ApplicationSchema.exactOptional(),
        role: ApplicationRoleSchema.exactOptional(),
        sourceApplicationId: z.uuid().exactOptional(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .output(ApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiApplicationApplicationIdOauthConfiguration: t.procedure
    .input(z.object({ applicationId: z.string() }))
    .output(OAuthConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplicationApplicationIdRole: t.procedure
    .input(
      z.object({
        applicationId: z.string(),
        application: ApplicationSchema.exactOptional(),
        role: ApplicationRoleSchema.exactOptional(),
        sourceApplicationId: z.uuid().exactOptional(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .output(ApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiApplicationApplicationIdRoleRoleId: t.procedure
    .input(
      z.object({
        applicationId: z.string(),
        roleId: z.string(),
        application: ApplicationSchema.exactOptional(),
        role: ApplicationRoleSchema.exactOptional(),
        sourceApplicationId: z.uuid().exactOptional(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .output(ApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplicationApplicationIdRoleRoleId: t.procedure
    .input(
      z.object({
        applicationId: z.string(),
        roleId: z.string(),
        application: ApplicationSchema.exactOptional(),
        role: ApplicationRoleSchema.exactOptional(),
        sourceApplicationId: z.uuid().exactOptional(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .output(ApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiApplicationApplicationIdRoleRoleId: t.procedure
    .input(z.object({ applicationId: z.string(), roleId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiApplicationApplicationIdRoleRoleId: t.procedure
    .input(
      z.object({
        applicationId: z.string(),
        roleId: z.string(),
        application: ApplicationSchema.exactOptional(),
        role: ApplicationRoleSchema.exactOptional(),
        sourceApplicationId: z.uuid().exactOptional(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .output(ApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplicationApplicationIdScope: t.procedure
    .input(
      z.object({ applicationId: z.string(), scope: ApplicationOAuthScopeSchema.exactOptional() }),
    )
    .output(ApplicationOAuthScopeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiApplicationApplicationIdScopeScopeId: t.procedure
    .input(z.object({ applicationId: z.string(), scopeId: z.string() }))
    .output(ApplicationOAuthScopeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiApplicationApplicationIdScopeScopeId: t.procedure
    .input(
      z.object({
        applicationId: z.string(),
        scopeId: z.string(),
        scope: ApplicationOAuthScopeSchema.exactOptional(),
      }),
    )
    .output(ApplicationOAuthScopeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiApplicationApplicationIdScopeScopeId: t.procedure
    .input(
      z.object({
        applicationId: z.string(),
        scopeId: z.string(),
        scope: ApplicationOAuthScopeSchema.exactOptional(),
      }),
    )
    .output(ApplicationOAuthScopeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiApplicationApplicationIdScopeScopeId: t.procedure
    .input(z.object({ applicationId: z.string(), scopeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiApplicationApplicationIdScopeScopeId: t.procedure
    .input(
      z.object({
        applicationId: z.string(),
        scopeId: z.string(),
        scope: ApplicationOAuthScopeSchema.exactOptional(),
      }),
    )
    .output(ApplicationOAuthScopeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCimdDomain: t.procedure.output(CimdDomainResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCimdDomain: t.procedure
    .input(CimdDomainRequestSchema)
    .output(CimdDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCimdDomainSearch: t.procedure
    .input(CimdDomainSearchRequestSchema)
    .output(CimdDomainSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCimdDomainDomainId: t.procedure
    .input(z.object({ domainId: z.string() }))
    .output(CimdDomainResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCimdDomainDomainId: t.procedure
    .input(z.object({ domainId: z.string(), domain: CimdDomainSchema.exactOptional() }))
    .output(CimdDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCimdDomainDomainId: t.procedure
    .input(z.object({ domainId: z.string(), domain: CimdDomainSchema.exactOptional() }))
    .output(CimdDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCimdDomainDomainId: t.procedure
    .input(z.object({ domainId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCimdDomainDomainId: t.procedure
    .input(z.object({ domainId: z.string(), domain: CimdDomainSchema.exactOptional() }))
    .output(CimdDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCimdDomainDomainIdScope: t.procedure
    .input(z.object({ domainId: z.string(), scope: CimdDomainOAuthScopeSchema.exactOptional() }))
    .output(CimdDomainOAuthScopeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCimdDomainDomainIdScopeScopeId: t.procedure
    .input(z.object({ domainId: z.string(), scopeId: z.string() }))
    .output(CimdDomainOAuthScopeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCimdDomainDomainIdScopeScopeId: t.procedure
    .input(
      z.object({
        domainId: z.string(),
        scopeId: z.string(),
        scope: CimdDomainOAuthScopeSchema.exactOptional(),
      }),
    )
    .output(CimdDomainOAuthScopeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCimdDomainDomainIdScopeScopeId: t.procedure
    .input(
      z.object({
        domainId: z.string(),
        scopeId: z.string(),
        scope: CimdDomainOAuthScopeSchema.exactOptional(),
      }),
    )
    .output(CimdDomainOAuthScopeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCimdDomainDomainIdScopeScopeId: t.procedure
    .input(z.object({ domainId: z.string(), scopeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCimdDomainDomainIdScopeScopeId: t.procedure
    .input(
      z.object({
        domainId: z.string(),
        scopeId: z.string(),
        scope: CimdDomainOAuthScopeSchema.exactOptional(),
      }),
    )
    .output(CimdDomainOAuthScopeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCimdRegistrationSearch: t.procedure
    .input(CimdClientRegistrationSearchRequestSchema)
    .output(CimdClientRegistrationSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCimdRegistrationRegistrationId: t.procedure
    .input(z.object({ registrationId: z.string() }))
    .output(CimdClientRegistrationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCimdRegistrationRegistrationId: t.procedure
    .input(z.object({ registrationId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConnector: t.procedure.output(ConnectorResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiConnector: t.procedure
    .input(ConnectorRequestSchema)
    .output(ConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConnectorConnectorId: t.procedure
    .input(z.object({ connectorId: z.string() }))
    .output(ConnectorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiConnectorConnectorId: t.procedure
    .input(
      z.object({
        connectorId: z.string(),
        connector: BaseConnectorConfigurationSchema.exactOptional(),
      }),
    )
    .output(ConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConnectorConnectorId: t.procedure
    .input(
      z.object({
        connectorId: z.string(),
        connector: BaseConnectorConfigurationSchema.exactOptional(),
      }),
    )
    .output(ConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiConnectorConnectorId: t.procedure
    .input(z.object({ connectorId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiConnectorConnectorId: t.procedure
    .input(
      z.object({
        connectorId: z.string(),
        connector: BaseConnectorConfigurationSchema.exactOptional(),
      }),
    )
    .output(ConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConsent: t.procedure.output(ConsentResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiConsent: t.procedure
    .input(ConsentRequestSchema)
    .output(ConsentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConsentSearch: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        numberOfResults: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        startRow: z.string().exactOptional(),
      }),
    )
    .output(ConsentSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConsentSearch: t.procedure
    .input(ConsentSearchRequestSchema)
    .output(ConsentSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConsentConsentId: t.procedure
    .input(z.object({ consentId: z.string() }))
    .output(ConsentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiConsentConsentId: t.procedure
    .input(z.object({ consentId: z.string(), consent: ConsentSchema.exactOptional() }))
    .output(ConsentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConsentConsentId: t.procedure
    .input(z.object({ consentId: z.string(), consent: ConsentSchema.exactOptional() }))
    .output(ConsentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiConsentConsentId: t.procedure.input(z.object({ consentId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiConsentConsentId: t.procedure
    .input(z.object({ consentId: z.string(), consent: ConsentSchema.exactOptional() }))
    .output(ConsentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEmailSendEmailTemplateId: t.procedure
    .input(
      z.object({
        emailTemplateId: z.string(),
        applicationId: z.uuid().exactOptional(),
        bccAddresses: z.array(z.string()).exactOptional(),
        ccAddresses: z.array(z.string()).exactOptional(),
        preferredLanguages: z.array(LocaleSchema).exactOptional(),
        requestData: z.record(z.string(), z.object({})).exactOptional(),
        toAddresses: z.array(EmailAddressSchema).exactOptional(),
        userIds: z.array(z.uuid()).exactOptional(),
      }),
    )
    .output(SendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEmailTemplate: t.procedure.output(EmailTemplateResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiEmailTemplate: t.procedure
    .input(EmailTemplateRequestSchema)
    .output(EmailTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEmailTemplatePreview: t.procedure
    .input(PreviewRequestSchema)
    .output(PreviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEmailTemplateSearch: t.procedure
    .input(EmailTemplateSearchRequestSchema)
    .output(EmailTemplateSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEmailTemplateEmailTemplateId: t.procedure
    .input(z.object({ emailTemplateId: z.string() }))
    .output(EmailTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiEmailTemplateEmailTemplateId: t.procedure
    .input(
      z.object({ emailTemplateId: z.string(), emailTemplate: EmailTemplateSchema.exactOptional() }),
    )
    .output(EmailTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEmailTemplateEmailTemplateId: t.procedure
    .input(
      z.object({ emailTemplateId: z.string(), emailTemplate: EmailTemplateSchema.exactOptional() }),
    )
    .output(EmailTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiEmailTemplateEmailTemplateId: t.procedure
    .input(z.object({ emailTemplateId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiEmailTemplateEmailTemplateId: t.procedure
    .input(
      z.object({ emailTemplateId: z.string(), emailTemplate: EmailTemplateSchema.exactOptional() }),
    )
    .output(EmailTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEntity: t.procedure
    .input(EntityRequestSchema)
    .output(EntityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntityGrantSearch: t.procedure
    .input(
      z.object({
        entityId: z.string().exactOptional(),
        name: z.string().exactOptional(),
        userId: z.string().exactOptional(),
        numberOfResults: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        startRow: z.string().exactOptional(),
      }),
    )
    .output(EntityGrantSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEntityGrantSearch: t.procedure
    .input(EntityGrantSearchRequestSchema)
    .output(EntityGrantSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntitySearch: t.procedure
    .input(z.object({ ids: z.string().exactOptional() }))
    .output(EntitySearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiEntitySearch: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiEntitySearch: t.procedure
    .input(EntitySearchRequestSchema)
    .output(EntitySearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntityType: t.procedure.output(EntityTypeResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiEntityType: t.procedure
    .input(EntityTypeRequestSchema)
    .output(EntityTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntityTypeSearch: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        numberOfResults: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        startRow: z.string().exactOptional(),
      }),
    )
    .output(EntityTypeSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEntityTypeSearch: t.procedure
    .input(EntityTypeSearchRequestSchema)
    .output(EntityTypeSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntityTypeEntityTypeId: t.procedure
    .input(z.object({ entityTypeId: z.string() }))
    .output(EntityTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiEntityTypeEntityTypeId: t.procedure
    .input(
      z.object({
        entityTypeId: z.string(),
        entityType: EntityTypeSchema.exactOptional(),
        permission: EntityTypePermissionSchema.exactOptional(),
      }),
    )
    .output(EntityTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEntityTypeEntityTypeId: t.procedure
    .input(
      z.object({
        entityTypeId: z.string(),
        entityType: EntityTypeSchema.exactOptional(),
        permission: EntityTypePermissionSchema.exactOptional(),
      }),
    )
    .output(EntityTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiEntityTypeEntityTypeId: t.procedure
    .input(z.object({ entityTypeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiEntityTypeEntityTypeId: t.procedure
    .input(
      z.object({
        entityTypeId: z.string(),
        entityType: EntityTypeSchema.exactOptional(),
        permission: EntityTypePermissionSchema.exactOptional(),
      }),
    )
    .output(EntityTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEntityTypeEntityTypeIdPermission: t.procedure
    .input(
      z.object({
        entityTypeId: z.string(),
        entityType: EntityTypeSchema.exactOptional(),
        permission: EntityTypePermissionSchema.exactOptional(),
      }),
    )
    .output(EntityTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiEntityTypeEntityTypeIdPermissionPermissionId: t.procedure
    .input(
      z.object({
        entityTypeId: z.string(),
        permissionId: z.string(),
        entityType: EntityTypeSchema.exactOptional(),
        permission: EntityTypePermissionSchema.exactOptional(),
      }),
    )
    .output(EntityTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEntityTypeEntityTypeIdPermissionPermissionId: t.procedure
    .input(
      z.object({
        entityTypeId: z.string(),
        permissionId: z.string(),
        entityType: EntityTypeSchema.exactOptional(),
        permission: EntityTypePermissionSchema.exactOptional(),
      }),
    )
    .output(EntityTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiEntityTypeEntityTypeIdPermissionPermissionId: t.procedure
    .input(z.object({ entityTypeId: z.string(), permissionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiEntityTypeEntityTypeIdPermissionPermissionId: t.procedure
    .input(
      z.object({
        entityTypeId: z.string(),
        permissionId: z.string(),
        entityType: EntityTypeSchema.exactOptional(),
        permission: EntityTypePermissionSchema.exactOptional(),
      }),
    )
    .output(EntityTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntityEntityId: t.procedure
    .input(z.object({ entityId: z.string() }))
    .output(EntityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiEntityEntityId: t.procedure
    .input(z.object({ entityId: z.string(), entity: EntitySchema.exactOptional() }))
    .output(EntityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEntityEntityId: t.procedure
    .input(z.object({ entityId: z.string(), entity: EntitySchema.exactOptional() }))
    .output(EntityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiEntityEntityId: t.procedure.input(z.object({ entityId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiEntityEntityId: t.procedure
    .input(z.object({ entityId: z.string(), entity: EntitySchema.exactOptional() }))
    .output(EntityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEntityEntityIdGrant: t.procedure
    .input(
      z.object({
        recipientEntityId: z.string().exactOptional(),
        userId: z.string().exactOptional(),
        entityId: z.string(),
      }),
    )
    .output(EntityGrantResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEntityEntityIdGrant: t.procedure
    .input(z.object({ entityId: z.string(), grant: EntityGrantSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiEntityEntityIdGrant: t.procedure
    .input(
      z.object({
        recipientEntityId: z.string().exactOptional(),
        userId: z.string().exactOptional(),
        entityId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiForm: t.procedure.output(FormResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiForm: t.procedure
    .input(FormRequestSchema)
    .output(FormResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFormField: t.procedure.output(FormFieldResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFormField: t.procedure
    .input(FormFieldRequestSchema)
    .output(FormFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFormFieldFieldId: t.procedure
    .input(z.object({ fieldId: z.string() }))
    .output(FormFieldResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiFormFieldFieldId: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        field: FormFieldSchema.exactOptional(),
        fields: z.array(FormFieldSchema).exactOptional(),
      }),
    )
    .output(FormFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFormFieldFieldId: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        field: FormFieldSchema.exactOptional(),
        fields: z.array(FormFieldSchema).exactOptional(),
      }),
    )
    .output(FormFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiFormFieldFieldId: t.procedure.input(z.object({ fieldId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiFormFieldFieldId: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        field: FormFieldSchema.exactOptional(),
        fields: z.array(FormFieldSchema).exactOptional(),
      }),
    )
    .output(FormFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFormFormId: t.procedure
    .input(z.object({ formId: z.string() }))
    .output(FormResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiFormFormId: t.procedure
    .input(z.object({ formId: z.string(), form: FormSchema.exactOptional() }))
    .output(FormResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFormFormId: t.procedure
    .input(z.object({ formId: z.string(), form: FormSchema.exactOptional() }))
    .output(FormResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiFormFormId: t.procedure.input(z.object({ formId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiFormFormId: t.procedure
    .input(z.object({ formId: z.string(), form: FormSchema.exactOptional() }))
    .output(FormResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroup: t.procedure.output(GroupResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiGroup: t.procedure
    .input(GroupRequestSchema)
    .output(GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiGroupMember: t.procedure
    .input(MemberRequestSchema)
    .output(MemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiGroupMember: t.procedure
    .input(MemberRequestSchema)
    .output(MemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiGroupMember: t.procedure.input(MemberDeleteRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiGroupMemberSearch: t.procedure
    .input(GroupMemberSearchRequestSchema)
    .output(GroupMemberSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiGroupSearch: t.procedure
    .input(GroupSearchRequestSchema)
    .output(GroupSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGroupGroupId: t.procedure
    .input(z.object({ groupId: z.string() }))
    .output(GroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiGroupGroupId: t.procedure
    .input(
      z.object({
        groupId: z.string(),
        group: GroupSchema.exactOptional(),
        roleIds: z.array(z.uuid()).exactOptional(),
      }),
    )
    .output(GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiGroupGroupId: t.procedure
    .input(
      z.object({
        groupId: z.string(),
        group: GroupSchema.exactOptional(),
        roleIds: z.array(z.uuid()).exactOptional(),
      }),
    )
    .output(GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiGroupGroupId: t.procedure.input(z.object({ groupId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiGroupGroupId: t.procedure
    .input(
      z.object({
        groupId: z.string(),
        group: GroupSchema.exactOptional(),
        roleIds: z.array(z.uuid()).exactOptional(),
      }),
    )
    .output(GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHealth: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiIdentityProvider: t.procedure
    .input(z.object({ type: z.string().exactOptional() }))
    .output(IdentityProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityProvider: t.procedure
    .input(IdentityProviderRequestSchema)
    .output(IdentityProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIdentityProviderLink: t.procedure
    .input(
      z.object({
        identityProviderId: z.string().exactOptional(),
        userId: z.string().exactOptional(),
        identityProviderUserId: z.string().exactOptional(),
      }),
    )
    .output(IdentityProviderLinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityProviderLink: t.procedure
    .input(IdentityProviderLinkRequestSchema)
    .output(IdentityProviderLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiIdentityProviderLink: t.procedure
    .input(
      z.object({
        identityProviderId: z.string().exactOptional(),
        identityProviderUserId: z.string().exactOptional(),
        userId: z.string().exactOptional(),
      }),
    )
    .output(IdentityProviderLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIdentityProviderLinkPendingPendingLinkId: t.procedure
    .input(z.object({ userId: z.string().exactOptional(), pendingLinkId: z.string() }))
    .output(IdentityProviderPendingLinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityProviderLogin: t.procedure
    .input(IdentityProviderLoginRequestSchema)
    .output(LoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIdentityProviderLookup: t.procedure
    .input(z.object({ domain: z.string().exactOptional(), tenantId: z.string().exactOptional() }))
    .output(LookupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIdentityProviderSearch: t.procedure
    .input(
      z.object({
        applicationId: z.string().exactOptional(),
        name: z.string().exactOptional(),
        numberOfResults: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        startRow: z.string().exactOptional(),
        tenantId: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(IdentityProviderSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityProviderSearch: t.procedure
    .input(IdentityProviderSearchRequestSchema)
    .output(IdentityProviderSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityProviderStart: t.procedure
    .input(IdentityProviderStartLoginRequestSchema)
    .output(IdentityProviderStartLoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIdentityProviderTest: t.procedure
    .input(z.object({ connectionTestId: z.string().exactOptional() }))
    .output(IdentityProviderConnectionTestResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityProviderTest: t.procedure
    .input(IdentityProviderConnectionTestRequestSchema)
    .output(IdentityProviderConnectionTestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIdentityProviderIdentityProviderId: t.procedure
    .input(z.object({ identityProviderId: z.string() }))
    .output(IdentityProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiIdentityProviderIdentityProviderId: t.procedure
    .input(
      z.object({
        identityProviderId: z.string(),
        identityProvider: IdentityProviderFieldSchema.exactOptional(),
      }),
    )
    .output(IdentityProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityProviderIdentityProviderId: t.procedure
    .input(
      z.object({
        identityProviderId: z.string(),
        identityProvider: IdentityProviderFieldSchema.exactOptional(),
      }),
    )
    .output(IdentityProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiIdentityProviderIdentityProviderId: t.procedure
    .input(z.object({ identityProviderId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiIdentityProviderIdentityProviderId: t.procedure
    .input(
      z.object({
        identityProviderId: z.string(),
        identityProvider: IdentityProviderFieldSchema.exactOptional(),
      }),
    )
    .output(IdentityProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityVerify: t.procedure.input(VerifyRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiIdentityVerifyComplete: t.procedure
    .input(VerifyCompleteRequestSchema)
    .output(VerifyCompleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentityVerifySend: t.procedure.input(VerifySendRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiIdentityVerifyStart: t.procedure
    .input(VerifyStartRequestSchema)
    .output(VerifyStartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIntegration: t.procedure.output(IntegrationResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiIntegration: t.procedure
    .input(IntegrationRequestSchema)
    .output(IntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiIntegration: t.procedure
    .input(IntegrationRequestSchema)
    .output(IntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIpAcl: t.procedure
    .input(IPAccessControlListRequestSchema)
    .output(IPAccessControlListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIpAclSearch: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        numberOfResults: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        startRow: z.string().exactOptional(),
      }),
    )
    .output(IPAccessControlListSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIpAclSearch: t.procedure
    .input(IPAccessControlListSearchRequestSchema)
    .output(IPAccessControlListSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiIpAclAccessControlListId: t.procedure
    .input(
      z.object({
        accessControlListId: z.string(),
        ipAccessControlList: IPAccessControlListSchema.exactOptional(),
      }),
    )
    .output(IPAccessControlListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIpAclAccessControlListId: t.procedure
    .input(
      z.object({
        accessControlListId: z.string(),
        ipAccessControlList: IPAccessControlListSchema.exactOptional(),
      }),
    )
    .output(IPAccessControlListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiIpAclAccessControlListId: t.procedure
    .input(
      z.object({
        accessControlListId: z.string(),
        ipAccessControlList: IPAccessControlListSchema.exactOptional(),
      }),
    )
    .output(IPAccessControlListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIpAclIpAccessControlListId: t.procedure
    .input(z.object({ ipAccessControlListId: z.string() }))
    .output(IPAccessControlListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiIpAclIpAccessControlListId: t.procedure
    .input(z.object({ ipAccessControlListId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJwtIssue: t.procedure
    .input(
      z.object({
        applicationId: z.string().exactOptional(),
        refreshToken: z.string().exactOptional(),
      }),
    )
    .output(IssueResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJwtPublicKey: t.procedure
    .input(z.object({ applicationId: z.string().exactOptional(), kid: z.string().exactOptional() }))
    .output(PublicKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJwtReconcile: t.procedure
    .input(IdentityProviderLoginRequestSchema)
    .output(LoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJwtRefresh: t.procedure
    .input(z.object({ userId: z.string().exactOptional() }))
    .output(RefreshTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJwtRefresh: t.procedure
    .input(RefreshRequestSchema)
    .output(JWTRefreshResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiJwtRefresh: t.procedure
    .input(
      z.object({
        userId: z.string().exactOptional(),
        applicationId: z.string().exactOptional(),
        token: z.string().exactOptional(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJwtRefreshTokenId: t.procedure
    .input(z.object({ tokenId: z.string() }))
    .output(RefreshTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiJwtRefreshTokenId: t.procedure.input(z.object({ tokenId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiJwtValidate: t.procedure.output(ValidateResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiJwtVend: t.procedure
    .input(JWTVendRequestSchema)
    .output(JWTVendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKey: t.procedure.output(KeyResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiKeyGenerate: t.procedure
    .input(KeyRequestSchema)
    .output(KeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeyGenerateKeyId: t.procedure
    .input(z.object({ keyId: z.string(), key: KeySchema.exactOptional() }))
    .output(KeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeyImport: t.procedure
    .input(KeyRequestSchema)
    .output(KeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeyImportKeyId: t.procedure
    .input(z.object({ keyId: z.string(), key: KeySchema.exactOptional() }))
    .output(KeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeySearch: t.procedure
    .input(
      z.object({
        algorithm: z.string().exactOptional(),
        name: z.string().exactOptional(),
        numberOfResults: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        startRow: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(KeySearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeySearch: t.procedure
    .input(KeySearchRequestSchema)
    .output(KeySearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeyKeyId: t.procedure
    .input(z.object({ keyId: z.string() }))
    .output(KeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiKeyKeyId: t.procedure
    .input(z.object({ keyId: z.string(), key: KeySchema.exactOptional() }))
    .output(KeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiKeyKeyId: t.procedure.input(z.object({ keyId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLambda: t.procedure
    .input(z.object({ type: z.string().exactOptional() }))
    .output(LambdaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLambda: t.procedure
    .input(LambdaRequestSchema)
    .output(LambdaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLambdaSearch: t.procedure
    .input(LambdaSearchRequestSchema)
    .output(LambdaSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLambdaLambdaId: t.procedure
    .input(z.object({ lambdaId: z.string() }))
    .output(LambdaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLambdaLambdaId: t.procedure
    .input(z.object({ lambdaId: z.string(), lambda: LambdaSchema.exactOptional() }))
    .output(LambdaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLambdaLambdaId: t.procedure
    .input(z.object({ lambdaId: z.string(), lambda: LambdaSchema.exactOptional() }))
    .output(LambdaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLambdaLambdaId: t.procedure.input(z.object({ lambdaId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiLambdaLambdaId: t.procedure
    .input(z.object({ lambdaId: z.string(), lambda: LambdaSchema.exactOptional() }))
    .output(LambdaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLogin: t.procedure
    .input(LoginPingRequestSchema)
    .output(LoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogin: t.procedure
    .input(LoginRequestSchema)
    .output(LoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLoginUserIdApplicationId: t.procedure
    .input(
      z.object({
        ipAddress: z.string().exactOptional(),
        userId: z.string(),
        applicationId: z.string(),
      }),
    )
    .output(LoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogout: t.procedure
    .input(
      z.object({
        global: z.string().exactOptional(),
        refreshToken: z.string().exactOptional(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMessageTemplate: t.procedure.output(MessageTemplateResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiMessageTemplate: t.procedure
    .input(MessageTemplateRequestSchema)
    .output(MessageTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMessageTemplatePreview: t.procedure
    .input(PreviewMessageTemplateRequestSchema)
    .output(PreviewMessageTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMessageTemplateMessageTemplateId: t.procedure
    .input(z.object({ messageTemplateId: z.string() }))
    .output(MessageTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMessageTemplateMessageTemplateId: t.procedure
    .input(
      z.object({
        messageTemplateId: z.string(),
        messageTemplate: MessageTemplateSchema.exactOptional(),
      }),
    )
    .output(MessageTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMessageTemplateMessageTemplateId: t.procedure
    .input(
      z.object({
        messageTemplateId: z.string(),
        messageTemplate: MessageTemplateSchema.exactOptional(),
      }),
    )
    .output(MessageTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMessageTemplateMessageTemplateId: t.procedure
    .input(z.object({ messageTemplateId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMessageTemplateMessageTemplateId: t.procedure
    .input(
      z.object({
        messageTemplateId: z.string(),
        messageTemplate: MessageTemplateSchema.exactOptional(),
      }),
    )
    .output(MessageTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMessenger: t.procedure.output(MessengerResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiMessenger: t.procedure
    .input(MessengerRequestSchema)
    .output(MessengerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMessengerMessengerId: t.procedure
    .input(z.object({ messengerId: z.string() }))
    .output(MessengerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMessengerMessengerId: t.procedure
    .input(
      z.object({
        messengerId: z.string(),
        messenger: BaseMessengerConfigurationSchema.exactOptional(),
      }),
    )
    .output(MessengerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMessengerMessengerId: t.procedure
    .input(
      z.object({
        messengerId: z.string(),
        messenger: BaseMessengerConfigurationSchema.exactOptional(),
      }),
    )
    .output(MessengerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMessengerMessengerId: t.procedure
    .input(z.object({ messengerId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMessengerMessengerId: t.procedure
    .input(
      z.object({
        messengerId: z.string(),
        messenger: BaseMessengerConfigurationSchema.exactOptional(),
      }),
    )
    .output(MessengerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPasswordlessLogin: t.procedure
    .input(PasswordlessLoginRequestSchema)
    .output(LoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPasswordlessSend: t.procedure.input(PasswordlessSendRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPasswordlessStart: t.procedure
    .input(PasswordlessStartRequestSchema)
    .output(PasswordlessStartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReactor: t.procedure.output(ReactorResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiReactor: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiReactor: t.procedure.input(ReactorRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiReactor: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiReactorMetrics: t.procedure.output(ReactorMetricsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiReportDailyActiveUser: t.procedure
    .input(
      z.object({
        applicationId: z.string().exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
      }),
    )
    .output(DailyActiveUserReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReportLogin: t.procedure
    .input(
      z.object({
        applicationId: z.string().exactOptional(),
        loginId: z.string().exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        loginIdTypes: z.array(z.string()).exactOptional(),
        userId: z.string().exactOptional(),
      }),
    )
    .output(LoginReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReportMonthlyActiveUser: t.procedure
    .input(
      z.object({
        applicationId: z.string().exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
      }),
    )
    .output(MonthlyActiveUserReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReportRegistration: t.procedure
    .input(
      z.object({
        applicationId: z.string().exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
      }),
    )
    .output(RegistrationReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReportTotals: t.procedure
    .input(z.object({ excludes: z.array(z.string()).exactOptional() }))
    .output(TotalsReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStatus: t.procedure.output(StatusResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSystemConfiguration: t.procedure.output(SystemConfigurationResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiSystemConfiguration: t.procedure
    .input(SystemConfigurationRequestSchema)
    .output(SystemConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSystemConfiguration: t.procedure
    .input(SystemConfigurationRequestSchema)
    .output(SystemConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSystemAuditLog: t.procedure
    .input(AuditLogRequestSchema)
    .output(AuditLogResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSystemAuditLogSearch: t.procedure
    .input(AuditLogSearchRequestSchema)
    .output(AuditLogSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSystemAuditLogAuditLogId: t.procedure
    .input(z.object({ auditLogId: z.string() }))
    .output(AuditLogResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSystemEventLogSearch: t.procedure
    .input(EventLogSearchRequestSchema)
    .output(EventLogSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSystemEventLogEventLogId: t.procedure
    .input(z.object({ eventLogId: z.string() }))
    .output(EventLogResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSystemLoginRecordSearch: t.procedure
    .input(LoginRecordSearchRequestSchema)
    .output(LoginRecordSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSystemReindex: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSystemReindex: t.procedure.input(ReindexRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSystemVersion: t.procedure.output(VersionResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSystemWebhookAttemptLogWebhookAttemptLogId: t.procedure
    .input(z.object({ webhookAttemptLogId: z.string() }))
    .output(WebhookAttemptLogResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSystemWebhookEventLogSearch: t.procedure
    .input(WebhookEventLogSearchRequestSchema)
    .output(WebhookEventLogSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSystemWebhookEventLogWebhookEventLogId: t.procedure
    .input(z.object({ webhookEventLogId: z.string() }))
    .output(WebhookEventLogResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTenant: t.procedure.output(TenantResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiTenant: t.procedure
    .input(TenantRequestSchema)
    .output(TenantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTenantManager: t.procedure.output(TenantManagerConfigurationResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiTenantManager: t.procedure
    .input(TenantManagerConfigurationRequestSchema)
    .output(TenantManagerConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTenantManager: t.procedure
    .input(TenantManagerConfigurationRequestSchema)
    .output(TenantManagerConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTenantManagerIdentityProviderType: t.procedure
    .input(
      z.object({
        type: z.string(),
        typeConfiguration: TenantManagerIdentityProviderTypeConfigurationSchema.exactOptional(),
      }),
    )
    .output(TenantManagerIdentityProviderTypeConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTenantManagerIdentityProviderType: t.procedure
    .input(
      z.object({
        type: z.string(),
        typeConfiguration: TenantManagerIdentityProviderTypeConfigurationSchema.exactOptional(),
      }),
    )
    .output(TenantManagerIdentityProviderTypeConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTenantManagerIdentityProviderType: t.procedure
    .input(z.object({ type: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTenantManagerIdentityProviderType: t.procedure
    .input(
      z.object({
        type: z.string(),
        typeConfiguration: TenantManagerIdentityProviderTypeConfigurationSchema.exactOptional(),
      }),
    )
    .output(TenantManagerIdentityProviderTypeConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTenantPasswordValidationRules: t.procedure
    .output(PasswordValidationRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTenantPasswordValidationRulesTenantId: t.procedure
    .input(z.object({ tenantId: z.string() }))
    .output(PasswordValidationRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTenantSearch: t.procedure
    .input(TenantSearchRequestSchema)
    .output(TenantSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTenantTenantId: t.procedure
    .input(z.object({ tenantId: z.string() }))
    .output(TenantResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTenantTenantId: t.procedure
    .input(
      z.object({
        tenantId: z.string(),
        sourceTenantId: z.uuid().exactOptional(),
        tenant: TenantSchema.exactOptional(),
        webhookIds: z.array(z.uuid()).exactOptional(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .output(TenantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTenantTenantId: t.procedure
    .input(
      z.object({
        tenantId: z.string(),
        sourceTenantId: z.uuid().exactOptional(),
        tenant: TenantSchema.exactOptional(),
        webhookIds: z.array(z.uuid()).exactOptional(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .output(TenantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTenantTenantId: t.procedure
    .input(
      z.object({
        tenantId: z.string(),
        async: z.string().exactOptional(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTenantTenantId: t.procedure
    .input(
      z.object({
        tenantId: z.string(),
        sourceTenantId: z.uuid().exactOptional(),
        tenant: TenantSchema.exactOptional(),
        webhookIds: z.array(z.uuid()).exactOptional(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .output(TenantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTheme: t.procedure.output(ThemeResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiTheme: t.procedure
    .input(ThemeRequestSchema)
    .output(ThemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiThemeSearch: t.procedure
    .input(ThemeSearchRequestSchema)
    .output(ThemeSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiThemeThemeId: t.procedure
    .input(z.object({ themeId: z.string() }))
    .output(ThemeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiThemeThemeId: t.procedure
    .input(
      z.object({
        themeId: z.string(),
        sourceThemeId: z.uuid().exactOptional(),
        theme: ThemeSchema.exactOptional(),
      }),
    )
    .output(ThemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiThemeThemeId: t.procedure
    .input(
      z.object({
        themeId: z.string(),
        sourceThemeId: z.uuid().exactOptional(),
        theme: ThemeSchema.exactOptional(),
      }),
    )
    .output(ThemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiThemeThemeId: t.procedure.input(z.object({ themeId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiThemeThemeId: t.procedure
    .input(
      z.object({
        themeId: z.string(),
        sourceThemeId: z.uuid().exactOptional(),
        theme: ThemeSchema.exactOptional(),
      }),
    )
    .output(ThemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTwoFactorLogin: t.procedure
    .input(TwoFactorLoginRequestSchema)
    .output(LoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTwoFactorSecret: t.procedure.output(SecretResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiTwoFactorSend: t.procedure.input(TwoFactorSendRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiTwoFactorSendTwoFactorId: t.procedure
    .input(
      z.object({
        twoFactorId: z.string(),
        applicationId: z.uuid().exactOptional(),
        email: z.string().exactOptional(),
        messageType: MessageTypeSchema.exactOptional(),
        method: z.string().exactOptional(),
        methodId: z.string().exactOptional(),
        mobilePhone: z.string().exactOptional(),
        userId: z.uuid().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTwoFactorStart: t.procedure
    .input(TwoFactorStartRequestSchema)
    .output(TwoFactorStartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTwoFactorStatus: t.procedure
    .input(TwoFactorStatusRequestSchema)
    .output(TwoFactorStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTwoFactorStatusTwoFactorTrustId: t.procedure
    .input(
      z.object({
        userId: z.string().exactOptional(),
        applicationId: z.string().exactOptional(),
        twoFactorTrustId: z.string(),
      }),
    )
    .output(TwoFactorStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUser: t.procedure
    .input(
      z.object({
        verificationId: z.string().exactOptional(),
        username: z.string().exactOptional(),
        loginId: z.string().exactOptional(),
        loginIdTypes: z.array(z.string()).exactOptional(),
        email: z.string().exactOptional(),
        changePasswordId: z.string().exactOptional(),
      }),
    )
    .output(UserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUser: t.procedure
    .input(UserRequestSchema)
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserAction: t.procedure
    .input(z.object({ inactive: z.string().exactOptional() }))
    .output(UserActionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserAction: t.procedure
    .input(UserActionRequestSchema)
    .output(UserActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserActionReason: t.procedure.output(UserActionReasonResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUserActionReason: t.procedure
    .input(UserActionReasonRequestSchema)
    .output(UserActionReasonResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserActionReasonUserActionReasonId: t.procedure
    .input(z.object({ userActionReasonId: z.string() }))
    .output(UserActionReasonResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserActionReasonUserActionReasonId: t.procedure
    .input(
      z.object({
        userActionReasonId: z.string(),
        userActionReason: UserActionReasonSchema.exactOptional(),
      }),
    )
    .output(UserActionReasonResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserActionReasonUserActionReasonId: t.procedure
    .input(
      z.object({
        userActionReasonId: z.string(),
        userActionReason: UserActionReasonSchema.exactOptional(),
      }),
    )
    .output(UserActionReasonResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserActionReasonUserActionReasonId: t.procedure
    .input(z.object({ userActionReasonId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUserActionReasonUserActionReasonId: t.procedure
    .input(
      z.object({
        userActionReasonId: z.string(),
        userActionReason: UserActionReasonSchema.exactOptional(),
      }),
    )
    .output(UserActionReasonResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserActionUserActionId: t.procedure
    .input(z.object({ userActionId: z.string() }))
    .output(UserActionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserActionUserActionId: t.procedure
    .input(
      z.object({
        userActionId: z.string(),
        reactivate: z.string().exactOptional(),
        userAction: UserActionSchema.exactOptional(),
      }),
    )
    .output(UserActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserActionUserActionId: t.procedure
    .input(z.object({ userActionId: z.string(), userAction: UserActionSchema.exactOptional() }))
    .output(UserActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserActionUserActionId: t.procedure
    .input(z.object({ hardDelete: z.string().exactOptional(), userActionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUserActionUserActionId: t.procedure
    .input(z.object({ userActionId: z.string(), userAction: UserActionSchema.exactOptional() }))
    .output(UserActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserAction: t.procedure
    .input(
      z.object({
        userId: z.string().exactOptional(),
        active: z.string().exactOptional(),
        preventingLogin: z.string().exactOptional(),
      }),
    )
    .output(ActionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserAction: t.procedure
    .input(ActionRequestSchema)
    .output(ActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserActionActionId: t.procedure
    .input(z.object({ actionId: z.string() }))
    .output(ActionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserActionActionId: t.procedure
    .input(
      z.object({
        actionId: z.string(),
        action: ActionDataSchema.exactOptional(),
        broadcast: z.boolean().exactOptional(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .output(ActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserActionActionId: t.procedure
    .input(
      z.object({
        actionId: z.string(),
        action: ActionDataSchema.exactOptional(),
        broadcast: z.boolean().exactOptional(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .output(ActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserBulk: t.procedure
    .input(
      z.object({
        userId: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        hardDelete: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        query: z.string().exactOptional(),
        queryString: z.string().exactOptional(),
        userIds: z.array(z.uuid()).exactOptional(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .output(UserDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserChangePassword: t.procedure
    .input(
      z.object({
        loginId: z.string().exactOptional(),
        loginIdTypes: z.array(z.string()).exactOptional(),
        ipAddress: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserChangePassword: t.procedure
    .input(ChangePasswordRequestSchema)
    .output(ChangePasswordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserChangePasswordChangePasswordId: t.procedure
    .input(z.object({ ipAddress: z.string().exactOptional(), changePasswordId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserChangePasswordChangePasswordId: t.procedure
    .input(
      z.object({
        changePasswordId: z.string(),
        applicationId: z.uuid().exactOptional(),
        currentPassword: z.string().exactOptional(),
        loginId: z.string().exactOptional(),
        loginIdTypes: z.array(z.string()).exactOptional(),
        password: z.string().exactOptional(),
        refreshToken: z.string().exactOptional(),
        trustChallenge: z.string().exactOptional(),
        trustToken: z.string().exactOptional(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .output(ChangePasswordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserComment: t.procedure
    .input(UserCommentRequestSchema)
    .output(UserCommentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserCommentSearch: t.procedure
    .input(UserCommentSearchRequestSchema)
    .output(UserCommentSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserCommentUserId: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(UserCommentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserConsent: t.procedure
    .input(z.object({ userId: z.string().exactOptional() }))
    .output(UserConsentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserConsent: t.procedure
    .input(UserConsentRequestSchema)
    .output(UserConsentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserConsentUserConsentId: t.procedure
    .input(z.object({ userConsentId: z.string() }))
    .output(UserConsentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserConsentUserConsentId: t.procedure
    .input(z.object({ userConsentId: z.string(), userConsent: UserConsentSchema.exactOptional() }))
    .output(UserConsentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserConsentUserConsentId: t.procedure
    .input(z.object({ userConsentId: z.string(), userConsent: UserConsentSchema.exactOptional() }))
    .output(UserConsentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserConsentUserConsentId: t.procedure
    .input(z.object({ userConsentId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUserConsentUserConsentId: t.procedure
    .input(z.object({ userConsentId: z.string(), userConsent: UserConsentSchema.exactOptional() }))
    .output(UserConsentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserFamily: t.procedure
    .input(z.object({ userId: z.string().exactOptional() }))
    .output(FamilyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserFamily: t.procedure
    .input(FamilyRequestSchema)
    .output(FamilyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserFamilyPending: t.procedure
    .input(z.object({ parentEmail: z.string().exactOptional() }))
    .output(PendingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserFamilyRequest: t.procedure.input(FamilyEmailRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUserFamilyFamilyId: t.procedure
    .input(z.object({ familyId: z.string() }))
    .output(FamilyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserFamilyFamilyId: t.procedure
    .input(z.object({ familyId: z.string(), familyMember: FamilyMemberSchema.exactOptional() }))
    .output(FamilyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserFamilyFamilyId: t.procedure
    .input(z.object({ familyId: z.string(), familyMember: FamilyMemberSchema.exactOptional() }))
    .output(FamilyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserFamilyFamilyIdUserId: t.procedure
    .input(z.object({ familyId: z.string(), userId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserForgotPassword: t.procedure
    .input(ForgotPasswordRequestSchema)
    .output(ForgotPasswordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserImport: t.procedure.input(ImportRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUserRecentLogin: t.procedure
    .input(
      z.object({
        userId: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        limit: z.string().exactOptional(),
      }),
    )
    .output(RecentLoginResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserRefreshTokenImport: t.procedure.input(RefreshTokenImportRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUserRegistration: t.procedure
    .input(RegistrationRequestSchema)
    .output(RegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserRegistrationUserId: t.procedure
    .input(
      z.object({
        userId: z.string(),
        disableDomainBlock: z.boolean().exactOptional(),
        generateAuthenticationToken: z.boolean().exactOptional(),
        registration: UserRegistrationSchema.exactOptional(),
        sendSetPasswordEmail: z.boolean().exactOptional(),
        sendSetPasswordIdentityType: SendSetPasswordIdentityTypeSchema.exactOptional(),
        skipRegistrationVerification: z.boolean().exactOptional(),
        skipVerification: z.boolean().exactOptional(),
        user: UserSchema.exactOptional(),
        verificationIds: z.array(z.string()).exactOptional(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .output(RegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserRegistrationUserId: t.procedure
    .input(
      z.object({
        userId: z.string(),
        disableDomainBlock: z.boolean().exactOptional(),
        generateAuthenticationToken: z.boolean().exactOptional(),
        registration: UserRegistrationSchema.exactOptional(),
        sendSetPasswordEmail: z.boolean().exactOptional(),
        sendSetPasswordIdentityType: SendSetPasswordIdentityTypeSchema.exactOptional(),
        skipRegistrationVerification: z.boolean().exactOptional(),
        skipVerification: z.boolean().exactOptional(),
        user: UserSchema.exactOptional(),
        verificationIds: z.array(z.string()).exactOptional(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .output(RegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUserRegistrationUserId: t.procedure
    .input(
      z.object({
        userId: z.string(),
        disableDomainBlock: z.boolean().exactOptional(),
        generateAuthenticationToken: z.boolean().exactOptional(),
        registration: UserRegistrationSchema.exactOptional(),
        sendSetPasswordEmail: z.boolean().exactOptional(),
        sendSetPasswordIdentityType: SendSetPasswordIdentityTypeSchema.exactOptional(),
        skipRegistrationVerification: z.boolean().exactOptional(),
        skipVerification: z.boolean().exactOptional(),
        user: UserSchema.exactOptional(),
        verificationIds: z.array(z.string()).exactOptional(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .output(RegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserRegistrationUserIdApplicationId: t.procedure
    .input(z.object({ userId: z.string(), applicationId: z.string() }))
    .output(RegistrationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserRegistrationUserIdApplicationId: t.procedure
    .input(
      z.object({
        userId: z.string(),
        applicationId: z.string(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserSearch: t.procedure
    .input(z.object({ ids: z.string().exactOptional() }))
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserSearch: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUserSearch: t.procedure
    .input(SearchRequestSchema)
    .output(SearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserTwoFactorRecoveryCodeUserId: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(TwoFactorRecoveryCodeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserTwoFactorRecoveryCodeUserId: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(TwoFactorRecoveryCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserTwoFactorUserId: t.procedure
    .input(
      z.object({
        userId: z.string(),
        methodId: z.string().exactOptional(),
        name: z.string().exactOptional(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserTwoFactorUserId: t.procedure
    .input(
      z.object({
        userId: z.string(),
        applicationId: z.uuid().exactOptional(),
        authenticatorId: z.string().exactOptional(),
        code: z.string().exactOptional(),
        email: z.string().exactOptional(),
        method: z.string().exactOptional(),
        mobilePhone: z.string().exactOptional(),
        name: z.string().exactOptional(),
        secret: z.string().exactOptional(),
        secretBase32Encoded: z.string().exactOptional(),
        twoFactorId: z.string().exactOptional(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .output(TwoFactorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserTwoFactorUserId: t.procedure
    .input(
      z.object({
        userId: z.string(),
        methodId: z.string().exactOptional(),
        code: z.string().exactOptional(),
        applicationId: z.uuid().exactOptional(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserVerifyEmail: t.procedure
    .input(
      z.object({
        applicationId: z.string().exactOptional(),
        email: z.string().exactOptional(),
        sendVerifyEmail: z.string().exactOptional(),
      }),
    )
    .output(VerifyEmailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserVerifyEmail: t.procedure.input(VerifyEmailRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiUserVerifyRegistration: t.procedure
    .input(
      z.object({
        email: z.string().exactOptional(),
        applicationId: z.string().exactOptional(),
        sendVerifyPasswordEmail: z.string().exactOptional(),
      }),
    )
    .output(VerifyRegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserVerifyRegistration: t.procedure.input(VerifyRegistrationRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUserUserId: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(UserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserUserId: t.procedure
    .input(
      z.object({
        userId: z.string(),
        reactivate: z.string().exactOptional(),
        applicationId: z.uuid().exactOptional(),
        currentPassword: z.string().exactOptional(),
        disableDomainBlock: z.boolean().exactOptional(),
        passwordFieldType: PasswordTypeSchema.exactOptional(),
        sendSetPasswordEmail: z.boolean().exactOptional(),
        sendSetPasswordIdentityType: SendSetPasswordIdentityTypeSchema.exactOptional(),
        skipVerification: z.boolean().exactOptional(),
        user: UserSchema.exactOptional(),
        verificationIds: z.array(z.string()).exactOptional(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserUserId: t.procedure
    .input(
      z.object({
        userId: z.string(),
        applicationId: z.uuid().exactOptional(),
        currentPassword: z.string().exactOptional(),
        disableDomainBlock: z.boolean().exactOptional(),
        passwordFieldType: PasswordTypeSchema.exactOptional(),
        sendSetPasswordEmail: z.boolean().exactOptional(),
        sendSetPasswordIdentityType: SendSetPasswordIdentityTypeSchema.exactOptional(),
        skipVerification: z.boolean().exactOptional(),
        user: UserSchema.exactOptional(),
        verificationIds: z.array(z.string()).exactOptional(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserUserId: t.procedure
    .input(
      z.object({
        userId: z.string(),
        hardDelete: z.string().exactOptional(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUserUserId: t.procedure
    .input(
      z.object({
        userId: z.string(),
        applicationId: z.uuid().exactOptional(),
        currentPassword: z.string().exactOptional(),
        disableDomainBlock: z.boolean().exactOptional(),
        passwordFieldType: PasswordTypeSchema.exactOptional(),
        sendSetPasswordEmail: z.boolean().exactOptional(),
        sendSetPasswordIdentityType: SendSetPasswordIdentityTypeSchema.exactOptional(),
        skipVerification: z.boolean().exactOptional(),
        user: UserSchema.exactOptional(),
        verificationIds: z.array(z.string()).exactOptional(),
        eventInfo: EventInfoSchema.exactOptional(),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebauthn: t.procedure
    .input(z.object({ userId: z.string().exactOptional() }))
    .output(WebAuthnCredentialResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiWebauthn: t.procedure
    .input(z.object({ userId: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebauthnAssert: t.procedure
    .input(WebAuthnLoginRequestSchema)
    .output(WebAuthnAssertResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebauthnImport: t.procedure.input(WebAuthnCredentialImportRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiWebauthnLogin: t.procedure
    .input(WebAuthnLoginRequestSchema)
    .output(LoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebauthnRegisterComplete: t.procedure
    .input(WebAuthnRegisterCompleteRequestSchema)
    .output(WebAuthnRegisterCompleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebauthnRegisterStart: t.procedure
    .input(WebAuthnRegisterStartRequestSchema)
    .output(WebAuthnRegisterStartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebauthnStart: t.procedure
    .input(WebAuthnStartRequestSchema)
    .output(WebAuthnStartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebauthnId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(WebAuthnCredentialResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiWebauthnId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiWebhook: t.procedure.output(WebhookResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiWebhook: t.procedure
    .input(WebhookRequestSchema)
    .output(WebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhookSearch: t.procedure
    .input(
      z.object({
        description: z.string().exactOptional(),
        numberOfResults: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        startRow: z.string().exactOptional(),
        tenantId: z.string().exactOptional(),
        url: z.string().exactOptional(),
      }),
    )
    .output(WebhookSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebhookSearch: t.procedure
    .input(WebhookSearchRequestSchema)
    .output(WebhookSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhookWebhookId: t.procedure
    .input(z.object({ webhookId: z.string() }))
    .output(WebhookResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiWebhookWebhookId: t.procedure
    .input(z.object({ webhookId: z.string(), webhook: WebhookSchema.exactOptional() }))
    .output(WebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebhookWebhookId: t.procedure
    .input(z.object({ webhookId: z.string(), webhook: WebhookSchema.exactOptional() }))
    .output(WebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiWebhookWebhookId: t.procedure.input(z.object({ webhookId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiWebhookWebhookId: t.procedure
    .input(z.object({ webhookId: z.string(), webhook: WebhookSchema.exactOptional() }))
    .output(WebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

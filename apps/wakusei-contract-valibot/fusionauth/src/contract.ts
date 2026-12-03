import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  APIKeyRequestSchema,
  APIKeyResponseSchema,
  APIKeySchema,
  AccessTokenSchema,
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
  DeviceApprovalResponseSchema,
  DeviceResponseSchema,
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
  IntrospectResponseSchema,
  IssueResponseSchema,
  JWKSResponseSchema,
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
  OpenIdConfigurationSchema,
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
  UserinfoResponseSchema,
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
} from './components'

export const contract = {
  getWellKnownJwksJson: oc
    .route({
      method: 'GET',
      path: '/.well-known/jwks.json',
      description:
        'Returns public keys used by FusionAuth to cryptographically verify JWTs using the JSON Web Key format.',
      successDescription: 'Success',
    })
    .output(JWKSResponseSchema),
  getWellKnownOpenidConfiguration: oc
    .route({
      method: 'GET',
      path: '/.well-known/openid-configuration',
      description: 'Returns the well known OpenID Configuration JSON document',
      successDescription: 'Success',
    })
    .output(OpenIdConfigurationSchema),
  postApiApiKey: oc
    .route({
      method: 'POST',
      path: '/api/api-key',
      description:
        'Creates an API key. You can optionally specify a unique Id for the key, if not provided one will be generated. an API key can only be created with equal or lesser authority. An API key cannot create another API key unless it is granted  to that API key.  If an API key is locked to a tenant, it can only create API Keys for that same tenant.',
      successDescription: 'Success',
    })
    .input(APIKeyRequestSchema)
    .output(APIKeyResponseSchema),
  getApiApiKeyKeyId: oc
    .route({
      method: 'GET',
      path: '/api/api-key/{keyId}',
      description: 'Retrieves an authentication API key for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ keyId: v.string() }))
    .output(APIKeyResponseSchema),
  postApiApiKeyKeyId: oc
    .route({
      method: 'POST',
      path: '/api/api-key/{keyId}',
      description:
        'Creates an API key. You can optionally specify a unique Id for the key, if not provided one will be generated. an API key can only be created with equal or lesser authority. An API key cannot create another API key unless it is granted  to that API key.  If an API key is locked to a tenant, it can only create API Keys for that same tenant.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        keyId: v.string(),
        apiKey: v.optional(APIKeySchema),
        sourceKeyId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(APIKeyResponseSchema),
  putApiApiKeyKeyId: oc
    .route({
      method: 'PUT',
      path: '/api/api-key/{keyId}',
      description: 'Updates an API key with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        keyId: v.string(),
        apiKey: v.optional(APIKeySchema),
        sourceKeyId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(APIKeyResponseSchema),
  deleteApiApiKeyKeyId: oc
    .route({
      method: 'DELETE',
      path: '/api/api-key/{keyId}',
      description: 'Deletes the API key for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ keyId: v.string() })),
  patchApiApiKeyKeyId: oc
    .route({
      method: 'PATCH',
      path: '/api/api-key/{keyId}',
      description: 'Updates an API key with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        keyId: v.string(),
        apiKey: v.optional(APIKeySchema),
        sourceKeyId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(APIKeyResponseSchema),
  getApiApplication: oc
    .route({
      method: 'GET',
      path: '/api/application',
      description:
        'Retrieves all the applications that are currently inactive. OR Retrieves the application for the given Id or all the applications if the Id is null.',
      successDescription: 'Success',
    })
    .input(v.object({ inactive: v.optional(v.string()) }))
    .output(ApplicationResponseSchema),
  postApiApplication: oc
    .route({
      method: 'POST',
      path: '/api/application',
      description:
        'Creates an application. You can optionally specify an Id for the application, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(ApplicationRequestSchema)
    .output(ApplicationResponseSchema),
  postApiApplicationSearch: oc
    .route({
      method: 'POST',
      path: '/api/application/search',
      description: 'Searches applications with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(ApplicationSearchRequestSchema)
    .output(ApplicationSearchResponseSchema),
  getApiApplicationApplicationId: oc
    .route({
      method: 'GET',
      path: '/api/application/{applicationId}',
      description:
        'Retrieves the application for the given Id or all the applications if the Id is null.',
      successDescription: 'Success',
    })
    .input(v.object({ applicationId: v.string() }))
    .output(ApplicationResponseSchema),
  postApiApplicationApplicationId: oc
    .route({
      method: 'POST',
      path: '/api/application/{applicationId}',
      description:
        'Creates an application. You can optionally specify an Id for the application, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        applicationId: v.string(),
        application: v.optional(ApplicationSchema),
        role: v.optional(ApplicationRoleSchema),
        sourceApplicationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        eventInfo: v.optional(EventInfoSchema),
      }),
    )
    .output(ApplicationResponseSchema),
  putApiApplicationApplicationId: oc
    .route({
      method: 'PUT',
      path: '/api/application/{applicationId}',
      description:
        'Updates the application with the given Id. OR Reactivates the application with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        applicationId: v.string(),
        reactivate: v.optional(v.string()),
        application: v.optional(ApplicationSchema),
        role: v.optional(ApplicationRoleSchema),
        sourceApplicationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        eventInfo: v.optional(EventInfoSchema),
      }),
    )
    .output(ApplicationResponseSchema),
  deleteApiApplicationApplicationId: oc
    .route({
      method: 'DELETE',
      path: '/api/application/{applicationId}',
      description:
        'Hard deletes an application. This is a dangerous operation and should not be used in most circumstances. This will delete the application, any registrations for that application, metrics and reports for the application, all the roles for the application, and any other data associated with the application. This operation could take a very long time, depending on the amount of data in your database. OR Deactivates the application with the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ applicationId: v.string(), hardDelete: v.optional(v.string()) })),
  patchApiApplicationApplicationId: oc
    .route({
      method: 'PATCH',
      path: '/api/application/{applicationId}',
      description: 'Updates, via PATCH, the application with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        applicationId: v.string(),
        application: v.optional(ApplicationSchema),
        role: v.optional(ApplicationRoleSchema),
        sourceApplicationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        eventInfo: v.optional(EventInfoSchema),
      }),
    )
    .output(ApplicationResponseSchema),
  getApiApplicationApplicationIdOauthConfiguration: oc
    .route({
      method: 'GET',
      path: '/api/application/{applicationId}/oauth-configuration',
      description:
        'Retrieves the Oauth2 configuration for the application for the given Application Id.',
      successDescription: 'Success',
    })
    .input(v.object({ applicationId: v.string() }))
    .output(OAuthConfigurationResponseSchema),
  postApiApplicationApplicationIdRole: oc
    .route({
      method: 'POST',
      path: '/api/application/{applicationId}/role',
      description:
        'Creates a new role for an application. You must specify the Id of the application you are creating the role for. You can optionally specify an Id for the role inside the ApplicationRole object itself, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        applicationId: v.string(),
        application: v.optional(ApplicationSchema),
        role: v.optional(ApplicationRoleSchema),
        sourceApplicationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        eventInfo: v.optional(EventInfoSchema),
      }),
    )
    .output(ApplicationResponseSchema),
  postApiApplicationApplicationIdRoleRoleId: oc
    .route({
      method: 'POST',
      path: '/api/application/{applicationId}/role/{roleId}',
      description:
        'Creates a new role for an application. You must specify the Id of the application you are creating the role for. You can optionally specify an Id for the role inside the ApplicationRole object itself, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        applicationId: v.string(),
        roleId: v.string(),
        application: v.optional(ApplicationSchema),
        role: v.optional(ApplicationRoleSchema),
        sourceApplicationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        eventInfo: v.optional(EventInfoSchema),
      }),
    )
    .output(ApplicationResponseSchema),
  putApiApplicationApplicationIdRoleRoleId: oc
    .route({
      method: 'PUT',
      path: '/api/application/{applicationId}/role/{roleId}',
      description: 'Updates the application role with the given Id for the application.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        applicationId: v.string(),
        roleId: v.string(),
        application: v.optional(ApplicationSchema),
        role: v.optional(ApplicationRoleSchema),
        sourceApplicationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        eventInfo: v.optional(EventInfoSchema),
      }),
    )
    .output(ApplicationResponseSchema),
  deleteApiApplicationApplicationIdRoleRoleId: oc
    .route({
      method: 'DELETE',
      path: '/api/application/{applicationId}/role/{roleId}',
      description:
        'Hard deletes an application role. This is a dangerous operation and should not be used in most circumstances. This permanently removes the given role from all users that had it.',
      successDescription: 'Success',
    })
    .input(v.object({ applicationId: v.string(), roleId: v.string() })),
  patchApiApplicationApplicationIdRoleRoleId: oc
    .route({
      method: 'PATCH',
      path: '/api/application/{applicationId}/role/{roleId}',
      description:
        'Updates, via PATCH, the application role with the given Id for the application.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        applicationId: v.string(),
        roleId: v.string(),
        application: v.optional(ApplicationSchema),
        role: v.optional(ApplicationRoleSchema),
        sourceApplicationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        eventInfo: v.optional(EventInfoSchema),
      }),
    )
    .output(ApplicationResponseSchema),
  postApiApplicationApplicationIdScope: oc
    .route({
      method: 'POST',
      path: '/api/application/{applicationId}/scope',
      description:
        'Creates a new custom OAuth scope for an application. You must specify the Id of the application you are creating the scope for. You can optionally specify an Id for the OAuth scope on the URL, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(v.object({ applicationId: v.string(), scope: v.optional(ApplicationOAuthScopeSchema) }))
    .output(ApplicationOAuthScopeResponseSchema),
  getApiApplicationApplicationIdScopeScopeId: oc
    .route({
      method: 'GET',
      path: '/api/application/{applicationId}/scope/{scopeId}',
      description: 'Retrieves a custom OAuth scope.',
      successDescription: 'Success',
    })
    .input(v.object({ applicationId: v.string(), scopeId: v.string() }))
    .output(ApplicationOAuthScopeResponseSchema),
  postApiApplicationApplicationIdScopeScopeId: oc
    .route({
      method: 'POST',
      path: '/api/application/{applicationId}/scope/{scopeId}',
      description:
        'Creates a new custom OAuth scope for an application. You must specify the Id of the application you are creating the scope for. You can optionally specify an Id for the OAuth scope on the URL, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        applicationId: v.string(),
        scopeId: v.string(),
        scope: v.optional(ApplicationOAuthScopeSchema),
      }),
    )
    .output(ApplicationOAuthScopeResponseSchema),
  putApiApplicationApplicationIdScopeScopeId: oc
    .route({
      method: 'PUT',
      path: '/api/application/{applicationId}/scope/{scopeId}',
      description: 'Updates the OAuth scope with the given Id for the application.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        applicationId: v.string(),
        scopeId: v.string(),
        scope: v.optional(ApplicationOAuthScopeSchema),
      }),
    )
    .output(ApplicationOAuthScopeResponseSchema),
  deleteApiApplicationApplicationIdScopeScopeId: oc
    .route({
      method: 'DELETE',
      path: '/api/application/{applicationId}/scope/{scopeId}',
      description:
        "Hard deletes a custom OAuth scope. OAuth workflows that are still requesting the deleted OAuth scope may fail depending on the application's unknown scope policy.",
      successDescription: 'Success',
    })
    .input(v.object({ applicationId: v.string(), scopeId: v.string() })),
  patchApiApplicationApplicationIdScopeScopeId: oc
    .route({
      method: 'PATCH',
      path: '/api/application/{applicationId}/scope/{scopeId}',
      description:
        'Updates, via PATCH, the custom OAuth scope with the given Id for the application.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        applicationId: v.string(),
        scopeId: v.string(),
        scope: v.optional(ApplicationOAuthScopeSchema),
      }),
    )
    .output(ApplicationOAuthScopeResponseSchema),
  getApiCimdDomain: oc
    .route({
      method: 'GET',
      path: '/api/cimd/domain',
      description: 'Retrieves all the CIMD domains for the tenant in context.',
      successDescription: 'Success',
    })
    .output(CimdDomainResponseSchema),
  postApiCimdDomain: oc
    .route({
      method: 'POST',
      path: '/api/cimd/domain',
      description:
        'Creates a CIMD domain. You can optionally provide an Id for the CIMD domain, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(CimdDomainRequestSchema)
    .output(CimdDomainResponseSchema),
  postApiCimdDomainSearch: oc
    .route({
      method: 'POST',
      path: '/api/cimd/domain/search',
      description: 'Searches the CIMD domains with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(CimdDomainSearchRequestSchema)
    .output(CimdDomainSearchResponseSchema),
  getApiCimdDomainDomainId: oc
    .route({
      method: 'GET',
      path: '/api/cimd/domain/{domainId}',
      description: 'Retrieves the CIMD domain for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ domainId: v.string() }))
    .output(CimdDomainResponseSchema),
  postApiCimdDomainDomainId: oc
    .route({
      method: 'POST',
      path: '/api/cimd/domain/{domainId}',
      description:
        'Creates a CIMD domain. You can optionally provide an Id for the CIMD domain, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(v.object({ domainId: v.string(), domain: v.optional(CimdDomainSchema) }))
    .output(CimdDomainResponseSchema),
  putApiCimdDomainDomainId: oc
    .route({
      method: 'PUT',
      path: '/api/cimd/domain/{domainId}',
      description: 'Updates the CIMD domain with the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ domainId: v.string(), domain: v.optional(CimdDomainSchema) }))
    .output(CimdDomainResponseSchema),
  deleteApiCimdDomainDomainId: oc
    .route({
      method: 'DELETE',
      path: '/api/cimd/domain/{domainId}',
      description: 'Deletes the CIMD domain for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ domainId: v.string() })),
  patchApiCimdDomainDomainId: oc
    .route({
      method: 'PATCH',
      path: '/api/cimd/domain/{domainId}',
      description: 'Updates, via PATCH, the CIMD domain with the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ domainId: v.string(), domain: v.optional(CimdDomainSchema) }))
    .output(CimdDomainResponseSchema),
  postApiCimdDomainDomainIdScope: oc
    .route({
      method: 'POST',
      path: '/api/cimd/domain/{domainId}/scope',
      description:
        'Creates a new custom OAuth scope for a CIMD Domain. You must specify the Id of the CIMD domain you are creating the scope for. You can optionally specify an Id for the OAuth scope on the URL, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(v.object({ domainId: v.string(), scope: v.optional(CimdDomainOAuthScopeSchema) }))
    .output(CimdDomainOAuthScopeResponseSchema),
  getApiCimdDomainDomainIdScopeScopeId: oc
    .route({
      method: 'GET',
      path: '/api/cimd/domain/{domainId}/scope/{scopeId}',
      description: 'Retrieves a custom OAuth scope for a CIMD Domain.',
      successDescription: 'Success',
    })
    .input(v.object({ domainId: v.string(), scopeId: v.string() }))
    .output(CimdDomainOAuthScopeResponseSchema),
  postApiCimdDomainDomainIdScopeScopeId: oc
    .route({
      method: 'POST',
      path: '/api/cimd/domain/{domainId}/scope/{scopeId}',
      description:
        'Creates a new custom OAuth scope for a CIMD Domain. You must specify the Id of the CIMD domain you are creating the scope for. You can optionally specify an Id for the OAuth scope on the URL, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        domainId: v.string(),
        scopeId: v.string(),
        scope: v.optional(CimdDomainOAuthScopeSchema),
      }),
    )
    .output(CimdDomainOAuthScopeResponseSchema),
  putApiCimdDomainDomainIdScopeScopeId: oc
    .route({
      method: 'PUT',
      path: '/api/cimd/domain/{domainId}/scope/{scopeId}',
      description: 'Updates the OAuth scope with the given Id for the CIMD domain.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        domainId: v.string(),
        scopeId: v.string(),
        scope: v.optional(CimdDomainOAuthScopeSchema),
      }),
    )
    .output(CimdDomainOAuthScopeResponseSchema),
  deleteApiCimdDomainDomainIdScopeScopeId: oc
    .route({
      method: 'DELETE',
      path: '/api/cimd/domain/{domainId}/scope/{scopeId}',
      description:
        "Hard deletes a custom OAuth scope for a CIMD Domain. OAuth workflows that are still requesting the deleted OAuth scope may fail depending on the CIMD domain's unknown scope policy.",
      successDescription: 'Success',
    })
    .input(v.object({ domainId: v.string(), scopeId: v.string() })),
  patchApiCimdDomainDomainIdScopeScopeId: oc
    .route({
      method: 'PATCH',
      path: '/api/cimd/domain/{domainId}/scope/{scopeId}',
      description:
        'Updates, via PATCH, the custom OAuth scope with the given Id for the CIMD domain.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        domainId: v.string(),
        scopeId: v.string(),
        scope: v.optional(CimdDomainOAuthScopeSchema),
      }),
    )
    .output(CimdDomainOAuthScopeResponseSchema),
  postApiCimdRegistrationSearch: oc
    .route({
      method: 'POST',
      path: '/api/cimd/registration/search',
      description:
        'Searches the CIMD client registrations with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(CimdClientRegistrationSearchRequestSchema)
    .output(CimdClientRegistrationSearchResponseSchema),
  getApiCimdRegistrationRegistrationId: oc
    .route({
      method: 'GET',
      path: '/api/cimd/registration/{registrationId}',
      description: 'Retrieves the CIMD client registration for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ registrationId: v.string() }))
    .output(CimdClientRegistrationResponseSchema),
  deleteApiCimdRegistrationRegistrationId: oc
    .route({
      method: 'DELETE',
      path: '/api/cimd/registration/{registrationId}',
      description:
        'Deletes the CIMD client registration for the given Id, along with its refresh tokens.',
      successDescription: 'Success',
    })
    .input(v.object({ registrationId: v.string() })),
  getApiConnector: oc
    .route({
      method: 'GET',
      path: '/api/connector',
      description: 'Retrieves all the connectors.',
      successDescription: 'Success',
    })
    .output(ConnectorResponseSchema),
  postApiConnector: oc
    .route({
      method: 'POST',
      path: '/api/connector',
      description:
        'Creates a connector.  You can optionally specify an Id for the connector, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(ConnectorRequestSchema)
    .output(ConnectorResponseSchema),
  getApiConnectorConnectorId: oc
    .route({
      method: 'GET',
      path: '/api/connector/{connectorId}',
      description: 'Retrieves the connector with the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ connectorId: v.string() }))
    .output(ConnectorResponseSchema),
  postApiConnectorConnectorId: oc
    .route({
      method: 'POST',
      path: '/api/connector/{connectorId}',
      description:
        'Creates a connector.  You can optionally specify an Id for the connector, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        connectorId: v.string(),
        connector: v.optional(BaseConnectorConfigurationSchema),
      }),
    )
    .output(ConnectorResponseSchema),
  putApiConnectorConnectorId: oc
    .route({
      method: 'PUT',
      path: '/api/connector/{connectorId}',
      description: 'Updates the connector with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        connectorId: v.string(),
        connector: v.optional(BaseConnectorConfigurationSchema),
      }),
    )
    .output(ConnectorResponseSchema),
  deleteApiConnectorConnectorId: oc
    .route({
      method: 'DELETE',
      path: '/api/connector/{connectorId}',
      description: 'Deletes the connector for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ connectorId: v.string() })),
  patchApiConnectorConnectorId: oc
    .route({
      method: 'PATCH',
      path: '/api/connector/{connectorId}',
      description: 'Updates, via PATCH, the connector with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        connectorId: v.string(),
        connector: v.optional(BaseConnectorConfigurationSchema),
      }),
    )
    .output(ConnectorResponseSchema),
  getApiConsent: oc
    .route({
      method: 'GET',
      path: '/api/consent',
      description: 'Retrieves all the consent.',
      successDescription: 'Success',
    })
    .output(ConsentResponseSchema),
  postApiConsent: oc
    .route({
      method: 'POST',
      path: '/api/consent',
      description:
        'Creates a user consent type. You can optionally specify an Id for the consent type, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(ConsentRequestSchema)
    .output(ConsentResponseSchema),
  getApiConsentSearch: oc
    .route({
      method: 'GET',
      path: '/api/consent/search',
      description: 'Searches consents with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.optional(v.string()),
        numberOfResults: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        startRow: v.optional(v.string()),
      }),
    )
    .output(ConsentSearchResponseSchema),
  postApiConsentSearch: oc
    .route({
      method: 'POST',
      path: '/api/consent/search',
      description: 'Searches consents with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(ConsentSearchRequestSchema)
    .output(ConsentSearchResponseSchema),
  getApiConsentConsentId: oc
    .route({
      method: 'GET',
      path: '/api/consent/{consentId}',
      description: 'Retrieves the Consent for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ consentId: v.string() }))
    .output(ConsentResponseSchema),
  postApiConsentConsentId: oc
    .route({
      method: 'POST',
      path: '/api/consent/{consentId}',
      description:
        'Creates a user consent type. You can optionally specify an Id for the consent type, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(v.object({ consentId: v.string(), consent: v.optional(ConsentSchema) }))
    .output(ConsentResponseSchema),
  putApiConsentConsentId: oc
    .route({
      method: 'PUT',
      path: '/api/consent/{consentId}',
      description: 'Updates the consent with the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ consentId: v.string(), consent: v.optional(ConsentSchema) }))
    .output(ConsentResponseSchema),
  deleteApiConsentConsentId: oc
    .route({
      method: 'DELETE',
      path: '/api/consent/{consentId}',
      description: 'Deletes the consent for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ consentId: v.string() })),
  patchApiConsentConsentId: oc
    .route({
      method: 'PATCH',
      path: '/api/consent/{consentId}',
      description: 'Updates, via PATCH, the consent with the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ consentId: v.string(), consent: v.optional(ConsentSchema) }))
    .output(ConsentResponseSchema),
  postApiEmailSendEmailTemplateId: oc
    .route({
      method: 'POST',
      path: '/api/email/send/{emailTemplateId}',
      description:
        'Send an email using an email template Id. You can optionally provide <code>requestData</code> to access key value pairs in the email template.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        emailTemplateId: v.string(),
        applicationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        bccAddresses: v.optional(v.array(v.string())),
        ccAddresses: v.optional(v.array(v.string())),
        preferredLanguages: v.optional(v.array(LocaleSchema)),
        requestData: v.optional(v.record(v.string(), v.object({}))),
        toAddresses: v.optional(v.array(EmailAddressSchema)),
        userIds: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      }),
    )
    .output(SendResponseSchema),
  getApiEmailTemplate: oc
    .route({
      method: 'GET',
      path: '/api/email/template',
      description:
        "Retrieves the email template for the given Id. If you don't specify the Id, this will return all the email templates.",
      successDescription: 'Success',
    })
    .output(EmailTemplateResponseSchema),
  postApiEmailTemplate: oc
    .route({
      method: 'POST',
      path: '/api/email/template',
      description:
        'Creates an email template. You can optionally specify an Id for the template, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(EmailTemplateRequestSchema)
    .output(EmailTemplateResponseSchema),
  postApiEmailTemplatePreview: oc
    .route({
      method: 'POST',
      path: '/api/email/template/preview',
      description:
        "Creates a preview of the email template provided in the request. This allows you to preview an email template that hasn't been saved to the database yet. The entire email template does not need to be provided on the request. This will create the preview based on whatever is given.",
      successDescription: 'Success',
    })
    .input(PreviewRequestSchema)
    .output(PreviewResponseSchema),
  postApiEmailTemplateSearch: oc
    .route({
      method: 'POST',
      path: '/api/email/template/search',
      description: 'Searches email templates with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(EmailTemplateSearchRequestSchema)
    .output(EmailTemplateSearchResponseSchema),
  getApiEmailTemplateEmailTemplateId: oc
    .route({
      method: 'GET',
      path: '/api/email/template/{emailTemplateId}',
      description:
        "Retrieves the email template for the given Id. If you don't specify the Id, this will return all the email templates.",
      successDescription: 'Success',
    })
    .input(v.object({ emailTemplateId: v.string() }))
    .output(EmailTemplateResponseSchema),
  postApiEmailTemplateEmailTemplateId: oc
    .route({
      method: 'POST',
      path: '/api/email/template/{emailTemplateId}',
      description:
        'Creates an email template. You can optionally specify an Id for the template, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(
      v.object({ emailTemplateId: v.string(), emailTemplate: v.optional(EmailTemplateSchema) }),
    )
    .output(EmailTemplateResponseSchema),
  putApiEmailTemplateEmailTemplateId: oc
    .route({
      method: 'PUT',
      path: '/api/email/template/{emailTemplateId}',
      description: 'Updates the email template with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({ emailTemplateId: v.string(), emailTemplate: v.optional(EmailTemplateSchema) }),
    )
    .output(EmailTemplateResponseSchema),
  deleteApiEmailTemplateEmailTemplateId: oc
    .route({
      method: 'DELETE',
      path: '/api/email/template/{emailTemplateId}',
      description: 'Deletes the email template for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ emailTemplateId: v.string() })),
  patchApiEmailTemplateEmailTemplateId: oc
    .route({
      method: 'PATCH',
      path: '/api/email/template/{emailTemplateId}',
      description: 'Updates, via PATCH, the email template with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({ emailTemplateId: v.string(), emailTemplate: v.optional(EmailTemplateSchema) }),
    )
    .output(EmailTemplateResponseSchema),
  postApiEntity: oc
    .route({
      method: 'POST',
      path: '/api/entity',
      description:
        'Creates an Entity. You can optionally specify an Id for the Entity. If not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(EntityRequestSchema)
    .output(EntityResponseSchema),
  getApiEntityGrantSearch: oc
    .route({
      method: 'GET',
      path: '/api/entity/grant/search',
      description: 'Searches entity grants with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        entityId: v.optional(v.string()),
        name: v.optional(v.string()),
        userId: v.optional(v.string()),
        numberOfResults: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        startRow: v.optional(v.string()),
      }),
    )
    .output(EntityGrantSearchResponseSchema),
  postApiEntityGrantSearch: oc
    .route({
      method: 'POST',
      path: '/api/entity/grant/search',
      description: 'Searches Entity Grants with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(EntityGrantSearchRequestSchema)
    .output(EntityGrantSearchResponseSchema),
  getApiEntitySearch: oc
    .route({
      method: 'GET',
      path: '/api/entity/search',
      description: 'Retrieves the entities for the given Ids. If any Id is invalid, it is ignored.',
      successDescription: 'Success',
    })
    .input(v.object({ ids: v.optional(v.string()) }))
    .output(EntitySearchResponseSchema),
  postApiEntitySearch: oc
    .route({
      method: 'POST',
      path: '/api/entity/search',
      description: 'Searches entities with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(EntitySearchRequestSchema)
    .output(EntitySearchResponseSchema),
  putApiEntitySearch: oc.route({
    method: 'PUT',
    path: '/api/entity/search',
    description:
      'Request a refresh of the Entity search index. This API is not generally necessary and the search index will become consistent in a reasonable amount of time. There may be scenarios where you may wish to manually request an index refresh. One example may be  if you are using the Search API or Delete Tenant API immediately following a Entity Create etc, you may wish to request a refresh to  ensure the index immediately current before making a query request to the search index.',
    successDescription: 'Success',
  }),
  getApiEntityType: oc
    .route({
      method: 'GET',
      path: '/api/entity/type',
      description: 'Retrieves all the Entity Types.',
      successDescription: 'Success',
    })
    .output(EntityTypeResponseSchema),
  postApiEntityType: oc
    .route({
      method: 'POST',
      path: '/api/entity/type',
      description:
        'Creates a Entity Type. You can optionally specify an Id for the Entity Type, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(EntityTypeRequestSchema)
    .output(EntityTypeResponseSchema),
  getApiEntityTypeSearch: oc
    .route({
      method: 'GET',
      path: '/api/entity/type/search',
      description: 'Searches entity types with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.optional(v.string()),
        numberOfResults: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        startRow: v.optional(v.string()),
      }),
    )
    .output(EntityTypeSearchResponseSchema),
  postApiEntityTypeSearch: oc
    .route({
      method: 'POST',
      path: '/api/entity/type/search',
      description: 'Searches the entity types with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(EntityTypeSearchRequestSchema)
    .output(EntityTypeSearchResponseSchema),
  getApiEntityTypeEntityTypeId: oc
    .route({
      method: 'GET',
      path: '/api/entity/type/{entityTypeId}',
      description: 'Retrieves the Entity Type for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ entityTypeId: v.string() }))
    .output(EntityTypeResponseSchema),
  postApiEntityTypeEntityTypeId: oc
    .route({
      method: 'POST',
      path: '/api/entity/type/{entityTypeId}',
      description:
        'Creates a Entity Type. You can optionally specify an Id for the Entity Type, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        entityTypeId: v.string(),
        entityType: v.optional(EntityTypeSchema),
        permission: v.optional(EntityTypePermissionSchema),
      }),
    )
    .output(EntityTypeResponseSchema),
  putApiEntityTypeEntityTypeId: oc
    .route({
      method: 'PUT',
      path: '/api/entity/type/{entityTypeId}',
      description: 'Updates the Entity Type with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        entityTypeId: v.string(),
        entityType: v.optional(EntityTypeSchema),
        permission: v.optional(EntityTypePermissionSchema),
      }),
    )
    .output(EntityTypeResponseSchema),
  deleteApiEntityTypeEntityTypeId: oc
    .route({
      method: 'DELETE',
      path: '/api/entity/type/{entityTypeId}',
      description: 'Deletes the Entity Type for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ entityTypeId: v.string() })),
  patchApiEntityTypeEntityTypeId: oc
    .route({
      method: 'PATCH',
      path: '/api/entity/type/{entityTypeId}',
      description: 'Updates, via PATCH, the Entity Type with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        entityTypeId: v.string(),
        entityType: v.optional(EntityTypeSchema),
        permission: v.optional(EntityTypePermissionSchema),
      }),
    )
    .output(EntityTypeResponseSchema),
  postApiEntityTypeEntityTypeIdPermission: oc
    .route({
      method: 'POST',
      path: '/api/entity/type/{entityTypeId}/permission',
      description:
        'Creates a new permission for an entity type. You must specify the Id of the entity type you are creating the permission for. You can optionally specify an Id for the permission inside the EntityTypePermission object itself, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        entityTypeId: v.string(),
        entityType: v.optional(EntityTypeSchema),
        permission: v.optional(EntityTypePermissionSchema),
      }),
    )
    .output(EntityTypeResponseSchema),
  postApiEntityTypeEntityTypeIdPermissionPermissionId: oc
    .route({
      method: 'POST',
      path: '/api/entity/type/{entityTypeId}/permission/{permissionId}',
      description:
        'Creates a new permission for an entity type. You must specify the Id of the entity type you are creating the permission for. You can optionally specify an Id for the permission inside the EntityTypePermission object itself, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        entityTypeId: v.string(),
        permissionId: v.string(),
        entityType: v.optional(EntityTypeSchema),
        permission: v.optional(EntityTypePermissionSchema),
      }),
    )
    .output(EntityTypeResponseSchema),
  putApiEntityTypeEntityTypeIdPermissionPermissionId: oc
    .route({
      method: 'PUT',
      path: '/api/entity/type/{entityTypeId}/permission/{permissionId}',
      description: 'Updates the permission with the given Id for the entity type.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        entityTypeId: v.string(),
        permissionId: v.string(),
        entityType: v.optional(EntityTypeSchema),
        permission: v.optional(EntityTypePermissionSchema),
      }),
    )
    .output(EntityTypeResponseSchema),
  deleteApiEntityTypeEntityTypeIdPermissionPermissionId: oc
    .route({
      method: 'DELETE',
      path: '/api/entity/type/{entityTypeId}/permission/{permissionId}',
      description:
        'Hard deletes a permission. This is a dangerous operation and should not be used in most circumstances. This permanently removes the given permission from all grants that had it.',
      successDescription: 'Success',
    })
    .input(v.object({ entityTypeId: v.string(), permissionId: v.string() })),
  patchApiEntityTypeEntityTypeIdPermissionPermissionId: oc
    .route({
      method: 'PATCH',
      path: '/api/entity/type/{entityTypeId}/permission/{permissionId}',
      description: 'Patches the permission with the given Id for the entity type.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        entityTypeId: v.string(),
        permissionId: v.string(),
        entityType: v.optional(EntityTypeSchema),
        permission: v.optional(EntityTypePermissionSchema),
      }),
    )
    .output(EntityTypeResponseSchema),
  getApiEntityEntityId: oc
    .route({
      method: 'GET',
      path: '/api/entity/{entityId}',
      description: 'Retrieves the Entity for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ entityId: v.string() }))
    .output(EntityResponseSchema),
  postApiEntityEntityId: oc
    .route({
      method: 'POST',
      path: '/api/entity/{entityId}',
      description:
        'Creates an Entity. You can optionally specify an Id for the Entity. If not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(v.object({ entityId: v.string(), entity: v.optional(EntitySchema) }))
    .output(EntityResponseSchema),
  putApiEntityEntityId: oc
    .route({
      method: 'PUT',
      path: '/api/entity/{entityId}',
      description: 'Updates the Entity with the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ entityId: v.string(), entity: v.optional(EntitySchema) }))
    .output(EntityResponseSchema),
  deleteApiEntityEntityId: oc
    .route({
      method: 'DELETE',
      path: '/api/entity/{entityId}',
      description: 'Deletes the Entity for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ entityId: v.string() })),
  patchApiEntityEntityId: oc
    .route({
      method: 'PATCH',
      path: '/api/entity/{entityId}',
      description: 'Updates, via PATCH, the Entity with the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ entityId: v.string(), entity: v.optional(EntitySchema) }))
    .output(EntityResponseSchema),
  getApiEntityEntityIdGrant: oc
    .route({
      method: 'GET',
      path: '/api/entity/{entityId}/grant',
      description: 'Retrieves an Entity Grant for the given Entity and User/Entity.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        entityId: v.string(),
        recipientEntityId: v.optional(v.string()),
        userId: v.optional(v.string()),
      }),
    )
    .output(EntityGrantResponseSchema),
  postApiEntityEntityIdGrant: oc
    .route({
      method: 'POST',
      path: '/api/entity/{entityId}/grant',
      description:
        'Creates or updates an Entity Grant. This is when a User/Entity is granted permissions to an Entity.',
      successDescription: 'Success',
    })
    .input(v.object({ entityId: v.string(), grant: v.optional(EntityGrantSchema) })),
  deleteApiEntityEntityIdGrant: oc
    .route({
      method: 'DELETE',
      path: '/api/entity/{entityId}/grant',
      description: 'Deletes an Entity Grant for the given User or Entity.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        entityId: v.string(),
        recipientEntityId: v.optional(v.string()),
        userId: v.optional(v.string()),
      }),
    ),
  getApiForm: oc
    .route({
      method: 'GET',
      path: '/api/form',
      description: 'Retrieves all the forms.',
      successDescription: 'Success',
    })
    .output(FormResponseSchema),
  postApiForm: oc
    .route({
      method: 'POST',
      path: '/api/form',
      description:
        'Creates a form.  You can optionally specify an Id for the form, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(FormRequestSchema)
    .output(FormResponseSchema),
  getApiFormField: oc
    .route({
      method: 'GET',
      path: '/api/form/field',
      description: 'Retrieves all the forms fields',
      successDescription: 'Success',
    })
    .output(FormFieldResponseSchema),
  postApiFormField: oc
    .route({
      method: 'POST',
      path: '/api/form/field',
      description:
        'Creates a form field.  You can optionally specify an Id for the form, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(FormFieldRequestSchema)
    .output(FormFieldResponseSchema),
  getApiFormFieldFieldId: oc
    .route({
      method: 'GET',
      path: '/api/form/field/{fieldId}',
      description: 'Retrieves the form field with the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ fieldId: v.string() }))
    .output(FormFieldResponseSchema),
  postApiFormFieldFieldId: oc
    .route({
      method: 'POST',
      path: '/api/form/field/{fieldId}',
      description:
        'Creates a form field.  You can optionally specify an Id for the form, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        fieldId: v.string(),
        field: v.optional(FormFieldSchema),
        fields: v.optional(v.array(FormFieldSchema)),
      }),
    )
    .output(FormFieldResponseSchema),
  putApiFormFieldFieldId: oc
    .route({
      method: 'PUT',
      path: '/api/form/field/{fieldId}',
      description: 'Updates the form field with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        fieldId: v.string(),
        field: v.optional(FormFieldSchema),
        fields: v.optional(v.array(FormFieldSchema)),
      }),
    )
    .output(FormFieldResponseSchema),
  deleteApiFormFieldFieldId: oc
    .route({
      method: 'DELETE',
      path: '/api/form/field/{fieldId}',
      description: 'Deletes the form field for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ fieldId: v.string() })),
  patchApiFormFieldFieldId: oc
    .route({
      method: 'PATCH',
      path: '/api/form/field/{fieldId}',
      description: 'Patches the form field with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        fieldId: v.string(),
        field: v.optional(FormFieldSchema),
        fields: v.optional(v.array(FormFieldSchema)),
      }),
    )
    .output(FormFieldResponseSchema),
  getApiFormFormId: oc
    .route({
      method: 'GET',
      path: '/api/form/{formId}',
      description: 'Retrieves the form with the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ formId: v.string() }))
    .output(FormResponseSchema),
  postApiFormFormId: oc
    .route({
      method: 'POST',
      path: '/api/form/{formId}',
      description:
        'Creates a form.  You can optionally specify an Id for the form, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(v.object({ formId: v.string(), form: v.optional(FormSchema) }))
    .output(FormResponseSchema),
  putApiFormFormId: oc
    .route({
      method: 'PUT',
      path: '/api/form/{formId}',
      description: 'Updates the form with the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ formId: v.string(), form: v.optional(FormSchema) }))
    .output(FormResponseSchema),
  deleteApiFormFormId: oc
    .route({
      method: 'DELETE',
      path: '/api/form/{formId}',
      description: 'Deletes the form for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ formId: v.string() })),
  patchApiFormFormId: oc
    .route({
      method: 'PATCH',
      path: '/api/form/{formId}',
      description: 'Patches the form with the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ formId: v.string(), form: v.optional(FormSchema) }))
    .output(FormResponseSchema),
  getApiGroup: oc
    .route({
      method: 'GET',
      path: '/api/group',
      description: 'Retrieves all the groups.',
      successDescription: 'Success',
    })
    .output(GroupResponseSchema),
  postApiGroup: oc
    .route({
      method: 'POST',
      path: '/api/group',
      description:
        'Creates a group. You can optionally specify an Id for the group, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(GroupRequestSchema)
    .output(GroupResponseSchema),
  postApiGroupMember: oc
    .route({
      method: 'POST',
      path: '/api/group/member',
      description: 'Creates a member in a group.',
      successDescription: 'Success',
    })
    .input(MemberRequestSchema)
    .output(MemberResponseSchema),
  putApiGroupMember: oc
    .route({
      method: 'PUT',
      path: '/api/group/member',
      description: 'Creates a member in a group.',
      successDescription: 'Success',
    })
    .input(MemberRequestSchema)
    .output(MemberResponseSchema),
  deleteApiGroupMember: oc
    .route({
      method: 'DELETE',
      path: '/api/group/member',
      description: 'Removes users as members of a group.',
      successDescription: 'Success',
    })
    .input(MemberDeleteRequestSchema),
  postApiGroupMemberSearch: oc
    .route({
      method: 'POST',
      path: '/api/group/member/search',
      description: 'Searches group members with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(GroupMemberSearchRequestSchema)
    .output(GroupMemberSearchResponseSchema),
  postApiGroupSearch: oc
    .route({
      method: 'POST',
      path: '/api/group/search',
      description: 'Searches groups with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(GroupSearchRequestSchema)
    .output(GroupSearchResponseSchema),
  getApiGroupGroupId: oc
    .route({
      method: 'GET',
      path: '/api/group/{groupId}',
      description: 'Retrieves the group for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ groupId: v.string() }))
    .output(GroupResponseSchema),
  postApiGroupGroupId: oc
    .route({
      method: 'POST',
      path: '/api/group/{groupId}',
      description:
        'Creates a group. You can optionally specify an Id for the group, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        groupId: v.string(),
        group: v.optional(GroupSchema),
        roleIds: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      }),
    )
    .output(GroupResponseSchema),
  putApiGroupGroupId: oc
    .route({
      method: 'PUT',
      path: '/api/group/{groupId}',
      description: 'Updates the group with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        groupId: v.string(),
        group: v.optional(GroupSchema),
        roleIds: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      }),
    )
    .output(GroupResponseSchema),
  deleteApiGroupGroupId: oc
    .route({
      method: 'DELETE',
      path: '/api/group/{groupId}',
      description: 'Deletes the group for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ groupId: v.string() })),
  patchApiGroupGroupId: oc
    .route({
      method: 'PATCH',
      path: '/api/group/{groupId}',
      description: 'Updates, via PATCH, the group with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        groupId: v.string(),
        group: v.optional(GroupSchema),
        roleIds: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      }),
    )
    .output(GroupResponseSchema),
  getApiHealth: oc.route({
    method: 'GET',
    path: '/api/health',
    description:
      'Retrieves the FusionAuth system health. This API will return 200 if the system is healthy, and 500 if the system is un-healthy.',
    successDescription: 'Success',
  }),
  getApiIdentityProvider: oc
    .route({
      method: 'GET',
      path: '/api/identity-provider',
      description:
        'Retrieves one or more identity provider for the given type. For types such as Google, Facebook, Twitter and LinkedIn, only a single  identity provider can exist. For types such as OpenID Connect and SAMLv2 more than one identity provider can be configured so this request  may return multiple identity providers.',
      successDescription: 'Success',
    })
    .input(v.object({ type: v.optional(v.string()) }))
    .output(IdentityProviderResponseSchema),
  postApiIdentityProvider: oc
    .route({
      method: 'POST',
      path: '/api/identity-provider',
      description:
        'Creates an identity provider. You can optionally specify an Id for the identity provider, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(IdentityProviderRequestSchema)
    .output(IdentityProviderResponseSchema),
  getApiIdentityProviderLink: oc
    .route({
      method: 'GET',
      path: '/api/identity-provider/link',
      description:
        'Retrieve all Identity Provider users (links) for the user. Specify the optional identityProviderId to retrieve links for a particular IdP. OR Retrieve a single Identity Provider user (link).',
      successDescription: 'Success',
    })
    .input(
      v.object({
        identityProviderId: v.optional(v.string()),
        userId: v.optional(v.string()),
        identityProviderUserId: v.optional(v.string()),
      }),
    )
    .output(IdentityProviderLinkResponseSchema),
  postApiIdentityProviderLink: oc
    .route({
      method: 'POST',
      path: '/api/identity-provider/link',
      description: 'Link an external user from a 3rd party identity provider to a FusionAuth user.',
      successDescription: 'Success',
    })
    .input(IdentityProviderLinkRequestSchema)
    .output(IdentityProviderLinkResponseSchema),
  deleteApiIdentityProviderLink: oc
    .route({
      method: 'DELETE',
      path: '/api/identity-provider/link',
      description:
        'Remove an existing link that has been made from a 3rd party identity provider to a FusionAuth user.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        identityProviderId: v.optional(v.string()),
        identityProviderUserId: v.optional(v.string()),
        userId: v.optional(v.string()),
      }),
    )
    .output(IdentityProviderLinkResponseSchema),
  getApiIdentityProviderLinkPendingPendingLinkId: oc
    .route({
      method: 'GET',
      path: '/api/identity-provider/link/pending/{pendingLinkId}',
      description:
        'Retrieve a pending identity provider link. This is useful to validate a pending link and retrieve meta-data about the identity provider link.',
      successDescription: 'Success',
    })
    .input(v.object({ pendingLinkId: v.string(), userId: v.optional(v.string()) }))
    .output(IdentityProviderPendingLinkResponseSchema),
  postApiIdentityProviderLogin: oc
    .route({
      method: 'POST',
      path: '/api/identity-provider/login',
      description:
        'Handles login via third-parties including Social login, external OAuth and OpenID Connect, and other login systems.',
      successDescription: 'Success',
    })
    .input(IdentityProviderLoginRequestSchema)
    .output(LoginResponseSchema),
  getApiIdentityProviderLookup: oc
    .route({
      method: 'GET',
      path: '/api/identity-provider/lookup',
      description:
        'Retrieves the identity provider for the given domain and tenantId. A 200 response code indicates the domain is managed by a registered identity provider. A 404 indicates the domain is not managed. OR Retrieves any global identity providers for the given domain. A 200 response code indicates the domain is managed by a registered identity provider. A 404 indicates the domain is not managed.',
      successDescription: 'Success',
    })
    .input(v.object({ domain: v.optional(v.string()), tenantId: v.optional(v.string()) }))
    .output(LookupResponseSchema),
  getApiIdentityProviderSearch: oc
    .route({
      method: 'GET',
      path: '/api/identity-provider/search',
      description: 'Searches identity providers with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        applicationId: v.optional(v.string()),
        name: v.optional(v.string()),
        numberOfResults: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        startRow: v.optional(v.string()),
        tenantId: v.optional(v.string()),
        type: v.optional(v.string()),
      }),
    )
    .output(IdentityProviderSearchResponseSchema),
  postApiIdentityProviderSearch: oc
    .route({
      method: 'POST',
      path: '/api/identity-provider/search',
      description: 'Searches identity providers with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(IdentityProviderSearchRequestSchema)
    .output(IdentityProviderSearchResponseSchema),
  postApiIdentityProviderStart: oc
    .route({
      method: 'POST',
      path: '/api/identity-provider/start',
      description:
        'Begins a login request for a 3rd party login that requires user interaction such as HYPR.',
      successDescription: 'Success',
    })
    .input(IdentityProviderStartLoginRequestSchema)
    .output(IdentityProviderStartLoginResponseSchema),
  getApiIdentityProviderTest: oc
    .route({
      method: 'GET',
      path: '/api/identity-provider/test',
      description: 'Retrieves the results for an identity provider connection test.',
      successDescription: 'Success',
    })
    .input(v.object({ connectionTestId: v.optional(v.string()) }))
    .output(IdentityProviderConnectionTestResponseSchema),
  postApiIdentityProviderTest: oc
    .route({
      method: 'POST',
      path: '/api/identity-provider/test',
      description: 'Begins an identity provider connection test.',
      successDescription: 'Success',
    })
    .input(IdentityProviderConnectionTestRequestSchema)
    .output(IdentityProviderConnectionTestResponseSchema),
  getApiIdentityProviderIdentityProviderId: oc
    .route({
      method: 'GET',
      path: '/api/identity-provider/{identityProviderId}',
      description:
        'Retrieves the identity provider for the given Id or all the identity providers if the Id is null.',
      successDescription: 'Success',
    })
    .input(v.object({ identityProviderId: v.string() }))
    .output(IdentityProviderResponseSchema),
  postApiIdentityProviderIdentityProviderId: oc
    .route({
      method: 'POST',
      path: '/api/identity-provider/{identityProviderId}',
      description:
        'Creates an identity provider. You can optionally specify an Id for the identity provider, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        identityProviderId: v.string(),
        identityProvider: v.optional(IdentityProviderFieldSchema),
      }),
    )
    .output(IdentityProviderResponseSchema),
  putApiIdentityProviderIdentityProviderId: oc
    .route({
      method: 'PUT',
      path: '/api/identity-provider/{identityProviderId}',
      description: 'Updates the identity provider with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        identityProviderId: v.string(),
        identityProvider: v.optional(IdentityProviderFieldSchema),
      }),
    )
    .output(IdentityProviderResponseSchema),
  deleteApiIdentityProviderIdentityProviderId: oc
    .route({
      method: 'DELETE',
      path: '/api/identity-provider/{identityProviderId}',
      description: 'Deletes the identity provider for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ identityProviderId: v.string() })),
  patchApiIdentityProviderIdentityProviderId: oc
    .route({
      method: 'PATCH',
      path: '/api/identity-provider/{identityProviderId}',
      description: 'Updates, via PATCH, the identity provider with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        identityProviderId: v.string(),
        identityProvider: v.optional(IdentityProviderFieldSchema),
      }),
    )
    .output(IdentityProviderResponseSchema),
  postApiIdentityVerify: oc
    .route({
      method: 'POST',
      path: '/api/identity/verify',
      description: 'Administratively verify a user identity.',
      successDescription: 'Success',
    })
    .input(VerifyRequestSchema),
  postApiIdentityVerifyComplete: oc
    .route({
      method: 'POST',
      path: '/api/identity/verify/complete',
      description:
        'Completes verification of an identity using verification codes from the Verify Start API.',
      successDescription: 'Success',
    })
    .input(VerifyCompleteRequestSchema)
    .output(VerifyCompleteResponseSchema),
  postApiIdentityVerifySend: oc
    .route({
      method: 'POST',
      path: '/api/identity/verify/send',
      description:
        'Send a verification code using the appropriate transport for the identity type being verified.',
      successDescription: 'Success',
    })
    .input(VerifySendRequestSchema),
  postApiIdentityVerifyStart: oc
    .route({
      method: 'POST',
      path: '/api/identity/verify/start',
      description:
        'Start a verification of an identity by generating a code. This code can be sent to the User using the Verify Send API Verification Code API or using a mechanism outside of FusionAuth. The verification is completed by using the Verify Complete API with this code.',
      successDescription: 'Success',
    })
    .input(VerifyStartRequestSchema)
    .output(VerifyStartResponseSchema),
  getApiIntegration: oc
    .route({
      method: 'GET',
      path: '/api/integration',
      description: 'Retrieves the available integrations.',
      successDescription: 'Success',
    })
    .output(IntegrationResponseSchema),
  putApiIntegration: oc
    .route({
      method: 'PUT',
      path: '/api/integration',
      description: 'Updates the available integrations.',
      successDescription: 'Success',
    })
    .input(IntegrationRequestSchema)
    .output(IntegrationResponseSchema),
  patchApiIntegration: oc
    .route({
      method: 'PATCH',
      path: '/api/integration',
      description: 'Updates, via PATCH, the available integrations.',
      successDescription: 'Success',
    })
    .input(IntegrationRequestSchema)
    .output(IntegrationResponseSchema),
  postApiIpAcl: oc
    .route({
      method: 'POST',
      path: '/api/ip-acl',
      description:
        'Creates an IP Access Control List. You can optionally specify an Id on this create request, if one is not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(IPAccessControlListRequestSchema)
    .output(IPAccessControlListResponseSchema),
  getApiIpAclSearch: oc
    .route({
      method: 'GET',
      path: '/api/ip-acl/search',
      description: 'Searches IP access control lists with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.optional(v.string()),
        numberOfResults: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        startRow: v.optional(v.string()),
      }),
    )
    .output(IPAccessControlListSearchResponseSchema),
  postApiIpAclSearch: oc
    .route({
      method: 'POST',
      path: '/api/ip-acl/search',
      description:
        'Searches the IP Access Control Lists with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(IPAccessControlListSearchRequestSchema)
    .output(IPAccessControlListSearchResponseSchema),
  postApiIpAclAccessControlListId: oc
    .route({
      method: 'POST',
      path: '/api/ip-acl/{accessControlListId}',
      description:
        'Creates an IP Access Control List. You can optionally specify an Id on this create request, if one is not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accessControlListId: v.string(),
        ipAccessControlList: v.optional(IPAccessControlListSchema),
      }),
    )
    .output(IPAccessControlListResponseSchema),
  putApiIpAclAccessControlListId: oc
    .route({
      method: 'PUT',
      path: '/api/ip-acl/{accessControlListId}',
      description: 'Updates the IP Access Control List with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accessControlListId: v.string(),
        ipAccessControlList: v.optional(IPAccessControlListSchema),
      }),
    )
    .output(IPAccessControlListResponseSchema),
  patchApiIpAclAccessControlListId: oc
    .route({
      method: 'PATCH',
      path: '/api/ip-acl/{accessControlListId}',
      description: 'Update the IP Access Control List with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accessControlListId: v.string(),
        ipAccessControlList: v.optional(IPAccessControlListSchema),
      }),
    )
    .output(IPAccessControlListResponseSchema),
  getApiIpAclIpAccessControlListId: oc
    .route({
      method: 'GET',
      path: '/api/ip-acl/{ipAccessControlListId}',
      description: 'Retrieves the IP Access Control List with the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ ipAccessControlListId: v.string() }))
    .output(IPAccessControlListResponseSchema),
  deleteApiIpAclIpAccessControlListId: oc
    .route({
      method: 'DELETE',
      path: '/api/ip-acl/{ipAccessControlListId}',
      description: 'Deletes the IP Access Control List for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ ipAccessControlListId: v.string() })),
  getApiJwtIssue: oc
    .route({
      method: 'GET',
      path: '/api/jwt/issue',
      description:
        'Issue a new access token (JWT) for the requested Application after ensuring the provided JWT is valid. A valid access token is properly signed and not expired. <p> This API may be used in an SSO configuration to issue new tokens for another application after the user has obtained a valid token from authentication.',
      successDescription: 'Success',
    })
    .input(
      v.object({ applicationId: v.optional(v.string()), refreshToken: v.optional(v.string()) }),
    )
    .output(IssueResponseSchema),
  getApiJwtPublicKey: oc
    .route({
      method: 'GET',
      path: '/api/jwt/public-key',
      description:
        'Retrieves the Public Key configured for verifying the JSON Web Tokens (JWT) issued by the Login API by the Application Id. OR Retrieves the Public Key configured for verifying JSON Web Tokens (JWT) by the key Id (kid).',
      successDescription: 'Success',
    })
    .input(v.object({ applicationId: v.optional(v.string()), kid: v.optional(v.string()) }))
    .output(PublicKeyResponseSchema),
  postApiJwtReconcile: oc
    .route({
      method: 'POST',
      path: '/api/jwt/reconcile',
      description:
        'Reconcile a User to FusionAuth using JWT issued from another Identity Provider.',
      successDescription: 'Success',
    })
    .input(IdentityProviderLoginRequestSchema)
    .output(LoginResponseSchema),
  getApiJwtRefresh: oc
    .route({
      method: 'GET',
      path: '/api/jwt/refresh',
      description: 'Retrieves the refresh tokens that belong to the user with the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ userId: v.optional(v.string()) }))
    .output(RefreshTokenResponseSchema),
  postApiJwtRefresh: oc
    .route({
      method: 'POST',
      path: '/api/jwt/refresh',
      description: 'Exchange a refresh token for a new JWT.',
      successDescription: 'Success',
    })
    .input(RefreshRequestSchema)
    .output(JWTRefreshResponseSchema),
  deleteApiJwtRefresh: oc
    .route({
      method: 'DELETE',
      path: '/api/jwt/refresh',
      description:
        "Revokes refresh tokens using the information in the JSON body. The handling for this method is the same as the revokeRefreshToken method and is based on the information you provide in the RefreshDeleteRequest object. See that method for additional information. OR Revoke all refresh tokens that belong to a user by user Id for a specific application by applicationId. OR Revoke all refresh tokens that belong to a user by user Id. OR Revoke all refresh tokens that belong to an application by applicationId. OR Revokes a single refresh token by using the actual refresh token value. This refresh token value is sensitive, so  be careful with this API request. OR Revokes refresh tokens.  Usage examples:   - Delete a single refresh token, pass in only the token.       revokeRefreshToken(token)    - Delete all refresh tokens for a user, pass in only the userId.       revokeRefreshToken(null, userId)    - Delete all refresh tokens for a user for a specific application, pass in both the userId and the applicationId.       revokeRefreshToken(null, userId, applicationId)    - Delete all refresh tokens for an application       revokeRefreshToken(null, null, applicationId)  Note: <code>null</code> may be handled differently depending upon the programming language.  See also: (method names may vary by language... but you'll figure it out)   - revokeRefreshTokenById  - revokeRefreshTokenByToken  - revokeRefreshTokensByUserId  - revokeRefreshTokensByApplicationId  - revokeRefreshTokensByUserIdForApplication",
      successDescription: 'Success',
    })
    .input(
      v.object({
        userId: v.optional(v.string()),
        applicationId: v.optional(v.string()),
        token: v.optional(v.string()),
        eventInfo: v.optional(EventInfoSchema),
      }),
    ),
  getApiJwtRefreshTokenId: oc
    .route({
      method: 'GET',
      path: '/api/jwt/refresh/{tokenId}',
      description:
        'Retrieves a single refresh token by unique Id. This is not the same thing as the string value of the refresh token. If you have that, you already have what you need.',
      successDescription: 'Success',
    })
    .input(v.object({ tokenId: v.string() }))
    .output(RefreshTokenResponseSchema),
  deleteApiJwtRefreshTokenId: oc
    .route({
      method: 'DELETE',
      path: '/api/jwt/refresh/{tokenId}',
      description:
        'Revokes a single refresh token by the unique Id. The unique Id is not sensitive as it cannot be used to obtain another JWT.',
      successDescription: 'Success',
    })
    .input(v.object({ tokenId: v.string() })),
  getApiJwtValidate: oc
    .route({
      method: 'GET',
      path: '/api/jwt/validate',
      description:
        'Validates the provided JWT (encoded JWT string) to ensure the token is valid. A valid access token is properly signed and not expired. <p> This API may be used to verify the JWT as well as decode the encoded JWT into human readable identity claims.',
      successDescription: 'Success',
    })
    .output(ValidateResponseSchema),
  postApiJwtVend: oc
    .route({
      method: 'POST',
      path: '/api/jwt/vend',
      description:
        "It's a JWT vending machine!  Issue a new access token (JWT) with the provided claims in the request. This JWT is not scoped to a tenant or user, it is a free form  token that will contain what claims you provide. <p> The iat, exp and jti claims will be added by FusionAuth, all other claims must be provided by the caller.  If a TTL is not provided in the request, the TTL will be retrieved from the default Tenant or the Tenant specified on the request either  by way of the X-FusionAuth-TenantId request header, or a tenant scoped API key.",
      successDescription: 'Success',
    })
    .input(JWTVendRequestSchema)
    .output(JWTVendResponseSchema),
  getApiKey: oc
    .route({
      method: 'GET',
      path: '/api/key',
      description: 'Retrieves all the keys.',
      successDescription: 'Success',
    })
    .output(KeyResponseSchema),
  postApiKeyGenerate: oc
    .route({
      method: 'POST',
      path: '/api/key/generate',
      description: 'Generate a new RSA or EC key pair or an HMAC secret.',
      successDescription: 'Success',
    })
    .input(KeyRequestSchema)
    .output(KeyResponseSchema),
  postApiKeyGenerateKeyId: oc
    .route({
      method: 'POST',
      path: '/api/key/generate/{keyId}',
      description: 'Generate a new RSA or EC key pair or an HMAC secret.',
      successDescription: 'Success',
    })
    .input(v.object({ keyId: v.string(), key: v.optional(KeySchema) }))
    .output(KeyResponseSchema),
  postApiKeyImport: oc
    .route({
      method: 'POST',
      path: '/api/key/import',
      description: 'Import an existing RSA or EC key pair or an HMAC secret.',
      successDescription: 'Success',
    })
    .input(KeyRequestSchema)
    .output(KeyResponseSchema),
  postApiKeyImportKeyId: oc
    .route({
      method: 'POST',
      path: '/api/key/import/{keyId}',
      description: 'Import an existing RSA or EC key pair or an HMAC secret.',
      successDescription: 'Success',
    })
    .input(v.object({ keyId: v.string(), key: v.optional(KeySchema) }))
    .output(KeyResponseSchema),
  getApiKeySearch: oc
    .route({
      method: 'GET',
      path: '/api/key/search',
      description: 'Searches keys with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        algorithm: v.optional(v.string()),
        name: v.optional(v.string()),
        numberOfResults: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        startRow: v.optional(v.string()),
        type: v.optional(v.string()),
      }),
    )
    .output(KeySearchResponseSchema),
  postApiKeySearch: oc
    .route({
      method: 'POST',
      path: '/api/key/search',
      description: 'Searches keys with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(KeySearchRequestSchema)
    .output(KeySearchResponseSchema),
  getApiKeyKeyId: oc
    .route({
      method: 'GET',
      path: '/api/key/{keyId}',
      description: 'Retrieves the key for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ keyId: v.string() }))
    .output(KeyResponseSchema),
  putApiKeyKeyId: oc
    .route({
      method: 'PUT',
      path: '/api/key/{keyId}',
      description: 'Updates the key with the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ keyId: v.string(), key: v.optional(KeySchema) }))
    .output(KeyResponseSchema),
  deleteApiKeyKeyId: oc
    .route({
      method: 'DELETE',
      path: '/api/key/{keyId}',
      description: 'Deletes the key for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ keyId: v.string() })),
  getApiLambda: oc
    .route({
      method: 'GET',
      path: '/api/lambda',
      description: 'Retrieves all the lambdas for the provided type.',
      successDescription: 'Success',
    })
    .input(v.object({ type: v.optional(v.string()) }))
    .output(LambdaResponseSchema),
  postApiLambda: oc
    .route({
      method: 'POST',
      path: '/api/lambda',
      description:
        'Creates a Lambda. You can optionally specify an Id for the lambda, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(LambdaRequestSchema)
    .output(LambdaResponseSchema),
  postApiLambdaSearch: oc
    .route({
      method: 'POST',
      path: '/api/lambda/search',
      description: 'Searches lambdas with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(LambdaSearchRequestSchema)
    .output(LambdaSearchResponseSchema),
  getApiLambdaLambdaId: oc
    .route({
      method: 'GET',
      path: '/api/lambda/{lambdaId}',
      description: 'Retrieves the lambda for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ lambdaId: v.string() }))
    .output(LambdaResponseSchema),
  postApiLambdaLambdaId: oc
    .route({
      method: 'POST',
      path: '/api/lambda/{lambdaId}',
      description:
        'Creates a Lambda. You can optionally specify an Id for the lambda, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(v.object({ lambdaId: v.string(), lambda: v.optional(LambdaSchema) }))
    .output(LambdaResponseSchema),
  putApiLambdaLambdaId: oc
    .route({
      method: 'PUT',
      path: '/api/lambda/{lambdaId}',
      description: 'Updates the lambda with the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ lambdaId: v.string(), lambda: v.optional(LambdaSchema) }))
    .output(LambdaResponseSchema),
  deleteApiLambdaLambdaId: oc
    .route({
      method: 'DELETE',
      path: '/api/lambda/{lambdaId}',
      description: 'Deletes the lambda for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ lambdaId: v.string() })),
  patchApiLambdaLambdaId: oc
    .route({
      method: 'PATCH',
      path: '/api/lambda/{lambdaId}',
      description: 'Updates, via PATCH, the lambda with the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ lambdaId: v.string(), lambda: v.optional(LambdaSchema) }))
    .output(LambdaResponseSchema),
  postApiLogin: oc
    .route({
      method: 'POST',
      path: '/api/login',
      description:
        'Authenticates a user to FusionAuth.   This API optionally requires an API key. See <code>Application.loginConfiguration.requireAuthentication</code>.',
      successDescription: 'Success',
    })
    .input(LoginRequestSchema)
    .output(LoginResponseSchema),
  putApiLogin: oc
    .route({
      method: 'PUT',
      path: '/api/login',
      description:
        "Sends a ping to FusionAuth indicating that the user was automatically logged into an application. When using FusionAuth's SSO or your own, you should call this if the user is already logged in centrally, but accesses an application where they no longer have a session. This helps correctly track login counts, times and helps with reporting.",
      successDescription: 'Success',
    })
    .input(LoginPingRequestSchema)
    .output(LoginResponseSchema),
  putApiLoginUserIdApplicationId: oc
    .route({
      method: 'PUT',
      path: '/api/login/{userId}/{applicationId}',
      description:
        "Sends a ping to FusionAuth indicating that the user was automatically logged into an application. When using FusionAuth's SSO or your own, you should call this if the user is already logged in centrally, but accesses an application where they no longer have a session. This helps correctly track login counts, times and helps with reporting.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        userId: v.string(),
        applicationId: v.string(),
        ipAddress: v.optional(v.string()),
      }),
    )
    .output(LoginResponseSchema),
  postApiLogout: oc
    .route({
      method: 'POST',
      path: '/api/logout',
      description:
        'The Logout API is intended to be used to remove the refresh token and access token cookies if they exist on the client and revoke the refresh token stored. This API takes the refresh token in the JSON body. OR The Logout API is intended to be used to remove the refresh token and access token cookies if they exist on the client and revoke the refresh token stored. This API does nothing if the request does not contain an access token or refresh token cookies.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        global: v.optional(v.string()),
        refreshToken: v.optional(v.string()),
        eventInfo: v.optional(EventInfoSchema),
      }),
    ),
  getApiMessageTemplate: oc
    .route({
      method: 'GET',
      path: '/api/message/template',
      description:
        "Retrieves the message template for the given Id. If you don't specify the Id, this will return all the message templates.",
      successDescription: 'Success',
    })
    .output(MessageTemplateResponseSchema),
  postApiMessageTemplate: oc
    .route({
      method: 'POST',
      path: '/api/message/template',
      description:
        'Creates an message template. You can optionally specify an Id for the template, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(MessageTemplateRequestSchema)
    .output(MessageTemplateResponseSchema),
  postApiMessageTemplatePreview: oc
    .route({
      method: 'POST',
      path: '/api/message/template/preview',
      description:
        'Creates a preview of the message template provided in the request, normalized to a given locale.',
      successDescription: 'Success',
    })
    .input(PreviewMessageTemplateRequestSchema)
    .output(PreviewMessageTemplateResponseSchema),
  getApiMessageTemplateMessageTemplateId: oc
    .route({
      method: 'GET',
      path: '/api/message/template/{messageTemplateId}',
      description:
        "Retrieves the message template for the given Id. If you don't specify the Id, this will return all the message templates.",
      successDescription: 'Success',
    })
    .input(v.object({ messageTemplateId: v.string() }))
    .output(MessageTemplateResponseSchema),
  postApiMessageTemplateMessageTemplateId: oc
    .route({
      method: 'POST',
      path: '/api/message/template/{messageTemplateId}',
      description:
        'Creates an message template. You can optionally specify an Id for the template, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        messageTemplateId: v.string(),
        messageTemplate: v.optional(MessageTemplateSchema),
      }),
    )
    .output(MessageTemplateResponseSchema),
  putApiMessageTemplateMessageTemplateId: oc
    .route({
      method: 'PUT',
      path: '/api/message/template/{messageTemplateId}',
      description: 'Updates the message template with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        messageTemplateId: v.string(),
        messageTemplate: v.optional(MessageTemplateSchema),
      }),
    )
    .output(MessageTemplateResponseSchema),
  deleteApiMessageTemplateMessageTemplateId: oc
    .route({
      method: 'DELETE',
      path: '/api/message/template/{messageTemplateId}',
      description: 'Deletes the message template for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ messageTemplateId: v.string() })),
  patchApiMessageTemplateMessageTemplateId: oc
    .route({
      method: 'PATCH',
      path: '/api/message/template/{messageTemplateId}',
      description: 'Updates, via PATCH, the message template with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        messageTemplateId: v.string(),
        messageTemplate: v.optional(MessageTemplateSchema),
      }),
    )
    .output(MessageTemplateResponseSchema),
  getApiMessenger: oc
    .route({
      method: 'GET',
      path: '/api/messenger',
      description: 'Retrieves all the messengers.',
      successDescription: 'Success',
    })
    .output(MessengerResponseSchema),
  postApiMessenger: oc
    .route({
      method: 'POST',
      path: '/api/messenger',
      description:
        'Creates a messenger.  You can optionally specify an Id for the messenger, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(MessengerRequestSchema)
    .output(MessengerResponseSchema),
  getApiMessengerMessengerId: oc
    .route({
      method: 'GET',
      path: '/api/messenger/{messengerId}',
      description: 'Retrieves the messenger with the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ messengerId: v.string() }))
    .output(MessengerResponseSchema),
  postApiMessengerMessengerId: oc
    .route({
      method: 'POST',
      path: '/api/messenger/{messengerId}',
      description:
        'Creates a messenger.  You can optionally specify an Id for the messenger, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        messengerId: v.string(),
        messenger: v.optional(BaseMessengerConfigurationSchema),
      }),
    )
    .output(MessengerResponseSchema),
  putApiMessengerMessengerId: oc
    .route({
      method: 'PUT',
      path: '/api/messenger/{messengerId}',
      description: 'Updates the messenger with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        messengerId: v.string(),
        messenger: v.optional(BaseMessengerConfigurationSchema),
      }),
    )
    .output(MessengerResponseSchema),
  deleteApiMessengerMessengerId: oc
    .route({
      method: 'DELETE',
      path: '/api/messenger/{messengerId}',
      description: 'Deletes the messenger for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ messengerId: v.string() })),
  patchApiMessengerMessengerId: oc
    .route({
      method: 'PATCH',
      path: '/api/messenger/{messengerId}',
      description: 'Updates, via PATCH, the messenger with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        messengerId: v.string(),
        messenger: v.optional(BaseMessengerConfigurationSchema),
      }),
    )
    .output(MessengerResponseSchema),
  postApiPasswordlessLogin: oc
    .route({
      method: 'POST',
      path: '/api/passwordless/login',
      description: 'Complete a login request using a passwordless code',
      successDescription: 'Success',
    })
    .input(PasswordlessLoginRequestSchema)
    .output(LoginResponseSchema),
  postApiPasswordlessSend: oc
    .route({
      method: 'POST',
      path: '/api/passwordless/send',
      description: 'Send a passwordless authentication code in an email to complete login.',
      successDescription: 'Success',
    })
    .input(PasswordlessSendRequestSchema),
  postApiPasswordlessStart: oc
    .route({
      method: 'POST',
      path: '/api/passwordless/start',
      description:
        'Start a passwordless login request by generating a passwordless code. This code can be sent to the User using the Send Passwordless Code API or using a mechanism outside of FusionAuth. The passwordless login is completed by using the Passwordless Login API with this code.',
      successDescription: 'Success',
    })
    .input(PasswordlessStartRequestSchema)
    .output(PasswordlessStartResponseSchema),
  getApiReactor: oc
    .route({
      method: 'GET',
      path: '/api/reactor',
      description: 'Retrieves the FusionAuth Reactor status.',
      successDescription: 'Success',
    })
    .output(ReactorResponseSchema),
  postApiReactor: oc
    .route({
      method: 'POST',
      path: '/api/reactor',
      description:
        'Activates the FusionAuth Reactor using a license Id and optionally a license text (for air-gapped deployments)',
      successDescription: 'Success',
    })
    .input(ReactorRequestSchema),
  putApiReactor: oc.route({
    method: 'PUT',
    path: '/api/reactor',
    description: 'Regenerates any keys that are used by the FusionAuth Reactor.',
    successDescription: 'Success',
  }),
  deleteApiReactor: oc.route({
    method: 'DELETE',
    path: '/api/reactor',
    description: 'Deactivates the FusionAuth Reactor.',
    successDescription: 'Success',
  }),
  getApiReactorMetrics: oc
    .route({
      method: 'GET',
      path: '/api/reactor/metrics',
      description: 'Retrieves the FusionAuth Reactor metrics.',
      successDescription: 'Success',
    })
    .output(ReactorMetricsResponseSchema),
  getApiReportDailyActiveUser: oc
    .route({
      method: 'GET',
      path: '/api/report/daily-active-user',
      description:
        'Retrieves the daily active user report between the two instants. If you specify an application Id, it will only return the daily active counts for that application.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        applicationId: v.optional(v.string()),
        start: v.optional(v.string()),
        end: v.optional(v.string()),
      }),
    )
    .output(DailyActiveUserReportResponseSchema),
  getApiReportLogin: oc
    .route({
      method: 'GET',
      path: '/api/report/login',
      description:
        'Retrieves the login report between the two instants for a particular user by login Id, using specific loginIdTypes. If you specify an application id, it will only return the login counts for that application. OR Retrieves the login report between the two instants for a particular user by login Id. If you specify an application Id, it will only return the login counts for that application. OR Retrieves the login report between the two instants for a particular user by Id. If you specify an application Id, it will only return the login counts for that application. OR Retrieves the login report between the two instants. If you specify an application Id, it will only return the login counts for that application.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        applicationId: v.optional(v.string()),
        loginId: v.optional(v.string()),
        start: v.optional(v.string()),
        end: v.optional(v.string()),
        loginIdTypes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        userId: v.optional(v.string()),
      }),
    )
    .output(LoginReportResponseSchema),
  getApiReportMonthlyActiveUser: oc
    .route({
      method: 'GET',
      path: '/api/report/monthly-active-user',
      description:
        'Retrieves the monthly active user report between the two instants. If you specify an application Id, it will only return the monthly active counts for that application.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        applicationId: v.optional(v.string()),
        start: v.optional(v.string()),
        end: v.optional(v.string()),
      }),
    )
    .output(MonthlyActiveUserReportResponseSchema),
  getApiReportRegistration: oc
    .route({
      method: 'GET',
      path: '/api/report/registration',
      description:
        'Retrieves the registration report between the two instants. If you specify an application Id, it will only return the registration counts for that application.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        applicationId: v.optional(v.string()),
        start: v.optional(v.string()),
        end: v.optional(v.string()),
      }),
    )
    .output(RegistrationReportResponseSchema),
  getApiReportTotals: oc
    .route({
      method: 'GET',
      path: '/api/report/totals',
      description:
        'Retrieves the totals report. This allows excluding applicationTotals from the report. An empty list will include the applicationTotals.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        excludes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(TotalsReportResponseSchema),
  getApiStatus: oc
    .route({
      method: 'GET',
      path: '/api/status',
      description:
        'Retrieves the FusionAuth system status. This request is anonymous and does not require an API key. When an API key is not provided the response will contain a single value in the JSON response indicating the current health check.',
      successDescription: 'Success',
    })
    .output(StatusResponseSchema),
  getApiSystemConfiguration: oc
    .route({
      method: 'GET',
      path: '/api/system-configuration',
      description: 'Retrieves the system configuration.',
      successDescription: 'Success',
    })
    .output(SystemConfigurationResponseSchema),
  putApiSystemConfiguration: oc
    .route({
      method: 'PUT',
      path: '/api/system-configuration',
      description: 'Updates the system configuration.',
      successDescription: 'Success',
    })
    .input(SystemConfigurationRequestSchema)
    .output(SystemConfigurationResponseSchema),
  patchApiSystemConfiguration: oc
    .route({
      method: 'PATCH',
      path: '/api/system-configuration',
      description: 'Updates, via PATCH, the system configuration.',
      successDescription: 'Success',
    })
    .input(SystemConfigurationRequestSchema)
    .output(SystemConfigurationResponseSchema),
  postApiSystemAuditLog: oc
    .route({
      method: 'POST',
      path: '/api/system/audit-log',
      description:
        'Creates an audit log with the message and user name (usually an email). Audit logs should be written anytime you make changes to the FusionAuth database. When using the FusionAuth App web interface, any changes are automatically written to the audit log. However, if you are accessing the API, you must write the audit logs yourself.',
      successDescription: 'Success',
    })
    .input(AuditLogRequestSchema)
    .output(AuditLogResponseSchema),
  postApiSystemAuditLogSearch: oc
    .route({
      method: 'POST',
      path: '/api/system/audit-log/search',
      description: 'Searches the audit logs with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(AuditLogSearchRequestSchema)
    .output(AuditLogSearchResponseSchema),
  getApiSystemAuditLogAuditLogId: oc
    .route({
      method: 'GET',
      path: '/api/system/audit-log/{auditLogId}',
      description: 'Retrieves a single audit log for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ auditLogId: v.string() }))
    .output(AuditLogResponseSchema),
  postApiSystemEventLogSearch: oc
    .route({
      method: 'POST',
      path: '/api/system/event-log/search',
      description: 'Searches the event logs with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(EventLogSearchRequestSchema)
    .output(EventLogSearchResponseSchema),
  getApiSystemEventLogEventLogId: oc
    .route({
      method: 'GET',
      path: '/api/system/event-log/{eventLogId}',
      description: 'Retrieves a single event log for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ eventLogId: v.string() }))
    .output(EventLogResponseSchema),
  postApiSystemLoginRecordSearch: oc
    .route({
      method: 'POST',
      path: '/api/system/login-record/search',
      description: 'Searches the login records with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(LoginRecordSearchRequestSchema)
    .output(LoginRecordSearchResponseSchema),
  getApiSystemReindex: oc.route({
    method: 'GET',
    path: '/api/system/reindex',
    description:
      'Retrieve the status of a re-index process. A status code of 200 indicates the re-index is in progress, a status code of   404 indicates no re-index is in progress.',
    successDescription: 'Success',
  }),
  postApiSystemReindex: oc
    .route({
      method: 'POST',
      path: '/api/system/reindex',
      description:
        'Requests Elasticsearch to delete and rebuild the index for FusionAuth users or entities. Be very careful when running this request as it will  increase the CPU and I/O load on your database until the operation completes. Generally speaking you do not ever need to run this operation unless  instructed by FusionAuth support, or if you are migrating a database another system and you are not brining along the Elasticsearch index.   You have been warned.',
      successDescription: 'Success',
    })
    .input(ReindexRequestSchema),
  getApiSystemVersion: oc
    .route({
      method: 'GET',
      path: '/api/system/version',
      description: 'Retrieves the FusionAuth version string.',
      successDescription: 'Success',
    })
    .output(VersionResponseSchema),
  getApiSystemWebhookAttemptLogWebhookAttemptLogId: oc
    .route({
      method: 'GET',
      path: '/api/system/webhook-attempt-log/{webhookAttemptLogId}',
      description: 'Retrieves a single webhook attempt log for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ webhookAttemptLogId: v.string() }))
    .output(WebhookAttemptLogResponseSchema),
  postApiSystemWebhookEventLogSearch: oc
    .route({
      method: 'POST',
      path: '/api/system/webhook-event-log/search',
      description: 'Searches the webhook event logs with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(WebhookEventLogSearchRequestSchema)
    .output(WebhookEventLogSearchResponseSchema),
  getApiSystemWebhookEventLogWebhookEventLogId: oc
    .route({
      method: 'GET',
      path: '/api/system/webhook-event-log/{webhookEventLogId}',
      description: 'Retrieves a single webhook event log for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ webhookEventLogId: v.string() }))
    .output(WebhookEventLogResponseSchema),
  getApiTenant: oc
    .route({
      method: 'GET',
      path: '/api/tenant',
      description: 'Retrieves all the tenants.',
      successDescription: 'Success',
    })
    .output(TenantResponseSchema),
  postApiTenant: oc
    .route({
      method: 'POST',
      path: '/api/tenant',
      description:
        'Creates a tenant. You can optionally specify an Id for the tenant, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(TenantRequestSchema)
    .output(TenantResponseSchema),
  getApiTenantManager: oc
    .route({
      method: 'GET',
      path: '/api/tenant-manager',
      description: 'Retrieves the Tenant Manager configuration.',
      successDescription: 'Success',
    })
    .output(TenantManagerConfigurationResponseSchema),
  putApiTenantManager: oc
    .route({
      method: 'PUT',
      path: '/api/tenant-manager',
      description: 'Updates the Tenant Manager configuration.',
      successDescription: 'Success',
    })
    .input(TenantManagerConfigurationRequestSchema)
    .output(TenantManagerConfigurationResponseSchema),
  patchApiTenantManager: oc
    .route({
      method: 'PATCH',
      path: '/api/tenant-manager',
      description: 'Updates, via PATCH, the Tenant Manager configuration.',
      successDescription: 'Success',
    })
    .input(TenantManagerConfigurationRequestSchema)
    .output(TenantManagerConfigurationResponseSchema),
  postApiTenantManagerIdentityProviderType: oc
    .route({
      method: 'POST',
      path: '/api/tenant-manager/identity-provider/{type}',
      description:
        'Creates a tenant manager identity provider type configuration for the given identity provider type.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        type: v.string(),
        typeConfiguration: v.optional(TenantManagerIdentityProviderTypeConfigurationSchema),
      }),
    )
    .output(TenantManagerIdentityProviderTypeConfigurationResponseSchema),
  putApiTenantManagerIdentityProviderType: oc
    .route({
      method: 'PUT',
      path: '/api/tenant-manager/identity-provider/{type}',
      description:
        'Updates the tenant manager identity provider type configuration for the given identity provider type.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        type: v.string(),
        typeConfiguration: v.optional(TenantManagerIdentityProviderTypeConfigurationSchema),
      }),
    )
    .output(TenantManagerIdentityProviderTypeConfigurationResponseSchema),
  deleteApiTenantManagerIdentityProviderType: oc
    .route({
      method: 'DELETE',
      path: '/api/tenant-manager/identity-provider/{type}',
      description:
        'Deletes the tenant manager identity provider type configuration for the given identity provider type.',
      successDescription: 'Success',
    })
    .input(v.object({ type: v.string() })),
  patchApiTenantManagerIdentityProviderType: oc
    .route({
      method: 'PATCH',
      path: '/api/tenant-manager/identity-provider/{type}',
      description:
        'Patches the tenant manager identity provider type configuration for the given identity provider type.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        type: v.string(),
        typeConfiguration: v.optional(TenantManagerIdentityProviderTypeConfigurationSchema),
      }),
    )
    .output(TenantManagerIdentityProviderTypeConfigurationResponseSchema),
  getApiTenantPasswordValidationRules: oc
    .route({
      method: 'GET',
      path: '/api/tenant/password-validation-rules',
      description:
        'Retrieves the password validation rules for a specific tenant. This method requires a tenantId to be provided  through the use of a Tenant scoped API key or an HTTP header X-FusionAuth-TenantId to specify the Tenant Id.  This API does not require an API key.',
      successDescription: 'Success',
    })
    .output(PasswordValidationRulesResponseSchema),
  getApiTenantPasswordValidationRulesTenantId: oc
    .route({
      method: 'GET',
      path: '/api/tenant/password-validation-rules/{tenantId}',
      description:
        'Retrieves the password validation rules for a specific tenant.  This API does not require an API key.',
      successDescription: 'Success',
    })
    .input(v.object({ tenantId: v.string() }))
    .output(PasswordValidationRulesResponseSchema),
  postApiTenantSearch: oc
    .route({
      method: 'POST',
      path: '/api/tenant/search',
      description: 'Searches tenants with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(TenantSearchRequestSchema)
    .output(TenantSearchResponseSchema),
  getApiTenantTenantId: oc
    .route({
      method: 'GET',
      path: '/api/tenant/{tenantId}',
      description: 'Retrieves the tenant for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ tenantId: v.string() }))
    .output(TenantResponseSchema),
  postApiTenantTenantId: oc
    .route({
      method: 'POST',
      path: '/api/tenant/{tenantId}',
      description:
        'Creates a tenant. You can optionally specify an Id for the tenant, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenantId: v.string(),
        sourceTenantId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        tenant: v.optional(TenantSchema),
        webhookIds: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        eventInfo: v.optional(EventInfoSchema),
      }),
    )
    .output(TenantResponseSchema),
  putApiTenantTenantId: oc
    .route({
      method: 'PUT',
      path: '/api/tenant/{tenantId}',
      description: 'Updates the tenant with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenantId: v.string(),
        sourceTenantId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        tenant: v.optional(TenantSchema),
        webhookIds: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        eventInfo: v.optional(EventInfoSchema),
      }),
    )
    .output(TenantResponseSchema),
  deleteApiTenantTenantId: oc
    .route({
      method: 'DELETE',
      path: '/api/tenant/{tenantId}',
      description:
        'Deletes the tenant based on the given request (sent to the API as JSON). This permanently deletes all information, metrics, reports and data associated with the tenant and everything under the tenant (applications, users, etc). OR Deletes the tenant for the given Id asynchronously. This method is helpful if you do not want to wait for the delete operation to complete. OR Deletes the tenant based on the given Id on the URL. This permanently deletes all information, metrics, reports and data associated with the tenant and everything under the tenant (applications, users, etc).',
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenantId: v.string(),
        async: v.optional(v.string()),
        eventInfo: v.optional(EventInfoSchema),
      }),
    ),
  patchApiTenantTenantId: oc
    .route({
      method: 'PATCH',
      path: '/api/tenant/{tenantId}',
      description: 'Updates, via PATCH, the tenant with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        tenantId: v.string(),
        sourceTenantId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        tenant: v.optional(TenantSchema),
        webhookIds: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        eventInfo: v.optional(EventInfoSchema),
      }),
    )
    .output(TenantResponseSchema),
  getApiTheme: oc
    .route({
      method: 'GET',
      path: '/api/theme',
      description: 'Retrieves all the themes.',
      successDescription: 'Success',
    })
    .output(ThemeResponseSchema),
  postApiTheme: oc
    .route({
      method: 'POST',
      path: '/api/theme',
      description:
        'Creates a Theme. You can optionally specify an Id for the theme, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(ThemeRequestSchema)
    .output(ThemeResponseSchema),
  postApiThemeSearch: oc
    .route({
      method: 'POST',
      path: '/api/theme/search',
      description: 'Searches themes with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(ThemeSearchRequestSchema)
    .output(ThemeSearchResponseSchema),
  getApiThemeThemeId: oc
    .route({
      method: 'GET',
      path: '/api/theme/{themeId}',
      description: 'Retrieves the theme for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ themeId: v.string() }))
    .output(ThemeResponseSchema),
  postApiThemeThemeId: oc
    .route({
      method: 'POST',
      path: '/api/theme/{themeId}',
      description:
        'Creates a Theme. You can optionally specify an Id for the theme, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        themeId: v.string(),
        sourceThemeId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        theme: v.optional(ThemeSchema),
      }),
    )
    .output(ThemeResponseSchema),
  putApiThemeThemeId: oc
    .route({
      method: 'PUT',
      path: '/api/theme/{themeId}',
      description: 'Updates the theme with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        themeId: v.string(),
        sourceThemeId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        theme: v.optional(ThemeSchema),
      }),
    )
    .output(ThemeResponseSchema),
  deleteApiThemeThemeId: oc
    .route({
      method: 'DELETE',
      path: '/api/theme/{themeId}',
      description: 'Deletes the theme for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ themeId: v.string() })),
  patchApiThemeThemeId: oc
    .route({
      method: 'PATCH',
      path: '/api/theme/{themeId}',
      description: 'Updates, via PATCH, the theme with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        themeId: v.string(),
        sourceThemeId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        theme: v.optional(ThemeSchema),
      }),
    )
    .output(ThemeResponseSchema),
  postApiTwoFactorLogin: oc
    .route({
      method: 'POST',
      path: '/api/two-factor/login',
      description: 'Complete login using a 2FA challenge',
      successDescription: 'Success',
    })
    .input(TwoFactorLoginRequestSchema)
    .output(LoginResponseSchema),
  getApiTwoFactorSecret: oc
    .route({
      method: 'GET',
      path: '/api/two-factor/secret',
      description:
        'Generate a Two Factor secret that can be used to enable Two Factor authentication for a User. The response will contain both the secret and a Base32 encoded form of the secret which can be shown to a User when using a 2 Step Authentication application such as Google Authenticator.',
      successDescription: 'Success',
    })
    .output(SecretResponseSchema),
  postApiTwoFactorSend: oc
    .route({
      method: 'POST',
      path: '/api/two-factor/send',
      description:
        'Send a Two Factor authentication code to assist in setting up Two Factor authentication or disabling.',
      successDescription: 'Success',
    })
    .input(TwoFactorSendRequestSchema),
  postApiTwoFactorSendTwoFactorId: oc
    .route({
      method: 'POST',
      path: '/api/two-factor/send/{twoFactorId}',
      description:
        'Send a Two Factor authentication code to allow the completion of Two Factor authentication.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        twoFactorId: v.string(),
        applicationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        email: v.optional(v.string()),
        messageType: v.optional(MessageTypeSchema),
        method: v.optional(v.string()),
        methodId: v.optional(v.string()),
        mobilePhone: v.optional(v.string()),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    ),
  postApiTwoFactorStart: oc
    .route({
      method: 'POST',
      path: '/api/two-factor/start',
      description:
        'Start a Two-Factor login request by generating a two-factor identifier. This code can then be sent to the Two Factor Send  API (/api/two-factor/send)in order to send a one-time use code to a user. You can also use one-time use code returned  to send the code out-of-band. The Two-Factor login is completed by making a request to the Two-Factor Login  API (/api/two-factor/login). with the two-factor identifier and the one-time use code.  This API is intended to allow you to begin a Two-Factor login outside a normal login that originated from the Login API (/api/login).',
      successDescription: 'Success',
    })
    .input(TwoFactorStartRequestSchema)
    .output(TwoFactorStartResponseSchema),
  postApiTwoFactorStatus: oc
    .route({
      method: 'POST',
      path: '/api/two-factor/status',
      description:
        "Retrieve a user's two-factor status.  This can be used to see if a user will need to complete a two-factor challenge to complete a login, and optionally identify the state of the two-factor trust across various applications. This operation provides more payload options than retrieveTwoFactorStatus.",
      successDescription: 'Success',
    })
    .input(TwoFactorStatusRequestSchema)
    .output(TwoFactorStatusResponseSchema),
  getApiTwoFactorStatusTwoFactorTrustId: oc
    .route({
      method: 'GET',
      path: '/api/two-factor/status/{twoFactorTrustId}',
      description:
        "Retrieve a user's two-factor status.  This can be used to see if a user will need to complete a two-factor challenge to complete a login, and optionally identify the state of the two-factor trust across various applications.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        twoFactorTrustId: v.string(),
        userId: v.optional(v.string()),
        applicationId: v.optional(v.string()),
      }),
    )
    .output(TwoFactorStatusResponseSchema),
  getApiUser: oc
    .route({
      method: 'GET',
      path: '/api/user',
      description:
        "Retrieves the user by a verificationId. The intended use of this API is to retrieve a user after the forgot password workflow has been initiated and you may not know the user's email or username. OR Retrieves the user for the given username. OR Retrieves the user for the loginId, using specific loginIdTypes. OR Retrieves the user for the loginId. The loginId can be either the username or the email. OR Retrieves the user for the given email. OR Retrieves the user by a change password Id. The intended use of this API is to retrieve a user after the forgot password workflow has been initiated and you may not know the user's email or username.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        verificationId: v.optional(v.string()),
        username: v.optional(v.string()),
        loginId: v.optional(v.string()),
        loginIdTypes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        email: v.optional(v.string()),
        changePasswordId: v.optional(v.string()),
      }),
    )
    .output(UserResponseSchema),
  postApiUser: oc
    .route({
      method: 'POST',
      path: '/api/user',
      description:
        'Creates a user. You can optionally specify an Id for the user, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(UserRequestSchema)
    .output(UserResponseSchema),
  getApiUserAction: oc
    .route({
      method: 'GET',
      path: '/api/user-action',
      description:
        'Retrieves the user action for the given Id. If you pass in null for the Id, this will return all the user actions. OR Retrieves all the user actions that are currently inactive.',
      successDescription: 'Success',
    })
    .input(v.object({ inactive: v.optional(v.string()) }))
    .output(UserActionResponseSchema),
  postApiUserAction: oc
    .route({
      method: 'POST',
      path: '/api/user-action',
      description:
        'Creates a user action. This action cannot be taken on a user until this call successfully returns. Anytime after that the user action can be applied to any user.',
      successDescription: 'Success',
    })
    .input(UserActionRequestSchema)
    .output(UserActionResponseSchema),
  getApiUserActionReason: oc
    .route({
      method: 'GET',
      path: '/api/user-action-reason',
      description:
        'Retrieves the user action reason for the given Id. If you pass in null for the Id, this will return all the user action reasons.',
      successDescription: 'Success',
    })
    .output(UserActionReasonResponseSchema),
  postApiUserActionReason: oc
    .route({
      method: 'POST',
      path: '/api/user-action-reason',
      description:
        'Creates a user reason. This user action reason cannot be used when actioning a user until this call completes successfully. Anytime after that the user action reason can be used.',
      successDescription: 'Success',
    })
    .input(UserActionReasonRequestSchema)
    .output(UserActionReasonResponseSchema),
  getApiUserActionReasonUserActionReasonId: oc
    .route({
      method: 'GET',
      path: '/api/user-action-reason/{userActionReasonId}',
      description:
        'Retrieves the user action reason for the given Id. If you pass in null for the Id, this will return all the user action reasons.',
      successDescription: 'Success',
    })
    .input(v.object({ userActionReasonId: v.string() }))
    .output(UserActionReasonResponseSchema),
  postApiUserActionReasonUserActionReasonId: oc
    .route({
      method: 'POST',
      path: '/api/user-action-reason/{userActionReasonId}',
      description:
        'Creates a user reason. This user action reason cannot be used when actioning a user until this call completes successfully. Anytime after that the user action reason can be used.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        userActionReasonId: v.string(),
        userActionReason: v.optional(UserActionReasonSchema),
      }),
    )
    .output(UserActionReasonResponseSchema),
  putApiUserActionReasonUserActionReasonId: oc
    .route({
      method: 'PUT',
      path: '/api/user-action-reason/{userActionReasonId}',
      description: 'Updates the user action reason with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        userActionReasonId: v.string(),
        userActionReason: v.optional(UserActionReasonSchema),
      }),
    )
    .output(UserActionReasonResponseSchema),
  deleteApiUserActionReasonUserActionReasonId: oc
    .route({
      method: 'DELETE',
      path: '/api/user-action-reason/{userActionReasonId}',
      description: 'Deletes the user action reason for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ userActionReasonId: v.string() })),
  patchApiUserActionReasonUserActionReasonId: oc
    .route({
      method: 'PATCH',
      path: '/api/user-action-reason/{userActionReasonId}',
      description: 'Updates, via PATCH, the user action reason with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        userActionReasonId: v.string(),
        userActionReason: v.optional(UserActionReasonSchema),
      }),
    )
    .output(UserActionReasonResponseSchema),
  getApiUserActionUserActionId: oc
    .route({
      method: 'GET',
      path: '/api/user-action/{userActionId}',
      description:
        'Retrieves the user action for the given Id. If you pass in null for the Id, this will return all the user actions.',
      successDescription: 'Success',
    })
    .input(v.object({ userActionId: v.string() }))
    .output(UserActionResponseSchema),
  postApiUserActionUserActionId: oc
    .route({
      method: 'POST',
      path: '/api/user-action/{userActionId}',
      description:
        'Creates a user action. This action cannot be taken on a user until this call successfully returns. Anytime after that the user action can be applied to any user.',
      successDescription: 'Success',
    })
    .input(v.object({ userActionId: v.string(), userAction: v.optional(UserActionSchema) }))
    .output(UserActionResponseSchema),
  putApiUserActionUserActionId: oc
    .route({
      method: 'PUT',
      path: '/api/user-action/{userActionId}',
      description:
        'Updates the user action with the given Id. OR Reactivates the user action with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        userActionId: v.string(),
        reactivate: v.optional(v.string()),
        userAction: v.optional(UserActionSchema),
      }),
    )
    .output(UserActionResponseSchema),
  deleteApiUserActionUserActionId: oc
    .route({
      method: 'DELETE',
      path: '/api/user-action/{userActionId}',
      description:
        'Deletes the user action for the given Id. This permanently deletes the user action and also any history and logs of the action being applied to any users. OR Deactivates the user action with the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ userActionId: v.string(), hardDelete: v.optional(v.string()) })),
  patchApiUserActionUserActionId: oc
    .route({
      method: 'PATCH',
      path: '/api/user-action/{userActionId}',
      description: 'Updates, via PATCH, the user action with the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ userActionId: v.string(), userAction: v.optional(UserActionSchema) }))
    .output(UserActionResponseSchema),
  getApiUserAction: oc
    .route({
      method: 'GET',
      path: '/api/user/action',
      description:
        'Retrieves all the actions for the user with the given Id that are currently inactive. An inactive action means one that is time based and has been canceled or has expired, or is not time based. OR Retrieves all the actions for the user with the given Id that are currently active. An active action means one that is time based and has not been canceled, and has not ended. OR Retrieves all the actions for the user with the given Id that are currently preventing the User from logging in. OR Retrieves all the actions for the user with the given Id. This will return all time based actions that are active, and inactive as well as non-time based actions.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        userId: v.optional(v.string()),
        active: v.optional(v.string()),
        preventingLogin: v.optional(v.string()),
      }),
    )
    .output(ActionResponseSchema),
  postApiUserAction: oc
    .route({
      method: 'POST',
      path: '/api/user/action',
      description:
        'Takes an action on a user. The user being actioned is called the "actionee" and the user taking the action is called the "actioner". Both user ids are required in the request object.',
      successDescription: 'Success',
    })
    .input(ActionRequestSchema)
    .output(ActionResponseSchema),
  getApiUserActionActionId: oc
    .route({
      method: 'GET',
      path: '/api/user/action/{actionId}',
      description:
        'Retrieves a single action log (the log of a user action that was taken on a user previously) for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ actionId: v.string() }))
    .output(ActionResponseSchema),
  putApiUserActionActionId: oc
    .route({
      method: 'PUT',
      path: '/api/user/action/{actionId}',
      description:
        'Modifies a temporal user action by changing the expiration of the action and optionally adding a comment to the action.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        actionId: v.string(),
        action: v.optional(ActionDataSchema),
        broadcast: v.optional(v.boolean()),
        eventInfo: v.optional(EventInfoSchema),
      }),
    )
    .output(ActionResponseSchema),
  deleteApiUserActionActionId: oc
    .route({
      method: 'DELETE',
      path: '/api/user/action/{actionId}',
      description: 'Cancels the user action.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        actionId: v.string(),
        action: v.optional(ActionDataSchema),
        broadcast: v.optional(v.boolean()),
        eventInfo: v.optional(EventInfoSchema),
      }),
    )
    .output(ActionResponseSchema),
  deleteApiUserBulk: oc
    .route({
      method: 'DELETE',
      path: '/api/user/bulk',
      description:
        'Deletes the users with the given Ids, or users matching the provided JSON query or queryString. The order of preference is Ids, query and then queryString, it is recommended to only provide one of the three for the request.  This method can be used to deactivate or permanently delete (hard-delete) users based upon the hardDelete boolean in the request body. Using the dryRun parameter you may also request the result of the action without actually deleting or deactivating any users. OR Deactivates the users with the given Ids.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        userId: v.optional(v.string()),
        dryRun: v.optional(v.string()),
        hardDelete: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        query: v.optional(v.string()),
        queryString: v.optional(v.string()),
        userIds: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        eventInfo: v.optional(EventInfoSchema),
      }),
    )
    .output(UserDeleteResponseSchema),
  getApiUserChangePassword: oc
    .route({
      method: 'GET',
      path: '/api/user/change-password',
      description:
        'Check to see if the user must obtain a Trust Request Id in order to complete a change password request. When a user has enabled Two-Factor authentication, before you are allowed to use the Change Password API to change your password, you must obtain a Trust Request Id by completing a Two-Factor Step-Up authentication.  An HTTP status code of 400 with a general error code of [TrustTokenRequired] indicates that a Trust Token is required to make a POST request to this API. OR Check to see if the user must obtain a Trust Request Id in order to complete a change password request. When a user has enabled Two-Factor authentication, before you are allowed to use the Change Password API to change your password, you must obtain a Trust Request Id by completing a Two-Factor Step-Up authentication.  An HTTP status code of 400 with a general error code of [TrustTokenRequired] indicates that a Trust Token is required to make a POST request to this API. OR Check to see if the user must obtain a Trust Request Id in order to complete a change password request. When a user has enabled Two-Factor authentication, before you are allowed to use the Change Password API to change your password, you must obtain a Trust Request Id by completing a Two-Factor Step-Up authentication.  An HTTP status code of 400 with a general error code of [TrustTokenRequired] indicates that a Trust Token is required to make a POST request to this API. OR Check to see if the user must obtain a Trust Request Id in order to complete a change password request. When a user has enabled Two-Factor authentication, before you are allowed to use the Change Password API to change your password, you must obtain a Trust Request Id by completing a Two-Factor Step-Up authentication.  An HTTP status code of 400 with a general error code of [TrustTokenRequired] indicates that a Trust Token is required to make a POST request to this API. OR Check to see if the user must obtain a Trust Token Id in order to complete a change password request. When a user has enabled Two-Factor authentication, before you are allowed to use the Change Password API to change your password, you must obtain a Trust Token by completing a Two-Factor Step-Up authentication.  An HTTP status code of 400 with a general error code of [TrustTokenRequired] indicates that a Trust Token is required to make a POST request to this API. OR Check to see if the user must obtain a Trust Token Id in order to complete a change password request. When a user has enabled Two-Factor authentication, before you are allowed to use the Change Password API to change your password, you must obtain a Trust Token by completing a Two-Factor Step-Up authentication.  An HTTP status code of 400 with a general error code of [TrustTokenRequired] indicates that a Trust Token is required to make a POST request to this API.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        loginId: v.optional(v.string()),
        loginIdTypes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        ipAddress: v.optional(v.string()),
      }),
    ),
  postApiUserChangePassword: oc
    .route({
      method: 'POST',
      path: '/api/user/change-password',
      description:
        "Changes a user's password using their access token (JWT) instead of the changePasswordId A common use case for this method will be if you want to allow the user to change their own password.  Remember to send refreshToken in the request body if you want to get a new refresh token when login using the returned oneTimePassword. OR Changes a user's password using their identity (loginId and password). Using a loginId instead of the changePasswordId bypasses the email verification and allows a password to be changed directly without first calling the #forgotPassword method.",
      successDescription: 'Success',
    })
    .input(ChangePasswordRequestSchema)
    .output(ChangePasswordResponseSchema),
  getApiUserChangePasswordChangePasswordId: oc
    .route({
      method: 'GET',
      path: '/api/user/change-password/{changePasswordId}',
      description:
        'Check to see if the user must obtain a Trust Token Id in order to complete a change password request. When a user has enabled Two-Factor authentication, before you are allowed to use the Change Password API to change your password, you must obtain a Trust Token by completing a Two-Factor Step-Up authentication.  An HTTP status code of 400 with a general error code of [TrustTokenRequired] indicates that a Trust Token is required to make a POST request to this API. OR Check to see if the user must obtain a Trust Token Id in order to complete a change password request. When a user has enabled Two-Factor authentication, before you are allowed to use the Change Password API to change your password, you must obtain a Trust Token by completing a Two-Factor Step-Up authentication.  An HTTP status code of 400 with a general error code of [TrustTokenRequired] indicates that a Trust Token is required to make a POST request to this API.',
      successDescription: 'Success',
    })
    .input(v.object({ changePasswordId: v.string(), ipAddress: v.optional(v.string()) })),
  postApiUserChangePasswordChangePasswordId: oc
    .route({
      method: 'POST',
      path: '/api/user/change-password/{changePasswordId}',
      description:
        "Changes a user's password using the change password Id. This usually occurs after an email has been sent to the user and they clicked on a link to reset their password.  As of version 1.32.2, prefer sending the changePasswordId in the request body. To do this, omit the first parameter, and set the value in the request body.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        changePasswordId: v.string(),
        applicationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        currentPassword: v.optional(v.string()),
        loginId: v.optional(v.string()),
        loginIdTypes: v.optional(v.array(v.string())),
        password: v.optional(v.string()),
        refreshToken: v.optional(v.string()),
        trustChallenge: v.optional(v.string()),
        trustToken: v.optional(v.string()),
        eventInfo: v.optional(EventInfoSchema),
      }),
    )
    .output(ChangePasswordResponseSchema),
  postApiUserComment: oc
    .route({
      method: 'POST',
      path: '/api/user/comment',
      description: "Adds a comment to the user's account.",
      successDescription: 'Success',
    })
    .input(UserCommentRequestSchema)
    .output(UserCommentResponseSchema),
  postApiUserCommentSearch: oc
    .route({
      method: 'POST',
      path: '/api/user/comment/search',
      description: 'Searches user comments with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(UserCommentSearchRequestSchema)
    .output(UserCommentSearchResponseSchema),
  getApiUserCommentUserId: oc
    .route({
      method: 'GET',
      path: '/api/user/comment/{userId}',
      description: 'Retrieves all the comments for the user with the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ userId: v.string() }))
    .output(UserCommentResponseSchema),
  getApiUserConsent: oc
    .route({
      method: 'GET',
      path: '/api/user/consent',
      description: 'Retrieves all the consents for a User.',
      successDescription: 'Success',
    })
    .input(v.object({ userId: v.optional(v.string()) }))
    .output(UserConsentResponseSchema),
  postApiUserConsent: oc
    .route({
      method: 'POST',
      path: '/api/user/consent',
      description: 'Creates a single User consent.',
      successDescription: 'Success',
    })
    .input(UserConsentRequestSchema)
    .output(UserConsentResponseSchema),
  getApiUserConsentUserConsentId: oc
    .route({
      method: 'GET',
      path: '/api/user/consent/{userConsentId}',
      description: 'Retrieve a single User consent by Id.',
      successDescription: 'Success',
    })
    .input(v.object({ userConsentId: v.string() }))
    .output(UserConsentResponseSchema),
  postApiUserConsentUserConsentId: oc
    .route({
      method: 'POST',
      path: '/api/user/consent/{userConsentId}',
      description: 'Creates a single User consent.',
      successDescription: 'Success',
    })
    .input(v.object({ userConsentId: v.string(), userConsent: v.optional(UserConsentSchema) }))
    .output(UserConsentResponseSchema),
  putApiUserConsentUserConsentId: oc
    .route({
      method: 'PUT',
      path: '/api/user/consent/{userConsentId}',
      description: 'Updates a single User consent by Id.',
      successDescription: 'Success',
    })
    .input(v.object({ userConsentId: v.string(), userConsent: v.optional(UserConsentSchema) }))
    .output(UserConsentResponseSchema),
  deleteApiUserConsentUserConsentId: oc
    .route({
      method: 'DELETE',
      path: '/api/user/consent/{userConsentId}',
      description: 'Revokes a single User consent by Id.',
      successDescription: 'Success',
    })
    .input(v.object({ userConsentId: v.string() })),
  patchApiUserConsentUserConsentId: oc
    .route({
      method: 'PATCH',
      path: '/api/user/consent/{userConsentId}',
      description: 'Updates, via PATCH, a single User consent by Id.',
      successDescription: 'Success',
    })
    .input(v.object({ userConsentId: v.string(), userConsent: v.optional(UserConsentSchema) }))
    .output(UserConsentResponseSchema),
  getApiUserFamily: oc
    .route({
      method: 'GET',
      path: '/api/user/family',
      description: 'Retrieves all the families that a user belongs to.',
      successDescription: 'Success',
    })
    .input(v.object({ userId: v.optional(v.string()) }))
    .output(FamilyResponseSchema),
  postApiUserFamily: oc
    .route({
      method: 'POST',
      path: '/api/user/family',
      description:
        'Creates a family with the user Id in the request as the owner and sole member of the family. You can optionally specify an Id for the family, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(FamilyRequestSchema)
    .output(FamilyResponseSchema),
  getApiUserFamilyPending: oc
    .route({
      method: 'GET',
      path: '/api/user/family/pending',
      description: 'Retrieves all the children for the given parent email address.',
      successDescription: 'Success',
    })
    .input(v.object({ parentEmail: v.optional(v.string()) }))
    .output(PendingResponseSchema),
  postApiUserFamilyRequest: oc
    .route({
      method: 'POST',
      path: '/api/user/family/request',
      description:
        'Sends out an email to a parent that they need to register and create a family or need to log in and add a child to their existing family.',
      successDescription: 'Success',
    })
    .input(FamilyEmailRequestSchema),
  getApiUserFamilyFamilyId: oc
    .route({
      method: 'GET',
      path: '/api/user/family/{familyId}',
      description: 'Retrieves all the members of a family by the unique Family Id.',
      successDescription: 'Success',
    })
    .input(v.object({ familyId: v.string() }))
    .output(FamilyResponseSchema),
  postApiUserFamilyFamilyId: oc
    .route({
      method: 'POST',
      path: '/api/user/family/{familyId}',
      description:
        'Creates a family with the user Id in the request as the owner and sole member of the family. You can optionally specify an Id for the family, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(v.object({ familyId: v.string(), familyMember: v.optional(FamilyMemberSchema) }))
    .output(FamilyResponseSchema),
  putApiUserFamilyFamilyId: oc
    .route({
      method: 'PUT',
      path: '/api/user/family/{familyId}',
      description:
        'Updates a family with a given Id. OR Adds a user to an existing family. The family Id must be specified.',
      successDescription: 'Success',
    })
    .input(v.object({ familyId: v.string(), familyMember: v.optional(FamilyMemberSchema) }))
    .output(FamilyResponseSchema),
  deleteApiUserFamilyFamilyIdUserId: oc
    .route({
      method: 'DELETE',
      path: '/api/user/family/{familyId}/{userId}',
      description: 'Removes a user from the family with the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ familyId: v.string(), userId: v.string() })),
  postApiUserForgotPassword: oc
    .route({
      method: 'POST',
      path: '/api/user/forgot-password',
      description:
        'Begins the forgot password sequence, which kicks off an email to the user so that they can reset their password.',
      successDescription: 'Success',
    })
    .input(ForgotPasswordRequestSchema)
    .output(ForgotPasswordResponseSchema),
  postApiUserImport: oc
    .route({
      method: 'POST',
      path: '/api/user/import',
      description:
        'Bulk imports users. This request performs minimal validation and runs batch inserts of users with the expectation that each user does not yet exist and each registration corresponds to an existing FusionAuth Application. This is done to increases the insert performance.  Therefore, if you encounter an error due to a database key violation, the response will likely offer a generic explanation. If you encounter an error, you may optionally enable additional validation to receive a JSON response body with specific validation errors. This will slow the request down but will allow you to identify the cause of the failure. See the validateDbConstraints request parameter.',
      successDescription: 'Success',
    })
    .input(ImportRequestSchema),
  getApiUserRecentLogin: oc
    .route({
      method: 'GET',
      path: '/api/user/recent-login',
      description:
        'Retrieves the last number of login records for a user. OR Retrieves the last number of login records.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        userId: v.optional(v.string()),
        offset: v.optional(v.string()),
        limit: v.optional(v.string()),
      }),
    )
    .output(RecentLoginResponseSchema),
  postApiUserRefreshTokenImport: oc
    .route({
      method: 'POST',
      path: '/api/user/refresh-token/import',
      description:
        'Bulk imports refresh tokens. This request performs minimal validation and runs batch inserts of refresh tokens with the expectation that each token represents a user that already exists and is registered for the corresponding FusionAuth Application. This is done to increases the insert performance.  Therefore, if you encounter an error due to a database key violation, the response will likely offer a generic explanation. If you encounter an error, you may optionally enable additional validation to receive a JSON response body with specific validation errors. This will slow the request down but will allow you to identify the cause of the failure. See the validateDbConstraints request parameter.',
      successDescription: 'Success',
    })
    .input(RefreshTokenImportRequestSchema),
  postApiUserRegistration: oc
    .route({
      method: 'POST',
      path: '/api/user/registration',
      description:
        'Registers a user for an application. If you provide the User and the UserRegistration object on this request, it will create the user as well as register them for the application. This is called a Full Registration. However, if you only provide the UserRegistration object, then the user must already exist and they will be registered for the application. The user Id can also be provided and it will either be used to look up an existing user or it will be used for the newly created User.',
      successDescription: 'Success',
    })
    .input(RegistrationRequestSchema)
    .output(RegistrationResponseSchema),
  postApiUserRegistrationUserId: oc
    .route({
      method: 'POST',
      path: '/api/user/registration/{userId}',
      description:
        'Registers a user for an application. If you provide the User and the UserRegistration object on this request, it will create the user as well as register them for the application. This is called a Full Registration. However, if you only provide the UserRegistration object, then the user must already exist and they will be registered for the application. The user Id can also be provided and it will either be used to look up an existing user or it will be used for the newly created User.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        userId: v.string(),
        disableDomainBlock: v.optional(v.boolean()),
        generateAuthenticationToken: v.optional(v.boolean()),
        registration: v.optional(UserRegistrationSchema),
        sendSetPasswordEmail: v.optional(v.boolean()),
        sendSetPasswordIdentityType: v.optional(SendSetPasswordIdentityTypeSchema),
        skipRegistrationVerification: v.optional(v.boolean()),
        skipVerification: v.optional(v.boolean()),
        user: v.optional(UserSchema),
        verificationIds: v.optional(v.array(v.string())),
        eventInfo: v.optional(EventInfoSchema),
      }),
    )
    .output(RegistrationResponseSchema),
  putApiUserRegistrationUserId: oc
    .route({
      method: 'PUT',
      path: '/api/user/registration/{userId}',
      description:
        'Updates the registration for the user with the given Id and the application defined in the request.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        userId: v.string(),
        disableDomainBlock: v.optional(v.boolean()),
        generateAuthenticationToken: v.optional(v.boolean()),
        registration: v.optional(UserRegistrationSchema),
        sendSetPasswordEmail: v.optional(v.boolean()),
        sendSetPasswordIdentityType: v.optional(SendSetPasswordIdentityTypeSchema),
        skipRegistrationVerification: v.optional(v.boolean()),
        skipVerification: v.optional(v.boolean()),
        user: v.optional(UserSchema),
        verificationIds: v.optional(v.array(v.string())),
        eventInfo: v.optional(EventInfoSchema),
      }),
    )
    .output(RegistrationResponseSchema),
  patchApiUserRegistrationUserId: oc
    .route({
      method: 'PATCH',
      path: '/api/user/registration/{userId}',
      description:
        'Updates, via PATCH, the registration for the user with the given Id and the application defined in the request.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        userId: v.string(),
        disableDomainBlock: v.optional(v.boolean()),
        generateAuthenticationToken: v.optional(v.boolean()),
        registration: v.optional(UserRegistrationSchema),
        sendSetPasswordEmail: v.optional(v.boolean()),
        sendSetPasswordIdentityType: v.optional(SendSetPasswordIdentityTypeSchema),
        skipRegistrationVerification: v.optional(v.boolean()),
        skipVerification: v.optional(v.boolean()),
        user: v.optional(UserSchema),
        verificationIds: v.optional(v.array(v.string())),
        eventInfo: v.optional(EventInfoSchema),
      }),
    )
    .output(RegistrationResponseSchema),
  getApiUserRegistrationUserIdApplicationId: oc
    .route({
      method: 'GET',
      path: '/api/user/registration/{userId}/{applicationId}',
      description:
        'Retrieves the user registration for the user with the given Id and the given application Id.',
      successDescription: 'Success',
    })
    .input(v.object({ userId: v.string(), applicationId: v.string() }))
    .output(RegistrationResponseSchema),
  deleteApiUserRegistrationUserIdApplicationId: oc
    .route({
      method: 'DELETE',
      path: '/api/user/registration/{userId}/{applicationId}',
      description:
        'Deletes the user registration for the given user and application along with the given JSON body that contains the event information. OR Deletes the user registration for the given user and application.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        userId: v.string(),
        applicationId: v.string(),
        eventInfo: v.optional(EventInfoSchema),
      }),
    ),
  getApiUserSearch: oc
    .route({
      method: 'GET',
      path: '/api/user/search',
      description: 'Retrieves the users for the given Ids. If any Id is invalid, it is ignored.',
      successDescription: 'Success',
    })
    .input(v.object({ ids: v.optional(v.string()) }))
    .output(SearchResponseSchema),
  postApiUserSearch: oc
    .route({
      method: 'POST',
      path: '/api/user/search',
      description: 'Retrieves the users for the given search criteria and pagination.',
      successDescription: 'Success',
    })
    .input(SearchRequestSchema)
    .output(SearchResponseSchema),
  putApiUserSearch: oc.route({
    method: 'PUT',
    path: '/api/user/search',
    description:
      'Request a refresh of the User search index. This API is not generally necessary and the search index will become consistent in a reasonable amount of time. There may be scenarios where you may wish to manually request an index refresh. One example may be  if you are using the Search API or Delete Tenant API immediately following a User Create etc, you may wish to request a refresh to  ensure the index immediately current before making a query request to the search index.',
    successDescription: 'Success',
  }),
  getApiUserTwoFactorRecoveryCodeUserId: oc
    .route({
      method: 'GET',
      path: '/api/user/two-factor/recovery-code/{userId}',
      description: 'Retrieve two-factor recovery codes for a user.',
      successDescription: 'Success',
    })
    .input(v.object({ userId: v.string() }))
    .output(TwoFactorRecoveryCodeResponseSchema),
  postApiUserTwoFactorRecoveryCodeUserId: oc
    .route({
      method: 'POST',
      path: '/api/user/two-factor/recovery-code/{userId}',
      description:
        'Generate two-factor recovery codes for a user. Generating two-factor recovery codes will invalidate any existing recovery codes.',
      successDescription: 'Success',
    })
    .input(v.object({ userId: v.string() }))
    .output(TwoFactorRecoveryCodeResponseSchema),
  postApiUserTwoFactorUserId: oc
    .route({
      method: 'POST',
      path: '/api/user/two-factor/{userId}',
      description: 'Enable two-factor authentication for a user.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        userId: v.string(),
        applicationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        authenticatorId: v.optional(v.string()),
        code: v.optional(v.string()),
        email: v.optional(v.string()),
        method: v.optional(v.string()),
        mobilePhone: v.optional(v.string()),
        name: v.optional(v.string()),
        secret: v.optional(v.string()),
        secretBase32Encoded: v.optional(v.string()),
        twoFactorId: v.optional(v.string()),
        eventInfo: v.optional(EventInfoSchema),
      }),
    )
    .output(TwoFactorResponseSchema),
  putApiUserTwoFactorUserId: oc
    .route({
      method: 'PUT',
      path: '/api/user/two-factor/{userId}',
      description: 'Updates the two-factor method for the given user using a JSON body.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        userId: v.string(),
        methodId: v.optional(v.string()),
        name: v.optional(v.string()),
        eventInfo: v.optional(EventInfoSchema),
      }),
    ),
  deleteApiUserTwoFactorUserId: oc
    .route({
      method: 'DELETE',
      path: '/api/user/two-factor/{userId}',
      description:
        'Disable two-factor authentication for a user using a JSON body rather than URL parameters. OR Disable two-factor authentication for a user.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        userId: v.string(),
        methodId: v.optional(v.string()),
        code: v.optional(v.string()),
        applicationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        eventInfo: v.optional(EventInfoSchema),
      }),
    ),
  postApiUserVerifyEmail: oc
    .route({
      method: 'POST',
      path: '/api/user/verify-email',
      description:
        "Administratively verify a user's email address. Use this method to bypass email verification for the user.  The request body will contain the userId to be verified. An API key is required when sending the userId in the request body. OR Confirms a user's email address.   The request body will contain the verificationId. You may also be required to send a one-time use code based upon your configuration. When  the tenant is configured to gate a user until their email address is verified, this procedures requires two values instead of one.  The verificationId is a high entropy value and the one-time use code is a low entropy value that is easily entered in a user interactive form. The  two values together are able to confirm a user's email address and mark the user's email address as verified.",
      successDescription: 'Success',
    })
    .input(VerifyEmailRequestSchema),
  putApiUserVerifyEmail: oc
    .route({
      method: 'PUT',
      path: '/api/user/verify-email',
      description:
        'Re-sends the verification email to the user. If the Application has configured a specific email template this will be used instead of the tenant configuration. OR Re-sends the verification email to the user. OR Generate a new Email Verification Id to be used with the Verify Email API. This API will not attempt to send an email to the User. This API may be used to collect the verificationId for use with a third party system.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        applicationId: v.optional(v.string()),
        email: v.optional(v.string()),
        sendVerifyEmail: v.optional(v.string()),
      }),
    )
    .output(VerifyEmailResponseSchema),
  postApiUserVerifyRegistration: oc
    .route({
      method: 'POST',
      path: '/api/user/verify-registration',
      description:
        "Confirms a user's registration.   The request body will contain the verificationId. You may also be required to send a one-time use code based upon your configuration. When  the application is configured to gate a user until their registration is verified, this procedures requires two values instead of one.  The verificationId is a high entropy value and the one-time use code is a low entropy value that is easily entered in a user interactive form. The  two values together are able to confirm a user's registration and mark the user's registration as verified.",
      successDescription: 'Success',
    })
    .input(VerifyRegistrationRequestSchema),
  putApiUserVerifyRegistration: oc
    .route({
      method: 'PUT',
      path: '/api/user/verify-registration',
      description:
        'Re-sends the application registration verification email to the user. OR Generate a new Application Registration Verification Id to be used with the Verify Registration API. This API will not attempt to send an email to the User. This API may be used to collect the verificationId for use with a third party system.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        email: v.optional(v.string()),
        applicationId: v.optional(v.string()),
        sendVerifyPasswordEmail: v.optional(v.string()),
      }),
    )
    .output(VerifyRegistrationResponseSchema),
  getApiUserUserId: oc
    .route({
      method: 'GET',
      path: '/api/user/{userId}',
      description: 'Retrieves the user for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ userId: v.string() }))
    .output(UserResponseSchema),
  postApiUserUserId: oc
    .route({
      method: 'POST',
      path: '/api/user/{userId}',
      description:
        'Creates a user. You can optionally specify an Id for the user, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        userId: v.string(),
        applicationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        currentPassword: v.optional(v.string()),
        disableDomainBlock: v.optional(v.boolean()),
        passwordFieldType: v.optional(PasswordTypeSchema),
        sendSetPasswordEmail: v.optional(v.boolean()),
        sendSetPasswordIdentityType: v.optional(SendSetPasswordIdentityTypeSchema),
        skipVerification: v.optional(v.boolean()),
        user: v.optional(UserSchema),
        verificationIds: v.optional(v.array(v.string())),
        eventInfo: v.optional(EventInfoSchema),
      }),
    )
    .output(UserResponseSchema),
  putApiUserUserId: oc
    .route({
      method: 'PUT',
      path: '/api/user/{userId}',
      description: 'Updates the user with the given Id. OR Reactivates the user with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        userId: v.string(),
        reactivate: v.optional(v.string()),
        applicationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        currentPassword: v.optional(v.string()),
        disableDomainBlock: v.optional(v.boolean()),
        passwordFieldType: v.optional(PasswordTypeSchema),
        sendSetPasswordEmail: v.optional(v.boolean()),
        sendSetPasswordIdentityType: v.optional(SendSetPasswordIdentityTypeSchema),
        skipVerification: v.optional(v.boolean()),
        user: v.optional(UserSchema),
        verificationIds: v.optional(v.array(v.string())),
        eventInfo: v.optional(EventInfoSchema),
      }),
    )
    .output(UserResponseSchema),
  deleteApiUserUserId: oc
    .route({
      method: 'DELETE',
      path: '/api/user/{userId}',
      description:
        'Deletes the user based on the given request (sent to the API as JSON). This permanently deletes all information, metrics, reports and data associated with the user. OR Deletes the user for the given Id. This permanently deletes all information, metrics, reports and data associated with the user. OR Deactivates the user with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        userId: v.string(),
        hardDelete: v.optional(v.string()),
        eventInfo: v.optional(EventInfoSchema),
      }),
    ),
  patchApiUserUserId: oc
    .route({
      method: 'PATCH',
      path: '/api/user/{userId}',
      description: 'Updates, via PATCH, the user with the given Id.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        userId: v.string(),
        applicationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        currentPassword: v.optional(v.string()),
        disableDomainBlock: v.optional(v.boolean()),
        passwordFieldType: v.optional(PasswordTypeSchema),
        sendSetPasswordEmail: v.optional(v.boolean()),
        sendSetPasswordIdentityType: v.optional(SendSetPasswordIdentityTypeSchema),
        skipVerification: v.optional(v.boolean()),
        user: v.optional(UserSchema),
        verificationIds: v.optional(v.array(v.string())),
        eventInfo: v.optional(EventInfoSchema),
      }),
    )
    .output(UserResponseSchema),
  getApiWebauthn: oc
    .route({
      method: 'GET',
      path: '/api/webauthn',
      description: 'Retrieves all WebAuthn credentials for the given user.',
      successDescription: 'Success',
    })
    .input(v.object({ userId: v.optional(v.string()) }))
    .output(WebAuthnCredentialResponseSchema),
  deleteApiWebauthn: oc
    .route({
      method: 'DELETE',
      path: '/api/webauthn',
      description: 'Deletes all of the WebAuthn credentials for the given User Id.',
      successDescription: 'Success',
    })
    .input(v.object({ userId: v.optional(v.string()) })),
  postApiWebauthnAssert: oc
    .route({
      method: 'POST',
      path: '/api/webauthn/assert',
      description:
        'Complete a WebAuthn authentication ceremony by validating the signature against the previously generated challenge without logging the user in',
      successDescription: 'Success',
    })
    .input(WebAuthnLoginRequestSchema)
    .output(WebAuthnAssertResponseSchema),
  postApiWebauthnImport: oc
    .route({
      method: 'POST',
      path: '/api/webauthn/import',
      description: 'Import a WebAuthn credential',
      successDescription: 'Success',
    })
    .input(WebAuthnCredentialImportRequestSchema),
  postApiWebauthnLogin: oc
    .route({
      method: 'POST',
      path: '/api/webauthn/login',
      description:
        'Complete a WebAuthn authentication ceremony by validating the signature against the previously generated challenge and then login the user in',
      successDescription: 'Success',
    })
    .input(WebAuthnLoginRequestSchema)
    .output(LoginResponseSchema),
  postApiWebauthnRegisterComplete: oc
    .route({
      method: 'POST',
      path: '/api/webauthn/register/complete',
      description:
        'Complete a WebAuthn registration ceremony by validating the client request and saving the new credential',
      successDescription: 'Success',
    })
    .input(WebAuthnRegisterCompleteRequestSchema)
    .output(WebAuthnRegisterCompleteResponseSchema),
  postApiWebauthnRegisterStart: oc
    .route({
      method: 'POST',
      path: '/api/webauthn/register/start',
      description:
        'Start a WebAuthn registration ceremony by generating a new challenge for the user',
      successDescription: 'Success',
    })
    .input(WebAuthnRegisterStartRequestSchema)
    .output(WebAuthnRegisterStartResponseSchema),
  postApiWebauthnStart: oc
    .route({
      method: 'POST',
      path: '/api/webauthn/start',
      description:
        'Start a WebAuthn authentication ceremony by generating a new challenge for the user',
      successDescription: 'Success',
    })
    .input(WebAuthnStartRequestSchema)
    .output(WebAuthnStartResponseSchema),
  getApiWebauthnId: oc
    .route({
      method: 'GET',
      path: '/api/webauthn/{id}',
      description: 'Retrieves the WebAuthn credential for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() }))
    .output(WebAuthnCredentialResponseSchema),
  deleteApiWebauthnId: oc
    .route({
      method: 'DELETE',
      path: '/api/webauthn/{id}',
      description: 'Deletes the WebAuthn credential for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() })),
  getApiWebhook: oc
    .route({
      method: 'GET',
      path: '/api/webhook',
      description:
        'Retrieves the webhook for the given Id. If you pass in null for the Id, this will return all the webhooks.',
      successDescription: 'Success',
    })
    .output(WebhookResponseSchema),
  postApiWebhook: oc
    .route({
      method: 'POST',
      path: '/api/webhook',
      description:
        'Creates a webhook. You can optionally specify an Id for the webhook, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(WebhookRequestSchema)
    .output(WebhookResponseSchema),
  getApiWebhookSearch: oc
    .route({
      method: 'GET',
      path: '/api/webhook/search',
      description: 'Searches webhooks with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        description: v.optional(v.string()),
        numberOfResults: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        startRow: v.optional(v.string()),
        tenantId: v.optional(v.string()),
        url: v.optional(v.string()),
      }),
    )
    .output(WebhookSearchResponseSchema),
  postApiWebhookSearch: oc
    .route({
      method: 'POST',
      path: '/api/webhook/search',
      description: 'Searches webhooks with the specified criteria and pagination.',
      successDescription: 'Success',
    })
    .input(WebhookSearchRequestSchema)
    .output(WebhookSearchResponseSchema),
  getApiWebhookWebhookId: oc
    .route({
      method: 'GET',
      path: '/api/webhook/{webhookId}',
      description:
        'Retrieves the webhook for the given Id. If you pass in null for the Id, this will return all the webhooks.',
      successDescription: 'Success',
    })
    .input(v.object({ webhookId: v.string() }))
    .output(WebhookResponseSchema),
  postApiWebhookWebhookId: oc
    .route({
      method: 'POST',
      path: '/api/webhook/{webhookId}',
      description:
        'Creates a webhook. You can optionally specify an Id for the webhook, if not provided one will be generated.',
      successDescription: 'Success',
    })
    .input(v.object({ webhookId: v.string(), webhook: v.optional(WebhookSchema) }))
    .output(WebhookResponseSchema),
  putApiWebhookWebhookId: oc
    .route({
      method: 'PUT',
      path: '/api/webhook/{webhookId}',
      description: 'Updates the webhook with the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ webhookId: v.string(), webhook: v.optional(WebhookSchema) }))
    .output(WebhookResponseSchema),
  deleteApiWebhookWebhookId: oc
    .route({
      method: 'DELETE',
      path: '/api/webhook/{webhookId}',
      description: 'Deletes the webhook for the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ webhookId: v.string() })),
  patchApiWebhookWebhookId: oc
    .route({
      method: 'PATCH',
      path: '/api/webhook/{webhookId}',
      description: 'Patches the webhook with the given Id.',
      successDescription: 'Success',
    })
    .input(v.object({ webhookId: v.string(), webhook: v.optional(WebhookSchema) }))
    .output(WebhookResponseSchema),
  postOauth2DeviceApprove: oc
    .route({
      method: 'POST',
      path: '/oauth2/device/approve',
      description: 'Approve a device grant. OR Approve a device grant.',
      successDescription: 'Success',
    })
    .output(DeviceApprovalResponseSchema),
  postOauth2DeviceUserCode: oc.route({
    method: 'POST',
    path: '/oauth2/device/user-code',
    description:
      'Retrieve a user_code that is part of an in-progress Device Authorization Grant.  This API is useful if you want to build your own login workflow to complete a device grant. OR Retrieve a user_code that is part of an in-progress Device Authorization Grant.  This API is useful if you want to build your own login workflow to complete a device grant.  This request will require an API key.',
    successDescription: 'Success',
  }),
  getOauth2DeviceValidate: oc
    .route({
      method: 'GET',
      path: '/oauth2/device/validate',
      description:
        'Validates the end-user provided user_code from the user-interaction of the Device Authorization Grant. If you build your own activation form you should validate the user provided code prior to beginning the Authorization grant. OR Validates the end-user provided user_code from the user-interaction of the Device Authorization Grant. If you build your own activation form you should validate the user provided code prior to beginning the Authorization grant.',
      successDescription: 'Success',
    })
    .input(v.object({ user_code: v.optional(v.string()), client_id: v.optional(v.string()) })),
  postOauth2DeviceAuthorize: oc
    .route({
      method: 'POST',
      path: '/oauth2/device_authorize',
      description:
        'Start the Device Authorization flow using a request body OR Start the Device Authorization flow using form-encoded parameters',
      successDescription: 'Success',
    })
    .output(DeviceResponseSchema),
  postOauth2Introspect: oc
    .route({
      method: 'POST',
      path: '/oauth2/introspect',
      description:
        'Inspect an access token issued as the result of the Client Credentials Grant. OR Inspect an access token issued as the result of the Client Credentials Grant. OR Inspect an access token issued as the result of the User based grant such as the Authorization Code Grant, Implicit Grant, the User Credentials Grant or the Refresh Grant. OR Inspect an access token issued as the result of the User based grant such as the Authorization Code Grant, Implicit Grant, the User Credentials Grant or the Refresh Grant.',
      successDescription: 'Success',
    })
    .output(IntrospectResponseSchema),
  postOauth2Token: oc
    .route({
      method: 'POST',
      path: '/oauth2/token',
      description:
        'Exchange User Credentials for a Token. If you will be using the Resource Owner Password Credential Grant, you will make a request to the Token endpoint to exchange the user’s email and password for an access token. OR Exchange User Credentials for a Token. If you will be using the Resource Owner Password Credential Grant, you will make a request to the Token endpoint to exchange the user’s email and password for an access token. OR Exchange a Refresh Token for an Access Token. If you will be using the Refresh Token Grant, you will make a request to the Token endpoint to exchange the user’s refresh token for an access token. OR Exchange a Refresh Token for an Access Token. If you will be using the Refresh Token Grant, you will make a request to the Token endpoint to exchange the user’s refresh token for an access token. OR Exchanges an OAuth authorization code for an access token. Makes a request to the Token endpoint to exchange the authorization code returned from the Authorize endpoint for an access token. OR Exchanges an OAuth authorization code and code_verifier for an access token. Makes a request to the Token endpoint to exchange the authorization code returned from the Authorize endpoint and a code_verifier for an access token. OR Exchanges an OAuth authorization code and code_verifier for an access token. Makes a request to the Token endpoint to exchange the authorization code returned from the Authorize endpoint and a code_verifier for an access token. OR Exchanges an OAuth authorization code for an access token. Makes a request to the Token endpoint to exchange the authorization code returned from the Authorize endpoint for an access token. OR Make a Client Credentials grant request to obtain an access token. OR Make a Client Credentials grant request to obtain an access token.',
      successDescription: 'Success',
    })
    .output(AccessTokenSchema),
  getOauth2Userinfo: oc
    .route({
      method: 'GET',
      path: '/oauth2/userinfo',
      description:
        'Call the UserInfo endpoint to retrieve User Claims from the access token issued by FusionAuth.',
      successDescription: 'Success',
    })
    .output(UserinfoResponseSchema),
}

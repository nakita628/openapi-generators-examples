import { os } from '@orpc/server'
import * as v from 'valibot'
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

export const postApiApiKey = os
  .route({
    method: 'POST',
    path: '/api/api-key',
    description:
      'Creates an API key. You can optionally specify a unique Id for the key, if not provided one will be generated. an API key can only be created with equal or lesser authority. An API key cannot create another API key unless it is granted  to that API key.  If an API key is locked to a tenant, it can only create API Keys for that same tenant.',
    successDescription: 'Success',
  })
  .input(APIKeyRequestSchema)
  .output(APIKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiApiKeyKeyId = os
  .route({
    method: 'GET',
    path: '/api/api-key/{keyId}',
    description: 'Retrieves an authentication API key for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ keyId: v.string() }))
  .output(APIKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiApiKeyKeyId = os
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
  .output(APIKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiApiKeyKeyId = os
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
  .output(APIKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiApiKeyKeyId = os
  .route({
    method: 'DELETE',
    path: '/api/api-key/{keyId}',
    description: 'Deletes the API key for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ keyId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiApiKeyKeyId = os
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
  .output(APIKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiApplication = os
  .route({
    method: 'GET',
    path: '/api/application',
    description:
      'Retrieves all the applications that are currently inactive. OR Retrieves the application for the given Id or all the applications if the Id is null.',
    successDescription: 'Success',
  })
  .input(v.object({ inactive: v.optional(v.string()) }))
  .output(ApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiApplication = os
  .route({
    method: 'POST',
    path: '/api/application',
    description:
      'Creates an application. You can optionally specify an Id for the application, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(ApplicationRequestSchema)
  .output(ApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiApplicationSearch = os
  .route({
    method: 'POST',
    path: '/api/application/search',
    description: 'Searches applications with the specified criteria and pagination.',
    successDescription: 'Success',
  })
  .input(ApplicationSearchRequestSchema)
  .output(ApplicationSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiApplicationApplicationId = os
  .route({
    method: 'GET',
    path: '/api/application/{applicationId}',
    description:
      'Retrieves the application for the given Id or all the applications if the Id is null.',
    successDescription: 'Success',
  })
  .input(v.object({ applicationId: v.string() }))
  .output(ApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiApplicationApplicationId = os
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
  .output(ApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiApplicationApplicationId = os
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
  .output(ApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiApplicationApplicationId = os
  .route({
    method: 'DELETE',
    path: '/api/application/{applicationId}',
    description:
      'Hard deletes an application. This is a dangerous operation and should not be used in most circumstances. This will delete the application, any registrations for that application, metrics and reports for the application, all the roles for the application, and any other data associated with the application. This operation could take a very long time, depending on the amount of data in your database. OR Deactivates the application with the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ applicationId: v.string(), hardDelete: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiApplicationApplicationId = os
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
  .output(ApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiApplicationApplicationIdOauthConfiguration = os
  .route({
    method: 'GET',
    path: '/api/application/{applicationId}/oauth-configuration',
    description:
      'Retrieves the Oauth2 configuration for the application for the given Application Id.',
    successDescription: 'Success',
  })
  .input(v.object({ applicationId: v.string() }))
  .output(OAuthConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiApplicationApplicationIdRole = os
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
  .output(ApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiApplicationApplicationIdRoleRoleId = os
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
  .output(ApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiApplicationApplicationIdRoleRoleId = os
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
  .output(ApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiApplicationApplicationIdRoleRoleId = os
  .route({
    method: 'DELETE',
    path: '/api/application/{applicationId}/role/{roleId}',
    description:
      'Hard deletes an application role. This is a dangerous operation and should not be used in most circumstances. This permanently removes the given role from all users that had it.',
    successDescription: 'Success',
  })
  .input(v.object({ applicationId: v.string(), roleId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiApplicationApplicationIdRoleRoleId = os
  .route({
    method: 'PATCH',
    path: '/api/application/{applicationId}/role/{roleId}',
    description: 'Updates, via PATCH, the application role with the given Id for the application.',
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
  .output(ApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiApplicationApplicationIdScope = os
  .route({
    method: 'POST',
    path: '/api/application/{applicationId}/scope',
    description:
      'Creates a new custom OAuth scope for an application. You must specify the Id of the application you are creating the scope for. You can optionally specify an Id for the OAuth scope on the URL, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(v.object({ applicationId: v.string(), scope: v.optional(ApplicationOAuthScopeSchema) }))
  .output(ApplicationOAuthScopeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiApplicationApplicationIdScopeScopeId = os
  .route({
    method: 'GET',
    path: '/api/application/{applicationId}/scope/{scopeId}',
    description: 'Retrieves a custom OAuth scope.',
    successDescription: 'Success',
  })
  .input(v.object({ applicationId: v.string(), scopeId: v.string() }))
  .output(ApplicationOAuthScopeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiApplicationApplicationIdScopeScopeId = os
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
  .output(ApplicationOAuthScopeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiApplicationApplicationIdScopeScopeId = os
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
  .output(ApplicationOAuthScopeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiApplicationApplicationIdScopeScopeId = os
  .route({
    method: 'DELETE',
    path: '/api/application/{applicationId}/scope/{scopeId}',
    description:
      "Hard deletes a custom OAuth scope. OAuth workflows that are still requesting the deleted OAuth scope may fail depending on the application's unknown scope policy.",
    successDescription: 'Success',
  })
  .input(v.object({ applicationId: v.string(), scopeId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiApplicationApplicationIdScopeScopeId = os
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
  .output(ApplicationOAuthScopeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCimdDomain = os
  .route({
    method: 'GET',
    path: '/api/cimd/domain',
    description: 'Retrieves all the CIMD domains for the tenant in context.',
    successDescription: 'Success',
  })
  .output(CimdDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCimdDomain = os
  .route({
    method: 'POST',
    path: '/api/cimd/domain',
    description:
      'Creates a CIMD domain. You can optionally provide an Id for the CIMD domain, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(CimdDomainRequestSchema)
  .output(CimdDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCimdDomainSearch = os
  .route({
    method: 'POST',
    path: '/api/cimd/domain/search',
    description: 'Searches the CIMD domains with the specified criteria and pagination.',
    successDescription: 'Success',
  })
  .input(CimdDomainSearchRequestSchema)
  .output(CimdDomainSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCimdDomainDomainId = os
  .route({
    method: 'GET',
    path: '/api/cimd/domain/{domainId}',
    description: 'Retrieves the CIMD domain for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ domainId: v.string() }))
  .output(CimdDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCimdDomainDomainId = os
  .route({
    method: 'POST',
    path: '/api/cimd/domain/{domainId}',
    description:
      'Creates a CIMD domain. You can optionally provide an Id for the CIMD domain, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(v.object({ domainId: v.string(), domain: v.optional(CimdDomainSchema) }))
  .output(CimdDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCimdDomainDomainId = os
  .route({
    method: 'PUT',
    path: '/api/cimd/domain/{domainId}',
    description: 'Updates the CIMD domain with the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ domainId: v.string(), domain: v.optional(CimdDomainSchema) }))
  .output(CimdDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCimdDomainDomainId = os
  .route({
    method: 'DELETE',
    path: '/api/cimd/domain/{domainId}',
    description: 'Deletes the CIMD domain for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ domainId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiCimdDomainDomainId = os
  .route({
    method: 'PATCH',
    path: '/api/cimd/domain/{domainId}',
    description: 'Updates, via PATCH, the CIMD domain with the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ domainId: v.string(), domain: v.optional(CimdDomainSchema) }))
  .output(CimdDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCimdDomainDomainIdScope = os
  .route({
    method: 'POST',
    path: '/api/cimd/domain/{domainId}/scope',
    description:
      'Creates a new custom OAuth scope for a CIMD Domain. You must specify the Id of the CIMD domain you are creating the scope for. You can optionally specify an Id for the OAuth scope on the URL, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(v.object({ domainId: v.string(), scope: v.optional(CimdDomainOAuthScopeSchema) }))
  .output(CimdDomainOAuthScopeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCimdDomainDomainIdScopeScopeId = os
  .route({
    method: 'GET',
    path: '/api/cimd/domain/{domainId}/scope/{scopeId}',
    description: 'Retrieves a custom OAuth scope for a CIMD Domain.',
    successDescription: 'Success',
  })
  .input(v.object({ domainId: v.string(), scopeId: v.string() }))
  .output(CimdDomainOAuthScopeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCimdDomainDomainIdScopeScopeId = os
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
  .output(CimdDomainOAuthScopeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCimdDomainDomainIdScopeScopeId = os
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
  .output(CimdDomainOAuthScopeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCimdDomainDomainIdScopeScopeId = os
  .route({
    method: 'DELETE',
    path: '/api/cimd/domain/{domainId}/scope/{scopeId}',
    description:
      "Hard deletes a custom OAuth scope for a CIMD Domain. OAuth workflows that are still requesting the deleted OAuth scope may fail depending on the CIMD domain's unknown scope policy.",
    successDescription: 'Success',
  })
  .input(v.object({ domainId: v.string(), scopeId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiCimdDomainDomainIdScopeScopeId = os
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
  .output(CimdDomainOAuthScopeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCimdRegistrationSearch = os
  .route({
    method: 'POST',
    path: '/api/cimd/registration/search',
    description:
      'Searches the CIMD client registrations with the specified criteria and pagination.',
    successDescription: 'Success',
  })
  .input(CimdClientRegistrationSearchRequestSchema)
  .output(CimdClientRegistrationSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCimdRegistrationRegistrationId = os
  .route({
    method: 'GET',
    path: '/api/cimd/registration/{registrationId}',
    description: 'Retrieves the CIMD client registration for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ registrationId: v.string() }))
  .output(CimdClientRegistrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCimdRegistrationRegistrationId = os
  .route({
    method: 'DELETE',
    path: '/api/cimd/registration/{registrationId}',
    description:
      'Deletes the CIMD client registration for the given Id, along with its refresh tokens.',
    successDescription: 'Success',
  })
  .input(v.object({ registrationId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiConnector = os
  .route({
    method: 'GET',
    path: '/api/connector',
    description: 'Retrieves all the connectors.',
    successDescription: 'Success',
  })
  .output(ConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiConnector = os
  .route({
    method: 'POST',
    path: '/api/connector',
    description:
      'Creates a connector.  You can optionally specify an Id for the connector, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(ConnectorRequestSchema)
  .output(ConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiConnectorConnectorId = os
  .route({
    method: 'GET',
    path: '/api/connector/{connectorId}',
    description: 'Retrieves the connector with the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ connectorId: v.string() }))
  .output(ConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiConnectorConnectorId = os
  .route({
    method: 'POST',
    path: '/api/connector/{connectorId}',
    description:
      'Creates a connector.  You can optionally specify an Id for the connector, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(
    v.object({ connectorId: v.string(), connector: v.optional(BaseConnectorConfigurationSchema) }),
  )
  .output(ConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiConnectorConnectorId = os
  .route({
    method: 'PUT',
    path: '/api/connector/{connectorId}',
    description: 'Updates the connector with the given Id.',
    successDescription: 'Success',
  })
  .input(
    v.object({ connectorId: v.string(), connector: v.optional(BaseConnectorConfigurationSchema) }),
  )
  .output(ConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiConnectorConnectorId = os
  .route({
    method: 'DELETE',
    path: '/api/connector/{connectorId}',
    description: 'Deletes the connector for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ connectorId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiConnectorConnectorId = os
  .route({
    method: 'PATCH',
    path: '/api/connector/{connectorId}',
    description: 'Updates, via PATCH, the connector with the given Id.',
    successDescription: 'Success',
  })
  .input(
    v.object({ connectorId: v.string(), connector: v.optional(BaseConnectorConfigurationSchema) }),
  )
  .output(ConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiConsent = os
  .route({
    method: 'GET',
    path: '/api/consent',
    description: 'Retrieves all the consent.',
    successDescription: 'Success',
  })
  .output(ConsentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiConsent = os
  .route({
    method: 'POST',
    path: '/api/consent',
    description:
      'Creates a user consent type. You can optionally specify an Id for the consent type, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(ConsentRequestSchema)
  .output(ConsentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiConsentSearch = os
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
  .output(ConsentSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiConsentSearch = os
  .route({
    method: 'POST',
    path: '/api/consent/search',
    description: 'Searches consents with the specified criteria and pagination.',
    successDescription: 'Success',
  })
  .input(ConsentSearchRequestSchema)
  .output(ConsentSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiConsentConsentId = os
  .route({
    method: 'GET',
    path: '/api/consent/{consentId}',
    description: 'Retrieves the Consent for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ consentId: v.string() }))
  .output(ConsentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiConsentConsentId = os
  .route({
    method: 'POST',
    path: '/api/consent/{consentId}',
    description:
      'Creates a user consent type. You can optionally specify an Id for the consent type, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(v.object({ consentId: v.string(), consent: v.optional(ConsentSchema) }))
  .output(ConsentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiConsentConsentId = os
  .route({
    method: 'PUT',
    path: '/api/consent/{consentId}',
    description: 'Updates the consent with the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ consentId: v.string(), consent: v.optional(ConsentSchema) }))
  .output(ConsentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiConsentConsentId = os
  .route({
    method: 'DELETE',
    path: '/api/consent/{consentId}',
    description: 'Deletes the consent for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ consentId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiConsentConsentId = os
  .route({
    method: 'PATCH',
    path: '/api/consent/{consentId}',
    description: 'Updates, via PATCH, the consent with the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ consentId: v.string(), consent: v.optional(ConsentSchema) }))
  .output(ConsentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiEmailSendEmailTemplateId = os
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
  .output(SendResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEmailTemplate = os
  .route({
    method: 'GET',
    path: '/api/email/template',
    description:
      "Retrieves the email template for the given Id. If you don't specify the Id, this will return all the email templates.",
    successDescription: 'Success',
  })
  .output(EmailTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiEmailTemplate = os
  .route({
    method: 'POST',
    path: '/api/email/template',
    description:
      'Creates an email template. You can optionally specify an Id for the template, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(EmailTemplateRequestSchema)
  .output(EmailTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiEmailTemplatePreview = os
  .route({
    method: 'POST',
    path: '/api/email/template/preview',
    description:
      "Creates a preview of the email template provided in the request. This allows you to preview an email template that hasn't been saved to the database yet. The entire email template does not need to be provided on the request. This will create the preview based on whatever is given.",
    successDescription: 'Success',
  })
  .input(PreviewRequestSchema)
  .output(PreviewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiEmailTemplateSearch = os
  .route({
    method: 'POST',
    path: '/api/email/template/search',
    description: 'Searches email templates with the specified criteria and pagination.',
    successDescription: 'Success',
  })
  .input(EmailTemplateSearchRequestSchema)
  .output(EmailTemplateSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEmailTemplateEmailTemplateId = os
  .route({
    method: 'GET',
    path: '/api/email/template/{emailTemplateId}',
    description:
      "Retrieves the email template for the given Id. If you don't specify the Id, this will return all the email templates.",
    successDescription: 'Success',
  })
  .input(v.object({ emailTemplateId: v.string() }))
  .output(EmailTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiEmailTemplateEmailTemplateId = os
  .route({
    method: 'POST',
    path: '/api/email/template/{emailTemplateId}',
    description:
      'Creates an email template. You can optionally specify an Id for the template, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(v.object({ emailTemplateId: v.string(), emailTemplate: v.optional(EmailTemplateSchema) }))
  .output(EmailTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiEmailTemplateEmailTemplateId = os
  .route({
    method: 'PUT',
    path: '/api/email/template/{emailTemplateId}',
    description: 'Updates the email template with the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ emailTemplateId: v.string(), emailTemplate: v.optional(EmailTemplateSchema) }))
  .output(EmailTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiEmailTemplateEmailTemplateId = os
  .route({
    method: 'DELETE',
    path: '/api/email/template/{emailTemplateId}',
    description: 'Deletes the email template for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ emailTemplateId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiEmailTemplateEmailTemplateId = os
  .route({
    method: 'PATCH',
    path: '/api/email/template/{emailTemplateId}',
    description: 'Updates, via PATCH, the email template with the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ emailTemplateId: v.string(), emailTemplate: v.optional(EmailTemplateSchema) }))
  .output(EmailTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiEntity = os
  .route({
    method: 'POST',
    path: '/api/entity',
    description:
      'Creates an Entity. You can optionally specify an Id for the Entity. If not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(EntityRequestSchema)
  .output(EntityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEntityGrantSearch = os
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
  .output(EntityGrantSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiEntityGrantSearch = os
  .route({
    method: 'POST',
    path: '/api/entity/grant/search',
    description: 'Searches Entity Grants with the specified criteria and pagination.',
    successDescription: 'Success',
  })
  .input(EntityGrantSearchRequestSchema)
  .output(EntityGrantSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEntitySearch = os
  .route({
    method: 'GET',
    path: '/api/entity/search',
    description: 'Retrieves the entities for the given Ids. If any Id is invalid, it is ignored.',
    successDescription: 'Success',
  })
  .input(v.object({ ids: v.optional(v.string()) }))
  .output(EntitySearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiEntitySearch = os
  .route({
    method: 'POST',
    path: '/api/entity/search',
    description: 'Searches entities with the specified criteria and pagination.',
    successDescription: 'Success',
  })
  .input(EntitySearchRequestSchema)
  .output(EntitySearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiEntitySearch = os
  .route({
    method: 'PUT',
    path: '/api/entity/search',
    description:
      'Request a refresh of the Entity search index. This API is not generally necessary and the search index will become consistent in a reasonable amount of time. There may be scenarios where you may wish to manually request an index refresh. One example may be  if you are using the Search API or Delete Tenant API immediately following a Entity Create etc, you may wish to request a refresh to  ensure the index immediately current before making a query request to the search index.',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEntityType = os
  .route({
    method: 'GET',
    path: '/api/entity/type',
    description: 'Retrieves all the Entity Types.',
    successDescription: 'Success',
  })
  .output(EntityTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiEntityType = os
  .route({
    method: 'POST',
    path: '/api/entity/type',
    description:
      'Creates a Entity Type. You can optionally specify an Id for the Entity Type, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(EntityTypeRequestSchema)
  .output(EntityTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEntityTypeSearch = os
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
  .output(EntityTypeSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiEntityTypeSearch = os
  .route({
    method: 'POST',
    path: '/api/entity/type/search',
    description: 'Searches the entity types with the specified criteria and pagination.',
    successDescription: 'Success',
  })
  .input(EntityTypeSearchRequestSchema)
  .output(EntityTypeSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEntityTypeEntityTypeId = os
  .route({
    method: 'GET',
    path: '/api/entity/type/{entityTypeId}',
    description: 'Retrieves the Entity Type for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ entityTypeId: v.string() }))
  .output(EntityTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiEntityTypeEntityTypeId = os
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
  .output(EntityTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiEntityTypeEntityTypeId = os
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
  .output(EntityTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiEntityTypeEntityTypeId = os
  .route({
    method: 'DELETE',
    path: '/api/entity/type/{entityTypeId}',
    description: 'Deletes the Entity Type for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ entityTypeId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiEntityTypeEntityTypeId = os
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
  .output(EntityTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiEntityTypeEntityTypeIdPermission = os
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
  .output(EntityTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiEntityTypeEntityTypeIdPermissionPermissionId = os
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
  .output(EntityTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiEntityTypeEntityTypeIdPermissionPermissionId = os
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
  .output(EntityTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiEntityTypeEntityTypeIdPermissionPermissionId = os
  .route({
    method: 'DELETE',
    path: '/api/entity/type/{entityTypeId}/permission/{permissionId}',
    description:
      'Hard deletes a permission. This is a dangerous operation and should not be used in most circumstances. This permanently removes the given permission from all grants that had it.',
    successDescription: 'Success',
  })
  .input(v.object({ entityTypeId: v.string(), permissionId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiEntityTypeEntityTypeIdPermissionPermissionId = os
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
  .output(EntityTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEntityEntityId = os
  .route({
    method: 'GET',
    path: '/api/entity/{entityId}',
    description: 'Retrieves the Entity for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ entityId: v.string() }))
  .output(EntityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiEntityEntityId = os
  .route({
    method: 'POST',
    path: '/api/entity/{entityId}',
    description:
      'Creates an Entity. You can optionally specify an Id for the Entity. If not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(v.object({ entityId: v.string(), entity: v.optional(EntitySchema) }))
  .output(EntityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiEntityEntityId = os
  .route({
    method: 'PUT',
    path: '/api/entity/{entityId}',
    description: 'Updates the Entity with the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ entityId: v.string(), entity: v.optional(EntitySchema) }))
  .output(EntityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiEntityEntityId = os
  .route({
    method: 'DELETE',
    path: '/api/entity/{entityId}',
    description: 'Deletes the Entity for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ entityId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiEntityEntityId = os
  .route({
    method: 'PATCH',
    path: '/api/entity/{entityId}',
    description: 'Updates, via PATCH, the Entity with the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ entityId: v.string(), entity: v.optional(EntitySchema) }))
  .output(EntityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEntityEntityIdGrant = os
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
  .output(EntityGrantResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiEntityEntityIdGrant = os
  .route({
    method: 'POST',
    path: '/api/entity/{entityId}/grant',
    description:
      'Creates or updates an Entity Grant. This is when a User/Entity is granted permissions to an Entity.',
    successDescription: 'Success',
  })
  .input(v.object({ entityId: v.string(), grant: v.optional(EntityGrantSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiEntityEntityIdGrant = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiForm = os
  .route({
    method: 'GET',
    path: '/api/form',
    description: 'Retrieves all the forms.',
    successDescription: 'Success',
  })
  .output(FormResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiForm = os
  .route({
    method: 'POST',
    path: '/api/form',
    description:
      'Creates a form.  You can optionally specify an Id for the form, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(FormRequestSchema)
  .output(FormResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFormField = os
  .route({
    method: 'GET',
    path: '/api/form/field',
    description: 'Retrieves all the forms fields',
    successDescription: 'Success',
  })
  .output(FormFieldResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFormField = os
  .route({
    method: 'POST',
    path: '/api/form/field',
    description:
      'Creates a form field.  You can optionally specify an Id for the form, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(FormFieldRequestSchema)
  .output(FormFieldResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFormFieldFieldId = os
  .route({
    method: 'GET',
    path: '/api/form/field/{fieldId}',
    description: 'Retrieves the form field with the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ fieldId: v.string() }))
  .output(FormFieldResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFormFieldFieldId = os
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
  .output(FormFieldResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiFormFieldFieldId = os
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
  .output(FormFieldResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiFormFieldFieldId = os
  .route({
    method: 'DELETE',
    path: '/api/form/field/{fieldId}',
    description: 'Deletes the form field for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ fieldId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiFormFieldFieldId = os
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
  .output(FormFieldResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFormFormId = os
  .route({
    method: 'GET',
    path: '/api/form/{formId}',
    description: 'Retrieves the form with the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ formId: v.string() }))
  .output(FormResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFormFormId = os
  .route({
    method: 'POST',
    path: '/api/form/{formId}',
    description:
      'Creates a form.  You can optionally specify an Id for the form, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(v.object({ formId: v.string(), form: v.optional(FormSchema) }))
  .output(FormResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiFormFormId = os
  .route({
    method: 'PUT',
    path: '/api/form/{formId}',
    description: 'Updates the form with the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ formId: v.string(), form: v.optional(FormSchema) }))
  .output(FormResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiFormFormId = os
  .route({
    method: 'DELETE',
    path: '/api/form/{formId}',
    description: 'Deletes the form for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ formId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiFormFormId = os
  .route({
    method: 'PATCH',
    path: '/api/form/{formId}',
    description: 'Patches the form with the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ formId: v.string(), form: v.optional(FormSchema) }))
  .output(FormResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGroup = os
  .route({
    method: 'GET',
    path: '/api/group',
    description: 'Retrieves all the groups.',
    successDescription: 'Success',
  })
  .output(GroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiGroup = os
  .route({
    method: 'POST',
    path: '/api/group',
    description:
      'Creates a group. You can optionally specify an Id for the group, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(GroupRequestSchema)
  .output(GroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiGroupMember = os
  .route({
    method: 'POST',
    path: '/api/group/member',
    description: 'Creates a member in a group.',
    successDescription: 'Success',
  })
  .input(MemberRequestSchema)
  .output(MemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiGroupMember = os
  .route({
    method: 'PUT',
    path: '/api/group/member',
    description: 'Creates a member in a group.',
    successDescription: 'Success',
  })
  .input(MemberRequestSchema)
  .output(MemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiGroupMember = os
  .route({
    method: 'DELETE',
    path: '/api/group/member',
    description: 'Removes users as members of a group.',
    successDescription: 'Success',
  })
  .input(MemberDeleteRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiGroupMemberSearch = os
  .route({
    method: 'POST',
    path: '/api/group/member/search',
    description: 'Searches group members with the specified criteria and pagination.',
    successDescription: 'Success',
  })
  .input(GroupMemberSearchRequestSchema)
  .output(GroupMemberSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiGroupSearch = os
  .route({
    method: 'POST',
    path: '/api/group/search',
    description: 'Searches groups with the specified criteria and pagination.',
    successDescription: 'Success',
  })
  .input(GroupSearchRequestSchema)
  .output(GroupSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGroupGroupId = os
  .route({
    method: 'GET',
    path: '/api/group/{groupId}',
    description: 'Retrieves the group for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ groupId: v.string() }))
  .output(GroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiGroupGroupId = os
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
  .output(GroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiGroupGroupId = os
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
  .output(GroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiGroupGroupId = os
  .route({
    method: 'DELETE',
    path: '/api/group/{groupId}',
    description: 'Deletes the group for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ groupId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiGroupGroupId = os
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
  .output(GroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHealth = os
  .route({
    method: 'GET',
    path: '/api/health',
    description:
      'Retrieves the FusionAuth system health. This API will return 200 if the system is healthy, and 500 if the system is un-healthy.',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIdentityProvider = os
  .route({
    method: 'GET',
    path: '/api/identity-provider',
    description:
      'Retrieves one or more identity provider for the given type. For types such as Google, Facebook, Twitter and LinkedIn, only a single  identity provider can exist. For types such as OpenID Connect and SAMLv2 more than one identity provider can be configured so this request  may return multiple identity providers.',
    successDescription: 'Success',
  })
  .input(v.object({ type: v.optional(v.string()) }))
  .output(IdentityProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiIdentityProvider = os
  .route({
    method: 'POST',
    path: '/api/identity-provider',
    description:
      'Creates an identity provider. You can optionally specify an Id for the identity provider, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(IdentityProviderRequestSchema)
  .output(IdentityProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIdentityProviderLink = os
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
  .output(IdentityProviderLinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiIdentityProviderLink = os
  .route({
    method: 'POST',
    path: '/api/identity-provider/link',
    description: 'Link an external user from a 3rd party identity provider to a FusionAuth user.',
    successDescription: 'Success',
  })
  .input(IdentityProviderLinkRequestSchema)
  .output(IdentityProviderLinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiIdentityProviderLink = os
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
  .output(IdentityProviderLinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIdentityProviderLinkPendingPendingLinkId = os
  .route({
    method: 'GET',
    path: '/api/identity-provider/link/pending/{pendingLinkId}',
    description:
      'Retrieve a pending identity provider link. This is useful to validate a pending link and retrieve meta-data about the identity provider link.',
    successDescription: 'Success',
  })
  .input(v.object({ pendingLinkId: v.string(), userId: v.optional(v.string()) }))
  .output(IdentityProviderPendingLinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiIdentityProviderLogin = os
  .route({
    method: 'POST',
    path: '/api/identity-provider/login',
    description:
      'Handles login via third-parties including Social login, external OAuth and OpenID Connect, and other login systems.',
    successDescription: 'Success',
  })
  .input(IdentityProviderLoginRequestSchema)
  .output(LoginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIdentityProviderLookup = os
  .route({
    method: 'GET',
    path: '/api/identity-provider/lookup',
    description:
      'Retrieves the identity provider for the given domain and tenantId. A 200 response code indicates the domain is managed by a registered identity provider. A 404 indicates the domain is not managed. OR Retrieves any global identity providers for the given domain. A 200 response code indicates the domain is managed by a registered identity provider. A 404 indicates the domain is not managed.',
    successDescription: 'Success',
  })
  .input(v.object({ domain: v.optional(v.string()), tenantId: v.optional(v.string()) }))
  .output(LookupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIdentityProviderSearch = os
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
  .output(IdentityProviderSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiIdentityProviderSearch = os
  .route({
    method: 'POST',
    path: '/api/identity-provider/search',
    description: 'Searches identity providers with the specified criteria and pagination.',
    successDescription: 'Success',
  })
  .input(IdentityProviderSearchRequestSchema)
  .output(IdentityProviderSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiIdentityProviderStart = os
  .route({
    method: 'POST',
    path: '/api/identity-provider/start',
    description:
      'Begins a login request for a 3rd party login that requires user interaction such as HYPR.',
    successDescription: 'Success',
  })
  .input(IdentityProviderStartLoginRequestSchema)
  .output(IdentityProviderStartLoginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIdentityProviderTest = os
  .route({
    method: 'GET',
    path: '/api/identity-provider/test',
    description: 'Retrieves the results for an identity provider connection test.',
    successDescription: 'Success',
  })
  .input(v.object({ connectionTestId: v.optional(v.string()) }))
  .output(IdentityProviderConnectionTestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiIdentityProviderTest = os
  .route({
    method: 'POST',
    path: '/api/identity-provider/test',
    description: 'Begins an identity provider connection test.',
    successDescription: 'Success',
  })
  .input(IdentityProviderConnectionTestRequestSchema)
  .output(IdentityProviderConnectionTestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIdentityProviderIdentityProviderId = os
  .route({
    method: 'GET',
    path: '/api/identity-provider/{identityProviderId}',
    description:
      'Retrieves the identity provider for the given Id or all the identity providers if the Id is null.',
    successDescription: 'Success',
  })
  .input(v.object({ identityProviderId: v.string() }))
  .output(IdentityProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiIdentityProviderIdentityProviderId = os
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
  .output(IdentityProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiIdentityProviderIdentityProviderId = os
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
  .output(IdentityProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiIdentityProviderIdentityProviderId = os
  .route({
    method: 'DELETE',
    path: '/api/identity-provider/{identityProviderId}',
    description: 'Deletes the identity provider for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ identityProviderId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiIdentityProviderIdentityProviderId = os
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
  .output(IdentityProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiIdentityVerify = os
  .route({
    method: 'POST',
    path: '/api/identity/verify',
    description: 'Administratively verify a user identity.',
    successDescription: 'Success',
  })
  .input(VerifyRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiIdentityVerifyComplete = os
  .route({
    method: 'POST',
    path: '/api/identity/verify/complete',
    description:
      'Completes verification of an identity using verification codes from the Verify Start API.',
    successDescription: 'Success',
  })
  .input(VerifyCompleteRequestSchema)
  .output(VerifyCompleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiIdentityVerifySend = os
  .route({
    method: 'POST',
    path: '/api/identity/verify/send',
    description:
      'Send a verification code using the appropriate transport for the identity type being verified.',
    successDescription: 'Success',
  })
  .input(VerifySendRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiIdentityVerifyStart = os
  .route({
    method: 'POST',
    path: '/api/identity/verify/start',
    description:
      'Start a verification of an identity by generating a code. This code can be sent to the User using the Verify Send API Verification Code API or using a mechanism outside of FusionAuth. The verification is completed by using the Verify Complete API with this code.',
    successDescription: 'Success',
  })
  .input(VerifyStartRequestSchema)
  .output(VerifyStartResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIntegration = os
  .route({
    method: 'GET',
    path: '/api/integration',
    description: 'Retrieves the available integrations.',
    successDescription: 'Success',
  })
  .output(IntegrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiIntegration = os
  .route({
    method: 'PUT',
    path: '/api/integration',
    description: 'Updates the available integrations.',
    successDescription: 'Success',
  })
  .input(IntegrationRequestSchema)
  .output(IntegrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiIntegration = os
  .route({
    method: 'PATCH',
    path: '/api/integration',
    description: 'Updates, via PATCH, the available integrations.',
    successDescription: 'Success',
  })
  .input(IntegrationRequestSchema)
  .output(IntegrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiIpAcl = os
  .route({
    method: 'POST',
    path: '/api/ip-acl',
    description:
      'Creates an IP Access Control List. You can optionally specify an Id on this create request, if one is not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(IPAccessControlListRequestSchema)
  .output(IPAccessControlListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIpAclSearch = os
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
  .output(IPAccessControlListSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiIpAclSearch = os
  .route({
    method: 'POST',
    path: '/api/ip-acl/search',
    description: 'Searches the IP Access Control Lists with the specified criteria and pagination.',
    successDescription: 'Success',
  })
  .input(IPAccessControlListSearchRequestSchema)
  .output(IPAccessControlListSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiIpAclAccessControlListId = os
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
  .output(IPAccessControlListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiIpAclAccessControlListId = os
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
  .output(IPAccessControlListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiIpAclAccessControlListId = os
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
  .output(IPAccessControlListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIpAclIpAccessControlListId = os
  .route({
    method: 'GET',
    path: '/api/ip-acl/{ipAccessControlListId}',
    description: 'Retrieves the IP Access Control List with the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ ipAccessControlListId: v.string() }))
  .output(IPAccessControlListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiIpAclIpAccessControlListId = os
  .route({
    method: 'DELETE',
    path: '/api/ip-acl/{ipAccessControlListId}',
    description: 'Deletes the IP Access Control List for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ ipAccessControlListId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiJwtIssue = os
  .route({
    method: 'GET',
    path: '/api/jwt/issue',
    description:
      'Issue a new access token (JWT) for the requested Application after ensuring the provided JWT is valid. A valid access token is properly signed and not expired. <p> This API may be used in an SSO configuration to issue new tokens for another application after the user has obtained a valid token from authentication.',
    successDescription: 'Success',
  })
  .input(v.object({ applicationId: v.optional(v.string()), refreshToken: v.optional(v.string()) }))
  .output(IssueResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiJwtPublicKey = os
  .route({
    method: 'GET',
    path: '/api/jwt/public-key',
    description:
      'Retrieves the Public Key configured for verifying the JSON Web Tokens (JWT) issued by the Login API by the Application Id. OR Retrieves the Public Key configured for verifying JSON Web Tokens (JWT) by the key Id (kid).',
    successDescription: 'Success',
  })
  .input(v.object({ applicationId: v.optional(v.string()), kid: v.optional(v.string()) }))
  .output(PublicKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiJwtReconcile = os
  .route({
    method: 'POST',
    path: '/api/jwt/reconcile',
    description: 'Reconcile a User to FusionAuth using JWT issued from another Identity Provider.',
    successDescription: 'Success',
  })
  .input(IdentityProviderLoginRequestSchema)
  .output(LoginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiJwtRefresh = os
  .route({
    method: 'GET',
    path: '/api/jwt/refresh',
    description: 'Retrieves the refresh tokens that belong to the user with the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ userId: v.optional(v.string()) }))
  .output(RefreshTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiJwtRefresh = os
  .route({
    method: 'POST',
    path: '/api/jwt/refresh',
    description: 'Exchange a refresh token for a new JWT.',
    successDescription: 'Success',
  })
  .input(RefreshRequestSchema)
  .output(JWTRefreshResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiJwtRefresh = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiJwtRefreshTokenId = os
  .route({
    method: 'GET',
    path: '/api/jwt/refresh/{tokenId}',
    description:
      'Retrieves a single refresh token by unique Id. This is not the same thing as the string value of the refresh token. If you have that, you already have what you need.',
    successDescription: 'Success',
  })
  .input(v.object({ tokenId: v.string() }))
  .output(RefreshTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiJwtRefreshTokenId = os
  .route({
    method: 'DELETE',
    path: '/api/jwt/refresh/{tokenId}',
    description:
      'Revokes a single refresh token by the unique Id. The unique Id is not sensitive as it cannot be used to obtain another JWT.',
    successDescription: 'Success',
  })
  .input(v.object({ tokenId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiJwtValidate = os
  .route({
    method: 'GET',
    path: '/api/jwt/validate',
    description:
      'Validates the provided JWT (encoded JWT string) to ensure the token is valid. A valid access token is properly signed and not expired. <p> This API may be used to verify the JWT as well as decode the encoded JWT into human readable identity claims.',
    successDescription: 'Success',
  })
  .output(ValidateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiJwtVend = os
  .route({
    method: 'POST',
    path: '/api/jwt/vend',
    description:
      "It's a JWT vending machine!  Issue a new access token (JWT) with the provided claims in the request. This JWT is not scoped to a tenant or user, it is a free form  token that will contain what claims you provide. <p> The iat, exp and jti claims will be added by FusionAuth, all other claims must be provided by the caller.  If a TTL is not provided in the request, the TTL will be retrieved from the default Tenant or the Tenant specified on the request either  by way of the X-FusionAuth-TenantId request header, or a tenant scoped API key.",
    successDescription: 'Success',
  })
  .input(JWTVendRequestSchema)
  .output(JWTVendResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiKey = os
  .route({
    method: 'GET',
    path: '/api/key',
    description: 'Retrieves all the keys.',
    successDescription: 'Success',
  })
  .output(KeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiKeyGenerate = os
  .route({
    method: 'POST',
    path: '/api/key/generate',
    description: 'Generate a new RSA or EC key pair or an HMAC secret.',
    successDescription: 'Success',
  })
  .input(KeyRequestSchema)
  .output(KeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiKeyGenerateKeyId = os
  .route({
    method: 'POST',
    path: '/api/key/generate/{keyId}',
    description: 'Generate a new RSA or EC key pair or an HMAC secret.',
    successDescription: 'Success',
  })
  .input(v.object({ keyId: v.string(), key: v.optional(KeySchema) }))
  .output(KeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiKeyImport = os
  .route({
    method: 'POST',
    path: '/api/key/import',
    description: 'Import an existing RSA or EC key pair or an HMAC secret.',
    successDescription: 'Success',
  })
  .input(KeyRequestSchema)
  .output(KeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiKeyImportKeyId = os
  .route({
    method: 'POST',
    path: '/api/key/import/{keyId}',
    description: 'Import an existing RSA or EC key pair or an HMAC secret.',
    successDescription: 'Success',
  })
  .input(v.object({ keyId: v.string(), key: v.optional(KeySchema) }))
  .output(KeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiKeySearch = os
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
  .output(KeySearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiKeySearch = os
  .route({
    method: 'POST',
    path: '/api/key/search',
    description: 'Searches keys with the specified criteria and pagination.',
    successDescription: 'Success',
  })
  .input(KeySearchRequestSchema)
  .output(KeySearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiKeyKeyId = os
  .route({
    method: 'GET',
    path: '/api/key/{keyId}',
    description: 'Retrieves the key for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ keyId: v.string() }))
  .output(KeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiKeyKeyId = os
  .route({
    method: 'PUT',
    path: '/api/key/{keyId}',
    description: 'Updates the key with the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ keyId: v.string(), key: v.optional(KeySchema) }))
  .output(KeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiKeyKeyId = os
  .route({
    method: 'DELETE',
    path: '/api/key/{keyId}',
    description: 'Deletes the key for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ keyId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLambda = os
  .route({
    method: 'GET',
    path: '/api/lambda',
    description: 'Retrieves all the lambdas for the provided type.',
    successDescription: 'Success',
  })
  .input(v.object({ type: v.optional(v.string()) }))
  .output(LambdaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLambda = os
  .route({
    method: 'POST',
    path: '/api/lambda',
    description:
      'Creates a Lambda. You can optionally specify an Id for the lambda, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(LambdaRequestSchema)
  .output(LambdaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLambdaSearch = os
  .route({
    method: 'POST',
    path: '/api/lambda/search',
    description: 'Searches lambdas with the specified criteria and pagination.',
    successDescription: 'Success',
  })
  .input(LambdaSearchRequestSchema)
  .output(LambdaSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLambdaLambdaId = os
  .route({
    method: 'GET',
    path: '/api/lambda/{lambdaId}',
    description: 'Retrieves the lambda for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ lambdaId: v.string() }))
  .output(LambdaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLambdaLambdaId = os
  .route({
    method: 'POST',
    path: '/api/lambda/{lambdaId}',
    description:
      'Creates a Lambda. You can optionally specify an Id for the lambda, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(v.object({ lambdaId: v.string(), lambda: v.optional(LambdaSchema) }))
  .output(LambdaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiLambdaLambdaId = os
  .route({
    method: 'PUT',
    path: '/api/lambda/{lambdaId}',
    description: 'Updates the lambda with the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ lambdaId: v.string(), lambda: v.optional(LambdaSchema) }))
  .output(LambdaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiLambdaLambdaId = os
  .route({
    method: 'DELETE',
    path: '/api/lambda/{lambdaId}',
    description: 'Deletes the lambda for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ lambdaId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiLambdaLambdaId = os
  .route({
    method: 'PATCH',
    path: '/api/lambda/{lambdaId}',
    description: 'Updates, via PATCH, the lambda with the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ lambdaId: v.string(), lambda: v.optional(LambdaSchema) }))
  .output(LambdaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogin = os
  .route({
    method: 'POST',
    path: '/api/login',
    description:
      'Authenticates a user to FusionAuth.   This API optionally requires an API key. See <code>Application.loginConfiguration.requireAuthentication</code>.',
    successDescription: 'Success',
  })
  .input(LoginRequestSchema)
  .output(LoginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiLogin = os
  .route({
    method: 'PUT',
    path: '/api/login',
    description:
      "Sends a ping to FusionAuth indicating that the user was automatically logged into an application. When using FusionAuth's SSO or your own, you should call this if the user is already logged in centrally, but accesses an application where they no longer have a session. This helps correctly track login counts, times and helps with reporting.",
    successDescription: 'Success',
  })
  .input(LoginPingRequestSchema)
  .output(LoginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiLoginUserIdApplicationId = os
  .route({
    method: 'PUT',
    path: '/api/login/{userId}/{applicationId}',
    description:
      "Sends a ping to FusionAuth indicating that the user was automatically logged into an application. When using FusionAuth's SSO or your own, you should call this if the user is already logged in centrally, but accesses an application where they no longer have a session. This helps correctly track login counts, times and helps with reporting.",
    successDescription: 'Success',
  })
  .input(
    v.object({ userId: v.string(), applicationId: v.string(), ipAddress: v.optional(v.string()) }),
  )
  .output(LoginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogout = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMessageTemplate = os
  .route({
    method: 'GET',
    path: '/api/message/template',
    description:
      "Retrieves the message template for the given Id. If you don't specify the Id, this will return all the message templates.",
    successDescription: 'Success',
  })
  .output(MessageTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiMessageTemplate = os
  .route({
    method: 'POST',
    path: '/api/message/template',
    description:
      'Creates an message template. You can optionally specify an Id for the template, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(MessageTemplateRequestSchema)
  .output(MessageTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiMessageTemplatePreview = os
  .route({
    method: 'POST',
    path: '/api/message/template/preview',
    description:
      'Creates a preview of the message template provided in the request, normalized to a given locale.',
    successDescription: 'Success',
  })
  .input(PreviewMessageTemplateRequestSchema)
  .output(PreviewMessageTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMessageTemplateMessageTemplateId = os
  .route({
    method: 'GET',
    path: '/api/message/template/{messageTemplateId}',
    description:
      "Retrieves the message template for the given Id. If you don't specify the Id, this will return all the message templates.",
    successDescription: 'Success',
  })
  .input(v.object({ messageTemplateId: v.string() }))
  .output(MessageTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiMessageTemplateMessageTemplateId = os
  .route({
    method: 'POST',
    path: '/api/message/template/{messageTemplateId}',
    description:
      'Creates an message template. You can optionally specify an Id for the template, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(
    v.object({ messageTemplateId: v.string(), messageTemplate: v.optional(MessageTemplateSchema) }),
  )
  .output(MessageTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiMessageTemplateMessageTemplateId = os
  .route({
    method: 'PUT',
    path: '/api/message/template/{messageTemplateId}',
    description: 'Updates the message template with the given Id.',
    successDescription: 'Success',
  })
  .input(
    v.object({ messageTemplateId: v.string(), messageTemplate: v.optional(MessageTemplateSchema) }),
  )
  .output(MessageTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiMessageTemplateMessageTemplateId = os
  .route({
    method: 'DELETE',
    path: '/api/message/template/{messageTemplateId}',
    description: 'Deletes the message template for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ messageTemplateId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiMessageTemplateMessageTemplateId = os
  .route({
    method: 'PATCH',
    path: '/api/message/template/{messageTemplateId}',
    description: 'Updates, via PATCH, the message template with the given Id.',
    successDescription: 'Success',
  })
  .input(
    v.object({ messageTemplateId: v.string(), messageTemplate: v.optional(MessageTemplateSchema) }),
  )
  .output(MessageTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMessenger = os
  .route({
    method: 'GET',
    path: '/api/messenger',
    description: 'Retrieves all the messengers.',
    successDescription: 'Success',
  })
  .output(MessengerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiMessenger = os
  .route({
    method: 'POST',
    path: '/api/messenger',
    description:
      'Creates a messenger.  You can optionally specify an Id for the messenger, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(MessengerRequestSchema)
  .output(MessengerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMessengerMessengerId = os
  .route({
    method: 'GET',
    path: '/api/messenger/{messengerId}',
    description: 'Retrieves the messenger with the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ messengerId: v.string() }))
  .output(MessengerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiMessengerMessengerId = os
  .route({
    method: 'POST',
    path: '/api/messenger/{messengerId}',
    description:
      'Creates a messenger.  You can optionally specify an Id for the messenger, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(
    v.object({ messengerId: v.string(), messenger: v.optional(BaseMessengerConfigurationSchema) }),
  )
  .output(MessengerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiMessengerMessengerId = os
  .route({
    method: 'PUT',
    path: '/api/messenger/{messengerId}',
    description: 'Updates the messenger with the given Id.',
    successDescription: 'Success',
  })
  .input(
    v.object({ messengerId: v.string(), messenger: v.optional(BaseMessengerConfigurationSchema) }),
  )
  .output(MessengerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiMessengerMessengerId = os
  .route({
    method: 'DELETE',
    path: '/api/messenger/{messengerId}',
    description: 'Deletes the messenger for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ messengerId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiMessengerMessengerId = os
  .route({
    method: 'PATCH',
    path: '/api/messenger/{messengerId}',
    description: 'Updates, via PATCH, the messenger with the given Id.',
    successDescription: 'Success',
  })
  .input(
    v.object({ messengerId: v.string(), messenger: v.optional(BaseMessengerConfigurationSchema) }),
  )
  .output(MessengerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPasswordlessLogin = os
  .route({
    method: 'POST',
    path: '/api/passwordless/login',
    description: 'Complete a login request using a passwordless code',
    successDescription: 'Success',
  })
  .input(PasswordlessLoginRequestSchema)
  .output(LoginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPasswordlessSend = os
  .route({
    method: 'POST',
    path: '/api/passwordless/send',
    description: 'Send a passwordless authentication code in an email to complete login.',
    successDescription: 'Success',
  })
  .input(PasswordlessSendRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPasswordlessStart = os
  .route({
    method: 'POST',
    path: '/api/passwordless/start',
    description:
      'Start a passwordless login request by generating a passwordless code. This code can be sent to the User using the Send Passwordless Code API or using a mechanism outside of FusionAuth. The passwordless login is completed by using the Passwordless Login API with this code.',
    successDescription: 'Success',
  })
  .input(PasswordlessStartRequestSchema)
  .output(PasswordlessStartResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiReactor = os
  .route({
    method: 'GET',
    path: '/api/reactor',
    description: 'Retrieves the FusionAuth Reactor status.',
    successDescription: 'Success',
  })
  .output(ReactorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiReactor = os
  .route({
    method: 'POST',
    path: '/api/reactor',
    description:
      'Activates the FusionAuth Reactor using a license Id and optionally a license text (for air-gapped deployments)',
    successDescription: 'Success',
  })
  .input(ReactorRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiReactor = os
  .route({
    method: 'PUT',
    path: '/api/reactor',
    description: 'Regenerates any keys that are used by the FusionAuth Reactor.',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiReactor = os
  .route({
    method: 'DELETE',
    path: '/api/reactor',
    description: 'Deactivates the FusionAuth Reactor.',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiReactorMetrics = os
  .route({
    method: 'GET',
    path: '/api/reactor/metrics',
    description: 'Retrieves the FusionAuth Reactor metrics.',
    successDescription: 'Success',
  })
  .output(ReactorMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiReportDailyActiveUser = os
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
  .output(DailyActiveUserReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiReportLogin = os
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
  .output(LoginReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiReportMonthlyActiveUser = os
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
  .output(MonthlyActiveUserReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiReportRegistration = os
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
  .output(RegistrationReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiReportTotals = os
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
  .output(TotalsReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiStatus = os
  .route({
    method: 'GET',
    path: '/api/status',
    description:
      'Retrieves the FusionAuth system status. This request is anonymous and does not require an API key. When an API key is not provided the response will contain a single value in the JSON response indicating the current health check.',
    successDescription: 'Success',
  })
  .output(StatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSystemConfiguration = os
  .route({
    method: 'GET',
    path: '/api/system-configuration',
    description: 'Retrieves the system configuration.',
    successDescription: 'Success',
  })
  .output(SystemConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiSystemConfiguration = os
  .route({
    method: 'PUT',
    path: '/api/system-configuration',
    description: 'Updates the system configuration.',
    successDescription: 'Success',
  })
  .input(SystemConfigurationRequestSchema)
  .output(SystemConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiSystemConfiguration = os
  .route({
    method: 'PATCH',
    path: '/api/system-configuration',
    description: 'Updates, via PATCH, the system configuration.',
    successDescription: 'Success',
  })
  .input(SystemConfigurationRequestSchema)
  .output(SystemConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSystemAuditLog = os
  .route({
    method: 'POST',
    path: '/api/system/audit-log',
    description:
      'Creates an audit log with the message and user name (usually an email). Audit logs should be written anytime you make changes to the FusionAuth database. When using the FusionAuth App web interface, any changes are automatically written to the audit log. However, if you are accessing the API, you must write the audit logs yourself.',
    successDescription: 'Success',
  })
  .input(AuditLogRequestSchema)
  .output(AuditLogResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSystemAuditLogSearch = os
  .route({
    method: 'POST',
    path: '/api/system/audit-log/search',
    description: 'Searches the audit logs with the specified criteria and pagination.',
    successDescription: 'Success',
  })
  .input(AuditLogSearchRequestSchema)
  .output(AuditLogSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSystemAuditLogAuditLogId = os
  .route({
    method: 'GET',
    path: '/api/system/audit-log/{auditLogId}',
    description: 'Retrieves a single audit log for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ auditLogId: v.string() }))
  .output(AuditLogResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSystemEventLogSearch = os
  .route({
    method: 'POST',
    path: '/api/system/event-log/search',
    description: 'Searches the event logs with the specified criteria and pagination.',
    successDescription: 'Success',
  })
  .input(EventLogSearchRequestSchema)
  .output(EventLogSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSystemEventLogEventLogId = os
  .route({
    method: 'GET',
    path: '/api/system/event-log/{eventLogId}',
    description: 'Retrieves a single event log for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ eventLogId: v.string() }))
  .output(EventLogResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSystemLoginRecordSearch = os
  .route({
    method: 'POST',
    path: '/api/system/login-record/search',
    description: 'Searches the login records with the specified criteria and pagination.',
    successDescription: 'Success',
  })
  .input(LoginRecordSearchRequestSchema)
  .output(LoginRecordSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSystemReindex = os
  .route({
    method: 'GET',
    path: '/api/system/reindex',
    description:
      'Retrieve the status of a re-index process. A status code of 200 indicates the re-index is in progress, a status code of   404 indicates no re-index is in progress.',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSystemReindex = os
  .route({
    method: 'POST',
    path: '/api/system/reindex',
    description:
      'Requests Elasticsearch to delete and rebuild the index for FusionAuth users or entities. Be very careful when running this request as it will  increase the CPU and I/O load on your database until the operation completes. Generally speaking you do not ever need to run this operation unless  instructed by FusionAuth support, or if you are migrating a database another system and you are not brining along the Elasticsearch index.   You have been warned.',
    successDescription: 'Success',
  })
  .input(ReindexRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSystemVersion = os
  .route({
    method: 'GET',
    path: '/api/system/version',
    description: 'Retrieves the FusionAuth version string.',
    successDescription: 'Success',
  })
  .output(VersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSystemWebhookAttemptLogWebhookAttemptLogId = os
  .route({
    method: 'GET',
    path: '/api/system/webhook-attempt-log/{webhookAttemptLogId}',
    description: 'Retrieves a single webhook attempt log for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ webhookAttemptLogId: v.string() }))
  .output(WebhookAttemptLogResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSystemWebhookEventLogSearch = os
  .route({
    method: 'POST',
    path: '/api/system/webhook-event-log/search',
    description: 'Searches the webhook event logs with the specified criteria and pagination.',
    successDescription: 'Success',
  })
  .input(WebhookEventLogSearchRequestSchema)
  .output(WebhookEventLogSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSystemWebhookEventLogWebhookEventLogId = os
  .route({
    method: 'GET',
    path: '/api/system/webhook-event-log/{webhookEventLogId}',
    description: 'Retrieves a single webhook event log for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ webhookEventLogId: v.string() }))
  .output(WebhookEventLogResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTenant = os
  .route({
    method: 'GET',
    path: '/api/tenant',
    description: 'Retrieves all the tenants.',
    successDescription: 'Success',
  })
  .output(TenantResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTenant = os
  .route({
    method: 'POST',
    path: '/api/tenant',
    description:
      'Creates a tenant. You can optionally specify an Id for the tenant, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(TenantRequestSchema)
  .output(TenantResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTenantManager = os
  .route({
    method: 'GET',
    path: '/api/tenant-manager',
    description: 'Retrieves the Tenant Manager configuration.',
    successDescription: 'Success',
  })
  .output(TenantManagerConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTenantManager = os
  .route({
    method: 'PUT',
    path: '/api/tenant-manager',
    description: 'Updates the Tenant Manager configuration.',
    successDescription: 'Success',
  })
  .input(TenantManagerConfigurationRequestSchema)
  .output(TenantManagerConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiTenantManager = os
  .route({
    method: 'PATCH',
    path: '/api/tenant-manager',
    description: 'Updates, via PATCH, the Tenant Manager configuration.',
    successDescription: 'Success',
  })
  .input(TenantManagerConfigurationRequestSchema)
  .output(TenantManagerConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTenantManagerIdentityProviderType = os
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
  .output(TenantManagerIdentityProviderTypeConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTenantManagerIdentityProviderType = os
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
  .output(TenantManagerIdentityProviderTypeConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTenantManagerIdentityProviderType = os
  .route({
    method: 'DELETE',
    path: '/api/tenant-manager/identity-provider/{type}',
    description:
      'Deletes the tenant manager identity provider type configuration for the given identity provider type.',
    successDescription: 'Success',
  })
  .input(v.object({ type: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiTenantManagerIdentityProviderType = os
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
  .output(TenantManagerIdentityProviderTypeConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTenantPasswordValidationRules = os
  .route({
    method: 'GET',
    path: '/api/tenant/password-validation-rules',
    description:
      'Retrieves the password validation rules for a specific tenant. This method requires a tenantId to be provided  through the use of a Tenant scoped API key or an HTTP header X-FusionAuth-TenantId to specify the Tenant Id.  This API does not require an API key.',
    successDescription: 'Success',
  })
  .output(PasswordValidationRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTenantPasswordValidationRulesTenantId = os
  .route({
    method: 'GET',
    path: '/api/tenant/password-validation-rules/{tenantId}',
    description:
      'Retrieves the password validation rules for a specific tenant.  This API does not require an API key.',
    successDescription: 'Success',
  })
  .input(v.object({ tenantId: v.string() }))
  .output(PasswordValidationRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTenantSearch = os
  .route({
    method: 'POST',
    path: '/api/tenant/search',
    description: 'Searches tenants with the specified criteria and pagination.',
    successDescription: 'Success',
  })
  .input(TenantSearchRequestSchema)
  .output(TenantSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTenantTenantId = os
  .route({
    method: 'GET',
    path: '/api/tenant/{tenantId}',
    description: 'Retrieves the tenant for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ tenantId: v.string() }))
  .output(TenantResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTenantTenantId = os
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
  .output(TenantResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTenantTenantId = os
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
  .output(TenantResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTenantTenantId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiTenantTenantId = os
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
  .output(TenantResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTheme = os
  .route({
    method: 'GET',
    path: '/api/theme',
    description: 'Retrieves all the themes.',
    successDescription: 'Success',
  })
  .output(ThemeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTheme = os
  .route({
    method: 'POST',
    path: '/api/theme',
    description:
      'Creates a Theme. You can optionally specify an Id for the theme, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(ThemeRequestSchema)
  .output(ThemeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiThemeSearch = os
  .route({
    method: 'POST',
    path: '/api/theme/search',
    description: 'Searches themes with the specified criteria and pagination.',
    successDescription: 'Success',
  })
  .input(ThemeSearchRequestSchema)
  .output(ThemeSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiThemeThemeId = os
  .route({
    method: 'GET',
    path: '/api/theme/{themeId}',
    description: 'Retrieves the theme for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ themeId: v.string() }))
  .output(ThemeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiThemeThemeId = os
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
  .output(ThemeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiThemeThemeId = os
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
  .output(ThemeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiThemeThemeId = os
  .route({
    method: 'DELETE',
    path: '/api/theme/{themeId}',
    description: 'Deletes the theme for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ themeId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiThemeThemeId = os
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
  .output(ThemeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTwoFactorLogin = os
  .route({
    method: 'POST',
    path: '/api/two-factor/login',
    description: 'Complete login using a 2FA challenge',
    successDescription: 'Success',
  })
  .input(TwoFactorLoginRequestSchema)
  .output(LoginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTwoFactorSecret = os
  .route({
    method: 'GET',
    path: '/api/two-factor/secret',
    description:
      'Generate a Two Factor secret that can be used to enable Two Factor authentication for a User. The response will contain both the secret and a Base32 encoded form of the secret which can be shown to a User when using a 2 Step Authentication application such as Google Authenticator.',
    successDescription: 'Success',
  })
  .output(SecretResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTwoFactorSend = os
  .route({
    method: 'POST',
    path: '/api/two-factor/send',
    description:
      'Send a Two Factor authentication code to assist in setting up Two Factor authentication or disabling.',
    successDescription: 'Success',
  })
  .input(TwoFactorSendRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTwoFactorSendTwoFactorId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTwoFactorStart = os
  .route({
    method: 'POST',
    path: '/api/two-factor/start',
    description:
      'Start a Two-Factor login request by generating a two-factor identifier. This code can then be sent to the Two Factor Send  API (/api/two-factor/send)in order to send a one-time use code to a user. You can also use one-time use code returned  to send the code out-of-band. The Two-Factor login is completed by making a request to the Two-Factor Login  API (/api/two-factor/login). with the two-factor identifier and the one-time use code.  This API is intended to allow you to begin a Two-Factor login outside a normal login that originated from the Login API (/api/login).',
    successDescription: 'Success',
  })
  .input(TwoFactorStartRequestSchema)
  .output(TwoFactorStartResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTwoFactorStatus = os
  .route({
    method: 'POST',
    path: '/api/two-factor/status',
    description:
      "Retrieve a user's two-factor status.  This can be used to see if a user will need to complete a two-factor challenge to complete a login, and optionally identify the state of the two-factor trust across various applications. This operation provides more payload options than retrieveTwoFactorStatus.",
    successDescription: 'Success',
  })
  .input(TwoFactorStatusRequestSchema)
  .output(TwoFactorStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTwoFactorStatusTwoFactorTrustId = os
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
  .output(TwoFactorStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUser = os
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
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUser = os
  .route({
    method: 'POST',
    path: '/api/user',
    description:
      'Creates a user. You can optionally specify an Id for the user, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(UserRequestSchema)
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserAction = os
  .route({
    method: 'GET',
    path: '/api/user-action',
    description:
      'Retrieves the user action for the given Id. If you pass in null for the Id, this will return all the user actions. OR Retrieves all the user actions that are currently inactive.',
    successDescription: 'Success',
  })
  .input(v.object({ inactive: v.optional(v.string()) }))
  .output(UserActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserAction = os
  .route({
    method: 'POST',
    path: '/api/user-action',
    description:
      'Creates a user action. This action cannot be taken on a user until this call successfully returns. Anytime after that the user action can be applied to any user.',
    successDescription: 'Success',
  })
  .input(UserActionRequestSchema)
  .output(UserActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserActionReason = os
  .route({
    method: 'GET',
    path: '/api/user-action-reason',
    description:
      'Retrieves the user action reason for the given Id. If you pass in null for the Id, this will return all the user action reasons.',
    successDescription: 'Success',
  })
  .output(UserActionReasonResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserActionReason = os
  .route({
    method: 'POST',
    path: '/api/user-action-reason',
    description:
      'Creates a user reason. This user action reason cannot be used when actioning a user until this call completes successfully. Anytime after that the user action reason can be used.',
    successDescription: 'Success',
  })
  .input(UserActionReasonRequestSchema)
  .output(UserActionReasonResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserActionReasonUserActionReasonId = os
  .route({
    method: 'GET',
    path: '/api/user-action-reason/{userActionReasonId}',
    description:
      'Retrieves the user action reason for the given Id. If you pass in null for the Id, this will return all the user action reasons.',
    successDescription: 'Success',
  })
  .input(v.object({ userActionReasonId: v.string() }))
  .output(UserActionReasonResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserActionReasonUserActionReasonId = os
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
  .output(UserActionReasonResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiUserActionReasonUserActionReasonId = os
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
  .output(UserActionReasonResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUserActionReasonUserActionReasonId = os
  .route({
    method: 'DELETE',
    path: '/api/user-action-reason/{userActionReasonId}',
    description: 'Deletes the user action reason for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ userActionReasonId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiUserActionReasonUserActionReasonId = os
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
  .output(UserActionReasonResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserActionUserActionId = os
  .route({
    method: 'GET',
    path: '/api/user-action/{userActionId}',
    description:
      'Retrieves the user action for the given Id. If you pass in null for the Id, this will return all the user actions.',
    successDescription: 'Success',
  })
  .input(v.object({ userActionId: v.string() }))
  .output(UserActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserActionUserActionId = os
  .route({
    method: 'POST',
    path: '/api/user-action/{userActionId}',
    description:
      'Creates a user action. This action cannot be taken on a user until this call successfully returns. Anytime after that the user action can be applied to any user.',
    successDescription: 'Success',
  })
  .input(v.object({ userActionId: v.string(), userAction: v.optional(UserActionSchema) }))
  .output(UserActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiUserActionUserActionId = os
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
  .output(UserActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUserActionUserActionId = os
  .route({
    method: 'DELETE',
    path: '/api/user-action/{userActionId}',
    description:
      'Deletes the user action for the given Id. This permanently deletes the user action and also any history and logs of the action being applied to any users. OR Deactivates the user action with the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ userActionId: v.string(), hardDelete: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiUserActionUserActionId = os
  .route({
    method: 'PATCH',
    path: '/api/user-action/{userActionId}',
    description: 'Updates, via PATCH, the user action with the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ userActionId: v.string(), userAction: v.optional(UserActionSchema) }))
  .output(UserActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserAction = os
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
  .output(ActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserAction = os
  .route({
    method: 'POST',
    path: '/api/user/action',
    description:
      'Takes an action on a user. The user being actioned is called the "actionee" and the user taking the action is called the "actioner". Both user ids are required in the request object.',
    successDescription: 'Success',
  })
  .input(ActionRequestSchema)
  .output(ActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserActionActionId = os
  .route({
    method: 'GET',
    path: '/api/user/action/{actionId}',
    description:
      'Retrieves a single action log (the log of a user action that was taken on a user previously) for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ actionId: v.string() }))
  .output(ActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiUserActionActionId = os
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
  .output(ActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUserActionActionId = os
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
  .output(ActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUserBulk = os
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
  .output(UserDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserChangePassword = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserChangePassword = os
  .route({
    method: 'POST',
    path: '/api/user/change-password',
    description:
      "Changes a user's password using their access token (JWT) instead of the changePasswordId A common use case for this method will be if you want to allow the user to change their own password.  Remember to send refreshToken in the request body if you want to get a new refresh token when login using the returned oneTimePassword. OR Changes a user's password using their identity (loginId and password). Using a loginId instead of the changePasswordId bypasses the email verification and allows a password to be changed directly without first calling the #forgotPassword method.",
    successDescription: 'Success',
  })
  .input(ChangePasswordRequestSchema)
  .output(ChangePasswordResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserChangePasswordChangePasswordId = os
  .route({
    method: 'GET',
    path: '/api/user/change-password/{changePasswordId}',
    description:
      'Check to see if the user must obtain a Trust Token Id in order to complete a change password request. When a user has enabled Two-Factor authentication, before you are allowed to use the Change Password API to change your password, you must obtain a Trust Token by completing a Two-Factor Step-Up authentication.  An HTTP status code of 400 with a general error code of [TrustTokenRequired] indicates that a Trust Token is required to make a POST request to this API. OR Check to see if the user must obtain a Trust Token Id in order to complete a change password request. When a user has enabled Two-Factor authentication, before you are allowed to use the Change Password API to change your password, you must obtain a Trust Token by completing a Two-Factor Step-Up authentication.  An HTTP status code of 400 with a general error code of [TrustTokenRequired] indicates that a Trust Token is required to make a POST request to this API.',
    successDescription: 'Success',
  })
  .input(v.object({ changePasswordId: v.string(), ipAddress: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserChangePasswordChangePasswordId = os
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
  .output(ChangePasswordResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserComment = os
  .route({
    method: 'POST',
    path: '/api/user/comment',
    description: "Adds a comment to the user's account.",
    successDescription: 'Success',
  })
  .input(UserCommentRequestSchema)
  .output(UserCommentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserCommentSearch = os
  .route({
    method: 'POST',
    path: '/api/user/comment/search',
    description: 'Searches user comments with the specified criteria and pagination.',
    successDescription: 'Success',
  })
  .input(UserCommentSearchRequestSchema)
  .output(UserCommentSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserCommentUserId = os
  .route({
    method: 'GET',
    path: '/api/user/comment/{userId}',
    description: 'Retrieves all the comments for the user with the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ userId: v.string() }))
  .output(UserCommentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserConsent = os
  .route({
    method: 'GET',
    path: '/api/user/consent',
    description: 'Retrieves all the consents for a User.',
    successDescription: 'Success',
  })
  .input(v.object({ userId: v.optional(v.string()) }))
  .output(UserConsentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserConsent = os
  .route({
    method: 'POST',
    path: '/api/user/consent',
    description: 'Creates a single User consent.',
    successDescription: 'Success',
  })
  .input(UserConsentRequestSchema)
  .output(UserConsentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserConsentUserConsentId = os
  .route({
    method: 'GET',
    path: '/api/user/consent/{userConsentId}',
    description: 'Retrieve a single User consent by Id.',
    successDescription: 'Success',
  })
  .input(v.object({ userConsentId: v.string() }))
  .output(UserConsentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserConsentUserConsentId = os
  .route({
    method: 'POST',
    path: '/api/user/consent/{userConsentId}',
    description: 'Creates a single User consent.',
    successDescription: 'Success',
  })
  .input(v.object({ userConsentId: v.string(), userConsent: v.optional(UserConsentSchema) }))
  .output(UserConsentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiUserConsentUserConsentId = os
  .route({
    method: 'PUT',
    path: '/api/user/consent/{userConsentId}',
    description: 'Updates a single User consent by Id.',
    successDescription: 'Success',
  })
  .input(v.object({ userConsentId: v.string(), userConsent: v.optional(UserConsentSchema) }))
  .output(UserConsentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUserConsentUserConsentId = os
  .route({
    method: 'DELETE',
    path: '/api/user/consent/{userConsentId}',
    description: 'Revokes a single User consent by Id.',
    successDescription: 'Success',
  })
  .input(v.object({ userConsentId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiUserConsentUserConsentId = os
  .route({
    method: 'PATCH',
    path: '/api/user/consent/{userConsentId}',
    description: 'Updates, via PATCH, a single User consent by Id.',
    successDescription: 'Success',
  })
  .input(v.object({ userConsentId: v.string(), userConsent: v.optional(UserConsentSchema) }))
  .output(UserConsentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserFamily = os
  .route({
    method: 'GET',
    path: '/api/user/family',
    description: 'Retrieves all the families that a user belongs to.',
    successDescription: 'Success',
  })
  .input(v.object({ userId: v.optional(v.string()) }))
  .output(FamilyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserFamily = os
  .route({
    method: 'POST',
    path: '/api/user/family',
    description:
      'Creates a family with the user Id in the request as the owner and sole member of the family. You can optionally specify an Id for the family, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(FamilyRequestSchema)
  .output(FamilyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserFamilyPending = os
  .route({
    method: 'GET',
    path: '/api/user/family/pending',
    description: 'Retrieves all the children for the given parent email address.',
    successDescription: 'Success',
  })
  .input(v.object({ parentEmail: v.optional(v.string()) }))
  .output(PendingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserFamilyRequest = os
  .route({
    method: 'POST',
    path: '/api/user/family/request',
    description:
      'Sends out an email to a parent that they need to register and create a family or need to log in and add a child to their existing family.',
    successDescription: 'Success',
  })
  .input(FamilyEmailRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserFamilyFamilyId = os
  .route({
    method: 'GET',
    path: '/api/user/family/{familyId}',
    description: 'Retrieves all the members of a family by the unique Family Id.',
    successDescription: 'Success',
  })
  .input(v.object({ familyId: v.string() }))
  .output(FamilyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserFamilyFamilyId = os
  .route({
    method: 'POST',
    path: '/api/user/family/{familyId}',
    description:
      'Creates a family with the user Id in the request as the owner and sole member of the family. You can optionally specify an Id for the family, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(v.object({ familyId: v.string(), familyMember: v.optional(FamilyMemberSchema) }))
  .output(FamilyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiUserFamilyFamilyId = os
  .route({
    method: 'PUT',
    path: '/api/user/family/{familyId}',
    description:
      'Updates a family with a given Id. OR Adds a user to an existing family. The family Id must be specified.',
    successDescription: 'Success',
  })
  .input(v.object({ familyId: v.string(), familyMember: v.optional(FamilyMemberSchema) }))
  .output(FamilyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUserFamilyFamilyIdUserId = os
  .route({
    method: 'DELETE',
    path: '/api/user/family/{familyId}/{userId}',
    description: 'Removes a user from the family with the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ familyId: v.string(), userId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserForgotPassword = os
  .route({
    method: 'POST',
    path: '/api/user/forgot-password',
    description:
      'Begins the forgot password sequence, which kicks off an email to the user so that they can reset their password.',
    successDescription: 'Success',
  })
  .input(ForgotPasswordRequestSchema)
  .output(ForgotPasswordResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserImport = os
  .route({
    method: 'POST',
    path: '/api/user/import',
    description:
      'Bulk imports users. This request performs minimal validation and runs batch inserts of users with the expectation that each user does not yet exist and each registration corresponds to an existing FusionAuth Application. This is done to increases the insert performance.  Therefore, if you encounter an error due to a database key violation, the response will likely offer a generic explanation. If you encounter an error, you may optionally enable additional validation to receive a JSON response body with specific validation errors. This will slow the request down but will allow you to identify the cause of the failure. See the validateDbConstraints request parameter.',
    successDescription: 'Success',
  })
  .input(ImportRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserRecentLogin = os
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
  .output(RecentLoginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserRefreshTokenImport = os
  .route({
    method: 'POST',
    path: '/api/user/refresh-token/import',
    description:
      'Bulk imports refresh tokens. This request performs minimal validation and runs batch inserts of refresh tokens with the expectation that each token represents a user that already exists and is registered for the corresponding FusionAuth Application. This is done to increases the insert performance.  Therefore, if you encounter an error due to a database key violation, the response will likely offer a generic explanation. If you encounter an error, you may optionally enable additional validation to receive a JSON response body with specific validation errors. This will slow the request down but will allow you to identify the cause of the failure. See the validateDbConstraints request parameter.',
    successDescription: 'Success',
  })
  .input(RefreshTokenImportRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserRegistration = os
  .route({
    method: 'POST',
    path: '/api/user/registration',
    description:
      'Registers a user for an application. If you provide the User and the UserRegistration object on this request, it will create the user as well as register them for the application. This is called a Full Registration. However, if you only provide the UserRegistration object, then the user must already exist and they will be registered for the application. The user Id can also be provided and it will either be used to look up an existing user or it will be used for the newly created User.',
    successDescription: 'Success',
  })
  .input(RegistrationRequestSchema)
  .output(RegistrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserRegistrationUserId = os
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
  .output(RegistrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiUserRegistrationUserId = os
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
  .output(RegistrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiUserRegistrationUserId = os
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
  .output(RegistrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserRegistrationUserIdApplicationId = os
  .route({
    method: 'GET',
    path: '/api/user/registration/{userId}/{applicationId}',
    description:
      'Retrieves the user registration for the user with the given Id and the given application Id.',
    successDescription: 'Success',
  })
  .input(v.object({ userId: v.string(), applicationId: v.string() }))
  .output(RegistrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUserRegistrationUserIdApplicationId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserSearch = os
  .route({
    method: 'GET',
    path: '/api/user/search',
    description: 'Retrieves the users for the given Ids. If any Id is invalid, it is ignored.',
    successDescription: 'Success',
  })
  .input(v.object({ ids: v.optional(v.string()) }))
  .output(SearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserSearch = os
  .route({
    method: 'POST',
    path: '/api/user/search',
    description: 'Retrieves the users for the given search criteria and pagination.',
    successDescription: 'Success',
  })
  .input(SearchRequestSchema)
  .output(SearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiUserSearch = os
  .route({
    method: 'PUT',
    path: '/api/user/search',
    description:
      'Request a refresh of the User search index. This API is not generally necessary and the search index will become consistent in a reasonable amount of time. There may be scenarios where you may wish to manually request an index refresh. One example may be  if you are using the Search API or Delete Tenant API immediately following a User Create etc, you may wish to request a refresh to  ensure the index immediately current before making a query request to the search index.',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserTwoFactorRecoveryCodeUserId = os
  .route({
    method: 'GET',
    path: '/api/user/two-factor/recovery-code/{userId}',
    description: 'Retrieve two-factor recovery codes for a user.',
    successDescription: 'Success',
  })
  .input(v.object({ userId: v.string() }))
  .output(TwoFactorRecoveryCodeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserTwoFactorRecoveryCodeUserId = os
  .route({
    method: 'POST',
    path: '/api/user/two-factor/recovery-code/{userId}',
    description:
      'Generate two-factor recovery codes for a user. Generating two-factor recovery codes will invalidate any existing recovery codes.',
    successDescription: 'Success',
  })
  .input(v.object({ userId: v.string() }))
  .output(TwoFactorRecoveryCodeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserTwoFactorUserId = os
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
  .output(TwoFactorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiUserTwoFactorUserId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUserTwoFactorUserId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserVerifyEmail = os
  .route({
    method: 'POST',
    path: '/api/user/verify-email',
    description:
      "Administratively verify a user's email address. Use this method to bypass email verification for the user.  The request body will contain the userId to be verified. An API key is required when sending the userId in the request body. OR Confirms a user's email address.   The request body will contain the verificationId. You may also be required to send a one-time use code based upon your configuration. When  the tenant is configured to gate a user until their email address is verified, this procedures requires two values instead of one.  The verificationId is a high entropy value and the one-time use code is a low entropy value that is easily entered in a user interactive form. The  two values together are able to confirm a user's email address and mark the user's email address as verified.",
    successDescription: 'Success',
  })
  .input(VerifyEmailRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiUserVerifyEmail = os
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
  .output(VerifyEmailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserVerifyRegistration = os
  .route({
    method: 'POST',
    path: '/api/user/verify-registration',
    description:
      "Confirms a user's registration.   The request body will contain the verificationId. You may also be required to send a one-time use code based upon your configuration. When  the application is configured to gate a user until their registration is verified, this procedures requires two values instead of one.  The verificationId is a high entropy value and the one-time use code is a low entropy value that is easily entered in a user interactive form. The  two values together are able to confirm a user's registration and mark the user's registration as verified.",
    successDescription: 'Success',
  })
  .input(VerifyRegistrationRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiUserVerifyRegistration = os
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
  .output(VerifyRegistrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserUserId = os
  .route({
    method: 'GET',
    path: '/api/user/{userId}',
    description: 'Retrieves the user for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ userId: v.string() }))
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserUserId = os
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
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiUserUserId = os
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
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUserUserId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiUserUserId = os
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
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiWebauthn = os
  .route({
    method: 'GET',
    path: '/api/webauthn',
    description: 'Retrieves all WebAuthn credentials for the given user.',
    successDescription: 'Success',
  })
  .input(v.object({ userId: v.optional(v.string()) }))
  .output(WebAuthnCredentialResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiWebauthn = os
  .route({
    method: 'DELETE',
    path: '/api/webauthn',
    description: 'Deletes all of the WebAuthn credentials for the given User Id.',
    successDescription: 'Success',
  })
  .input(v.object({ userId: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiWebauthnAssert = os
  .route({
    method: 'POST',
    path: '/api/webauthn/assert',
    description:
      'Complete a WebAuthn authentication ceremony by validating the signature against the previously generated challenge without logging the user in',
    successDescription: 'Success',
  })
  .input(WebAuthnLoginRequestSchema)
  .output(WebAuthnAssertResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiWebauthnImport = os
  .route({
    method: 'POST',
    path: '/api/webauthn/import',
    description: 'Import a WebAuthn credential',
    successDescription: 'Success',
  })
  .input(WebAuthnCredentialImportRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiWebauthnLogin = os
  .route({
    method: 'POST',
    path: '/api/webauthn/login',
    description:
      'Complete a WebAuthn authentication ceremony by validating the signature against the previously generated challenge and then login the user in',
    successDescription: 'Success',
  })
  .input(WebAuthnLoginRequestSchema)
  .output(LoginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiWebauthnRegisterComplete = os
  .route({
    method: 'POST',
    path: '/api/webauthn/register/complete',
    description:
      'Complete a WebAuthn registration ceremony by validating the client request and saving the new credential',
    successDescription: 'Success',
  })
  .input(WebAuthnRegisterCompleteRequestSchema)
  .output(WebAuthnRegisterCompleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiWebauthnRegisterStart = os
  .route({
    method: 'POST',
    path: '/api/webauthn/register/start',
    description:
      'Start a WebAuthn registration ceremony by generating a new challenge for the user',
    successDescription: 'Success',
  })
  .input(WebAuthnRegisterStartRequestSchema)
  .output(WebAuthnRegisterStartResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiWebauthnStart = os
  .route({
    method: 'POST',
    path: '/api/webauthn/start',
    description:
      'Start a WebAuthn authentication ceremony by generating a new challenge for the user',
    successDescription: 'Success',
  })
  .input(WebAuthnStartRequestSchema)
  .output(WebAuthnStartResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiWebauthnId = os
  .route({
    method: 'GET',
    path: '/api/webauthn/{id}',
    description: 'Retrieves the WebAuthn credential for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(WebAuthnCredentialResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiWebauthnId = os
  .route({
    method: 'DELETE',
    path: '/api/webauthn/{id}',
    description: 'Deletes the WebAuthn credential for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiWebhook = os
  .route({
    method: 'GET',
    path: '/api/webhook',
    description:
      'Retrieves the webhook for the given Id. If you pass in null for the Id, this will return all the webhooks.',
    successDescription: 'Success',
  })
  .output(WebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiWebhook = os
  .route({
    method: 'POST',
    path: '/api/webhook',
    description:
      'Creates a webhook. You can optionally specify an Id for the webhook, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(WebhookRequestSchema)
  .output(WebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiWebhookSearch = os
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
  .output(WebhookSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiWebhookSearch = os
  .route({
    method: 'POST',
    path: '/api/webhook/search',
    description: 'Searches webhooks with the specified criteria and pagination.',
    successDescription: 'Success',
  })
  .input(WebhookSearchRequestSchema)
  .output(WebhookSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiWebhookWebhookId = os
  .route({
    method: 'GET',
    path: '/api/webhook/{webhookId}',
    description:
      'Retrieves the webhook for the given Id. If you pass in null for the Id, this will return all the webhooks.',
    successDescription: 'Success',
  })
  .input(v.object({ webhookId: v.string() }))
  .output(WebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiWebhookWebhookId = os
  .route({
    method: 'POST',
    path: '/api/webhook/{webhookId}',
    description:
      'Creates a webhook. You can optionally specify an Id for the webhook, if not provided one will be generated.',
    successDescription: 'Success',
  })
  .input(v.object({ webhookId: v.string(), webhook: v.optional(WebhookSchema) }))
  .output(WebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiWebhookWebhookId = os
  .route({
    method: 'PUT',
    path: '/api/webhook/{webhookId}',
    description: 'Updates the webhook with the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ webhookId: v.string(), webhook: v.optional(WebhookSchema) }))
  .output(WebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiWebhookWebhookId = os
  .route({
    method: 'DELETE',
    path: '/api/webhook/{webhookId}',
    description: 'Deletes the webhook for the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ webhookId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiWebhookWebhookId = os
  .route({
    method: 'PATCH',
    path: '/api/webhook/{webhookId}',
    description: 'Patches the webhook with the given Id.',
    successDescription: 'Success',
  })
  .input(v.object({ webhookId: v.string(), webhook: v.optional(WebhookSchema) }))
  .output(WebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

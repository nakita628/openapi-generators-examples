import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AccountLockdownStageRequestSchema,
  AccountLockdownStageSchema,
  ActivityBasisEnumSchema,
  AgentAuthenticationResponseSchema,
  AgentConfigSchema,
  AgentConnectorRequestSchema,
  AgentConnectorSchema,
  AgentCreateRequestSchema,
  AgentCreatedSchema,
  AgentGrantRequestCreateRequestSchema,
  AgentGrantRequestCreatedSchema,
  AgentPSSODeviceRegistrationRequestSchema,
  AgentPSSODeviceRegistrationResponseSchema,
  AgentPSSODeviceStateSchema,
  AgentPSSOUserRegistrationRequestSchema,
  AgentSchema,
  AgentTokenResponseSchema,
  AppEnumSchema,
  AppSchema,
  AppleIndependentSecureEnclaveRequestSchema,
  AppleIndependentSecureEnclaveSchema,
  ApplicationEntitlementRequestSchema,
  ApplicationEntitlementSchema,
  ApplicationRequestSchema,
  ApplicationSchema,
  AuthTypeEnumSchema,
  AuthenticatedSessionSchema,
  AuthenticationEnumSchema,
  AuthenticatorAttachmentEnumSchema,
  AuthenticatorDuoStageDeviceImportResponseSchema,
  AuthenticatorDuoStageRequestSchema,
  AuthenticatorDuoStageSchema,
  AuthenticatorEmailStageRequestSchema,
  AuthenticatorEmailStageSchema,
  AuthenticatorEndpointGDTCStageRequestSchema,
  AuthenticatorEndpointGDTCStageSchema,
  AuthenticatorSMSStageRequestSchema,
  AuthenticatorSMSStageSchema,
  AuthenticatorStaticStageRequestSchema,
  AuthenticatorStaticStageSchema,
  AuthenticatorTOTPStageRequestSchema,
  AuthenticatorTOTPStageSchema,
  AuthenticatorValidateStageRequestSchema,
  AuthenticatorValidateStageSchema,
  AuthenticatorWebAuthnStageRequestSchema,
  AuthenticatorWebAuthnStageSchema,
  AuthorizationCodeAuthMethodEnumSchema,
  BackendsEnumSchema,
  BindingTypeEnumSchema,
  BlueprintFileSchema,
  BlueprintImportResultSchema,
  BlueprintInstanceRequestSchema,
  BlueprintInstanceSchema,
  BrandRequestSchema,
  BrandSchema,
  BulkDeleteSessionResponseSchema,
  CacheSchema,
  CaptchaStageRequestSchema,
  CaptchaStageSchema,
  CertAttributeEnumSchema,
  CertificateDataSchema,
  CertificateGenerationRequestSchema,
  CertificateKeyPairRequestSchema,
  CertificateKeyPairSchema,
  ChallengeTypesSchema,
  ClientTypeEnumSchema,
  CompatibilityModeEnumSchema,
  ConfigSchema,
  ConnectionTokenSchema,
  ConnectorSchema,
  ConsentModeEnumSchema,
  ConsentStageRequestSchema,
  ConsentStageSchema,
  ContentTypeEnumSchema,
  CountryCodeEnumSchema,
  CurrentBrandSchema,
  CustomPermissionRequestSchema,
  CustomPermissionSchema,
  DataExportSchema,
  DeliveryMethodEnumSchema,
  DeniedActionEnumSchema,
  DenyStageRequestSchema,
  DenyStageSchema,
  DetailedCountrySchema,
  DeviceAccessGroupRequestSchema,
  DeviceAccessGroupSchema,
  DeviceClassesEnumSchema,
  DeviceFactsOSFamilySchema,
  DeviceFactsRequestSchema,
  DeviceSchema,
  DeviceSummarySchema,
  DeviceUserBindingRequestSchema,
  DeviceUserBindingSchema,
  DigestAlgorithmEnumSchema,
  DigitsEnumSchema,
  DockerServiceConnectionRequestSchema,
  DockerServiceConnectionSchema,
  DummyPolicyRequestSchema,
  DummyPolicySchema,
  DummyStageRequestSchema,
  DummyStageSchema,
  DuoDeviceEnrollmentStatusSchema,
  DuoDeviceRequestSchema,
  DuoDeviceSchema,
  EmailDeviceRequestSchema,
  EmailDeviceSchema,
  EmailStageRequestSchema,
  EmailStageSchema,
  EncryptionAlgorithmEnumSchema,
  EndpointDeviceDetailsSchema,
  EndpointDeviceRequestSchema,
  EndpointDeviceSchema,
  EndpointSchema,
  EndpointStageRequestSchema,
  EndpointStageSchema,
  EnrollRequestSchema,
  EnrollmentTokenRequestSchema,
  EnrollmentTokenSchema,
  EventActionsSchema,
  EventMatcherPolicyRequestSchema,
  EventMatcherPolicySchema,
  EventRequestSchema,
  EventSchema,
  EventStatsSchema,
  EventTopPerUserSchema,
  EventVolumeSchema,
  ExpiringBaseGrantModelSchema,
  ExpressionPolicyRequestSchema,
  ExpressionPolicySchema,
  FileListSchema,
  FleetConnectorRequestSchema,
  FleetConnectorSchema,
  FlowDesignationEnumSchema,
  FlowDiagramSchema,
  FlowInspectionSchema,
  FlowLayoutEnumSchema,
  FlowRequestSchema,
  FlowSchema,
  FlowStageBindingRequestSchema,
  FlowStageBindingSchema,
  ForceBindingEnumSchema,
  FormatEnumSchema,
  GeoIPPolicyRequestSchema,
  GeoIPPolicySchema,
  GeoipBindingEnumSchema,
  GlobalTaskStatusSchema,
  GoogleChromeConnectorRequestSchema,
  GoogleChromeConnectorSchema,
  GoogleEndpointDeviceRequestSchema,
  GoogleEndpointDeviceSchema,
  GoogleWorkspaceProviderGroupRequestSchema,
  GoogleWorkspaceProviderGroupSchema,
  GoogleWorkspaceProviderMappingRequestSchema,
  GoogleWorkspaceProviderMappingSchema,
  GoogleWorkspaceProviderRequestSchema,
  GoogleWorkspaceProviderSchema,
  GoogleWorkspaceProviderUserRequestSchema,
  GoogleWorkspaceProviderUserSchema,
  GrantRequestCreateRequestSchema,
  GrantRequestSchema,
  GrantTypeEnumSchema,
  GroupKerberosSourceConnectionRequestSchema,
  GroupKerberosSourceConnectionSchema,
  GroupLDAPSourceConnectionRequestSchema,
  GroupLDAPSourceConnectionSchema,
  GroupMatchingModeEnumSchema,
  GroupOAuthSourceConnectionRequestSchema,
  GroupOAuthSourceConnectionSchema,
  GroupPlexSourceConnectionRequestSchema,
  GroupPlexSourceConnectionSchema,
  GroupRequestSchema,
  GroupSAMLSourceConnectionRequestSchema,
  GroupSAMLSourceConnectionSchema,
  GroupSchema,
  GroupSourceConnectionSchema,
  GroupTelegramSourceConnectionRequestSchema,
  GroupTelegramSourceConnectionSchema,
  IdentificationStageRequestSchema,
  IdentificationStageSchema,
  InitialPermissionsRequestSchema,
  InitialPermissionsSchema,
  InstallIDSchema,
  IntentEnumSchema,
  InvalidResponseActionEnumSchema,
  InvitationRequestSchema,
  InvitationSchema,
  InvitationStageRequestSchema,
  InvitationStageSchema,
  IssuerModeEnumSchema,
  KadminTypeEnumSchema,
  KerberosSourcePropertyMappingRequestSchema,
  KerberosSourcePropertyMappingSchema,
  KerberosSourceRequestSchema,
  KerberosSourceSchema,
  KeyTypeEnumSchema,
  KubernetesServiceConnectionRequestSchema,
  KubernetesServiceConnectionSchema,
  LDAPAPIAccessModeSchema,
  LDAPCheckAccessSchema,
  LDAPDebugSchema,
  LDAPProviderRequestSchema,
  LDAPProviderSchema,
  LDAPSourcePropertyMappingRequestSchema,
  LDAPSourcePropertyMappingSchema,
  LDAPSourceRequestSchema,
  LDAPSourceSchema,
  LangEnumSchema,
  LicenseRequestSchema,
  LicenseSchema,
  LicenseSummarySchema,
  LicenseUserCountsSchema,
  LifecycleIterationRequestSchema,
  LifecycleIterationSchema,
  LifecycleRuleRequestSchema,
  LifecycleRuleSchema,
  LinkSchema,
  MDMConfigResponseSchema,
  MicrosoftEntraProviderGroupRequestSchema,
  MicrosoftEntraProviderGroupSchema,
  MicrosoftEntraProviderMappingRequestSchema,
  MicrosoftEntraProviderMappingSchema,
  MicrosoftEntraProviderRequestSchema,
  MicrosoftEntraProviderSchema,
  MicrosoftEntraProviderUserRequestSchema,
  MicrosoftEntraProviderUserSchema,
  MicrosoftIntuneConnectorRequestSchema,
  MicrosoftIntuneConnectorSchema,
  ModelEnumSchema,
  MutualTLSStageRequestSchema,
  MutualTLSStageSchema,
  NetworkBindingEnumSchema,
  NotConfiguredActionEnumSchema,
  NotificationModeEnumSchema,
  NotificationRuleRequestSchema,
  NotificationRuleSchema,
  NotificationSchema,
  NotificationTransportRequestSchema,
  NotificationTransportSchema,
  NotificationTransportTestSchema,
  NotificationWebhookMappingRequestSchema,
  NotificationWebhookMappingSchema,
  OAuth2DynamicClientRegistrationRequestSchema,
  OAuth2DynamicClientRegistrationSchema,
  OAuth2ProviderLogoutMethodEnumSchema,
  OAuth2ProviderRequestSchema,
  OAuth2ProviderSchema,
  OAuth2ProviderSetupURLsSchema,
  OAuthSourcePropertyMappingRequestSchema,
  OAuthSourcePropertyMappingSchema,
  OAuthSourceRequestSchema,
  OAuthSourceSchema,
  ObjectAttributeRequestSchema,
  ObjectAttributeSchema,
  ObjectAttributeTypeEnumSchema,
  OffboardingActionEnumSchema,
  OffboardingStatusEnumSchema,
  OutgoingSyncDeleteActionSchema,
  OutpostDefaultConfigSchema,
  OutpostHealthSchema,
  OutpostRequestSchema,
  OutpostSchema,
  OutpostTypeEnumSchema,
  PKCEMethodEnumSchema,
  PaginatedAccountLockdownStageListSchema,
  PaginatedAgentConnectorListSchema,
  PaginatedAgentListSchema,
  PaginatedAppleIndependentSecureEnclaveListSchema,
  PaginatedApplicationEntitlementListSchema,
  PaginatedApplicationListSchema,
  PaginatedAuthenticatedSessionListSchema,
  PaginatedAuthenticatorDuoStageListSchema,
  PaginatedAuthenticatorEmailStageListSchema,
  PaginatedAuthenticatorEndpointGDTCStageListSchema,
  PaginatedAuthenticatorSMSStageListSchema,
  PaginatedAuthenticatorStaticStageListSchema,
  PaginatedAuthenticatorTOTPStageListSchema,
  PaginatedAuthenticatorValidateStageListSchema,
  PaginatedAuthenticatorWebAuthnStageListSchema,
  PaginatedBlueprintInstanceListSchema,
  PaginatedBrandListSchema,
  PaginatedCaptchaStageListSchema,
  PaginatedCertificateKeyPairListSchema,
  PaginatedConnectionTokenListSchema,
  PaginatedConnectorListSchema,
  PaginatedConsentStageListSchema,
  PaginatedCustomPermissionListSchema,
  PaginatedDataExportListSchema,
  PaginatedDenyStageListSchema,
  PaginatedDeviceAccessGroupListSchema,
  PaginatedDeviceUserBindingListSchema,
  PaginatedDockerServiceConnectionListSchema,
  PaginatedDummyPolicyListSchema,
  PaginatedDummyStageListSchema,
  PaginatedDuoDeviceListSchema,
  PaginatedEmailDeviceListSchema,
  PaginatedEmailStageListSchema,
  PaginatedEndpointDeviceListSchema,
  PaginatedEndpointStageListSchema,
  PaginatedEnrollmentTokenListSchema,
  PaginatedEventListSchema,
  PaginatedEventMatcherPolicyListSchema,
  PaginatedExpiringBaseGrantModelListSchema,
  PaginatedExpressionPolicyListSchema,
  PaginatedExtraRoleObjectPermissionListSchema,
  PaginatedFleetConnectorListSchema,
  PaginatedFlowListSchema,
  PaginatedFlowStageBindingListSchema,
  PaginatedGeoIPPolicyListSchema,
  PaginatedGoogleChromeConnectorListSchema,
  PaginatedGoogleEndpointDeviceListSchema,
  PaginatedGoogleWorkspaceProviderGroupListSchema,
  PaginatedGoogleWorkspaceProviderListSchema,
  PaginatedGoogleWorkspaceProviderMappingListSchema,
  PaginatedGoogleWorkspaceProviderUserListSchema,
  PaginatedGrantRequestListSchema,
  PaginatedGroupKerberosSourceConnectionListSchema,
  PaginatedGroupLDAPSourceConnectionListSchema,
  PaginatedGroupListSchema,
  PaginatedGroupOAuthSourceConnectionListSchema,
  PaginatedGroupPlexSourceConnectionListSchema,
  PaginatedGroupSAMLSourceConnectionListSchema,
  PaginatedGroupSourceConnectionListSchema,
  PaginatedGroupTelegramSourceConnectionListSchema,
  PaginatedIdentificationStageListSchema,
  PaginatedInitialPermissionsListSchema,
  PaginatedInvitationListSchema,
  PaginatedInvitationStageListSchema,
  PaginatedKerberosSourceListSchema,
  PaginatedKerberosSourcePropertyMappingListSchema,
  PaginatedKubernetesServiceConnectionListSchema,
  PaginatedLDAPOutpostConfigListSchema,
  PaginatedLDAPProviderListSchema,
  PaginatedLDAPSourceListSchema,
  PaginatedLDAPSourcePropertyMappingListSchema,
  PaginatedLicenseListSchema,
  PaginatedLifecycleIterationListSchema,
  PaginatedLifecycleRuleListSchema,
  PaginatedMicrosoftEntraProviderGroupListSchema,
  PaginatedMicrosoftEntraProviderListSchema,
  PaginatedMicrosoftEntraProviderMappingListSchema,
  PaginatedMicrosoftEntraProviderUserListSchema,
  PaginatedMicrosoftIntuneConnectorListSchema,
  PaginatedMutualTLSStageListSchema,
  PaginatedNotificationListSchema,
  PaginatedNotificationRuleListSchema,
  PaginatedNotificationTransportListSchema,
  PaginatedNotificationWebhookMappingListSchema,
  PaginatedOAuth2DynamicClientRegistrationListSchema,
  PaginatedOAuth2ProviderListSchema,
  PaginatedOAuthSourceListSchema,
  PaginatedOAuthSourcePropertyMappingListSchema,
  PaginatedObjectAttributeListSchema,
  PaginatedOutpostListSchema,
  PaginatedPasswordExpiryPolicyListSchema,
  PaginatedPasswordPolicyListSchema,
  PaginatedPasswordStageListSchema,
  PaginatedPermissionCheckListSchema,
  PaginatedPermissionListSchema,
  PaginatedPlexSourceListSchema,
  PaginatedPlexSourcePropertyMappingListSchema,
  PaginatedPolicyBindingListSchema,
  PaginatedPolicyListSchema,
  PaginatedPromptListSchema,
  PaginatedPromptStageListSchema,
  PaginatedPropertyMappingListSchema,
  PaginatedProviderListSchema,
  PaginatedProxyOutpostConfigListSchema,
  PaginatedProxyProviderListSchema,
  PaginatedRACDeviceListSchema,
  PaginatedRACPropertyMappingListSchema,
  PaginatedRACProviderListSchema,
  PaginatedRadiusOutpostConfigListSchema,
  PaginatedRadiusProviderListSchema,
  PaginatedRadiusProviderPropertyMappingListSchema,
  PaginatedRedirectStageListSchema,
  PaginatedReputationListSchema,
  PaginatedReputationPolicyListSchema,
  PaginatedRequestRuleBindingListSchema,
  PaginatedRequestRuleChildBindingListSchema,
  PaginatedRequestRuleListSchema,
  PaginatedRequestableTargetListSchema,
  PaginatedRoleAssignedObjectPermissionListSchema,
  PaginatedRoleListSchema,
  PaginatedSAMLPropertyMappingListSchema,
  PaginatedSAMLProviderListSchema,
  PaginatedSAMLSourceListSchema,
  PaginatedSAMLSourcePropertyMappingListSchema,
  PaginatedSCIMMappingListSchema,
  PaginatedSCIMProviderGroupListSchema,
  PaginatedSCIMProviderListSchema,
  PaginatedSCIMProviderUserListSchema,
  PaginatedSCIMSourceGroupListSchema,
  PaginatedSCIMSourceListSchema,
  PaginatedSCIMSourcePropertyMappingListSchema,
  PaginatedSCIMSourceUserListSchema,
  PaginatedSMSDeviceListSchema,
  PaginatedSSFProviderListSchema,
  PaginatedSSFStreamListSchema,
  PaginatedScheduleListSchema,
  PaginatedScopeMappingListSchema,
  PaginatedServiceConnectionListSchema,
  PaginatedSourceListSchema,
  PaginatedSourceStageListSchema,
  PaginatedStageListSchema,
  PaginatedStaticDeviceListSchema,
  PaginatedTOTPDeviceListSchema,
  PaginatedTaskListSchema,
  PaginatedTelegramSourceListSchema,
  PaginatedTelegramSourcePropertyMappingListSchema,
  PaginatedTokenListSchema,
  PaginatedTokenModelListSchema,
  PaginatedUniquePasswordPolicyListSchema,
  PaginatedUserConsentListSchema,
  PaginatedUserDeleteStageListSchema,
  PaginatedUserExpirationRuleListSchema,
  PaginatedUserKerberosSourceConnectionListSchema,
  PaginatedUserLDAPSourceConnectionListSchema,
  PaginatedUserListSchema,
  PaginatedUserLoginStageListSchema,
  PaginatedUserLogoutStageListSchema,
  PaginatedUserOAuthSourceConnectionListSchema,
  PaginatedUserOffboardingListSchema,
  PaginatedUserPlexSourceConnectionListSchema,
  PaginatedUserSAMLSourceConnectionListSchema,
  PaginatedUserSourceConnectionListSchema,
  PaginatedUserTelegramSourceConnectionListSchema,
  PaginatedUserWriteStageListSchema,
  PaginatedWSFederationProviderListSchema,
  PaginatedWebAuthnDeviceListSchema,
  PaginatedWebAuthnDeviceTypeListSchema,
  PasswordExpiryPolicyRequestSchema,
  PasswordExpiryPolicySchema,
  PasswordPolicyRequestSchema,
  PasswordPolicySchema,
  PasswordStageRequestSchema,
  PasswordStageSchema,
  PatchedSettingsRequestSchema,
  PermissionAssignResultSchema,
  PermissionCheckRequestSchema,
  PermissionCheckSchema,
  PermissionSchema,
  PlexSourcePropertyMappingRequestSchema,
  PlexSourcePropertyMappingSchema,
  PlexSourceRequestSchema,
  PlexSourceSchema,
  PolicyBindingRequestSchema,
  PolicyBindingSchema,
  PolicyEngineModeSchema,
  PolicySchema,
  PolicyTestResultSchema,
  PromptChallengeSchema,
  PromptRequestSchema,
  PromptSchema,
  PromptStageRequestSchema,
  PromptStageSchema,
  PromptTypeEnumSchema,
  PropertyMappingPreviewSchema,
  PropertyMappingSchema,
  PropertyMappingTestResultSchema,
  ProviderEnumSchema,
  ProviderSchema,
  ProviderTypeEnumSchema,
  ProxyModeSchema,
  ProxyProviderRequestSchema,
  ProxyProviderSchema,
  RACConnectionOverrideRequestSchema,
  RACPropertyMappingRequestSchema,
  RACPropertyMappingSchema,
  RACProviderAuthModeEnumSchema,
  RACProviderRequestSchema,
  RACProviderSchema,
  RadiusCheckAccessSchema,
  RadiusProviderPropertyMappingRequestSchema,
  RadiusProviderPropertyMappingSchema,
  RadiusProviderRequestSchema,
  RadiusProviderSchema,
  RedirectChallengeSchema,
  RedirectStageModeEnumSchema,
  RedirectStageRequestSchema,
  RedirectStageSchema,
  RedirectURIRequestSchema,
  ReputationPolicyRequestSchema,
  ReputationPolicySchema,
  ReputationSchema,
  RequestContentTypeEnumSchema,
  RequestRuleBindingRequestSchema,
  RequestRuleBindingSchema,
  RequestRuleChildBindingRequestSchema,
  RequestRuleChildBindingSchema,
  RequestRuleRequestSchema,
  RequestRuleSchema,
  RequestStatusSchema,
  ResumeOnMatchFailuresEnumSchema,
  ReviewRequestSchema,
  ReviewSchema,
  RoleRequestSchema,
  RoleSchema,
  SAMLBindingsEnumSchema,
  SAMLLogoutMethodsSchema,
  SAMLMetadataSchema,
  SAMLNameIDPolicyEnumSchema,
  SAMLPropertyMappingRequestSchema,
  SAMLPropertyMappingSchema,
  SAMLProviderRequestSchema,
  SAMLProviderSchema,
  SAMLSourcePropertyMappingRequestSchema,
  SAMLSourcePropertyMappingSchema,
  SAMLSourceRequestSchema,
  SAMLSourceSchema,
  SCIMAuthenticationModeEnumSchema,
  SCIMMappingRequestSchema,
  SCIMMappingSchema,
  SCIMProviderGroupRequestSchema,
  SCIMProviderGroupSchema,
  SCIMProviderRequestSchema,
  SCIMProviderSchema,
  SCIMProviderUserRequestSchema,
  SCIMProviderUserSchema,
  SCIMSourceGroupRequestSchema,
  SCIMSourceGroupSchema,
  SCIMSourcePropertyMappingRequestSchema,
  SCIMSourcePropertyMappingSchema,
  SCIMSourceRequestSchema,
  SCIMSourceSchema,
  SCIMSourceUserRequestSchema,
  SCIMSourceUserSchema,
  SMSDeviceRequestSchema,
  SMSDeviceSchema,
  SSFProviderRequestSchema,
  SSFProviderSchema,
  SSFStreamSchema,
  ScheduleSchema,
  ScopeMappingRequestSchema,
  ScopeMappingSchema,
  ServerLogRequestSchema,
  ServiceBindMethodEnumSchema,
  ServiceConnectionSchema,
  ServiceConnectionStateSchema,
  SessionUserSchema,
  SettingsRequestSchema,
  SettingsSchema,
  SeverityEnumSchema,
  SignatureAlgorithmEnumSchema,
  SourceSchema,
  SourceStageRequestSchema,
  SourceStageSchema,
  SourceTypeSchema,
  StageModeEnumSchema,
  StageSchema,
  StaticDeviceRequestSchema,
  StaticDeviceSchema,
  SubModeEnumSchema,
  SyncObjectModelEnumSchema,
  SyncObjectResultSchema,
  SyncOutgoingTriggerModeEnumSchema,
  SyncStatusSchema,
  SystemInfoSchema,
  TOTPDeviceRequestSchema,
  TOTPDeviceSchema,
  TaskAggregatedStatusEnumSchema,
  TaskSchema,
  TaskStatusEnumSchema,
  TelegramSourcePropertyMappingRequestSchema,
  TelegramSourcePropertyMappingSchema,
  TelegramSourceRequestSchema,
  TelegramSourceSchema,
  TokenModelSchema,
  TokenRequestSchema,
  TokenSchema,
  TokenViewSchema,
  TransactionApplicationRequestSchema,
  TransactionApplicationResponseSchema,
  TransportModeEnumSchema,
  TypeCreateSchema,
  UniquePasswordPolicyRequestSchema,
  UniquePasswordPolicySchema,
  UsageEnumSchema,
  UsedBySchema,
  UserAccountLockdownRequestSchema,
  UserAttributeEnumSchema,
  UserConsentSchema,
  UserCreationModeEnumSchema,
  UserDeleteStageRequestSchema,
  UserDeleteStageSchema,
  UserExpirationRulePreviewSchema,
  UserExpirationRuleRequestSchema,
  UserExpirationRuleSchema,
  UserFieldsEnumSchema,
  UserKerberosSourceConnectionRequestSchema,
  UserKerberosSourceConnectionSchema,
  UserLDAPSourceConnectionRequestSchema,
  UserLDAPSourceConnectionSchema,
  UserLoginStageRequestSchema,
  UserLoginStageSchema,
  UserLogoutStageRequestSchema,
  UserLogoutStageSchema,
  UserMatchingModeEnumSchema,
  UserOAuthSourceConnectionRequestSchema,
  UserOAuthSourceConnectionSchema,
  UserOffboardingRequestSchema,
  UserOffboardingSchema,
  UserPathSchema,
  UserPlexSourceConnectionRequestSchema,
  UserPlexSourceConnectionSchema,
  UserRequestSchema,
  UserSAMLSourceConnectionRequestSchema,
  UserSAMLSourceConnectionSchema,
  UserSchema,
  UserSelfSchema,
  UserServiceAccountRequestSchema,
  UserServiceAccountResponseSchema,
  UserSettingSchema,
  UserSourceConnectionSchema,
  UserSwitchActionEnumSchema,
  UserSwitchResponseSchema,
  UserTelegramSourceConnectionRequestSchema,
  UserTelegramSourceConnectionSchema,
  UserTypeEnumSchema,
  UserVerificationEnumSchema,
  UserWriteStageRequestSchema,
  UserWriteStageSchema,
  VersionHistorySchema,
  VersionSchema,
  WSFedSAMLVersionEnumSchema,
  WSFederationProviderRequestSchema,
  WSFederationProviderSchema,
  WebAuthnDeviceRequestSchema,
  WebAuthnDeviceSchema,
  WebAuthnDeviceTypeSchema,
  WebAuthnHintEnumSchema,
  WorkerSchema,
} from './components'

export const contract = {
  getAdminApps: oc
    .route({
      method: 'GET',
      path: '/admin/apps/',
      tags: ['admin'],
      description: 'Read-only view list all installed apps',
    })
    .output(type(AppSchema).array()),
  getAdminFile: oc
    .route({
      method: 'GET',
      path: '/admin/file/',
      tags: ['admin'],
      description: 'List files from storage backend.',
    })
    .input(
      type({
        'manageable_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': type('string'),
        'usage?': UsageEnumSchema,
      }),
    )
    .output(type(FileListSchema).array()),
  postAdminFile: oc.route({
    method: 'POST',
    path: '/admin/file/',
    tags: ['admin'],
    description: 'Upload file to storage backend.',
    successDescription: 'No response body',
  }),
  deleteAdminFile: oc
    .route({
      method: 'DELETE',
      path: '/admin/file/',
      tags: ['admin'],
      description: 'Delete file from storage backend.',
      successDescription: 'No response body',
    })
    .input(type({ 'name?': type('string'), 'usage?': UsageEnumSchema })),
  getAdminFileUsedBy: oc
    .route({ method: 'GET', path: '/admin/file/used_by/', tags: ['admin'] })
    .input(type({ 'name?': type('string') }))
    .output(type(UsedBySchema).array()),
  getAdminModels: oc
    .route({
      method: 'GET',
      path: '/admin/models/',
      tags: ['admin'],
      description: 'Read-only view list all installed models',
    })
    .input(
      type({
        'filter_has_attributes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
      }),
    )
    .output(type(AppSchema).array()),
  getAdminSettings: oc
    .route({
      method: 'GET',
      path: '/admin/settings/',
      tags: ['admin'],
      description: 'Settings view',
    })
    .output(SettingsSchema),
  putAdminSettings: oc
    .route({
      method: 'PUT',
      path: '/admin/settings/',
      tags: ['admin'],
      description: 'Settings view',
    })
    .input(SettingsRequestSchema)
    .output(SettingsSchema),
  patchAdminSettings: oc
    .route({
      method: 'PATCH',
      path: '/admin/settings/',
      tags: ['admin'],
      description: 'Settings view',
    })
    .input(PatchedSettingsRequestSchema)
    .output(SettingsSchema),
  getAdminSystem: oc
    .route({
      method: 'GET',
      path: '/admin/system/',
      tags: ['admin'],
      description: 'Get system information.',
    })
    .output(SystemInfoSchema),
  postAdminSystem: oc
    .route({
      method: 'POST',
      path: '/admin/system/',
      tags: ['admin'],
      description: 'Get system information.',
    })
    .output(SystemInfoSchema),
  getAdminVersion: oc
    .route({
      method: 'GET',
      path: '/admin/version/',
      tags: ['admin'],
      description: 'Get running and latest version.',
    })
    .output(VersionSchema),
  getAdminVersionHistory: oc
    .route({
      method: 'GET',
      path: '/admin/version/history/',
      tags: ['admin'],
      description: 'VersionHistory Viewset',
    })
    .input(
      type({
        'build?': type('string'),
        'ordering?': type('string'),
        'search?': type('string'),
        'version?': type('string'),
      }),
    )
    .output(type(VersionHistorySchema).array()),
  getAdminVersionHistoryId: oc
    .route({
      method: 'GET',
      path: '/admin/version/history/{id}/',
      tags: ['admin'],
      description: 'VersionHistory Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(VersionHistorySchema),
  getAgentsAgents: oc
    .route({
      method: 'GET',
      path: '/agents/agents/',
      tags: ['agents'],
      description:
        'Admin-provisioned delegate identities. An admin creates a Agent for a given\nparent user, then grants it access the same way as any other User -- ordinary\nPolicyBindings pointed at whatever it needs.',
    })
    .input(
      type({
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'parent?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedAgentListSchema),
  postAgentsAgents: oc
    .route({
      method: 'POST',
      path: '/agents/agents/',
      tags: ['agents'],
      description:
        'Admin-provisioned delegate identities. An admin creates a Agent for a given\nparent user, then grants it access the same way as any other User -- ordinary\nPolicyBindings pointed at whatever it needs.',
      successStatus: 201,
    })
    .input(AgentCreateRequestSchema)
    .output(AgentCreatedSchema),
  getAgentsAgentsId: oc
    .route({
      method: 'GET',
      path: '/agents/agents/{id}/',
      tags: ['agents'],
      description:
        'Admin-provisioned delegate identities. An admin creates a Agent for a given\nparent user, then grants it access the same way as any other User -- ordinary\nPolicyBindings pointed at whatever it needs.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AgentSchema),
  putAgentsAgentsId: oc
    .route({
      method: 'PUT',
      path: '/agents/agents/{id}/',
      tags: ['agents'],
      description:
        'Admin-provisioned delegate identities. An admin creates a Agent for a given\nparent user, then grants it access the same way as any other User -- ordinary\nPolicyBindings pointed at whatever it needs.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        username: type('string')
          .and(/^[\w.@+-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
          .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("User's display name."),
        'is_active?': type('boolean').describe(
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
        ),
        'last_login?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'attributes?': type({ '[string]': 'unknown' }),
        'expiring?': type('boolean'),
        'expires?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    )
    .output(AgentSchema),
  deleteAgentsAgentsId: oc
    .route({
      method: 'DELETE',
      path: '/agents/agents/{id}/',
      tags: ['agents'],
      description:
        'Admin-provisioned delegate identities. An admin creates a Agent for a given\nparent user, then grants it access the same way as any other User -- ordinary\nPolicyBindings pointed at whatever it needs.',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchAgentsAgentsId: oc
    .route({
      method: 'PATCH',
      path: '/agents/agents/{id}/',
      tags: ['agents'],
      description:
        'Admin-provisioned delegate identities. An admin creates a Agent for a given\nparent user, then grants it access the same way as any other User -- ordinary\nPolicyBindings pointed at whatever it needs.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'username?': type('string')
          .and(/^[\w.@+-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
          .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("User's display name."),
        'is_active?': type('boolean').describe(
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
        ),
        'last_login?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'attributes?': type({ '[string]': 'unknown' }),
        'expiring?': type('boolean'),
        'expires?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    )
    .output(AgentSchema),
  getAuthenticatorsAdminAll: oc
    .route({
      method: 'GET',
      path: '/authenticators/admin/all/',
      tags: ['authenticators'],
      description: 'Get all devices for current user',
    })
    .input(
      type({
        'user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(DeviceSchema).array()),
  getAuthenticatorsAdminDuo: oc
    .route({
      method: 'GET',
      path: '/authenticators/admin/duo/',
      tags: ['authenticators'],
      description: 'Viewset for Duo authenticator devices (for admins)',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedDuoDeviceListSchema),
  postAuthenticatorsAdminDuo: oc
    .route({
      method: 'POST',
      path: '/authenticators/admin/duo/',
      tags: ['authenticators'],
      description: 'Viewset for Duo authenticator devices (for admins)',
      successStatus: 201,
    })
    .input(DuoDeviceRequestSchema)
    .output(DuoDeviceSchema),
  getAuthenticatorsAdminDuoId: oc
    .route({
      method: 'GET',
      path: '/authenticators/admin/duo/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for Duo authenticator devices (for admins)',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(DuoDeviceSchema),
  putAuthenticatorsAdminDuoId: oc
    .route({
      method: 'PUT',
      path: '/authenticators/admin/duo/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for Duo authenticator devices (for admins)',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(DuoDeviceSchema),
  deleteAuthenticatorsAdminDuoId: oc
    .route({
      method: 'DELETE',
      path: '/authenticators/admin/duo/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for Duo authenticator devices (for admins)',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchAuthenticatorsAdminDuoId: oc
    .route({
      method: 'PATCH',
      path: '/authenticators/admin/duo/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for Duo authenticator devices (for admins)',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(DuoDeviceSchema),
  getAuthenticatorsAdminEmail: oc
    .route({
      method: 'GET',
      path: '/authenticators/admin/email/',
      tags: ['authenticators'],
      description: 'Viewset for email authenticator devices (for admins)',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedEmailDeviceListSchema),
  postAuthenticatorsAdminEmail: oc
    .route({
      method: 'POST',
      path: '/authenticators/admin/email/',
      tags: ['authenticators'],
      description: 'Viewset for email authenticator devices (for admins)',
      successStatus: 201,
    })
    .input(EmailDeviceRequestSchema)
    .output(EmailDeviceSchema),
  getAuthenticatorsAdminEmailId: oc
    .route({
      method: 'GET',
      path: '/authenticators/admin/email/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for email authenticator devices (for admins)',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(EmailDeviceSchema),
  putAuthenticatorsAdminEmailId: oc
    .route({
      method: 'PUT',
      path: '/authenticators/admin/email/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for email authenticator devices (for admins)',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(EmailDeviceSchema),
  deleteAuthenticatorsAdminEmailId: oc
    .route({
      method: 'DELETE',
      path: '/authenticators/admin/email/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for email authenticator devices (for admins)',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchAuthenticatorsAdminEmailId: oc
    .route({
      method: 'PATCH',
      path: '/authenticators/admin/email/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for email authenticator devices (for admins)',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(EmailDeviceSchema),
  getAuthenticatorsAdminEndpoint: oc
    .route({
      method: 'GET',
      path: '/authenticators/admin/endpoint/',
      tags: ['authenticators'],
      description: 'Viewset for Endpoint authenticator devices (for admins)',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedGoogleEndpointDeviceListSchema),
  postAuthenticatorsAdminEndpoint: oc
    .route({
      method: 'POST',
      path: '/authenticators/admin/endpoint/',
      tags: ['authenticators'],
      description: 'Viewset for Endpoint authenticator devices (for admins)',
      successStatus: 201,
    })
    .input(GoogleEndpointDeviceRequestSchema)
    .output(GoogleEndpointDeviceSchema),
  getAuthenticatorsAdminEndpointUuid: oc
    .route({
      method: 'GET',
      path: '/authenticators/admin/endpoint/{uuid}/',
      tags: ['authenticators'],
      description: 'Viewset for Endpoint authenticator devices (for admins)',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(GoogleEndpointDeviceSchema),
  putAuthenticatorsAdminEndpointUuid: oc
    .route({
      method: 'PUT',
      path: '/authenticators/admin/endpoint/{uuid}/',
      tags: ['authenticators'],
      description: 'Viewset for Endpoint authenticator devices (for admins)',
    })
    .input(
      type({
        uuid: type('string.uuid'),
        'pk?': type('string.uuid'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(GoogleEndpointDeviceSchema),
  deleteAuthenticatorsAdminEndpointUuid: oc
    .route({
      method: 'DELETE',
      path: '/authenticators/admin/endpoint/{uuid}/',
      tags: ['authenticators'],
      description: 'Viewset for Endpoint authenticator devices (for admins)',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ uuid: type('string.uuid') })),
  patchAuthenticatorsAdminEndpointUuid: oc
    .route({
      method: 'PATCH',
      path: '/authenticators/admin/endpoint/{uuid}/',
      tags: ['authenticators'],
      description: 'Viewset for Endpoint authenticator devices (for admins)',
    })
    .input(
      type({
        uuid: type('string.uuid'),
        'pk?': type('string.uuid'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(GoogleEndpointDeviceSchema),
  getAuthenticatorsAdminSms: oc
    .route({
      method: 'GET',
      path: '/authenticators/admin/sms/',
      tags: ['authenticators'],
      description: 'Viewset for sms authenticator devices (for admins)',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedSMSDeviceListSchema),
  postAuthenticatorsAdminSms: oc
    .route({
      method: 'POST',
      path: '/authenticators/admin/sms/',
      tags: ['authenticators'],
      description: 'Viewset for sms authenticator devices (for admins)',
      successStatus: 201,
    })
    .input(SMSDeviceRequestSchema)
    .output(SMSDeviceSchema),
  getAuthenticatorsAdminSmsId: oc
    .route({
      method: 'GET',
      path: '/authenticators/admin/sms/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for sms authenticator devices (for admins)',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SMSDeviceSchema),
  putAuthenticatorsAdminSmsId: oc
    .route({
      method: 'PUT',
      path: '/authenticators/admin/sms/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for sms authenticator devices (for admins)',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(SMSDeviceSchema),
  deleteAuthenticatorsAdminSmsId: oc
    .route({
      method: 'DELETE',
      path: '/authenticators/admin/sms/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for sms authenticator devices (for admins)',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchAuthenticatorsAdminSmsId: oc
    .route({
      method: 'PATCH',
      path: '/authenticators/admin/sms/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for sms authenticator devices (for admins)',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(SMSDeviceSchema),
  getAuthenticatorsAdminStatic: oc
    .route({
      method: 'GET',
      path: '/authenticators/admin/static/',
      tags: ['authenticators'],
      description: 'Viewset for static authenticator devices (for admins)',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedStaticDeviceListSchema),
  postAuthenticatorsAdminStatic: oc
    .route({
      method: 'POST',
      path: '/authenticators/admin/static/',
      tags: ['authenticators'],
      description: 'Viewset for static authenticator devices (for admins)',
      successStatus: 201,
    })
    .input(StaticDeviceRequestSchema)
    .output(StaticDeviceSchema),
  getAuthenticatorsAdminStaticId: oc
    .route({
      method: 'GET',
      path: '/authenticators/admin/static/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for static authenticator devices (for admins)',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(StaticDeviceSchema),
  putAuthenticatorsAdminStaticId: oc
    .route({
      method: 'PUT',
      path: '/authenticators/admin/static/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for static authenticator devices (for admins)',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(StaticDeviceSchema),
  deleteAuthenticatorsAdminStaticId: oc
    .route({
      method: 'DELETE',
      path: '/authenticators/admin/static/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for static authenticator devices (for admins)',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchAuthenticatorsAdminStaticId: oc
    .route({
      method: 'PATCH',
      path: '/authenticators/admin/static/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for static authenticator devices (for admins)',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(StaticDeviceSchema),
  getAuthenticatorsAdminTotp: oc
    .route({
      method: 'GET',
      path: '/authenticators/admin/totp/',
      tags: ['authenticators'],
      description: 'Viewset for totp authenticator devices (for admins)',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedTOTPDeviceListSchema),
  postAuthenticatorsAdminTotp: oc
    .route({
      method: 'POST',
      path: '/authenticators/admin/totp/',
      tags: ['authenticators'],
      description: 'Viewset for totp authenticator devices (for admins)',
      successStatus: 201,
    })
    .input(TOTPDeviceRequestSchema)
    .output(TOTPDeviceSchema),
  getAuthenticatorsAdminTotpId: oc
    .route({
      method: 'GET',
      path: '/authenticators/admin/totp/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for totp authenticator devices (for admins)',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(TOTPDeviceSchema),
  putAuthenticatorsAdminTotpId: oc
    .route({
      method: 'PUT',
      path: '/authenticators/admin/totp/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for totp authenticator devices (for admins)',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(TOTPDeviceSchema),
  deleteAuthenticatorsAdminTotpId: oc
    .route({
      method: 'DELETE',
      path: '/authenticators/admin/totp/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for totp authenticator devices (for admins)',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchAuthenticatorsAdminTotpId: oc
    .route({
      method: 'PATCH',
      path: '/authenticators/admin/totp/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for totp authenticator devices (for admins)',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(TOTPDeviceSchema),
  getAuthenticatorsAdminWebauthn: oc
    .route({
      method: 'GET',
      path: '/authenticators/admin/webauthn/',
      tags: ['authenticators'],
      description: 'Viewset for WebAuthn authenticator devices (for admins)',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedWebAuthnDeviceListSchema),
  postAuthenticatorsAdminWebauthn: oc
    .route({
      method: 'POST',
      path: '/authenticators/admin/webauthn/',
      tags: ['authenticators'],
      description: 'Viewset for WebAuthn authenticator devices (for admins)',
      successStatus: 201,
    })
    .input(WebAuthnDeviceRequestSchema)
    .output(WebAuthnDeviceSchema),
  getAuthenticatorsAdminWebauthnId: oc
    .route({
      method: 'GET',
      path: '/authenticators/admin/webauthn/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for WebAuthn authenticator devices (for admins)',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(WebAuthnDeviceSchema),
  putAuthenticatorsAdminWebauthnId: oc
    .route({
      method: 'PUT',
      path: '/authenticators/admin/webauthn/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for WebAuthn authenticator devices (for admins)',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
      }),
    )
    .output(WebAuthnDeviceSchema),
  deleteAuthenticatorsAdminWebauthnId: oc
    .route({
      method: 'DELETE',
      path: '/authenticators/admin/webauthn/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for WebAuthn authenticator devices (for admins)',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchAuthenticatorsAdminWebauthnId: oc
    .route({
      method: 'PATCH',
      path: '/authenticators/admin/webauthn/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for WebAuthn authenticator devices (for admins)',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
      }),
    )
    .output(WebAuthnDeviceSchema),
  getAuthenticatorsAll: oc
    .route({
      method: 'GET',
      path: '/authenticators/all/',
      tags: ['authenticators'],
      description: 'Get all devices for current user',
    })
    .output(type(DeviceSchema).array()),
  getAuthenticatorsDuo: oc
    .route({
      method: 'GET',
      path: '/authenticators/duo/',
      tags: ['authenticators'],
      description: 'Viewset for Duo authenticator devices',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedDuoDeviceListSchema),
  getAuthenticatorsDuoId: oc
    .route({
      method: 'GET',
      path: '/authenticators/duo/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for Duo authenticator devices',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(DuoDeviceSchema),
  putAuthenticatorsDuoId: oc
    .route({
      method: 'PUT',
      path: '/authenticators/duo/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for Duo authenticator devices',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(DuoDeviceSchema),
  deleteAuthenticatorsDuoId: oc
    .route({
      method: 'DELETE',
      path: '/authenticators/duo/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for Duo authenticator devices',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchAuthenticatorsDuoId: oc
    .route({
      method: 'PATCH',
      path: '/authenticators/duo/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for Duo authenticator devices',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(DuoDeviceSchema),
  getAuthenticatorsDuoIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/authenticators/duo/{id}/used_by/',
      tags: ['authenticators'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getAuthenticatorsEmail: oc
    .route({
      method: 'GET',
      path: '/authenticators/email/',
      tags: ['authenticators'],
      description: 'Viewset for email authenticator devices',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedEmailDeviceListSchema),
  getAuthenticatorsEmailId: oc
    .route({
      method: 'GET',
      path: '/authenticators/email/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for email authenticator devices',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(EmailDeviceSchema),
  putAuthenticatorsEmailId: oc
    .route({
      method: 'PUT',
      path: '/authenticators/email/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for email authenticator devices',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(EmailDeviceSchema),
  deleteAuthenticatorsEmailId: oc
    .route({
      method: 'DELETE',
      path: '/authenticators/email/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for email authenticator devices',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchAuthenticatorsEmailId: oc
    .route({
      method: 'PATCH',
      path: '/authenticators/email/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for email authenticator devices',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(EmailDeviceSchema),
  getAuthenticatorsEmailIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/authenticators/email/{id}/used_by/',
      tags: ['authenticators'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getAuthenticatorsEndpoint: oc
    .route({
      method: 'GET',
      path: '/authenticators/endpoint/',
      tags: ['authenticators'],
      description: 'Viewset for Endpoint authenticator devices',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedGoogleEndpointDeviceListSchema),
  getAuthenticatorsEndpointUuid: oc
    .route({
      method: 'GET',
      path: '/authenticators/endpoint/{uuid}/',
      tags: ['authenticators'],
      description: 'Viewset for Endpoint authenticator devices',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(GoogleEndpointDeviceSchema),
  getAuthenticatorsEndpointUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/authenticators/endpoint/{uuid}/used_by/',
      tags: ['authenticators'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  postAuthenticatorsPasswordIdLock: oc
    .route({
      method: 'POST',
      path: '/authenticators/password/{id}/lock/',
      tags: ['authenticators'],
      description: 'Prevent a password authenticator from authenticating.',
      successStatus: 204,
      successDescription: 'Successfully locked authenticator',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  postAuthenticatorsPasswordIdUnlock: oc
    .route({
      method: 'POST',
      path: '/authenticators/password/{id}/unlock/',
      tags: ['authenticators'],
      description: 'Allow a locked password authenticator to authenticate again.',
      successStatus: 204,
      successDescription: 'Successfully unlocked authenticator',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getAuthenticatorsSms: oc
    .route({
      method: 'GET',
      path: '/authenticators/sms/',
      tags: ['authenticators'],
      description: 'Viewset for sms authenticator devices',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedSMSDeviceListSchema),
  getAuthenticatorsSmsId: oc
    .route({
      method: 'GET',
      path: '/authenticators/sms/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for sms authenticator devices',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SMSDeviceSchema),
  putAuthenticatorsSmsId: oc
    .route({
      method: 'PUT',
      path: '/authenticators/sms/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for sms authenticator devices',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(SMSDeviceSchema),
  deleteAuthenticatorsSmsId: oc
    .route({
      method: 'DELETE',
      path: '/authenticators/sms/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for sms authenticator devices',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchAuthenticatorsSmsId: oc
    .route({
      method: 'PATCH',
      path: '/authenticators/sms/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for sms authenticator devices',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(SMSDeviceSchema),
  getAuthenticatorsSmsIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/authenticators/sms/{id}/used_by/',
      tags: ['authenticators'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getAuthenticatorsStatic: oc
    .route({
      method: 'GET',
      path: '/authenticators/static/',
      tags: ['authenticators'],
      description: 'Viewset for static authenticator devices',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedStaticDeviceListSchema),
  getAuthenticatorsStaticId: oc
    .route({
      method: 'GET',
      path: '/authenticators/static/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for static authenticator devices',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(StaticDeviceSchema),
  putAuthenticatorsStaticId: oc
    .route({
      method: 'PUT',
      path: '/authenticators/static/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for static authenticator devices',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(StaticDeviceSchema),
  deleteAuthenticatorsStaticId: oc
    .route({
      method: 'DELETE',
      path: '/authenticators/static/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for static authenticator devices',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchAuthenticatorsStaticId: oc
    .route({
      method: 'PATCH',
      path: '/authenticators/static/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for static authenticator devices',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(StaticDeviceSchema),
  getAuthenticatorsStaticIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/authenticators/static/{id}/used_by/',
      tags: ['authenticators'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getAuthenticatorsTotp: oc
    .route({
      method: 'GET',
      path: '/authenticators/totp/',
      tags: ['authenticators'],
      description: 'Viewset for totp authenticator devices',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedTOTPDeviceListSchema),
  getAuthenticatorsTotpId: oc
    .route({
      method: 'GET',
      path: '/authenticators/totp/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for totp authenticator devices',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(TOTPDeviceSchema),
  putAuthenticatorsTotpId: oc
    .route({
      method: 'PUT',
      path: '/authenticators/totp/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for totp authenticator devices',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(TOTPDeviceSchema),
  deleteAuthenticatorsTotpId: oc
    .route({
      method: 'DELETE',
      path: '/authenticators/totp/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for totp authenticator devices',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchAuthenticatorsTotpId: oc
    .route({
      method: 'PATCH',
      path: '/authenticators/totp/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for totp authenticator devices',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(TOTPDeviceSchema),
  getAuthenticatorsTotpIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/authenticators/totp/{id}/used_by/',
      tags: ['authenticators'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getAuthenticatorsWebauthn: oc
    .route({
      method: 'GET',
      path: '/authenticators/webauthn/',
      tags: ['authenticators'],
      description: 'Viewset for WebAuthn authenticator devices',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedWebAuthnDeviceListSchema),
  getAuthenticatorsWebauthnId: oc
    .route({
      method: 'GET',
      path: '/authenticators/webauthn/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for WebAuthn authenticator devices',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(WebAuthnDeviceSchema),
  putAuthenticatorsWebauthnId: oc
    .route({
      method: 'PUT',
      path: '/authenticators/webauthn/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for WebAuthn authenticator devices',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
      }),
    )
    .output(WebAuthnDeviceSchema),
  deleteAuthenticatorsWebauthnId: oc
    .route({
      method: 'DELETE',
      path: '/authenticators/webauthn/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for WebAuthn authenticator devices',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchAuthenticatorsWebauthnId: oc
    .route({
      method: 'PATCH',
      path: '/authenticators/webauthn/{id}/',
      tags: ['authenticators'],
      description: 'Viewset for WebAuthn authenticator devices',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
      }),
    )
    .output(WebAuthnDeviceSchema),
  getAuthenticatorsWebauthnIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/authenticators/webauthn/{id}/used_by/',
      tags: ['authenticators'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getCoreApplicationEntitlements: oc
    .route({
      method: 'GET',
      path: '/core/application_entitlements/',
      tags: ['core'],
      description: 'ApplicationEntitlement Viewset',
    })
    .input(
      type({
        'app?': type('string.uuid'),
        'for_user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pbm_uuid?': type('string.uuid'),
        'search?': type('string'),
      }),
    )
    .output(PaginatedApplicationEntitlementListSchema),
  postCoreApplicationEntitlements: oc
    .route({
      method: 'POST',
      path: '/core/application_entitlements/',
      tags: ['core'],
      description: 'ApplicationEntitlement Viewset',
      successStatus: 201,
    })
    .input(ApplicationEntitlementRequestSchema)
    .output(ApplicationEntitlementSchema),
  getCoreApplicationEntitlementsPbmUuid: oc
    .route({
      method: 'GET',
      path: '/core/application_entitlements/{pbm_uuid}/',
      tags: ['core'],
      description: 'ApplicationEntitlement Viewset',
    })
    .input(type({ pbm_uuid: type('string.uuid') }))
    .output(ApplicationEntitlementSchema),
  putCoreApplicationEntitlementsPbmUuid: oc
    .route({
      method: 'PUT',
      path: '/core/application_entitlements/{pbm_uuid}/',
      tags: ['core'],
      description: 'ApplicationEntitlement Viewset',
    })
    .input(
      type({
        pbm_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        app: type('string.uuid'),
        'attributes?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(ApplicationEntitlementSchema),
  deleteCoreApplicationEntitlementsPbmUuid: oc
    .route({
      method: 'DELETE',
      path: '/core/application_entitlements/{pbm_uuid}/',
      tags: ['core'],
      description: 'ApplicationEntitlement Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ pbm_uuid: type('string.uuid') })),
  patchCoreApplicationEntitlementsPbmUuid: oc
    .route({
      method: 'PATCH',
      path: '/core/application_entitlements/{pbm_uuid}/',
      tags: ['core'],
      description: 'ApplicationEntitlement Viewset',
    })
    .input(
      type({
        pbm_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'app?': type('string.uuid'),
        'attributes?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(ApplicationEntitlementSchema),
  getCoreApplicationEntitlementsPbmUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/core/application_entitlements/{pbm_uuid}/used_by/',
      tags: ['core'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ pbm_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getCoreApplicationEntitlementsRequestable: oc
    .route({
      method: 'GET',
      path: '/core/application_entitlements/requestable/',
      tags: ['core'],
      description: 'List application entitlements which the current user can request access to',
    })
    .input(
      type({
        'app?': type('string.uuid'),
        'for_user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pbm_uuid?': type('string.uuid'),
        'search?': type('string'),
      }),
    )
    .output(PaginatedRequestableTargetListSchema),
  getCoreApplications: oc
    .route({
      method: 'GET',
      path: '/core/applications/',
      tags: ['core'],
      description: 'Application Viewset',
    })
    .input(
      type({
        'group?': type('string'),
        'meta_description?': type('string'),
        'meta_launch_url?': type('string'),
        'meta_publisher?': type('string'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'slug?': type('string'),
      }),
    )
    .output(PaginatedApplicationListSchema),
  postCoreApplications: oc
    .route({
      method: 'POST',
      path: '/core/applications/',
      tags: ['core'],
      description: 'Application Viewset',
      successStatus: 201,
    })
    .input(ApplicationRequestSchema)
    .output(ApplicationSchema),
  getCoreApplicationsSlug: oc
    .route({
      method: 'GET',
      path: '/core/applications/{slug}/',
      tags: ['core'],
      description: 'Application Viewset',
    })
    .input(type({ slug: type('string').describe('Internal application name, used in URLs.') }))
    .output(ApplicationSchema),
  putCoreApplicationsSlug: oc
    .route({
      method: 'PUT',
      path: '/core/applications/{slug}/',
      tags: ['core'],
      description: 'Application Viewset',
    })
    .input(
      type({
        slug: type('string').describe('Internal application name, used in URLs.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Application's display Name."),
        'provider?': type('number.integer | null'),
        'backchannel_providers?': type('number.integer[]'),
        'open_in_new_tab?': type('boolean').describe(
          'Open launch URL in a new browser tab or window.',
        ),
        'meta_launch_url?': type('string.url'),
        'meta_icon?': type('string'),
        'meta_description?': type('string'),
        'meta_publisher?': type('string'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        'group?': type('string'),
        'meta_hide?': type('boolean').describe(
          "Hide this application from the user's My applications page.",
        ),
      }),
    )
    .output(ApplicationSchema),
  deleteCoreApplicationsSlug: oc
    .route({
      method: 'DELETE',
      path: '/core/applications/{slug}/',
      tags: ['core'],
      description: 'Application Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ slug: type('string').describe('Internal application name, used in URLs.') })),
  patchCoreApplicationsSlug: oc
    .route({
      method: 'PATCH',
      path: '/core/applications/{slug}/',
      tags: ['core'],
      description: 'Application Viewset',
    })
    .input(
      type({
        slug: type('string').describe('Internal application name, used in URLs.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Application's display Name."),
        'provider?': type('number.integer | null'),
        'backchannel_providers?': type('number.integer[]'),
        'open_in_new_tab?': type('boolean').describe(
          'Open launch URL in a new browser tab or window.',
        ),
        'meta_launch_url?': type('string.url'),
        'meta_icon?': type('string'),
        'meta_description?': type('string'),
        'meta_publisher?': type('string'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        'group?': type('string'),
        'meta_hide?': type('boolean').describe(
          "Hide this application from the user's My applications page.",
        ),
      }),
    )
    .output(ApplicationSchema),
  getCoreApplicationsSlugCheckAccess: oc
    .route({
      method: 'GET',
      path: '/core/applications/{slug}/check_access/',
      tags: ['core'],
      description: 'Check access to a single application by slug',
    })
    .input(
      type({
        slug: type('string').describe('Internal application name, used in URLs.'),
        'for_user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PolicyTestResultSchema),
  getCoreApplicationsSlugUsedBy: oc
    .route({
      method: 'GET',
      path: '/core/applications/{slug}/used_by/',
      tags: ['core'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ slug: type('string').describe('Internal application name, used in URLs.') }))
    .output(type(UsedBySchema).array()),
  getCoreApplicationsAccessible: oc
    .route({
      method: 'GET',
      path: '/core/applications/@accessible/',
      tags: ['core'],
      description: 'List applications the user passes policies for, regardless of RBAC permissions',
    })
    .input(
      type({
        'for_user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'group?': type('string'),
        'meta_description?': type('string'),
        'meta_launch_url?': type('string'),
        'meta_publisher?': type('string'),
        'name?': type('string'),
        'only_with_launch_url?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'slug?': type('string'),
      }),
    )
    .output(PaginatedApplicationListSchema),
  getCoreApplicationsRequestable: oc
    .route({
      method: 'GET',
      path: '/core/applications/requestable/',
      tags: ['core'],
      description: 'List applications which the current user can request access to',
    })
    .input(
      type({
        'group?': type('string'),
        'meta_description?': type('string'),
        'meta_launch_url?': type('string'),
        'meta_publisher?': type('string'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'slug?': type('string'),
      }),
    )
    .output(PaginatedApplicationListSchema),
  getCoreAuthenticatedSessions: oc
    .route({
      method: 'GET',
      path: '/core/authenticated_sessions/',
      tags: ['core'],
      description: 'AuthenticatedSession Viewset',
    })
    .input(
      type({
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'session__last_ip?': type('string'),
        'session__last_user_agent?': type('string'),
        'user__username?': type('string'),
      }),
    )
    .output(PaginatedAuthenticatedSessionListSchema),
  getCoreAuthenticatedSessionsUuid: oc
    .route({
      method: 'GET',
      path: '/core/authenticated_sessions/{uuid}/',
      tags: ['core'],
      description: 'AuthenticatedSession Viewset',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(AuthenticatedSessionSchema),
  deleteCoreAuthenticatedSessionsUuid: oc
    .route({
      method: 'DELETE',
      path: '/core/authenticated_sessions/{uuid}/',
      tags: ['core'],
      description: 'AuthenticatedSession Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ uuid: type('string.uuid') })),
  getCoreAuthenticatedSessionsUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/core/authenticated_sessions/{uuid}/used_by/',
      tags: ['core'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  deleteCoreAuthenticatedSessionsBulkDelete: oc
    .route({
      method: 'DELETE',
      path: '/core/authenticated_sessions/bulk_delete/',
      tags: ['core'],
      description: 'Bulk revoke all sessions for multiple users',
    })
    .input(
      type({
        user_pks: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      }),
    )
    .output(BulkDeleteSessionResponseSchema),
  getCoreBrands: oc
    .route({ method: 'GET', path: '/core/brands/', tags: ['core'], description: 'Brand Viewset' })
    .input(
      type({
        'brand_uuid?': type('string.uuid'),
        'branding_default_flow_background?': type('string'),
        'branding_favicon?': type('string'),
        'branding_logo?': type('string'),
        'branding_title?': type('string'),
        'client_certificates?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'domain?': type('string'),
        'flow_authentication?': type('string.uuid'),
        'flow_device_code?': type('string.uuid'),
        'flow_invalidation?': type('string.uuid'),
        'flow_lockdown?': type('string.uuid'),
        'flow_recovery?': type('string.uuid'),
        'flow_request?': type('string.uuid'),
        'flow_unenrollment?': type('string.uuid'),
        'flow_user_settings?': type('string.uuid'),
        'flow_user_switch?': type('string.uuid'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'web_certificate?': type('string.uuid'),
      }),
    )
    .output(PaginatedBrandListSchema),
  postCoreBrands: oc
    .route({
      method: 'POST',
      path: '/core/brands/',
      tags: ['core'],
      description: 'Brand Viewset',
      successStatus: 201,
    })
    .input(BrandRequestSchema)
    .output(BrandSchema),
  getCoreBrandsBrandUuid: oc
    .route({
      method: 'GET',
      path: '/core/brands/{brand_uuid}/',
      tags: ['core'],
      description: 'Brand Viewset',
    })
    .input(type({ brand_uuid: type('string.uuid') }))
    .output(BrandSchema),
  putCoreBrandsBrandUuid: oc
    .route({
      method: 'PUT',
      path: '/core/brands/{brand_uuid}/',
      tags: ['core'],
      description: 'Brand Viewset',
    })
    .input(
      type({
        brand_uuid: type('string.uuid'),
        domain: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
          ),
        'default?': type('boolean'),
        'branding_title?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'branding_logo?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'branding_favicon?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'branding_custom_css?': type('string'),
        'branding_default_flow_background?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'branding_map_tiles?': type('string').describe(
          'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
        ),
        'flow_authentication?': type('string.uuid | null'),
        'flow_user_switch?': type('string.uuid | null'),
        'flow_invalidation?': type('string.uuid | null'),
        'flow_recovery?': type('string.uuid | null'),
        'flow_unenrollment?': type('string.uuid | null'),
        'flow_user_settings?': type('string.uuid | null'),
        'flow_device_code?': type('string.uuid | null'),
        'flow_lockdown?': type('string.uuid | null'),
        'flow_request?': type('string.uuid | null'),
        'default_application?': type('string.uuid | null').describe(
          'When set, external users will be redirected to this application after authenticating.',
        ),
        'web_certificate?': type('string.uuid | null').describe(
          'Web Certificate used by the authentik Core webserver.',
        ),
        'client_certificates?': type('string.uuid[]').describe(
          'Certificates used for client authentication.',
        ),
        'attributes?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(BrandSchema),
  deleteCoreBrandsBrandUuid: oc
    .route({
      method: 'DELETE',
      path: '/core/brands/{brand_uuid}/',
      tags: ['core'],
      description: 'Brand Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ brand_uuid: type('string.uuid') })),
  patchCoreBrandsBrandUuid: oc
    .route({
      method: 'PATCH',
      path: '/core/brands/{brand_uuid}/',
      tags: ['core'],
      description: 'Brand Viewset',
    })
    .input(
      type({
        brand_uuid: type('string.uuid'),
        'domain?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
          ),
        'default?': type('boolean'),
        'branding_title?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'branding_logo?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'branding_favicon?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'branding_custom_css?': type('string'),
        'branding_default_flow_background?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'branding_map_tiles?': type('string').describe(
          'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
        ),
        'flow_authentication?': type('string.uuid | null'),
        'flow_user_switch?': type('string.uuid | null'),
        'flow_invalidation?': type('string.uuid | null'),
        'flow_recovery?': type('string.uuid | null'),
        'flow_unenrollment?': type('string.uuid | null'),
        'flow_user_settings?': type('string.uuid | null'),
        'flow_device_code?': type('string.uuid | null'),
        'flow_lockdown?': type('string.uuid | null'),
        'flow_request?': type('string.uuid | null'),
        'default_application?': type('string.uuid | null').describe(
          'When set, external users will be redirected to this application after authenticating.',
        ),
        'web_certificate?': type('string.uuid | null').describe(
          'Web Certificate used by the authentik Core webserver.',
        ),
        'client_certificates?': type('string.uuid[]').describe(
          'Certificates used for client authentication.',
        ),
        'attributes?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(BrandSchema),
  getCoreBrandsBrandUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/core/brands/{brand_uuid}/used_by/',
      tags: ['core'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ brand_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getCoreBrandsCurrent: oc
    .route({
      method: 'GET',
      path: '/core/brands/current/',
      tags: ['core'],
      description: 'Get current brand',
    })
    .output(CurrentBrandSchema),
  getCoreGroups: oc
    .route({ method: 'GET', path: '/core/groups/', tags: ['core'], description: 'Group Viewset' })
    .input(
      type({
        'include_children?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_inherited_roles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_parents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_users?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_superuser?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'members_by_pk?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'members_by_username?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedGroupListSchema),
  postCoreGroups: oc
    .route({
      method: 'POST',
      path: '/core/groups/',
      tags: ['core'],
      description: 'Group Viewset',
      successStatus: 201,
    })
    .input(GroupRequestSchema)
    .output(GroupSchema),
  getCoreGroupsGroupUuid: oc
    .route({
      method: 'GET',
      path: '/core/groups/{group_uuid}/',
      tags: ['core'],
      description: 'Group Viewset',
    })
    .input(
      type({
        group_uuid: type('string.uuid'),
        'include_children?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_inherited_roles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_parents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_users?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(GroupSchema),
  putCoreGroupsGroupUuid: oc
    .route({
      method: 'PUT',
      path: '/core/groups/{group_uuid}/',
      tags: ['core'],
      description: 'Group Viewset',
    })
    .input(
      type({
        group_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'is_superuser?': type('boolean').describe('Users added to this group will be superusers.'),
        'parents?': type('string.uuid[]'),
        'users?': type('number.integer[]'),
        'attributes?': type({ '[string]': 'unknown' }),
        'roles?': type('string.uuid[]'),
      }),
    )
    .output(GroupSchema),
  deleteCoreGroupsGroupUuid: oc
    .route({
      method: 'DELETE',
      path: '/core/groups/{group_uuid}/',
      tags: ['core'],
      description: 'Group Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ group_uuid: type('string.uuid') })),
  patchCoreGroupsGroupUuid: oc
    .route({
      method: 'PATCH',
      path: '/core/groups/{group_uuid}/',
      tags: ['core'],
      description: 'Group Viewset',
    })
    .input(
      type({
        group_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'is_superuser?': type('boolean').describe('Users added to this group will be superusers.'),
        'parents?': type('string.uuid[]'),
        'users?': type('number.integer[]'),
        'attributes?': type({ '[string]': 'unknown' }),
        'roles?': type('string.uuid[]'),
      }),
    )
    .output(GroupSchema),
  postCoreGroupsGroupUuidAddUser: oc
    .route({
      method: 'POST',
      path: '/core/groups/{group_uuid}/add_user/',
      tags: ['core'],
      description: 'Add user to group',
      successStatus: 204,
      successDescription: 'User added',
    })
    .input(type({ group_uuid: type('string.uuid'), pk: type('number.integer') })),
  postCoreGroupsGroupUuidRemoveUser: oc
    .route({
      method: 'POST',
      path: '/core/groups/{group_uuid}/remove_user/',
      tags: ['core'],
      description: 'Remove user from group',
      successStatus: 204,
      successDescription: 'User removed',
    })
    .input(type({ group_uuid: type('string.uuid'), pk: type('number.integer') })),
  getCoreGroupsGroupUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/core/groups/{group_uuid}/used_by/',
      tags: ['core'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ group_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getCoreObjectAttributes: oc
    .route({ method: 'GET', path: '/core/object_attributes/', tags: ['core'] })
    .input(
      type({
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'object_type__app_label?': type('string'),
        'object_type__model?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedObjectAttributeListSchema),
  postCoreObjectAttributes: oc
    .route({ method: 'POST', path: '/core/object_attributes/', tags: ['core'], successStatus: 201 })
    .input(ObjectAttributeRequestSchema)
    .output(ObjectAttributeSchema),
  getCoreObjectAttributesAttributeId: oc
    .route({ method: 'GET', path: '/core/object_attributes/{attribute_id}/', tags: ['core'] })
    .input(type({ attribute_id: type('string.uuid') }))
    .output(ObjectAttributeSchema),
  putCoreObjectAttributesAttributeId: oc
    .route({ method: 'PUT', path: '/core/object_attributes/{attribute_id}/', tags: ['core'] })
    .input(
      type({
        attribute_id: type('string.uuid'),
        object_type: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'enabled?': type('boolean'),
        key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        label: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'regex?': type('string'),
        type: ObjectAttributeTypeEnumSchema,
        'group?': type('string'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        'is_unique?': type('boolean'),
        'is_required?': type('boolean'),
      }),
    )
    .output(ObjectAttributeSchema),
  deleteCoreObjectAttributesAttributeId: oc
    .route({
      method: 'DELETE',
      path: '/core/object_attributes/{attribute_id}/',
      tags: ['core'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ attribute_id: type('string.uuid') })),
  patchCoreObjectAttributesAttributeId: oc
    .route({ method: 'PATCH', path: '/core/object_attributes/{attribute_id}/', tags: ['core'] })
    .input(
      type({
        attribute_id: type('string.uuid'),
        'object_type?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'enabled?': type('boolean'),
        'key?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'label?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'regex?': type('string'),
        'type?': ObjectAttributeTypeEnumSchema,
        'group?': type('string'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        'is_unique?': type('boolean'),
        'is_required?': type('boolean'),
      }),
    )
    .output(ObjectAttributeSchema),
  getCoreTokens: oc
    .route({ method: 'GET', path: '/core/tokens/', tags: ['core'], description: 'Token Viewset' })
    .input(
      type({
        'description?': type('string'),
        'expires?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'expiring?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'identifier?': type('string'),
        'intent?': IntentEnumSchema,
        'managed?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'user__username?': type('string'),
      }),
    )
    .output(PaginatedTokenListSchema),
  postCoreTokens: oc
    .route({
      method: 'POST',
      path: '/core/tokens/',
      tags: ['core'],
      description: 'Token Viewset',
      successStatus: 201,
    })
    .input(TokenRequestSchema)
    .output(TokenSchema),
  getCoreTokensIdentifier: oc
    .route({
      method: 'GET',
      path: '/core/tokens/{identifier}/',
      tags: ['core'],
      description: 'Token Viewset',
    })
    .input(type({ identifier: type('string') }))
    .output(TokenSchema),
  putCoreTokensIdentifier: oc
    .route({
      method: 'PUT',
      path: '/core/tokens/{identifier}/',
      tags: ['core'],
      description: 'Token Viewset',
    })
    .input(
      type({
        identifier: type('string'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        'intent?': IntentEnumSchema,
        'user?': type('number.integer'),
        'description?': type('string'),
        'expires?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'expiring?': type('boolean'),
      }),
    )
    .output(TokenSchema),
  deleteCoreTokensIdentifier: oc
    .route({
      method: 'DELETE',
      path: '/core/tokens/{identifier}/',
      tags: ['core'],
      description: 'Token Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ identifier: type('string') })),
  patchCoreTokensIdentifier: oc
    .route({
      method: 'PATCH',
      path: '/core/tokens/{identifier}/',
      tags: ['core'],
      description: 'Token Viewset',
    })
    .input(
      type({
        identifier: type('string'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        'intent?': IntentEnumSchema,
        'user?': type('number.integer'),
        'description?': type('string'),
        'expires?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'expiring?': type('boolean'),
      }),
    )
    .output(TokenSchema),
  postCoreTokensIdentifierSetKey: oc
    .route({
      method: 'POST',
      path: '/core/tokens/{identifier}/set_key/',
      tags: ['core'],
      description:
        'Set token key. Action is logged as event. `authentik_core.set_token_key` permission\nis required.',
      successStatus: 204,
      successDescription: 'Successfully changed key',
    })
    .input(
      type({
        identifier: type('string'),
        key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
  getCoreTokensIdentifierUsedBy: oc
    .route({
      method: 'GET',
      path: '/core/tokens/{identifier}/used_by/',
      tags: ['core'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ identifier: type('string') }))
    .output(type(UsedBySchema).array()),
  getCoreTokensIdentifierViewKey: oc
    .route({
      method: 'GET',
      path: '/core/tokens/{identifier}/view_key/',
      tags: ['core'],
      description: 'Return token key and log access',
    })
    .input(type({ identifier: type('string') }))
    .output(TokenViewSchema),
  putCoreTransactionalApplications: oc
    .route({
      method: 'PUT',
      path: '/core/transactional/applications/',
      tags: ['core'],
      description: 'Convert data into a blueprint, validate it and apply it',
    })
    .input(TransactionApplicationRequestSchema)
    .output(TransactionApplicationResponseSchema),
  getCoreUserConsent: oc
    .route({
      method: 'GET',
      path: '/core/user_consent/',
      tags: ['core'],
      description: 'UserConsent Viewset',
    })
    .input(
      type({
        'application?': type('string.uuid'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaginatedUserConsentListSchema),
  getCoreUserConsentId: oc
    .route({
      method: 'GET',
      path: '/core/user_consent/{id}/',
      tags: ['core'],
      description: 'UserConsent Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(UserConsentSchema),
  deleteCoreUserConsentId: oc
    .route({
      method: 'DELETE',
      path: '/core/user_consent/{id}/',
      tags: ['core'],
      description: 'UserConsent Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getCoreUserConsentIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/core/user_consent/{id}/used_by/',
      tags: ['core'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getCoreUsers: oc
    .route({ method: 'GET', path: '/core/users/', tags: ['core'], description: 'User Viewset' })
    .input(
      type({
        'date_joined?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'date_joined__gt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'date_joined__lt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'email?': type('string'),
        'groups_by_name?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'groups_by_pk?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'include_groups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_roles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_superuser?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'last_login?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_login__gt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_login__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'last_login__lt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_updated__gt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_updated__lt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': type('string'),
        'path_startswith?': type('string'),
        'roles_by_name?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'roles_by_pk?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'search?': type('string'),
        'type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(UserTypeEnumSchema).array(),
        ),
        'username?': type('string'),
        'uuid?': type('string.uuid'),
      }),
    )
    .output(PaginatedUserListSchema),
  postCoreUsers: oc
    .route({
      method: 'POST',
      path: '/core/users/',
      tags: ['core'],
      description: 'User Viewset',
      successStatus: 201,
    })
    .input(UserRequestSchema)
    .output(UserSchema),
  getCoreUsersId: oc
    .route({
      method: 'GET',
      path: '/core/users/{id}/',
      tags: ['core'],
      description: 'User Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(UserSchema),
  putCoreUsersId: oc
    .route({
      method: 'PUT',
      path: '/core/users/{id}/',
      tags: ['core'],
      description: 'User Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        username: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
        name: type('string').describe("User's display name."),
        'is_active?': type('boolean').describe(
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
        ),
        'last_login?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'groups?': type('string.uuid[]'),
        'roles?': type('string.uuid[]'),
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'attributes?': type({ '[string]': 'unknown' }),
        'path?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'type?': UserTypeEnumSchema,
      }),
    )
    .output(UserSchema),
  deleteCoreUsersId: oc
    .route({
      method: 'DELETE',
      path: '/core/users/{id}/',
      tags: ['core'],
      description: 'User Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchCoreUsersId: oc
    .route({
      method: 'PATCH',
      path: '/core/users/{id}/',
      tags: ['core'],
      description: 'User Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'username?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
        'name?': type('string').describe("User's display name."),
        'is_active?': type('boolean').describe(
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
        ),
        'last_login?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'groups?': type('string.uuid[]'),
        'roles?': type('string.uuid[]'),
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'attributes?': type({ '[string]': 'unknown' }),
        'path?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'type?': UserTypeEnumSchema,
      }),
    )
    .output(UserSchema),
  postCoreUsersIdImpersonate: oc
    .route({
      method: 'POST',
      path: '/core/users/{id}/impersonate/',
      tags: ['core'],
      description: 'Impersonate a user',
      successStatus: 204,
      successDescription: 'Successfully started impersonation',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        reason: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
  postCoreUsersIdRecovery: oc
    .route({
      method: 'POST',
      path: '/core/users/{id}/recovery/',
      tags: ['core'],
      description: 'Create a temporary link that a user can use to recover their account',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'token_duration?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(LinkSchema),
  postCoreUsersIdRecoveryEmail: oc
    .route({
      method: 'POST',
      path: '/core/users/{id}/recovery_email/',
      tags: ['core'],
      description:
        'Send an email with a temporary link that a user can use to recover their account',
      successStatus: 204,
      successDescription: 'Successfully sent recover email',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'token_duration?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        email_stage: type('string.uuid'),
      }),
    ),
  postCoreUsersIdSetPassword: oc
    .route({
      method: 'POST',
      path: '/core/users/{id}/set_password/',
      tags: ['core'],
      description: 'Set password for user',
      successStatus: 204,
      successDescription: 'Successfully changed password',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        password: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
  postCoreUsersIdSetPasswordHash: oc
    .route({
      method: 'POST',
      path: '/core/users/{id}/set_password_hash/',
      tags: ['core'],
      description:
        "Set a user's password from a pre-hashed Django password value.\n\nSubmit the Django password hash in the shared ``password`` request field.\n\nThis updates authentik's local password verifier only. It does not attempt\nto propagate the password change to LDAP or Kerberos because no raw password\nis available from the request payload.",
      successStatus: 204,
      successDescription: 'Successfully changed password',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        password: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'override?': type('boolean').describe(
          "Import a valid password hash even when its parameters do not match authentik's current password hashing settings.",
        ),
      }),
    ),
  getCoreUsersIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/core/users/{id}/used_by/',
      tags: ['core'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  postCoreUsersAccountLockdown: oc
    .route({
      method: 'POST',
      path: '/core/users/account_lockdown/',
      tags: ['core'],
      description: 'Choose the target account, then return a flow link.',
    })
    .input(UserAccountLockdownRequestSchema)
    .output(LinkSchema),
  postCoreUsersExport: oc
    .route({
      method: 'POST',
      path: '/core/users/export/',
      tags: ['core'],
      description:
        'Create a data export for this data type. Note that the export is generated asynchronously:\nthis method returns a `DataExport` object that will initially have `completed=false` as well\nas the permanent URL to that object in the `Location` header.\nYou can poll that URL until `completed=true`, at which point the `file_url` property will\ncontain a URL to download',
      successStatus: 201,
    })
    .input(
      type({
        'date_joined?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'date_joined__gt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'date_joined__lt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'email?': type('string'),
        'groups_by_name?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'groups_by_pk?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_superuser?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'last_login?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_login__gt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_login__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'last_login__lt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_updated__gt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_updated__lt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': type('string'),
        'ordering?': type('string'),
        'path?': type('string'),
        'path_startswith?': type('string'),
        'roles_by_name?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'roles_by_pk?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'search?': type('string'),
        'type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(UserTypeEnumSchema).array(),
        ),
        'username?': type('string'),
        'uuid?': type('string.uuid'),
      }),
    )
    .output(DataExportSchema),
  getCoreUsersImpersonateEnd: oc.route({
    method: 'GET',
    path: '/core/users/impersonate_end/',
    tags: ['core'],
    description: 'End Impersonation a user',
    successStatus: 204,
    successDescription: 'Successfully ended impersonation',
  }),
  getCoreUsersMe: oc
    .route({
      method: 'GET',
      path: '/core/users/me/',
      tags: ['core'],
      description: 'Get information about current user',
    })
    .output(SessionUserSchema),
  getCoreUsersPaths: oc
    .route({
      method: 'GET',
      path: '/core/users/paths/',
      tags: ['core'],
      description: 'Get all user paths',
    })
    .input(type({ 'search?': type('string') }))
    .output(UserPathSchema),
  postCoreUsersServiceAccount: oc
    .route({
      method: 'POST',
      path: '/core/users/service_account/',
      tags: ['core'],
      description: 'Create a new user account that is marked as a service account',
    })
    .input(UserServiceAccountRequestSchema)
    .output(UserServiceAccountResponseSchema),
  postCoreUsersSwitch: oc
    .route({
      method: 'POST',
      path: '/core/users/switch/',
      tags: ['core'],
      description: 'Start browser user switching.',
    })
    .input(
      type({
        'next?': type('string'),
        'action?': UserSwitchActionEnumSchema,
        'user_pk?': type('number.integer'),
      }),
    )
    .output(UserSwitchResponseSchema),
  getCryptoCertificatekeypairs: oc
    .route({
      method: 'GET',
      path: '/crypto/certificatekeypairs/',
      tags: ['crypto'],
      description: 'CertificateKeyPair Viewset',
    })
    .input(
      type({
        'has_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'key_type?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(KeyTypeEnumSchema).array(),
          )
          .describe(
            "Filter by key algorithm type (RSA, EC, DSA, etc). Can be specified multiple times (e.g. '?key_type=rsa&key_type=ec')",
          ),
        'managed?': type('string'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedCertificateKeyPairListSchema),
  postCryptoCertificatekeypairs: oc
    .route({
      method: 'POST',
      path: '/crypto/certificatekeypairs/',
      tags: ['crypto'],
      description: 'CertificateKeyPair Viewset',
      successStatus: 201,
    })
    .input(CertificateKeyPairRequestSchema)
    .output(CertificateKeyPairSchema),
  getCryptoCertificatekeypairsKpUuid: oc
    .route({
      method: 'GET',
      path: '/crypto/certificatekeypairs/{kp_uuid}/',
      tags: ['crypto'],
      description: 'CertificateKeyPair Viewset',
    })
    .input(type({ kp_uuid: type('string.uuid') }))
    .output(CertificateKeyPairSchema),
  putCryptoCertificatekeypairsKpUuid: oc
    .route({
      method: 'PUT',
      path: '/crypto/certificatekeypairs/{kp_uuid}/',
      tags: ['crypto'],
      description: 'CertificateKeyPair Viewset',
    })
    .input(
      type({
        kp_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        certificate_data: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('PEM-encoded Certificate data'),
        'key_data?': type('string').describe(
          'Optional Private Key. If this is set, you can use this keypair for encryption.',
        ),
      }),
    )
    .output(CertificateKeyPairSchema),
  deleteCryptoCertificatekeypairsKpUuid: oc
    .route({
      method: 'DELETE',
      path: '/crypto/certificatekeypairs/{kp_uuid}/',
      tags: ['crypto'],
      description: 'CertificateKeyPair Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ kp_uuid: type('string.uuid') })),
  patchCryptoCertificatekeypairsKpUuid: oc
    .route({
      method: 'PATCH',
      path: '/crypto/certificatekeypairs/{kp_uuid}/',
      tags: ['crypto'],
      description: 'CertificateKeyPair Viewset',
    })
    .input(
      type({
        kp_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'certificate_data?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('PEM-encoded Certificate data'),
        'key_data?': type('string').describe(
          'Optional Private Key. If this is set, you can use this keypair for encryption.',
        ),
      }),
    )
    .output(CertificateKeyPairSchema),
  getCryptoCertificatekeypairsKpUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/crypto/certificatekeypairs/{kp_uuid}/used_by/',
      tags: ['crypto'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ kp_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getCryptoCertificatekeypairsKpUuidViewCertificate: oc
    .route({
      method: 'GET',
      path: '/crypto/certificatekeypairs/{kp_uuid}/view_certificate/',
      tags: ['crypto'],
      description: 'Return certificate-key pairs certificate and log access',
    })
    .input(
      type({
        kp_uuid: type('string.uuid'),
        'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(CertificateDataSchema),
  getCryptoCertificatekeypairsKpUuidViewPrivateKey: oc
    .route({
      method: 'GET',
      path: '/crypto/certificatekeypairs/{kp_uuid}/view_private_key/',
      tags: ['crypto'],
      description: 'Return certificate-key pairs private key and log access',
    })
    .input(
      type({
        kp_uuid: type('string.uuid'),
        'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(CertificateDataSchema),
  postCryptoCertificatekeypairsGenerate: oc
    .route({
      method: 'POST',
      path: '/crypto/certificatekeypairs/generate/',
      tags: ['crypto'],
      description: 'Generate a new, self-signed certificate-key pair',
    })
    .input(CertificateGenerationRequestSchema)
    .output(CertificateKeyPairSchema),
  postDebugLog: oc
    .route({
      method: 'POST',
      path: '/debug/log/',
      tags: ['debug'],
      description:
        "Debug-only endpoint to allow frontend to log messages, usable\nwhen browser develooper-tools aren't available.\n\nNever available in production.",
      successStatus: 201,
      successDescription: 'No response body',
    })
    .input(ServerLogRequestSchema),
  getEndpointsAgentsConnectors: oc
    .route({
      method: 'GET',
      path: '/endpoints/agents/connectors/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedAgentConnectorListSchema),
  postEndpointsAgentsConnectors: oc
    .route({
      method: 'POST',
      path: '/endpoints/agents/connectors/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      successStatus: 201,
    })
    .input(AgentConnectorRequestSchema)
    .output(AgentConnectorSchema),
  getEndpointsAgentsConnectorsConnectorUuid: oc
    .route({
      method: 'GET',
      path: '/endpoints/agents/connectors/{connector_uuid}/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(type({ connector_uuid: type('string.uuid') }))
    .output(AgentConnectorSchema),
  putEndpointsAgentsConnectorsConnectorUuid: oc
    .route({
      method: 'PUT',
      path: '/endpoints/agents/connectors/{connector_uuid}/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        connector_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'enabled?': type('boolean'),
        'snapshot_expiry?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'auth_session_duration?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'auth_terminate_session_on_expiry?': type('boolean'),
        'refresh_interval?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authorization_flow?': type('string.uuid | null'),
        'nss_uid_offset?': type('number.integer >= 0 & number.integer <= 2147483647'),
        'nss_gid_offset?': type('number.integer >= 0 & number.integer <= 2147483647'),
        'challenge_key?': type('string.uuid | null'),
        'challenge_idle_timeout?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'challenge_trigger_check_in?': type('boolean'),
        'jwt_federation_providers?': type('number.integer[]'),
      }),
    )
    .output(AgentConnectorSchema),
  deleteEndpointsAgentsConnectorsConnectorUuid: oc
    .route({
      method: 'DELETE',
      path: '/endpoints/agents/connectors/{connector_uuid}/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ connector_uuid: type('string.uuid') })),
  patchEndpointsAgentsConnectorsConnectorUuid: oc
    .route({
      method: 'PATCH',
      path: '/endpoints/agents/connectors/{connector_uuid}/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        connector_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'enabled?': type('boolean'),
        'snapshot_expiry?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'auth_session_duration?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'auth_terminate_session_on_expiry?': type('boolean'),
        'refresh_interval?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authorization_flow?': type('string.uuid | null'),
        'nss_uid_offset?': type('number.integer >= 0 & number.integer <= 2147483647'),
        'nss_gid_offset?': type('number.integer >= 0 & number.integer <= 2147483647'),
        'challenge_key?': type('string.uuid | null'),
        'challenge_idle_timeout?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'challenge_trigger_check_in?': type('boolean'),
        'jwt_federation_providers?': type('number.integer[]'),
      }),
    )
    .output(AgentConnectorSchema),
  postEndpointsAgentsConnectorsConnectorUuidMdmConfig: oc
    .route({
      method: 'POST',
      path: '/endpoints/agents/connectors/{connector_uuid}/mdm_config/',
      tags: ['endpoints'],
      description: 'Generate configuration for MDM systems to deploy authentik Agent',
    })
    .input(
      type({
        connector_uuid: type('string.uuid'),
        platform: DeviceFactsOSFamilySchema,
        enrollment_token: type('string.uuid'),
      }),
    )
    .output(MDMConfigResponseSchema),
  getEndpointsAgentsConnectorsConnectorUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/endpoints/agents/connectors/{connector_uuid}/used_by/',
      tags: ['endpoints'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ connector_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getEndpointsAgentsConnectorsAgentConfig: oc
    .route({
      method: 'GET',
      path: '/endpoints/agents/connectors/agent_config/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .output(AgentConfigSchema),
  postEndpointsAgentsConnectorsAuthFed: oc
    .route({
      method: 'POST',
      path: '/endpoints/agents/connectors/auth_fed/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(type({ device: type('string') }))
    .output(AgentTokenResponseSchema),
  postEndpointsAgentsConnectorsAuthIa: oc
    .route({
      method: 'POST',
      path: '/endpoints/agents/connectors/auth_ia/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(type({ 'login_hint?': type('string') }))
    .output(AgentAuthenticationResponseSchema),
  postEndpointsAgentsConnectorsCheckIn: oc
    .route({
      method: 'POST',
      path: '/endpoints/agents/connectors/check_in/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      successStatus: 204,
      successDescription: 'Successfully checked in',
    })
    .input(DeviceFactsRequestSchema),
  postEndpointsAgentsConnectorsEnroll: oc
    .route({
      method: 'POST',
      path: '/endpoints/agents/connectors/enroll/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(EnrollRequestSchema)
    .output(AgentTokenResponseSchema),
  getEndpointsAgentsEnrollmentTokens: oc
    .route({
      method: 'GET',
      path: '/endpoints/agents/enrollment_tokens/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        'connector?': type('string.uuid'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'token_uuid?': type('string.uuid'),
      }),
    )
    .output(PaginatedEnrollmentTokenListSchema),
  postEndpointsAgentsEnrollmentTokens: oc
    .route({
      method: 'POST',
      path: '/endpoints/agents/enrollment_tokens/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      successStatus: 201,
    })
    .input(EnrollmentTokenRequestSchema)
    .output(EnrollmentTokenSchema),
  getEndpointsAgentsEnrollmentTokensTokenUuid: oc
    .route({
      method: 'GET',
      path: '/endpoints/agents/enrollment_tokens/{token_uuid}/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(type({ token_uuid: type('string.uuid') }))
    .output(EnrollmentTokenSchema),
  putEndpointsAgentsEnrollmentTokensTokenUuid: oc
    .route({
      method: 'PUT',
      path: '/endpoints/agents/enrollment_tokens/{token_uuid}/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        token_uuid: type('string.uuid'),
        'device_group?': type('string.uuid | null'),
        connector: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'expiring?': type('boolean'),
        'expires?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    )
    .output(EnrollmentTokenSchema),
  deleteEndpointsAgentsEnrollmentTokensTokenUuid: oc
    .route({
      method: 'DELETE',
      path: '/endpoints/agents/enrollment_tokens/{token_uuid}/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ token_uuid: type('string.uuid') })),
  patchEndpointsAgentsEnrollmentTokensTokenUuid: oc
    .route({
      method: 'PATCH',
      path: '/endpoints/agents/enrollment_tokens/{token_uuid}/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        token_uuid: type('string.uuid'),
        'device_group?': type('string.uuid | null'),
        'connector?': type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'expiring?': type('boolean'),
        'expires?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    )
    .output(EnrollmentTokenSchema),
  getEndpointsAgentsEnrollmentTokensTokenUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/endpoints/agents/enrollment_tokens/{token_uuid}/used_by/',
      tags: ['endpoints'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ token_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getEndpointsAgentsEnrollmentTokensTokenUuidViewKey: oc
    .route({
      method: 'GET',
      path: '/endpoints/agents/enrollment_tokens/{token_uuid}/view_key/',
      tags: ['endpoints'],
      description: 'Return token key and log access',
    })
    .input(type({ token_uuid: type('string.uuid') }))
    .output(TokenViewSchema),
  getEndpointsAgentsPssoIse: oc
    .route({
      method: 'GET',
      path: '/endpoints/agents/psso/ise/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        'apple_enclave_key_id?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaginatedAppleIndependentSecureEnclaveListSchema),
  postEndpointsAgentsPssoIse: oc
    .route({
      method: 'POST',
      path: '/endpoints/agents/psso/ise/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      successStatus: 201,
    })
    .input(AppleIndependentSecureEnclaveRequestSchema)
    .output(AppleIndependentSecureEnclaveSchema),
  getEndpointsAgentsPssoIseUuid: oc
    .route({
      method: 'GET',
      path: '/endpoints/agents/psso/ise/{uuid}/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(AppleIndependentSecureEnclaveSchema),
  putEndpointsAgentsPssoIseUuid: oc
    .route({
      method: 'PUT',
      path: '/endpoints/agents/psso/ise/{uuid}/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        uuid: type('string.uuid'),
        user: type('number.integer').describe('The user that this device belongs to.'),
        apple_secure_enclave_key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        apple_enclave_key_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        device_type: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(AppleIndependentSecureEnclaveSchema),
  deleteEndpointsAgentsPssoIseUuid: oc
    .route({
      method: 'DELETE',
      path: '/endpoints/agents/psso/ise/{uuid}/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ uuid: type('string.uuid') })),
  patchEndpointsAgentsPssoIseUuid: oc
    .route({
      method: 'PATCH',
      path: '/endpoints/agents/psso/ise/{uuid}/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        uuid: type('string.uuid'),
        'user?': type('number.integer').describe('The user that this device belongs to.'),
        'apple_secure_enclave_key?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'apple_enclave_key_id?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'device_type?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(AppleIndependentSecureEnclaveSchema),
  getEndpointsAgentsPssoIseUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/endpoints/agents/psso/ise/{uuid}/used_by/',
      tags: ['endpoints'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getEndpointsAgentsPssoRegisterDevice: oc
    .route({ method: 'GET', path: '/endpoints/agents/psso/register/device/', tags: ['endpoints'] })
    .output(AgentPSSODeviceStateSchema),
  postEndpointsAgentsPssoRegisterDevice: oc
    .route({ method: 'POST', path: '/endpoints/agents/psso/register/device/', tags: ['endpoints'] })
    .input(AgentPSSODeviceRegistrationRequestSchema)
    .output(AgentPSSODeviceRegistrationResponseSchema),
  deleteEndpointsAgentsPssoRegisterDevice: oc.route({
    method: 'DELETE',
    path: '/endpoints/agents/psso/register/device/',
    tags: ['endpoints'],
    description:
      "Clear this device's Platform SSO registration, used when the configuration\nprofile is removed from the device. The device stays enrolled otherwise.",
    successStatus: 204,
    successDescription: 'No response body',
  }),
  postEndpointsAgentsPssoRegisterUser: oc
    .route({ method: 'POST', path: '/endpoints/agents/psso/register/user/', tags: ['endpoints'] })
    .input(AgentPSSOUserRegistrationRequestSchema)
    .output(UserSelfSchema),
  getEndpointsConnectors: oc
    .route({
      method: 'GET',
      path: '/endpoints/connectors/',
      tags: ['endpoints'],
      description: 'Connector Viewset',
    })
    .input(
      type({
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedConnectorListSchema),
  getEndpointsConnectorsConnectorUuid: oc
    .route({
      method: 'GET',
      path: '/endpoints/connectors/{connector_uuid}/',
      tags: ['endpoints'],
      description: 'Connector Viewset',
    })
    .input(type({ connector_uuid: type('string.uuid') }))
    .output(ConnectorSchema),
  deleteEndpointsConnectorsConnectorUuid: oc
    .route({
      method: 'DELETE',
      path: '/endpoints/connectors/{connector_uuid}/',
      tags: ['endpoints'],
      description: 'Connector Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ connector_uuid: type('string.uuid') })),
  getEndpointsConnectorsConnectorUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/endpoints/connectors/{connector_uuid}/used_by/',
      tags: ['endpoints'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ connector_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getEndpointsConnectorsTypes: oc
    .route({
      method: 'GET',
      path: '/endpoints/connectors/types/',
      tags: ['endpoints'],
      description: 'Get all creatable types',
    })
    .output(type(TypeCreateSchema).array()),
  getEndpointsDeviceAccessGroups: oc
    .route({
      method: 'GET',
      path: '/endpoints/device_access_groups/',
      tags: ['endpoints'],
      description: 'DeviceAccessGroup Viewset',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pbm_uuid?': type('string.uuid'),
        'search?': type('string'),
      }),
    )
    .output(PaginatedDeviceAccessGroupListSchema),
  postEndpointsDeviceAccessGroups: oc
    .route({
      method: 'POST',
      path: '/endpoints/device_access_groups/',
      tags: ['endpoints'],
      description: 'DeviceAccessGroup Viewset',
      successStatus: 201,
    })
    .input(DeviceAccessGroupRequestSchema)
    .output(DeviceAccessGroupSchema),
  getEndpointsDeviceAccessGroupsPbmUuid: oc
    .route({
      method: 'GET',
      path: '/endpoints/device_access_groups/{pbm_uuid}/',
      tags: ['endpoints'],
      description: 'DeviceAccessGroup Viewset',
    })
    .input(type({ pbm_uuid: type('string.uuid') }))
    .output(DeviceAccessGroupSchema),
  putEndpointsDeviceAccessGroupsPbmUuid: oc
    .route({
      method: 'PUT',
      path: '/endpoints/device_access_groups/{pbm_uuid}/',
      tags: ['endpoints'],
      description: 'DeviceAccessGroup Viewset',
    })
    .input(
      type({
        pbm_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'attributes?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(DeviceAccessGroupSchema),
  deleteEndpointsDeviceAccessGroupsPbmUuid: oc
    .route({
      method: 'DELETE',
      path: '/endpoints/device_access_groups/{pbm_uuid}/',
      tags: ['endpoints'],
      description: 'DeviceAccessGroup Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ pbm_uuid: type('string.uuid') })),
  patchEndpointsDeviceAccessGroupsPbmUuid: oc
    .route({
      method: 'PATCH',
      path: '/endpoints/device_access_groups/{pbm_uuid}/',
      tags: ['endpoints'],
      description: 'DeviceAccessGroup Viewset',
    })
    .input(
      type({
        pbm_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'attributes?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(DeviceAccessGroupSchema),
  getEndpointsDeviceAccessGroupsPbmUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/endpoints/device_access_groups/{pbm_uuid}/used_by/',
      tags: ['endpoints'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ pbm_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getEndpointsDeviceBindings: oc
    .route({
      method: 'GET',
      path: '/endpoints/device_bindings/',
      tags: ['endpoints'],
      description: 'PolicyBinding Viewset',
    })
    .input(
      type({
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'policy?': type('string.uuid'),
        'policy__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': type('string'),
        'target?': type('string.uuid'),
        'target_in?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaginatedDeviceUserBindingListSchema),
  postEndpointsDeviceBindings: oc
    .route({
      method: 'POST',
      path: '/endpoints/device_bindings/',
      tags: ['endpoints'],
      description: 'PolicyBinding Viewset',
      successStatus: 201,
    })
    .input(DeviceUserBindingRequestSchema)
    .output(DeviceUserBindingSchema),
  getEndpointsDeviceBindingsPolicyBindingUuid: oc
    .route({
      method: 'GET',
      path: '/endpoints/device_bindings/{policy_binding_uuid}/',
      tags: ['endpoints'],
      description: 'PolicyBinding Viewset',
    })
    .input(type({ policy_binding_uuid: type('string.uuid') }))
    .output(DeviceUserBindingSchema),
  putEndpointsDeviceBindingsPolicyBindingUuid: oc
    .route({
      method: 'PUT',
      path: '/endpoints/device_bindings/{policy_binding_uuid}/',
      tags: ['endpoints'],
      description: 'PolicyBinding Viewset',
    })
    .input(
      type({
        policy_binding_uuid: type('string.uuid'),
        'policy?': type('string.uuid | null'),
        'group?': type('string.uuid | null'),
        'user?': type('number.integer | null'),
        target: type('string.uuid'),
        'negate?': type('boolean').describe(
          'Negates the outcome of the policy. Messages are unaffected.',
        ),
        'enabled?': type('boolean'),
        'dry_run?': type('boolean').describe('Execute the policy but ignore its result.'),
        order: type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'timeout?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
          'Timeout after which Policy execution is terminated.',
        ),
        'failure_result?': type('boolean').describe('Result if the Policy execution fails.'),
        'is_primary?': type('boolean'),
      }),
    )
    .output(DeviceUserBindingSchema),
  deleteEndpointsDeviceBindingsPolicyBindingUuid: oc
    .route({
      method: 'DELETE',
      path: '/endpoints/device_bindings/{policy_binding_uuid}/',
      tags: ['endpoints'],
      description: 'PolicyBinding Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ policy_binding_uuid: type('string.uuid') })),
  patchEndpointsDeviceBindingsPolicyBindingUuid: oc
    .route({
      method: 'PATCH',
      path: '/endpoints/device_bindings/{policy_binding_uuid}/',
      tags: ['endpoints'],
      description: 'PolicyBinding Viewset',
    })
    .input(
      type({
        policy_binding_uuid: type('string.uuid'),
        'policy?': type('string.uuid | null'),
        'group?': type('string.uuid | null'),
        'user?': type('number.integer | null'),
        'target?': type('string.uuid'),
        'negate?': type('boolean').describe(
          'Negates the outcome of the policy. Messages are unaffected.',
        ),
        'enabled?': type('boolean'),
        'dry_run?': type('boolean').describe('Execute the policy but ignore its result.'),
        'order?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'timeout?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
          'Timeout after which Policy execution is terminated.',
        ),
        'failure_result?': type('boolean').describe('Result if the Policy execution fails.'),
        'is_primary?': type('boolean'),
      }),
    )
    .output(DeviceUserBindingSchema),
  getEndpointsDeviceBindingsPolicyBindingUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/endpoints/device_bindings/{policy_binding_uuid}/used_by/',
      tags: ['endpoints'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ policy_binding_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getEndpointsDevices: oc
    .route({
      method: 'GET',
      path: '/endpoints/devices/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        'identifier?': type('string'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedEndpointDeviceListSchema),
  postEndpointsDevices: oc
    .route({
      method: 'POST',
      path: '/endpoints/devices/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      successStatus: 201,
    })
    .input(EndpointDeviceRequestSchema)
    .output(EndpointDeviceSchema),
  getEndpointsDevicesDeviceUuid: oc
    .route({
      method: 'GET',
      path: '/endpoints/devices/{device_uuid}/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(type({ device_uuid: type('string.uuid') }))
    .output(EndpointDeviceDetailsSchema),
  putEndpointsDevicesDeviceUuid: oc
    .route({
      method: 'PUT',
      path: '/endpoints/devices/{device_uuid}/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        device_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'access_group?': type('string.uuid | null'),
        'access_group_obj?': DeviceAccessGroupRequestSchema,
        'expiring?': type('boolean'),
        'expires?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'attributes?': type({ '[string]': 'unknown' }),
        rac: type(RACConnectionOverrideRequestSchema).or('null'),
      }),
    )
    .output(EndpointDeviceSchema),
  deleteEndpointsDevicesDeviceUuid: oc
    .route({
      method: 'DELETE',
      path: '/endpoints/devices/{device_uuid}/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ device_uuid: type('string.uuid') })),
  patchEndpointsDevicesDeviceUuid: oc
    .route({
      method: 'PATCH',
      path: '/endpoints/devices/{device_uuid}/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        device_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'access_group?': type('string.uuid | null'),
        'access_group_obj?': DeviceAccessGroupRequestSchema,
        'expiring?': type('boolean'),
        'expires?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'attributes?': type({ '[string]': 'unknown' }),
        'rac?': type(RACConnectionOverrideRequestSchema).or('null'),
      }),
    )
    .output(EndpointDeviceSchema),
  getEndpointsDevicesDeviceUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/endpoints/devices/{device_uuid}/used_by/',
      tags: ['endpoints'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ device_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getEndpointsDevicesSummary: oc
    .route({
      method: 'GET',
      path: '/endpoints/devices/summary/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .output(DeviceSummarySchema),
  getEndpointsFleetConnectors: oc
    .route({
      method: 'GET',
      path: '/endpoints/fleet/connectors/',
      tags: ['endpoints'],
      description: 'FleetConnector Viewset',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedFleetConnectorListSchema),
  postEndpointsFleetConnectors: oc
    .route({
      method: 'POST',
      path: '/endpoints/fleet/connectors/',
      tags: ['endpoints'],
      description: 'FleetConnector Viewset',
      successStatus: 201,
    })
    .input(FleetConnectorRequestSchema)
    .output(FleetConnectorSchema),
  getEndpointsFleetConnectorsConnectorUuid: oc
    .route({
      method: 'GET',
      path: '/endpoints/fleet/connectors/{connector_uuid}/',
      tags: ['endpoints'],
      description: 'FleetConnector Viewset',
    })
    .input(type({ connector_uuid: type('string.uuid') }))
    .output(FleetConnectorSchema),
  putEndpointsFleetConnectorsConnectorUuid: oc
    .route({
      method: 'PUT',
      path: '/endpoints/fleet/connectors/{connector_uuid}/',
      tags: ['endpoints'],
      description: 'FleetConnector Viewset',
    })
    .input(
      type({
        connector_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'enabled?': type('boolean'),
        url: type('string.url')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
        token: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'headers_mapping?': type('string.uuid | null').describe(
          'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
        ),
        'map_users?': type('boolean'),
        'map_teams_access_group?': type('boolean'),
      }),
    )
    .output(FleetConnectorSchema),
  deleteEndpointsFleetConnectorsConnectorUuid: oc
    .route({
      method: 'DELETE',
      path: '/endpoints/fleet/connectors/{connector_uuid}/',
      tags: ['endpoints'],
      description: 'FleetConnector Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ connector_uuid: type('string.uuid') })),
  patchEndpointsFleetConnectorsConnectorUuid: oc
    .route({
      method: 'PATCH',
      path: '/endpoints/fleet/connectors/{connector_uuid}/',
      tags: ['endpoints'],
      description: 'FleetConnector Viewset',
    })
    .input(
      type({
        connector_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'enabled?': type('boolean'),
        'url?': type('string.url')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
        'token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'headers_mapping?': type('string.uuid | null').describe(
          'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
        ),
        'map_users?': type('boolean'),
        'map_teams_access_group?': type('boolean'),
      }),
    )
    .output(FleetConnectorSchema),
  getEndpointsFleetConnectorsConnectorUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/endpoints/fleet/connectors/{connector_uuid}/used_by/',
      tags: ['endpoints'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ connector_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getEndpointsGoogleChromeConnectors: oc
    .route({
      method: 'GET',
      path: '/endpoints/google_chrome/connectors/',
      tags: ['endpoints'],
      description: 'GoogleChromeConnector Viewset',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedGoogleChromeConnectorListSchema),
  postEndpointsGoogleChromeConnectors: oc
    .route({
      method: 'POST',
      path: '/endpoints/google_chrome/connectors/',
      tags: ['endpoints'],
      description: 'GoogleChromeConnector Viewset',
      successStatus: 201,
    })
    .input(GoogleChromeConnectorRequestSchema)
    .output(GoogleChromeConnectorSchema),
  getEndpointsGoogleChromeConnectorsConnectorUuid: oc
    .route({
      method: 'GET',
      path: '/endpoints/google_chrome/connectors/{connector_uuid}/',
      tags: ['endpoints'],
      description: 'GoogleChromeConnector Viewset',
    })
    .input(type({ connector_uuid: type('string.uuid') }))
    .output(GoogleChromeConnectorSchema),
  putEndpointsGoogleChromeConnectorsConnectorUuid: oc
    .route({
      method: 'PUT',
      path: '/endpoints/google_chrome/connectors/{connector_uuid}/',
      tags: ['endpoints'],
      description: 'GoogleChromeConnector Viewset',
    })
    .input(
      type({
        connector_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'enabled?': type('boolean'),
        credentials: type({ '[string]': 'unknown' }),
      }),
    )
    .output(GoogleChromeConnectorSchema),
  deleteEndpointsGoogleChromeConnectorsConnectorUuid: oc
    .route({
      method: 'DELETE',
      path: '/endpoints/google_chrome/connectors/{connector_uuid}/',
      tags: ['endpoints'],
      description: 'GoogleChromeConnector Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ connector_uuid: type('string.uuid') })),
  patchEndpointsGoogleChromeConnectorsConnectorUuid: oc
    .route({
      method: 'PATCH',
      path: '/endpoints/google_chrome/connectors/{connector_uuid}/',
      tags: ['endpoints'],
      description: 'GoogleChromeConnector Viewset',
    })
    .input(
      type({
        connector_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'enabled?': type('boolean'),
        'credentials?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(GoogleChromeConnectorSchema),
  getEndpointsGoogleChromeConnectorsConnectorUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/endpoints/google_chrome/connectors/{connector_uuid}/used_by/',
      tags: ['endpoints'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ connector_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getEndpointsMicrosoftIntuneConnectors: oc
    .route({
      method: 'GET',
      path: '/endpoints/microsoft_intune/connectors/',
      tags: ['endpoints'],
      description: 'MicrosoftIntuneConnector Viewset',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedMicrosoftIntuneConnectorListSchema),
  postEndpointsMicrosoftIntuneConnectors: oc
    .route({
      method: 'POST',
      path: '/endpoints/microsoft_intune/connectors/',
      tags: ['endpoints'],
      description: 'MicrosoftIntuneConnector Viewset',
      successStatus: 201,
    })
    .input(MicrosoftIntuneConnectorRequestSchema)
    .output(MicrosoftIntuneConnectorSchema),
  getEndpointsMicrosoftIntuneConnectorsConnectorUuid: oc
    .route({
      method: 'GET',
      path: '/endpoints/microsoft_intune/connectors/{connector_uuid}/',
      tags: ['endpoints'],
      description: 'MicrosoftIntuneConnector Viewset',
    })
    .input(type({ connector_uuid: type('string.uuid') }))
    .output(MicrosoftIntuneConnectorSchema),
  putEndpointsMicrosoftIntuneConnectorsConnectorUuid: oc
    .route({
      method: 'PUT',
      path: '/endpoints/microsoft_intune/connectors/{connector_uuid}/',
      tags: ['endpoints'],
      description: 'MicrosoftIntuneConnector Viewset',
    })
    .input(
      type({
        connector_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'enabled?': type('boolean'),
        client_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        client_secret: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        tenant_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'certificate_authorities?': type('string.uuid[]').describe(
          'Certificate authorities which issue device certificates via Intune (Cloud PKI, SCEP or PKCS profiles), used by the endpoint stage to validate certificates. This option has a higher priority than the `client_certificate` option on `Brand`.',
        ),
      }),
    )
    .output(MicrosoftIntuneConnectorSchema),
  deleteEndpointsMicrosoftIntuneConnectorsConnectorUuid: oc
    .route({
      method: 'DELETE',
      path: '/endpoints/microsoft_intune/connectors/{connector_uuid}/',
      tags: ['endpoints'],
      description: 'MicrosoftIntuneConnector Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ connector_uuid: type('string.uuid') })),
  patchEndpointsMicrosoftIntuneConnectorsConnectorUuid: oc
    .route({
      method: 'PATCH',
      path: '/endpoints/microsoft_intune/connectors/{connector_uuid}/',
      tags: ['endpoints'],
      description: 'MicrosoftIntuneConnector Viewset',
    })
    .input(
      type({
        connector_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'enabled?': type('boolean'),
        'client_id?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'client_secret?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'tenant_id?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'certificate_authorities?': type('string.uuid[]').describe(
          'Certificate authorities which issue device certificates via Intune (Cloud PKI, SCEP or PKCS profiles), used by the endpoint stage to validate certificates. This option has a higher priority than the `client_certificate` option on `Brand`.',
        ),
      }),
    )
    .output(MicrosoftIntuneConnectorSchema),
  getEndpointsMicrosoftIntuneConnectorsConnectorUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/endpoints/microsoft_intune/connectors/{connector_uuid}/used_by/',
      tags: ['endpoints'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ connector_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getEnterpriseLicense: oc
    .route({
      method: 'GET',
      path: '/enterprise/license/',
      tags: ['enterprise'],
      description: 'License Viewset',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedLicenseListSchema),
  postEnterpriseLicense: oc
    .route({
      method: 'POST',
      path: '/enterprise/license/',
      tags: ['enterprise'],
      description: 'License Viewset',
      successStatus: 201,
    })
    .input(LicenseRequestSchema)
    .output(LicenseSchema),
  getEnterpriseLicenseLicenseUuid: oc
    .route({
      method: 'GET',
      path: '/enterprise/license/{license_uuid}/',
      tags: ['enterprise'],
      description: 'License Viewset',
    })
    .input(type({ license_uuid: type('string.uuid') }))
    .output(LicenseSchema),
  putEnterpriseLicenseLicenseUuid: oc
    .route({
      method: 'PUT',
      path: '/enterprise/license/{license_uuid}/',
      tags: ['enterprise'],
      description: 'License Viewset',
    })
    .input(
      type({
        license_uuid: type('string.uuid'),
        key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(LicenseSchema),
  deleteEnterpriseLicenseLicenseUuid: oc
    .route({
      method: 'DELETE',
      path: '/enterprise/license/{license_uuid}/',
      tags: ['enterprise'],
      description: 'License Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ license_uuid: type('string.uuid') })),
  patchEnterpriseLicenseLicenseUuid: oc
    .route({
      method: 'PATCH',
      path: '/enterprise/license/{license_uuid}/',
      tags: ['enterprise'],
      description: 'License Viewset',
    })
    .input(
      type({
        license_uuid: type('string.uuid'),
        'key?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(LicenseSchema),
  getEnterpriseLicenseLicenseUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/enterprise/license/{license_uuid}/used_by/',
      tags: ['enterprise'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ license_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getEnterpriseLicenseInstallId: oc
    .route({
      method: 'GET',
      path: '/enterprise/license/install_id/',
      tags: ['enterprise'],
      description: 'Get install_id',
    })
    .output(InstallIDSchema),
  getEnterpriseLicenseSummary: oc
    .route({
      method: 'GET',
      path: '/enterprise/license/summary/',
      tags: ['enterprise'],
      description: 'Get the total license status',
    })
    .input(
      type({
        'cached?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(LicenseSummarySchema),
  getEnterpriseLicenseUserCounts: oc
    .route({
      method: 'GET',
      path: '/enterprise/license/user_counts/',
      tags: ['enterprise'],
      description:
        'Get active user totals and counts for relative or absolute date ranges.\n\nAt least one positive relative count step or a complete absolute range is required.\nRelative and absolute ranges may be combined. Range starts are inclusive and ends are\nexclusive. Counts include currently active, non-anonymous accounts.',
    })
    .input(
      type({
        'count_steps?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            ).array(),
          ).and(type('unknown[] <= 20')),
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(LicenseUserCountsSchema),
  getEventsEvents: oc
    .route({
      method: 'GET',
      path: '/events/events/',
      tags: ['events'],
      description: 'Event Read-Only Viewset',
    })
    .input(
      type({
        'action?': type('string'),
        'actions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EventActionsSchema).array(),
        ),
        'brand_name?': type('string'),
        'client_ip?': type('string'),
        'context_authorized_app?': type('string'),
        'context_device?': type('string'),
        'context_model_app?': type('string'),
        'context_model_name?': type('string'),
        'context_model_pk?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'username?': type('string'),
      }),
    )
    .output(PaginatedEventListSchema),
  postEventsEvents: oc
    .route({
      method: 'POST',
      path: '/events/events/',
      tags: ['events'],
      description: 'Event Read-Only Viewset',
      successStatus: 201,
    })
    .input(EventRequestSchema)
    .output(EventSchema),
  getEventsEventsEventUuid: oc
    .route({
      method: 'GET',
      path: '/events/events/{event_uuid}/',
      tags: ['events'],
      description: 'Event Read-Only Viewset',
    })
    .input(type({ event_uuid: type('string.uuid') }))
    .output(EventSchema),
  putEventsEventsEventUuid: oc
    .route({
      method: 'PUT',
      path: '/events/events/{event_uuid}/',
      tags: ['events'],
      description: 'Event Read-Only Viewset',
    })
    .input(
      type({
        event_uuid: type('string.uuid'),
        'user?': type({ '[string]': 'unknown' }),
        action: EventActionsSchema,
        app: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'context?': type({ '[string]': 'unknown' }),
        'client_ip?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).or('null'),
        'expires?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'brand?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(EventSchema),
  deleteEventsEventsEventUuid: oc
    .route({
      method: 'DELETE',
      path: '/events/events/{event_uuid}/',
      tags: ['events'],
      description: 'Event Read-Only Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ event_uuid: type('string.uuid') })),
  patchEventsEventsEventUuid: oc
    .route({
      method: 'PATCH',
      path: '/events/events/{event_uuid}/',
      tags: ['events'],
      description: 'Event Read-Only Viewset',
    })
    .input(
      type({
        event_uuid: type('string.uuid'),
        'user?': type({ '[string]': 'unknown' }),
        'action?': EventActionsSchema,
        'app?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'context?': type({ '[string]': 'unknown' }),
        'client_ip?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).or('null'),
        'expires?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'brand?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(EventSchema),
  getEventsEventsActions: oc
    .route({
      method: 'GET',
      path: '/events/events/actions/',
      tags: ['events'],
      description: 'Get all actions',
    })
    .output(type(TypeCreateSchema).array()),
  postEventsEventsExport: oc
    .route({
      method: 'POST',
      path: '/events/events/export/',
      tags: ['events'],
      description:
        'Create a data export for this data type. Note that the export is generated asynchronously:\nthis method returns a `DataExport` object that will initially have `completed=false` as well\nas the permanent URL to that object in the `Location` header.\nYou can poll that URL until `completed=true`, at which point the `file_url` property will\ncontain a URL to download',
      successStatus: 201,
    })
    .input(
      type({
        'action?': type('string'),
        'actions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EventActionsSchema).array(),
        ),
        'brand_name?': type('string'),
        'client_ip?': type('string'),
        'context_authorized_app?': type('string'),
        'context_device?': type('string'),
        'context_model_app?': type('string'),
        'context_model_name?': type('string'),
        'context_model_pk?': type('string'),
        'ordering?': type('string'),
        'search?': type('string'),
        'username?': type('string'),
      }),
    )
    .output(DataExportSchema),
  getEventsEventsStats: oc
    .route({
      method: 'GET',
      path: '/events/events/stats/',
      tags: ['events'],
      description: 'Get event stats for specified filters and count steps',
    })
    .input(
      type({
        'action?': type('string'),
        'actions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EventActionsSchema).array(),
        ),
        'brand_name?': type('string'),
        'client_ip?': type('string'),
        'context_authorized_app?': type('string'),
        'context_device?': type('string'),
        'context_model_app?': type('string'),
        'context_model_name?': type('string'),
        'context_model_pk?': type('string'),
        count_steps: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          ).array(),
        ),
        'ordering?': type('string'),
        'search?': type('string'),
        'username?': type('string'),
      }),
    )
    .output(EventStatsSchema),
  getEventsEventsTopPerUser: oc
    .route({
      method: 'GET',
      path: '/events/events/top_per_user/',
      tags: ['events'],
      description: 'Get the top_n events grouped by user count',
    })
    .input(
      type({
        'action?': type('string'),
        'actions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EventActionsSchema).array(),
        ),
        'brand_name?': type('string'),
        'client_ip?': type('string'),
        'context_authorized_app?': type('string'),
        'context_device?': type('string'),
        'context_model_app?': type('string'),
        'context_model_name?': type('string'),
        'context_model_pk?': type('string'),
        'ordering?': type('string'),
        'search?': type('string'),
        'top_n?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'username?': type('string'),
      }),
    )
    .output(type(EventTopPerUserSchema).array()),
  getEventsEventsVolume: oc
    .route({
      method: 'GET',
      path: '/events/events/volume/',
      tags: ['events'],
      description: 'Get event volume for specified filters and timeframe',
    })
    .input(
      type({
        'action?': type('string'),
        'actions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EventActionsSchema).array(),
        ),
        'brand_name?': type('string'),
        'client_ip?': type('string'),
        'context_authorized_app?': type('string'),
        'context_device?': type('string'),
        'context_model_app?': type('string'),
        'context_model_name?': type('string'),
        'context_model_pk?': type('string'),
        'history_days?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': type('string'),
        'search?': type('string'),
        'username?': type('string'),
      }),
    )
    .output(type(EventVolumeSchema).array()),
  getEventsNotifications: oc
    .route({
      method: 'GET',
      path: '/events/notifications/',
      tags: ['events'],
      description: 'Notification Viewset',
    })
    .input(
      type({
        'body?': type('string'),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'event?': type('string.uuid'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'seen?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'severity?': SeverityEnumSchema,
        'user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaginatedNotificationListSchema),
  getEventsNotificationsUuid: oc
    .route({
      method: 'GET',
      path: '/events/notifications/{uuid}/',
      tags: ['events'],
      description: 'Notification Viewset',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(NotificationSchema),
  putEventsNotificationsUuid: oc
    .route({
      method: 'PUT',
      path: '/events/notifications/{uuid}/',
      tags: ['events'],
      description: 'Notification Viewset',
    })
    .input(
      type({
        uuid: type('string.uuid'),
        'hyperlink?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'hyperlink_label?': type('string | null'),
        'event?': EventRequestSchema,
        'seen?': type('boolean'),
      }),
    )
    .output(NotificationSchema),
  deleteEventsNotificationsUuid: oc
    .route({
      method: 'DELETE',
      path: '/events/notifications/{uuid}/',
      tags: ['events'],
      description: 'Notification Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ uuid: type('string.uuid') })),
  patchEventsNotificationsUuid: oc
    .route({
      method: 'PATCH',
      path: '/events/notifications/{uuid}/',
      tags: ['events'],
      description: 'Notification Viewset',
    })
    .input(
      type({
        uuid: type('string.uuid'),
        'hyperlink?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'hyperlink_label?': type('string | null'),
        'event?': EventRequestSchema,
        'seen?': type('boolean'),
      }),
    )
    .output(NotificationSchema),
  getEventsNotificationsUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/events/notifications/{uuid}/used_by/',
      tags: ['events'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  postEventsNotificationsMarkAllSeen: oc.route({
    method: 'POST',
    path: '/events/notifications/mark_all_seen/',
    tags: ['events'],
    description: "Mark all the user's notifications as seen",
    successStatus: 204,
    successDescription: 'Marked tasks as read successfully.',
  }),
  getEventsRules: oc
    .route({
      method: 'GET',
      path: '/events/rules/',
      tags: ['events'],
      description: 'NotificationRule Viewset',
    })
    .input(
      type({
        'destination_group__name?': type('string'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'severity?': SeverityEnumSchema.describe(
          'Controls which severity level the created notifications will have.\n\n',
        ),
      }),
    )
    .output(PaginatedNotificationRuleListSchema),
  postEventsRules: oc
    .route({
      method: 'POST',
      path: '/events/rules/',
      tags: ['events'],
      description: 'NotificationRule Viewset',
      successStatus: 201,
    })
    .input(NotificationRuleRequestSchema)
    .output(NotificationRuleSchema),
  getEventsRulesPbmUuid: oc
    .route({
      method: 'GET',
      path: '/events/rules/{pbm_uuid}/',
      tags: ['events'],
      description: 'NotificationRule Viewset',
    })
    .input(type({ pbm_uuid: type('string.uuid') }))
    .output(NotificationRuleSchema),
  putEventsRulesPbmUuid: oc
    .route({
      method: 'PUT',
      path: '/events/rules/{pbm_uuid}/',
      tags: ['events'],
      description: 'NotificationRule Viewset',
    })
    .input(
      type({
        pbm_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'transports?': type('string.uuid[]').describe(
          'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
        ),
        'severity?': SeverityEnumSchema.describe(
          'Controls which severity level the created notifications will have.',
        ),
        'destination_group?': type('string.uuid | null').describe(
          "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
        ),
        'destination_event_user?': type('boolean').describe(
          'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
        ),
      }),
    )
    .output(NotificationRuleSchema),
  deleteEventsRulesPbmUuid: oc
    .route({
      method: 'DELETE',
      path: '/events/rules/{pbm_uuid}/',
      tags: ['events'],
      description: 'NotificationRule Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ pbm_uuid: type('string.uuid') })),
  patchEventsRulesPbmUuid: oc
    .route({
      method: 'PATCH',
      path: '/events/rules/{pbm_uuid}/',
      tags: ['events'],
      description: 'NotificationRule Viewset',
    })
    .input(
      type({
        pbm_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'transports?': type('string.uuid[]').describe(
          'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
        ),
        'severity?': SeverityEnumSchema.describe(
          'Controls which severity level the created notifications will have.',
        ),
        'destination_group?': type('string.uuid | null').describe(
          "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
        ),
        'destination_event_user?': type('boolean').describe(
          'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
        ),
      }),
    )
    .output(NotificationRuleSchema),
  getEventsRulesPbmUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/events/rules/{pbm_uuid}/used_by/',
      tags: ['events'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ pbm_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getEventsTransports: oc
    .route({
      method: 'GET',
      path: '/events/transports/',
      tags: ['events'],
      description: 'NotificationTransport Viewset',
    })
    .input(
      type({
        'mode?': TransportModeEnumSchema,
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'send_once?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'webhook_url?': type('string'),
      }),
    )
    .output(PaginatedNotificationTransportListSchema),
  postEventsTransports: oc
    .route({
      method: 'POST',
      path: '/events/transports/',
      tags: ['events'],
      description: 'NotificationTransport Viewset',
      successStatus: 201,
    })
    .input(NotificationTransportRequestSchema)
    .output(NotificationTransportSchema),
  getEventsTransportsUuid: oc
    .route({
      method: 'GET',
      path: '/events/transports/{uuid}/',
      tags: ['events'],
      description: 'NotificationTransport Viewset',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(NotificationTransportSchema),
  putEventsTransportsUuid: oc
    .route({
      method: 'PUT',
      path: '/events/transports/{uuid}/',
      tags: ['events'],
      description: 'NotificationTransport Viewset',
    })
    .input(
      type({
        uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'mode?': TransportModeEnumSchema,
        'webhook_url?': type('string.url'),
        'webhook_ca?': type('string.uuid | null').describe(
          'When set, the selected certificate is used to validate the certificate of the webhook server.',
        ),
        'webhook_mapping_body?': type('string.uuid | null').describe(
          'Customize the body of the request. Mapping should return data that is JSON-serializable.',
        ),
        'webhook_mapping_headers?': type('string.uuid | null').describe(
          'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
        ),
        'email_subject_prefix?': type('string'),
        'email_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'send_once?': type('boolean').describe(
          'Only send notification once, for example when sending a webhook into a chat channel.',
        ),
      }),
    )
    .output(NotificationTransportSchema),
  deleteEventsTransportsUuid: oc
    .route({
      method: 'DELETE',
      path: '/events/transports/{uuid}/',
      tags: ['events'],
      description: 'NotificationTransport Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ uuid: type('string.uuid') })),
  patchEventsTransportsUuid: oc
    .route({
      method: 'PATCH',
      path: '/events/transports/{uuid}/',
      tags: ['events'],
      description: 'NotificationTransport Viewset',
    })
    .input(
      type({
        uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'mode?': TransportModeEnumSchema,
        'webhook_url?': type('string.url'),
        'webhook_ca?': type('string.uuid | null').describe(
          'When set, the selected certificate is used to validate the certificate of the webhook server.',
        ),
        'webhook_mapping_body?': type('string.uuid | null').describe(
          'Customize the body of the request. Mapping should return data that is JSON-serializable.',
        ),
        'webhook_mapping_headers?': type('string.uuid | null').describe(
          'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
        ),
        'email_subject_prefix?': type('string'),
        'email_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'send_once?': type('boolean').describe(
          'Only send notification once, for example when sending a webhook into a chat channel.',
        ),
      }),
    )
    .output(NotificationTransportSchema),
  postEventsTransportsUuidTest: oc
    .route({
      method: 'POST',
      path: '/events/transports/{uuid}/test/',
      tags: ['events'],
      description:
        'Send example notification using selected transport. Requires\nModify permissions.',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(NotificationTransportTestSchema),
  getEventsTransportsUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/events/transports/{uuid}/used_by/',
      tags: ['events'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getFlowsBindings: oc
    .route({
      method: 'GET',
      path: '/flows/bindings/',
      tags: ['flows'],
      description: 'FlowStageBinding Viewset',
    })
    .input(
      type({
        'evaluate_on_plan?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fsb_uuid?': type('string.uuid'),
        'invalid_response_action?': InvalidResponseActionEnumSchema.describe(
          'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.\n\n',
        ),
        'order?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pbm_uuid?': type('string.uuid'),
        'policies?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        're_evaluate_policies?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'search?': type('string'),
        'stage?': type('string.uuid'),
        'target?': type('string.uuid'),
      }),
    )
    .output(PaginatedFlowStageBindingListSchema),
  postFlowsBindings: oc
    .route({
      method: 'POST',
      path: '/flows/bindings/',
      tags: ['flows'],
      description: 'FlowStageBinding Viewset',
      successStatus: 201,
    })
    .input(FlowStageBindingRequestSchema)
    .output(FlowStageBindingSchema),
  getFlowsBindingsFsbUuid: oc
    .route({
      method: 'GET',
      path: '/flows/bindings/{fsb_uuid}/',
      tags: ['flows'],
      description: 'FlowStageBinding Viewset',
    })
    .input(type({ fsb_uuid: type('string.uuid') }))
    .output(FlowStageBindingSchema),
  putFlowsBindingsFsbUuid: oc
    .route({
      method: 'PUT',
      path: '/flows/bindings/{fsb_uuid}/',
      tags: ['flows'],
      description: 'FlowStageBinding Viewset',
    })
    .input(
      type({
        fsb_uuid: type('string.uuid'),
        target: type('string.uuid'),
        stage: type('string.uuid'),
        'evaluate_on_plan?': type('boolean').describe(
          'Evaluate policies during the Flow planning process.',
        ),
        're_evaluate_policies?': type('boolean').describe(
          'Evaluate policies when the Stage is presented to the user.',
        ),
        order: type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        'invalid_response_action?': InvalidResponseActionEnumSchema.describe(
          'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.',
        ),
      }),
    )
    .output(FlowStageBindingSchema),
  deleteFlowsBindingsFsbUuid: oc
    .route({
      method: 'DELETE',
      path: '/flows/bindings/{fsb_uuid}/',
      tags: ['flows'],
      description: 'FlowStageBinding Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ fsb_uuid: type('string.uuid') })),
  patchFlowsBindingsFsbUuid: oc
    .route({
      method: 'PATCH',
      path: '/flows/bindings/{fsb_uuid}/',
      tags: ['flows'],
      description: 'FlowStageBinding Viewset',
    })
    .input(
      type({
        fsb_uuid: type('string.uuid'),
        'target?': type('string.uuid'),
        'stage?': type('string.uuid'),
        'evaluate_on_plan?': type('boolean').describe(
          'Evaluate policies during the Flow planning process.',
        ),
        're_evaluate_policies?': type('boolean').describe(
          'Evaluate policies when the Stage is presented to the user.',
        ),
        'order?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        'invalid_response_action?': InvalidResponseActionEnumSchema.describe(
          'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.',
        ),
      }),
    )
    .output(FlowStageBindingSchema),
  getFlowsBindingsFsbUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/flows/bindings/{fsb_uuid}/used_by/',
      tags: ['flows'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ fsb_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getFlowsExecutorFlowSlug: oc
    .route({
      method: 'GET',
      path: '/flows/executor/{flow_slug}/',
      tags: ['flows'],
      description: 'Get the next pending challenge from the currently active flow.',
    })
    .input(type({ flow_slug: type('string'), query: type('string') }))
    .output(ChallengeTypesSchema),
  postFlowsExecutorFlowSlug: oc
    .route({
      method: 'POST',
      path: '/flows/executor/{flow_slug}/',
      tags: ['flows'],
      description: 'Solve the previously retrieved challenge and advanced to the next stage.',
    })
    .input(type({ flow_slug: type('string'), query: type('string') }))
    .output(ChallengeTypesSchema),
  getFlowsInspectorFlowSlug: oc
    .route({
      method: 'GET',
      path: '/flows/inspector/{flow_slug}/',
      tags: ['flows'],
      description: 'Get current flow state and record it',
    })
    .input(type({ flow_slug: type('string') }))
    .output(FlowInspectionSchema),
  getFlowsInstances: oc
    .route({
      method: 'GET',
      path: '/flows/instances/',
      tags: ['flows'],
      description: 'Flow Viewset',
    })
    .input(
      type({
        'denied_action?': DeniedActionEnumSchema.describe(
          'Configure what should happen when a flow denies access to a user.\n\n',
        ),
        'designation?': FlowDesignationEnumSchema.describe(
          'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.\n\n',
        ),
        'flow_uuid?': type('string.uuid'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'slug?': type('string'),
      }),
    )
    .output(PaginatedFlowListSchema),
  postFlowsInstances: oc
    .route({
      method: 'POST',
      path: '/flows/instances/',
      tags: ['flows'],
      description: 'Flow Viewset',
      successStatus: 201,
    })
    .input(FlowRequestSchema)
    .output(FlowSchema),
  getFlowsInstancesSlug: oc
    .route({
      method: 'GET',
      path: '/flows/instances/{slug}/',
      tags: ['flows'],
      description: 'Flow Viewset',
    })
    .input(type({ slug: type('string').describe('Visible in the URL.') }))
    .output(FlowSchema),
  putFlowsInstancesSlug: oc
    .route({
      method: 'PUT',
      path: '/flows/instances/{slug}/',
      tags: ['flows'],
      description: 'Flow Viewset',
    })
    .input(
      type({
        slug: type('string').describe('Visible in the URL.'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        title: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Shown as the Title in Flow pages.'),
        designation: FlowDesignationEnumSchema.describe(
          'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
        ),
        'background?': type('string').describe('Background shown during execution'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        'compatibility_mode?': type('boolean').describe(
          'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
        ),
        'layout?': FlowLayoutEnumSchema,
        'denied_action?': DeniedActionEnumSchema.describe(
          'Configure what should happen when a flow denies access to a user.',
        ),
        'authentication?': AuthenticationEnumSchema.describe(
          'Required level of authentication and authorization to access a flow.',
        ),
      }),
    )
    .output(FlowSchema),
  deleteFlowsInstancesSlug: oc
    .route({
      method: 'DELETE',
      path: '/flows/instances/{slug}/',
      tags: ['flows'],
      description: 'Flow Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ slug: type('string').describe('Visible in the URL.') })),
  patchFlowsInstancesSlug: oc
    .route({
      method: 'PATCH',
      path: '/flows/instances/{slug}/',
      tags: ['flows'],
      description: 'Flow Viewset',
    })
    .input(
      type({
        slug: type('string').describe('Visible in the URL.'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'title?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Shown as the Title in Flow pages.'),
        'designation?': FlowDesignationEnumSchema.describe(
          'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
        ),
        'background?': type('string').describe('Background shown during execution'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        'compatibility_mode?': type('boolean').describe(
          'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
        ),
        'layout?': FlowLayoutEnumSchema,
        'denied_action?': DeniedActionEnumSchema.describe(
          'Configure what should happen when a flow denies access to a user.',
        ),
        'authentication?': AuthenticationEnumSchema.describe(
          'Required level of authentication and authorization to access a flow.',
        ),
      }),
    )
    .output(FlowSchema),
  getFlowsInstancesSlugDiagram: oc
    .route({
      method: 'GET',
      path: '/flows/instances/{slug}/diagram/',
      tags: ['flows'],
      description: 'Return the graph of flow with slug `slug`, for the client to render',
    })
    .input(type({ slug: type('string').describe('Visible in the URL.') }))
    .output(FlowDiagramSchema),
  getFlowsInstancesSlugExecute: oc
    .route({
      method: 'GET',
      path: '/flows/instances/{slug}/execute/',
      tags: ['flows'],
      description: 'Execute flow for current user',
    })
    .input(type({ slug: type('string').describe('Visible in the URL.') }))
    .output(LinkSchema),
  getFlowsInstancesSlugExport: oc
    .route({
      method: 'GET',
      path: '/flows/instances/{slug}/export/',
      tags: ['flows'],
      description: 'Export flow to .yaml file',
    })
    .input(type({ slug: type('string').describe('Visible in the URL.') }))
    .output(type('File')),
  getFlowsInstancesSlugUsedBy: oc
    .route({
      method: 'GET',
      path: '/flows/instances/{slug}/used_by/',
      tags: ['flows'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ slug: type('string').describe('Visible in the URL.') }))
    .output(type(UsedBySchema).array()),
  postFlowsInstancesCacheClear: oc.route({
    method: 'POST',
    path: '/flows/instances/cache_clear/',
    tags: ['flows'],
    description: 'Clear flow cache',
    successStatus: 204,
    successDescription: 'Successfully cleared cache',
  }),
  getFlowsInstancesCacheInfo: oc
    .route({
      method: 'GET',
      path: '/flows/instances/cache_info/',
      tags: ['flows'],
      description: 'Info about cached flows',
    })
    .output(CacheSchema),
  postLifecycleIterations: oc
    .route({
      method: 'POST',
      path: '/lifecycle/iterations/',
      tags: ['lifecycle'],
      description:
        'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
      successStatus: 201,
    })
    .input(LifecycleIterationRequestSchema)
    .output(LifecycleIterationSchema),
  getLifecycleIterationsLatestContentTypeObjectId: oc
    .route({
      method: 'GET',
      path: '/lifecycle/iterations/latest/{content_type}/{object_id}/',
      tags: ['lifecycle'],
      description:
        'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
    })
    .input(
      type({
        content_type: type('string').and(/^[^\/]+$/),
        object_id: type('string').and(/^[^\/]+$/),
        'ordering?': type('string'),
        'search?': type('string'),
        'user_is_reviewer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(LifecycleIterationSchema).array()),
  getLifecycleIterationsOpen: oc
    .route({
      method: 'GET',
      path: '/lifecycle/iterations/open/',
      tags: ['lifecycle'],
      description:
        'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
    })
    .input(
      type({
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'user_is_reviewer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(PaginatedLifecycleIterationListSchema),
  postLifecycleReviews: oc
    .route({
      method: 'POST',
      path: '/lifecycle/reviews/',
      tags: ['lifecycle'],
      description:
        'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
      successStatus: 201,
    })
    .input(ReviewRequestSchema)
    .output(ReviewSchema),
  getLifecycleRules: oc
    .route({ method: 'GET', path: '/lifecycle/rules/', tags: ['lifecycle'] })
    .input(
      type({
        'content_type__model?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedLifecycleRuleListSchema),
  postLifecycleRules: oc
    .route({ method: 'POST', path: '/lifecycle/rules/', tags: ['lifecycle'], successStatus: 201 })
    .input(LifecycleRuleRequestSchema)
    .output(LifecycleRuleSchema),
  getLifecycleRulesId: oc
    .route({ method: 'GET', path: '/lifecycle/rules/{id}/', tags: ['lifecycle'] })
    .input(type({ id: type('string.uuid') }))
    .output(LifecycleRuleSchema),
  putLifecycleRulesId: oc
    .route({ method: 'PUT', path: '/lifecycle/rules/{id}/', tags: ['lifecycle'] })
    .input(
      type({
        id: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        content_type: ContentTypeEnumSchema,
        'object_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).or('null'),
        'interval?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'grace_period?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'reviewer_groups?': type('string.uuid[]'),
        'min_reviewers?': type('number.integer >= 0 & number.integer <= 32767'),
        'min_reviewers_is_per_group?': type('boolean'),
        reviewers: type('string.uuid[]'),
        'notification_transports?': type('string.uuid[]').describe(
          'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
        ),
      }),
    )
    .output(LifecycleRuleSchema),
  deleteLifecycleRulesId: oc
    .route({
      method: 'DELETE',
      path: '/lifecycle/rules/{id}/',
      tags: ['lifecycle'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ id: type('string.uuid') })),
  patchLifecycleRulesId: oc
    .route({ method: 'PATCH', path: '/lifecycle/rules/{id}/', tags: ['lifecycle'] })
    .input(
      type({
        id: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'content_type?': ContentTypeEnumSchema,
        'object_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).or('null'),
        'interval?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'grace_period?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'reviewer_groups?': type('string.uuid[]'),
        'min_reviewers?': type('number.integer >= 0 & number.integer <= 32767'),
        'min_reviewers_is_per_group?': type('boolean'),
        'reviewers?': type('string.uuid[]'),
        'notification_transports?': type('string.uuid[]').describe(
          'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
        ),
      }),
    )
    .output(LifecycleRuleSchema),
  getLifecycleUserExpirationRules: oc
    .route({
      method: 'GET',
      path: '/lifecycle/user_expiration_rules/',
      tags: ['lifecycle'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        'action?': OffboardingActionEnumSchema,
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'group?': type('string.uuid'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pbm_uuid?': type('string.uuid'),
        'search?': type('string'),
      }),
    )
    .output(PaginatedUserExpirationRuleListSchema),
  postLifecycleUserExpirationRules: oc
    .route({
      method: 'POST',
      path: '/lifecycle/user_expiration_rules/',
      tags: ['lifecycle'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      successStatus: 201,
    })
    .input(UserExpirationRuleRequestSchema)
    .output(UserExpirationRuleSchema),
  getLifecycleUserExpirationRulesId: oc
    .route({
      method: 'GET',
      path: '/lifecycle/user_expiration_rules/{id}/',
      tags: ['lifecycle'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(type({ id: type('string.uuid') }))
    .output(UserExpirationRuleSchema),
  putLifecycleUserExpirationRulesId: oc
    .route({
      method: 'PUT',
      path: '/lifecycle/user_expiration_rules/{id}/',
      tags: ['lifecycle'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        id: type('string.uuid'),
        'pk?': type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'enabled?': type('boolean'),
        'activity_basis?': ActivityBasisEnumSchema.describe(
          'Measure inactivity from the last login or successful user activity.',
        ),
        'group?': type('string.uuid | null').describe(
          'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
        ),
        'user_types?': type(UserTypeEnumSchema)
          .array()
          .describe('Only expire users of these types. Service accounts are excluded by default.'),
        'inactivity_duration?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('How long a user may be inactive before they are expired.'),
        'action?': OffboardingActionEnumSchema,
        'revoke_sessions?': type('boolean'),
        'revoke_tokens?': type('boolean'),
        'warn_before?': type('string | null').describe(
          'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
        ),
        'notification_transports?': type('string.uuid[]').describe(
          'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
        ),
        'exclude_superusers?': type('boolean').describe(
          'Never expire members of a superuser group.',
        ),
        'policy_engine_mode?': PolicyEngineModeSchema,
      }),
    )
    .output(UserExpirationRuleSchema),
  deleteLifecycleUserExpirationRulesId: oc
    .route({
      method: 'DELETE',
      path: '/lifecycle/user_expiration_rules/{id}/',
      tags: ['lifecycle'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ id: type('string.uuid') })),
  patchLifecycleUserExpirationRulesId: oc
    .route({
      method: 'PATCH',
      path: '/lifecycle/user_expiration_rules/{id}/',
      tags: ['lifecycle'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        id: type('string.uuid'),
        'pk?': type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'enabled?': type('boolean'),
        'activity_basis?': ActivityBasisEnumSchema.describe(
          'Measure inactivity from the last login or successful user activity.',
        ),
        'group?': type('string.uuid | null').describe(
          'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
        ),
        'user_types?': type(UserTypeEnumSchema)
          .array()
          .describe('Only expire users of these types. Service accounts are excluded by default.'),
        'inactivity_duration?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('How long a user may be inactive before they are expired.'),
        'action?': OffboardingActionEnumSchema,
        'revoke_sessions?': type('boolean'),
        'revoke_tokens?': type('boolean'),
        'warn_before?': type('string | null').describe(
          'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
        ),
        'notification_transports?': type('string.uuid[]').describe(
          'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
        ),
        'exclude_superusers?': type('boolean').describe(
          'Never expire members of a superuser group.',
        ),
        'policy_engine_mode?': PolicyEngineModeSchema,
      }),
    )
    .output(UserExpirationRuleSchema),
  getLifecycleUserExpirationRulesIdPreview: oc
    .route({
      method: 'GET',
      path: '/lifecycle/user_expiration_rules/{id}/preview/',
      tags: ['lifecycle'],
      description:
        'Preview new offboardings and changes to pending rows if this rule is enabled.\n\nPOST accepts unsaved edits to the rule. Neither method saves the rule, changes\noffboardings, or sends warnings. Existing policy bindings still apply.',
    })
    .input(type({ id: type('string.uuid') }))
    .output(UserExpirationRulePreviewSchema),
  postLifecycleUserExpirationRulesIdPreview: oc
    .route({
      method: 'POST',
      path: '/lifecycle/user_expiration_rules/{id}/preview/',
      tags: ['lifecycle'],
      description:
        'Preview new offboardings and changes to pending rows if this rule is enabled.\n\nPOST accepts unsaved edits to the rule. Neither method saves the rule, changes\noffboardings, or sends warnings. Existing policy bindings still apply.',
    })
    .input(
      type({
        id: type('string.uuid'),
        'pk?': type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'enabled?': type('boolean'),
        'activity_basis?': ActivityBasisEnumSchema.describe(
          'Measure inactivity from the last login or successful user activity.',
        ),
        'group?': type('string.uuid | null').describe(
          'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
        ),
        'user_types?': type(UserTypeEnumSchema)
          .array()
          .describe('Only expire users of these types. Service accounts are excluded by default.'),
        'inactivity_duration?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('How long a user may be inactive before they are expired.'),
        'action?': OffboardingActionEnumSchema,
        'revoke_sessions?': type('boolean'),
        'revoke_tokens?': type('boolean'),
        'warn_before?': type('string | null').describe(
          'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
        ),
        'notification_transports?': type('string.uuid[]').describe(
          'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
        ),
        'exclude_superusers?': type('boolean').describe(
          'Never expire members of a superuser group.',
        ),
        'policy_engine_mode?': PolicyEngineModeSchema,
      }),
    )
    .output(UserExpirationRulePreviewSchema),
  getLifecycleUserExpirationRulesIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/lifecycle/user_expiration_rules/{id}/used_by/',
      tags: ['lifecycle'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getLifecycleUserOffboarding: oc
    .route({ method: 'GET', path: '/lifecycle/user_offboarding/', tags: ['lifecycle'] })
    .input(
      type({
        'action?': OffboardingActionEnumSchema,
        'generated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rule?': type('string.uuid'),
        'rule__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': type('string'),
        'status?': OffboardingStatusEnumSchema,
        'user__uuid?': type('string.uuid'),
      }),
    )
    .output(PaginatedUserOffboardingListSchema),
  postLifecycleUserOffboarding: oc
    .route({
      method: 'POST',
      path: '/lifecycle/user_offboarding/',
      tags: ['lifecycle'],
      successStatus: 201,
    })
    .input(UserOffboardingRequestSchema)
    .output(UserOffboardingSchema),
  getLifecycleUserOffboardingId: oc
    .route({ method: 'GET', path: '/lifecycle/user_offboarding/{id}/', tags: ['lifecycle'] })
    .input(type({ id: type('string.uuid') }))
    .output(UserOffboardingSchema),
  deleteLifecycleUserOffboardingId: oc
    .route({
      method: 'DELETE',
      path: '/lifecycle/user_offboarding/{id}/',
      tags: ['lifecycle'],
      description:
        'Cancel a pending offboarding instead of deleting the record.\n\nThe row is retained (as `CANCELED`) so the offboarding stays visible in\nthe audit history; deletion would erase who scheduled and cancelled it.\nYou cannot cancel an offboarding that targets you.',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ id: type('string.uuid') })),
  getManagedBlueprints: oc
    .route({
      method: 'GET',
      path: '/managed/blueprints/',
      tags: ['managed'],
      description: 'Blueprint instances',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': type('string'),
        'search?': type('string'),
      }),
    )
    .output(PaginatedBlueprintInstanceListSchema),
  postManagedBlueprints: oc
    .route({
      method: 'POST',
      path: '/managed/blueprints/',
      tags: ['managed'],
      description: 'Blueprint instances',
      successStatus: 201,
    })
    .input(BlueprintInstanceRequestSchema)
    .output(BlueprintInstanceSchema),
  getManagedBlueprintsInstanceUuid: oc
    .route({
      method: 'GET',
      path: '/managed/blueprints/{instance_uuid}/',
      tags: ['managed'],
      description: 'Blueprint instances',
    })
    .input(type({ instance_uuid: type('string.uuid') }))
    .output(BlueprintInstanceSchema),
  putManagedBlueprintsInstanceUuid: oc
    .route({
      method: 'PUT',
      path: '/managed/blueprints/{instance_uuid}/',
      tags: ['managed'],
      description: 'Blueprint instances',
    })
    .input(
      type({
        instance_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'path?': type('string'),
        'context?': type({ '[string]': 'unknown' }),
        'enabled?': type('boolean'),
        'content?': type('string'),
      }),
    )
    .output(BlueprintInstanceSchema),
  deleteManagedBlueprintsInstanceUuid: oc
    .route({
      method: 'DELETE',
      path: '/managed/blueprints/{instance_uuid}/',
      tags: ['managed'],
      description: 'Blueprint instances',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ instance_uuid: type('string.uuid') })),
  patchManagedBlueprintsInstanceUuid: oc
    .route({
      method: 'PATCH',
      path: '/managed/blueprints/{instance_uuid}/',
      tags: ['managed'],
      description: 'Blueprint instances',
    })
    .input(
      type({
        instance_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'path?': type('string'),
        'context?': type({ '[string]': 'unknown' }),
        'enabled?': type('boolean'),
        'content?': type('string'),
      }),
    )
    .output(BlueprintInstanceSchema),
  postManagedBlueprintsInstanceUuidApply: oc
    .route({
      method: 'POST',
      path: '/managed/blueprints/{instance_uuid}/apply/',
      tags: ['managed'],
      description: 'Apply a blueprint',
    })
    .input(type({ instance_uuid: type('string.uuid') }))
    .output(BlueprintInstanceSchema),
  getManagedBlueprintsInstanceUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/managed/blueprints/{instance_uuid}/used_by/',
      tags: ['managed'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ instance_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getManagedBlueprintsAvailable: oc
    .route({
      method: 'GET',
      path: '/managed/blueprints/available/',
      tags: ['managed'],
      description: 'Get blueprints',
    })
    .output(type(BlueprintFileSchema).array()),
  postManagedBlueprintsImport: oc
    .route({
      method: 'POST',
      path: '/managed/blueprints/import/',
      tags: ['managed'],
      description:
        'Import blueprint from .yaml file and apply it once, without creating an instance',
    })
    .output(BlueprintImportResultSchema),
  postManagedBlueprintsValidate: oc
    .route({
      method: 'POST',
      path: '/managed/blueprints/validate/',
      tags: ['managed'],
      description: 'Validate blueprint from .yaml file and return any errors',
    })
    .output(BlueprintImportResultSchema),
  getOauth2AccessTokens: oc
    .route({
      method: 'GET',
      path: '/oauth2/access_tokens/',
      tags: ['oauth2'],
      description: 'AccessToken Viewset',
    })
    .input(
      type({
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'provider?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaginatedTokenModelListSchema),
  getOauth2AccessTokensId: oc
    .route({
      method: 'GET',
      path: '/oauth2/access_tokens/{id}/',
      tags: ['oauth2'],
      description: 'AccessToken Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(TokenModelSchema),
  deleteOauth2AccessTokensId: oc
    .route({
      method: 'DELETE',
      path: '/oauth2/access_tokens/{id}/',
      tags: ['oauth2'],
      description: 'AccessToken Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getOauth2AccessTokensIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/oauth2/access_tokens/{id}/used_by/',
      tags: ['oauth2'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getOauth2AuthorizationCodes: oc
    .route({
      method: 'GET',
      path: '/oauth2/authorization_codes/',
      tags: ['oauth2'],
      description: 'AuthorizationCode Viewset',
    })
    .input(
      type({
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'provider?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaginatedExpiringBaseGrantModelListSchema),
  getOauth2AuthorizationCodesId: oc
    .route({
      method: 'GET',
      path: '/oauth2/authorization_codes/{id}/',
      tags: ['oauth2'],
      description: 'AuthorizationCode Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ExpiringBaseGrantModelSchema),
  deleteOauth2AuthorizationCodesId: oc
    .route({
      method: 'DELETE',
      path: '/oauth2/authorization_codes/{id}/',
      tags: ['oauth2'],
      description: 'AuthorizationCode Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getOauth2AuthorizationCodesIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/oauth2/authorization_codes/{id}/used_by/',
      tags: ['oauth2'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getOauth2RefreshTokens: oc
    .route({
      method: 'GET',
      path: '/oauth2/refresh_tokens/',
      tags: ['oauth2'],
      description: 'RefreshToken Viewset',
    })
    .input(
      type({
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'provider?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaginatedTokenModelListSchema),
  getOauth2RefreshTokensId: oc
    .route({
      method: 'GET',
      path: '/oauth2/refresh_tokens/{id}/',
      tags: ['oauth2'],
      description: 'RefreshToken Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(TokenModelSchema),
  deleteOauth2RefreshTokensId: oc
    .route({
      method: 'DELETE',
      path: '/oauth2/refresh_tokens/{id}/',
      tags: ['oauth2'],
      description: 'RefreshToken Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getOauth2RefreshTokensIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/oauth2/refresh_tokens/{id}/used_by/',
      tags: ['oauth2'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getOutpostsInstances: oc
    .route({
      method: 'GET',
      path: '/outposts/instances/',
      tags: ['outposts'],
      description: 'Outpost Viewset',
    })
    .input(
      type({
        'managed__icontains?': type('string'),
        'managed__iexact?': type('string'),
        'name__icontains?': type('string'),
        'name__iexact?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'providers__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'providers_by_pk?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'search?': type('string'),
        'service_connection__name__icontains?': type('string'),
        'service_connection__name__iexact?': type('string'),
      }),
    )
    .output(PaginatedOutpostListSchema),
  postOutpostsInstances: oc
    .route({
      method: 'POST',
      path: '/outposts/instances/',
      tags: ['outposts'],
      description: 'Outpost Viewset',
      successStatus: 201,
    })
    .input(OutpostRequestSchema)
    .output(OutpostSchema),
  getOutpostsInstancesUuid: oc
    .route({
      method: 'GET',
      path: '/outposts/instances/{uuid}/',
      tags: ['outposts'],
      description: 'Outpost Viewset',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(OutpostSchema),
  putOutpostsInstancesUuid: oc
    .route({
      method: 'PUT',
      path: '/outposts/instances/{uuid}/',
      tags: ['outposts'],
      description: 'Outpost Viewset',
    })
    .input(
      type({
        uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        type: OutpostTypeEnumSchema,
        providers: type('number.integer[]'),
        'service_connection?': type('string.uuid | null').describe(
          'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
        ),
        config: type({ '[string]': 'unknown' }),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
      }),
    )
    .output(OutpostSchema),
  deleteOutpostsInstancesUuid: oc
    .route({
      method: 'DELETE',
      path: '/outposts/instances/{uuid}/',
      tags: ['outposts'],
      description: 'Outpost Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ uuid: type('string.uuid') })),
  patchOutpostsInstancesUuid: oc
    .route({
      method: 'PATCH',
      path: '/outposts/instances/{uuid}/',
      tags: ['outposts'],
      description: 'Outpost Viewset',
    })
    .input(
      type({
        uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'type?': OutpostTypeEnumSchema,
        'providers?': type('number.integer[]'),
        'service_connection?': type('string.uuid | null').describe(
          'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
        ),
        'config?': type({ '[string]': 'unknown' }),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
      }),
    )
    .output(OutpostSchema),
  getOutpostsInstancesUuidHealth: oc
    .route({
      method: 'GET',
      path: '/outposts/instances/{uuid}/health/',
      tags: ['outposts'],
      description: 'Get outposts current health',
    })
    .input(
      type({
        uuid: type('string.uuid'),
        'managed__icontains?': type('string'),
        'managed__iexact?': type('string'),
        'name__icontains?': type('string'),
        'name__iexact?': type('string'),
        'ordering?': type('string'),
        'providers__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'providers_by_pk?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'search?': type('string'),
        'service_connection__name__icontains?': type('string'),
        'service_connection__name__iexact?': type('string'),
      }),
    )
    .output(type(OutpostHealthSchema).array()),
  postOutpostsInstancesUuidRebuildPermissions: oc
    .route({
      method: 'POST',
      path: '/outposts/instances/{uuid}/rebuild_permissions/',
      tags: ['outposts'],
      description: "Delete and recreate all permissions of the outpost's service account",
      successStatus: 204,
      successDescription: 'Permissions rebuilt',
    })
    .input(type({ uuid: type('string.uuid') })),
  getOutpostsInstancesUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/outposts/instances/{uuid}/used_by/',
      tags: ['outposts'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getOutpostsInstancesDefaultSettings: oc
    .route({
      method: 'GET',
      path: '/outposts/instances/default_settings/',
      tags: ['outposts'],
      description: 'Global default outpost config',
    })
    .output(OutpostDefaultConfigSchema),
  getOutpostsLdap: oc
    .route({
      method: 'GET',
      path: '/outposts/ldap/',
      tags: ['outposts'],
      description: 'LDAPProvider Viewset',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedLDAPOutpostConfigListSchema),
  getOutpostsLdapIdCheckAccess: oc
    .route({
      method: 'GET',
      path: '/outposts/ldap/{id}/check_access/',
      tags: ['outposts'],
      description: 'Check access to a single application by slug',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'app_slug?': type('string'),
      }),
    )
    .output(LDAPCheckAccessSchema),
  getOutpostsProxy: oc
    .route({
      method: 'GET',
      path: '/outposts/proxy/',
      tags: ['outposts'],
      description: 'ProxyProvider Viewset',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedProxyOutpostConfigListSchema),
  getOutpostsRadius: oc
    .route({
      method: 'GET',
      path: '/outposts/radius/',
      tags: ['outposts'],
      description: 'RadiusProvider Viewset',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedRadiusOutpostConfigListSchema),
  getOutpostsRadiusIdCheckAccess: oc
    .route({
      method: 'GET',
      path: '/outposts/radius/{id}/check_access/',
      tags: ['outposts'],
      description: 'Check access to a single application by slug',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'app_slug?': type('string'),
      }),
    )
    .output(RadiusCheckAccessSchema),
  getOutpostsServiceConnectionsAll: oc
    .route({
      method: 'GET',
      path: '/outposts/service_connections/all/',
      tags: ['outposts'],
      description: 'ServiceConnection Viewset',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedServiceConnectionListSchema),
  getOutpostsServiceConnectionsAllUuid: oc
    .route({
      method: 'GET',
      path: '/outposts/service_connections/all/{uuid}/',
      tags: ['outposts'],
      description: 'ServiceConnection Viewset',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(ServiceConnectionSchema),
  deleteOutpostsServiceConnectionsAllUuid: oc
    .route({
      method: 'DELETE',
      path: '/outposts/service_connections/all/{uuid}/',
      tags: ['outposts'],
      description: 'ServiceConnection Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ uuid: type('string.uuid') })),
  getOutpostsServiceConnectionsAllUuidState: oc
    .route({
      method: 'GET',
      path: '/outposts/service_connections/all/{uuid}/state/',
      tags: ['outposts'],
      description: "Get the service connection's state",
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(ServiceConnectionStateSchema),
  getOutpostsServiceConnectionsAllUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/outposts/service_connections/all/{uuid}/used_by/',
      tags: ['outposts'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getOutpostsServiceConnectionsAllTypes: oc
    .route({
      method: 'GET',
      path: '/outposts/service_connections/all/types/',
      tags: ['outposts'],
      description: 'Get all creatable types',
    })
    .output(type(TypeCreateSchema).array()),
  getOutpostsServiceConnectionsDocker: oc
    .route({
      method: 'GET',
      path: '/outposts/service_connections/docker/',
      tags: ['outposts'],
      description: 'DockerServiceConnection Viewset',
    })
    .input(
      type({
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'tls_authentication?': type('string.uuid'),
        'tls_verification?': type('string.uuid'),
        'url?': type('string'),
      }),
    )
    .output(PaginatedDockerServiceConnectionListSchema),
  postOutpostsServiceConnectionsDocker: oc
    .route({
      method: 'POST',
      path: '/outposts/service_connections/docker/',
      tags: ['outposts'],
      description: 'DockerServiceConnection Viewset',
      successStatus: 201,
    })
    .input(DockerServiceConnectionRequestSchema)
    .output(DockerServiceConnectionSchema),
  getOutpostsServiceConnectionsDockerUuid: oc
    .route({
      method: 'GET',
      path: '/outposts/service_connections/docker/{uuid}/',
      tags: ['outposts'],
      description: 'DockerServiceConnection Viewset',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(DockerServiceConnectionSchema),
  putOutpostsServiceConnectionsDockerUuid: oc
    .route({
      method: 'PUT',
      path: '/outposts/service_connections/docker/{uuid}/',
      tags: ['outposts'],
      description: 'DockerServiceConnection Viewset',
    })
    .input(
      type({
        uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'local?': type('boolean').describe(
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
          ),
        'tls_verification?': type('string.uuid | null').describe(
          "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
        ),
        'tls_authentication?': type('string.uuid | null').describe(
          'Certificate/Key used for authentication. Can be left empty for no authentication.',
        ),
      }),
    )
    .output(DockerServiceConnectionSchema),
  deleteOutpostsServiceConnectionsDockerUuid: oc
    .route({
      method: 'DELETE',
      path: '/outposts/service_connections/docker/{uuid}/',
      tags: ['outposts'],
      description: 'DockerServiceConnection Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ uuid: type('string.uuid') })),
  patchOutpostsServiceConnectionsDockerUuid: oc
    .route({
      method: 'PATCH',
      path: '/outposts/service_connections/docker/{uuid}/',
      tags: ['outposts'],
      description: 'DockerServiceConnection Viewset',
    })
    .input(
      type({
        uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'local?': type('boolean').describe(
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
        ),
        'url?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
          ),
        'tls_verification?': type('string.uuid | null').describe(
          "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
        ),
        'tls_authentication?': type('string.uuid | null').describe(
          'Certificate/Key used for authentication. Can be left empty for no authentication.',
        ),
      }),
    )
    .output(DockerServiceConnectionSchema),
  getOutpostsServiceConnectionsDockerUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/outposts/service_connections/docker/{uuid}/used_by/',
      tags: ['outposts'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getOutpostsServiceConnectionsKubernetes: oc
    .route({
      method: 'GET',
      path: '/outposts/service_connections/kubernetes/',
      tags: ['outposts'],
      description: 'KubernetesServiceConnection Viewset',
    })
    .input(
      type({
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedKubernetesServiceConnectionListSchema),
  postOutpostsServiceConnectionsKubernetes: oc
    .route({
      method: 'POST',
      path: '/outposts/service_connections/kubernetes/',
      tags: ['outposts'],
      description: 'KubernetesServiceConnection Viewset',
      successStatus: 201,
    })
    .input(KubernetesServiceConnectionRequestSchema)
    .output(KubernetesServiceConnectionSchema),
  getOutpostsServiceConnectionsKubernetesUuid: oc
    .route({
      method: 'GET',
      path: '/outposts/service_connections/kubernetes/{uuid}/',
      tags: ['outposts'],
      description: 'KubernetesServiceConnection Viewset',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(KubernetesServiceConnectionSchema),
  putOutpostsServiceConnectionsKubernetesUuid: oc
    .route({
      method: 'PUT',
      path: '/outposts/service_connections/kubernetes/{uuid}/',
      tags: ['outposts'],
      description: 'KubernetesServiceConnection Viewset',
    })
    .input(
      type({
        uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'local?': type('boolean').describe(
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
        ),
        'kubeconfig?': type({ '[string]': 'unknown' }).describe(
          'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
        ),
        'verify_ssl?': type('boolean').describe(
          'Verify SSL Certificates of the Kubernetes API endpoint',
        ),
      }),
    )
    .output(KubernetesServiceConnectionSchema),
  deleteOutpostsServiceConnectionsKubernetesUuid: oc
    .route({
      method: 'DELETE',
      path: '/outposts/service_connections/kubernetes/{uuid}/',
      tags: ['outposts'],
      description: 'KubernetesServiceConnection Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ uuid: type('string.uuid') })),
  patchOutpostsServiceConnectionsKubernetesUuid: oc
    .route({
      method: 'PATCH',
      path: '/outposts/service_connections/kubernetes/{uuid}/',
      tags: ['outposts'],
      description: 'KubernetesServiceConnection Viewset',
    })
    .input(
      type({
        uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'local?': type('boolean').describe(
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
        ),
        'kubeconfig?': type({ '[string]': 'unknown' }).describe(
          'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
        ),
        'verify_ssl?': type('boolean').describe(
          'Verify SSL Certificates of the Kubernetes API endpoint',
        ),
      }),
    )
    .output(KubernetesServiceConnectionSchema),
  getOutpostsServiceConnectionsKubernetesUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/outposts/service_connections/kubernetes/{uuid}/used_by/',
      tags: ['outposts'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getPoliciesAll: oc
    .route({
      method: 'GET',
      path: '/policies/all/',
      tags: ['policies'],
      description: 'Policy Viewset',
    })
    .input(
      type({
        'bindings__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'promptstage__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'search?': type('string'),
      }),
    )
    .output(PaginatedPolicyListSchema),
  getPoliciesAllPolicyUuid: oc
    .route({
      method: 'GET',
      path: '/policies/all/{policy_uuid}/',
      tags: ['policies'],
      description: 'Policy Viewset',
    })
    .input(type({ policy_uuid: type('string.uuid') }))
    .output(PolicySchema),
  deletePoliciesAllPolicyUuid: oc
    .route({
      method: 'DELETE',
      path: '/policies/all/{policy_uuid}/',
      tags: ['policies'],
      description: 'Policy Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ policy_uuid: type('string.uuid') })),
  postPoliciesAllPolicyUuidTest: oc
    .route({
      method: 'POST',
      path: '/policies/all/{policy_uuid}/test/',
      tags: ['policies'],
      description: 'Test policy',
    })
    .input(
      type({
        policy_uuid: type('string.uuid'),
        user: type('number.integer'),
        'context?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(PolicyTestResultSchema),
  getPoliciesAllPolicyUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/policies/all/{policy_uuid}/used_by/',
      tags: ['policies'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ policy_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  postPoliciesAllCacheClear: oc.route({
    method: 'POST',
    path: '/policies/all/cache_clear/',
    tags: ['policies'],
    description: 'Clear policy cache',
    successStatus: 204,
    successDescription: 'Successfully cleared cache',
  }),
  getPoliciesAllCacheInfo: oc
    .route({
      method: 'GET',
      path: '/policies/all/cache_info/',
      tags: ['policies'],
      description: 'Info about cached policies',
    })
    .output(CacheSchema),
  getPoliciesAllTypes: oc
    .route({
      method: 'GET',
      path: '/policies/all/types/',
      tags: ['policies'],
      description: 'Get all creatable types',
    })
    .output(type(TypeCreateSchema).array()),
  getPoliciesBindings: oc
    .route({
      method: 'GET',
      path: '/policies/bindings/',
      tags: ['policies'],
      description: 'PolicyBinding Viewset',
    })
    .input(
      type({
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'policy?': type('string.uuid'),
        'policy__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': type('string'),
        'target?': type('string.uuid'),
        'target_in?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaginatedPolicyBindingListSchema),
  postPoliciesBindings: oc
    .route({
      method: 'POST',
      path: '/policies/bindings/',
      tags: ['policies'],
      description: 'PolicyBinding Viewset',
      successStatus: 201,
    })
    .input(PolicyBindingRequestSchema)
    .output(PolicyBindingSchema),
  getPoliciesBindingsPolicyBindingUuid: oc
    .route({
      method: 'GET',
      path: '/policies/bindings/{policy_binding_uuid}/',
      tags: ['policies'],
      description: 'PolicyBinding Viewset',
    })
    .input(type({ policy_binding_uuid: type('string.uuid') }))
    .output(PolicyBindingSchema),
  putPoliciesBindingsPolicyBindingUuid: oc
    .route({
      method: 'PUT',
      path: '/policies/bindings/{policy_binding_uuid}/',
      tags: ['policies'],
      description: 'PolicyBinding Viewset',
    })
    .input(
      type({
        policy_binding_uuid: type('string.uuid'),
        'policy?': type('string.uuid | null'),
        'group?': type('string.uuid | null'),
        'user?': type('number.integer | null'),
        target: type('string.uuid'),
        'negate?': type('boolean').describe(
          'Negates the outcome of the policy. Messages are unaffected.',
        ),
        'enabled?': type('boolean'),
        'dry_run?': type('boolean').describe('Execute the policy but ignore its result.'),
        order: type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'timeout?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
          'Timeout after which Policy execution is terminated.',
        ),
        'failure_result?': type('boolean').describe('Result if the Policy execution fails.'),
      }),
    )
    .output(PolicyBindingSchema),
  deletePoliciesBindingsPolicyBindingUuid: oc
    .route({
      method: 'DELETE',
      path: '/policies/bindings/{policy_binding_uuid}/',
      tags: ['policies'],
      description: 'PolicyBinding Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ policy_binding_uuid: type('string.uuid') })),
  patchPoliciesBindingsPolicyBindingUuid: oc
    .route({
      method: 'PATCH',
      path: '/policies/bindings/{policy_binding_uuid}/',
      tags: ['policies'],
      description: 'PolicyBinding Viewset',
    })
    .input(
      type({
        policy_binding_uuid: type('string.uuid'),
        'policy?': type('string.uuid | null'),
        'group?': type('string.uuid | null'),
        'user?': type('number.integer | null'),
        'target?': type('string.uuid'),
        'negate?': type('boolean').describe(
          'Negates the outcome of the policy. Messages are unaffected.',
        ),
        'enabled?': type('boolean'),
        'dry_run?': type('boolean').describe('Execute the policy but ignore its result.'),
        'order?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'timeout?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
          'Timeout after which Policy execution is terminated.',
        ),
        'failure_result?': type('boolean').describe('Result if the Policy execution fails.'),
      }),
    )
    .output(PolicyBindingSchema),
  getPoliciesBindingsPolicyBindingUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/policies/bindings/{policy_binding_uuid}/used_by/',
      tags: ['policies'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ policy_binding_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getPoliciesDummy: oc
    .route({
      method: 'GET',
      path: '/policies/dummy/',
      tags: ['policies'],
      description: 'Dummy Viewset',
    })
    .input(
      type({
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'policy_uuid?': type('string.uuid'),
        'result?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': type('string'),
        'wait_max?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'wait_min?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaginatedDummyPolicyListSchema),
  postPoliciesDummy: oc
    .route({
      method: 'POST',
      path: '/policies/dummy/',
      tags: ['policies'],
      description: 'Dummy Viewset',
      successStatus: 201,
    })
    .input(DummyPolicyRequestSchema)
    .output(DummyPolicySchema),
  getPoliciesDummyPolicyUuid: oc
    .route({
      method: 'GET',
      path: '/policies/dummy/{policy_uuid}/',
      tags: ['policies'],
      description: 'Dummy Viewset',
    })
    .input(type({ policy_uuid: type('string.uuid') }))
    .output(DummyPolicySchema),
  putPoliciesDummyPolicyUuid: oc
    .route({
      method: 'PUT',
      path: '/policies/dummy/{policy_uuid}/',
      tags: ['policies'],
      description: 'Dummy Viewset',
    })
    .input(
      type({
        policy_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'result?': type('boolean'),
        'wait_min?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'wait_max?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(DummyPolicySchema),
  deletePoliciesDummyPolicyUuid: oc
    .route({
      method: 'DELETE',
      path: '/policies/dummy/{policy_uuid}/',
      tags: ['policies'],
      description: 'Dummy Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ policy_uuid: type('string.uuid') })),
  patchPoliciesDummyPolicyUuid: oc
    .route({
      method: 'PATCH',
      path: '/policies/dummy/{policy_uuid}/',
      tags: ['policies'],
      description: 'Dummy Viewset',
    })
    .input(
      type({
        policy_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'result?': type('boolean'),
        'wait_min?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'wait_max?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(DummyPolicySchema),
  getPoliciesDummyPolicyUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/policies/dummy/{policy_uuid}/used_by/',
      tags: ['policies'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ policy_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getPoliciesEventMatcher: oc
    .route({
      method: 'GET',
      path: '/policies/event_matcher/',
      tags: ['policies'],
      description: 'Event Matcher Policy Viewset',
    })
    .input(
      type({
        'action?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(EventActionsSchema)
            .or('null')
            .describe(
              'Match created events with this action type. When left empty, all action types will be matched.\n\n',
            ),
        ),
        'app?': type('string'),
        'client_ip?': type('string'),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'model?': type('string'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'policy_uuid?': type('string.uuid'),
        'query?': type('string'),
        'search?': type('string'),
      }),
    )
    .output(PaginatedEventMatcherPolicyListSchema),
  postPoliciesEventMatcher: oc
    .route({
      method: 'POST',
      path: '/policies/event_matcher/',
      tags: ['policies'],
      description: 'Event Matcher Policy Viewset',
      successStatus: 201,
    })
    .input(EventMatcherPolicyRequestSchema)
    .output(EventMatcherPolicySchema),
  getPoliciesEventMatcherPolicyUuid: oc
    .route({
      method: 'GET',
      path: '/policies/event_matcher/{policy_uuid}/',
      tags: ['policies'],
      description: 'Event Matcher Policy Viewset',
    })
    .input(type({ policy_uuid: type('string.uuid') }))
    .output(EventMatcherPolicySchema),
  putPoliciesEventMatcherPolicyUuid: oc
    .route({
      method: 'PUT',
      path: '/policies/event_matcher/{policy_uuid}/',
      tags: ['policies'],
      description: 'Event Matcher Policy Viewset',
    })
    .input(
      type({
        policy_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'action?': type(EventActionsSchema)
          .or('null')
          .describe(
            'Match created events with this action type. When left empty, all action types will be matched.',
          ),
        'client_ip?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
          ),
        'app?': type(AppEnumSchema)
          .or('null')
          .describe(
            'Match events created by selected application. When left empty, all applications are matched.',
          ),
        'model?': type(ModelEnumSchema)
          .or('null')
          .describe(
            "Match events created by selected model. When left empty, all models are matched. When an app is selected, all the application's models are matched.",
          ),
        'query?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).or('null'),
      }),
    )
    .output(EventMatcherPolicySchema),
  deletePoliciesEventMatcherPolicyUuid: oc
    .route({
      method: 'DELETE',
      path: '/policies/event_matcher/{policy_uuid}/',
      tags: ['policies'],
      description: 'Event Matcher Policy Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ policy_uuid: type('string.uuid') })),
  patchPoliciesEventMatcherPolicyUuid: oc
    .route({
      method: 'PATCH',
      path: '/policies/event_matcher/{policy_uuid}/',
      tags: ['policies'],
      description: 'Event Matcher Policy Viewset',
    })
    .input(
      type({
        policy_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'action?': type(EventActionsSchema)
          .or('null')
          .describe(
            'Match created events with this action type. When left empty, all action types will be matched.',
          ),
        'client_ip?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
          ),
        'app?': type(AppEnumSchema)
          .or('null')
          .describe(
            'Match events created by selected application. When left empty, all applications are matched.',
          ),
        'model?': type(ModelEnumSchema)
          .or('null')
          .describe(
            "Match events created by selected model. When left empty, all models are matched. When an app is selected, all the application's models are matched.",
          ),
        'query?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).or('null'),
      }),
    )
    .output(EventMatcherPolicySchema),
  getPoliciesEventMatcherPolicyUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/policies/event_matcher/{policy_uuid}/used_by/',
      tags: ['policies'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ policy_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getPoliciesExpression: oc
    .route({
      method: 'GET',
      path: '/policies/expression/',
      tags: ['policies'],
      description: 'Source Viewset',
    })
    .input(
      type({
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expression?': type('string'),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'policy_uuid?': type('string.uuid'),
        'search?': type('string'),
      }),
    )
    .output(PaginatedExpressionPolicyListSchema),
  postPoliciesExpression: oc
    .route({
      method: 'POST',
      path: '/policies/expression/',
      tags: ['policies'],
      description: 'Source Viewset',
      successStatus: 201,
    })
    .input(ExpressionPolicyRequestSchema)
    .output(ExpressionPolicySchema),
  getPoliciesExpressionPolicyUuid: oc
    .route({
      method: 'GET',
      path: '/policies/expression/{policy_uuid}/',
      tags: ['policies'],
      description: 'Source Viewset',
    })
    .input(type({ policy_uuid: type('string.uuid') }))
    .output(ExpressionPolicySchema),
  putPoliciesExpressionPolicyUuid: oc
    .route({
      method: 'PUT',
      path: '/policies/expression/{policy_uuid}/',
      tags: ['policies'],
      description: 'Source Viewset',
    })
    .input(
      type({
        policy_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        expression: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(ExpressionPolicySchema),
  deletePoliciesExpressionPolicyUuid: oc
    .route({
      method: 'DELETE',
      path: '/policies/expression/{policy_uuid}/',
      tags: ['policies'],
      description: 'Source Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ policy_uuid: type('string.uuid') })),
  patchPoliciesExpressionPolicyUuid: oc
    .route({
      method: 'PATCH',
      path: '/policies/expression/{policy_uuid}/',
      tags: ['policies'],
      description: 'Source Viewset',
    })
    .input(
      type({
        policy_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'expression?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(ExpressionPolicySchema),
  getPoliciesExpressionPolicyUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/policies/expression/{policy_uuid}/used_by/',
      tags: ['policies'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ policy_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getPoliciesGeoip: oc
    .route({
      method: 'GET',
      path: '/policies/geoip/',
      tags: ['policies'],
      description: 'GeoIP Viewset',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedGeoIPPolicyListSchema),
  postPoliciesGeoip: oc
    .route({
      method: 'POST',
      path: '/policies/geoip/',
      tags: ['policies'],
      description: 'GeoIP Viewset',
      successStatus: 201,
    })
    .input(GeoIPPolicyRequestSchema)
    .output(GeoIPPolicySchema),
  getPoliciesGeoipPolicyUuid: oc
    .route({
      method: 'GET',
      path: '/policies/geoip/{policy_uuid}/',
      tags: ['policies'],
      description: 'GeoIP Viewset',
    })
    .input(type({ policy_uuid: type('string.uuid') }))
    .output(GeoIPPolicySchema),
  putPoliciesGeoipPolicyUuid: oc
    .route({
      method: 'PUT',
      path: '/policies/geoip/{policy_uuid}/',
      tags: ['policies'],
      description: 'GeoIP Viewset',
    })
    .input(
      type({
        policy_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'asns?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        countries: type(type(CountryCodeEnumSchema).array()).and(type('unknown[] <= 249')),
        'check_history_distance?': type('boolean'),
        'history_max_distance_km?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
        'distance_tolerance_km?': type('number.integer >= 0 & number.integer <= 2147483647'),
        'history_login_count?': type('number.integer >= 0 & number.integer <= 2147483647'),
        'check_impossible_travel?': type('boolean'),
        'impossible_tolerance_km?': type('number.integer >= 0 & number.integer <= 2147483647'),
      }),
    )
    .output(GeoIPPolicySchema),
  deletePoliciesGeoipPolicyUuid: oc
    .route({
      method: 'DELETE',
      path: '/policies/geoip/{policy_uuid}/',
      tags: ['policies'],
      description: 'GeoIP Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ policy_uuid: type('string.uuid') })),
  patchPoliciesGeoipPolicyUuid: oc
    .route({
      method: 'PATCH',
      path: '/policies/geoip/{policy_uuid}/',
      tags: ['policies'],
      description: 'GeoIP Viewset',
    })
    .input(
      type({
        policy_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'asns?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'countries?': type(type(CountryCodeEnumSchema).array()).and(type('unknown[] <= 249')),
        'check_history_distance?': type('boolean'),
        'history_max_distance_km?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
          ),
        'distance_tolerance_km?': type('number.integer >= 0 & number.integer <= 2147483647'),
        'history_login_count?': type('number.integer >= 0 & number.integer <= 2147483647'),
        'check_impossible_travel?': type('boolean'),
        'impossible_tolerance_km?': type('number.integer >= 0 & number.integer <= 2147483647'),
      }),
    )
    .output(GeoIPPolicySchema),
  getPoliciesGeoipPolicyUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/policies/geoip/{policy_uuid}/used_by/',
      tags: ['policies'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ policy_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getPoliciesGeoipIso3166: oc
    .route({
      method: 'GET',
      path: '/policies/geoip_iso3166/',
      tags: ['policies'],
      description: 'Get all countries in ISO-3166-1',
    })
    .output(type(DetailedCountrySchema).array()),
  getPoliciesPassword: oc
    .route({
      method: 'GET',
      path: '/policies/password/',
      tags: ['policies'],
      description: 'Password Policy Viewset',
    })
    .input(
      type({
        'amount_digits?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'amount_lowercase?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'amount_symbols?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'amount_uppercase?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'check_have_i_been_pwned?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'check_static_rules?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'check_zxcvbn?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'error_message?': type('string'),
        'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hibp_allowed_count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'length_min?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'password_field?': type('string'),
        'policy_uuid?': type('string.uuid'),
        'search?': type('string'),
        'symbol_charset?': type('string'),
        'zxcvbn_score_threshold?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaginatedPasswordPolicyListSchema),
  postPoliciesPassword: oc
    .route({
      method: 'POST',
      path: '/policies/password/',
      tags: ['policies'],
      description: 'Password Policy Viewset',
      successStatus: 201,
    })
    .input(PasswordPolicyRequestSchema)
    .output(PasswordPolicySchema),
  getPoliciesPasswordPolicyUuid: oc
    .route({
      method: 'GET',
      path: '/policies/password/{policy_uuid}/',
      tags: ['policies'],
      description: 'Password Policy Viewset',
    })
    .input(type({ policy_uuid: type('string.uuid') }))
    .output(PasswordPolicySchema),
  putPoliciesPasswordPolicyUuid: oc
    .route({
      method: 'PUT',
      path: '/policies/password/{policy_uuid}/',
      tags: ['policies'],
      description: 'Password Policy Viewset',
    })
    .input(
      type({
        policy_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'password_field?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Field key to check, field keys defined in Prompt stages are available.'),
        'amount_digits?': type('number.integer >= 0 & number.integer <= 2147483647'),
        'amount_uppercase?': type('number.integer >= 0 & number.integer <= 2147483647'),
        'amount_lowercase?': type('number.integer >= 0 & number.integer <= 2147483647'),
        'amount_symbols?': type('number.integer >= 0 & number.integer <= 2147483647'),
        'length_min?': type('number.integer >= 0 & number.integer <= 2147483647'),
        'symbol_charset?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'error_message?': type('string'),
        'check_static_rules?': type('boolean'),
        'check_have_i_been_pwned?': type('boolean'),
        'check_zxcvbn?': type('boolean'),
        'hibp_allowed_count?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
          'How many times the password hash is allowed to be on haveibeenpwned',
        ),
        'zxcvbn_score_threshold?': type(
          'number.integer >= 0 & number.integer <= 2147483647',
        ).describe('If the zxcvbn score is equal or less than this value, the policy will fail.'),
      }),
    )
    .output(PasswordPolicySchema),
  deletePoliciesPasswordPolicyUuid: oc
    .route({
      method: 'DELETE',
      path: '/policies/password/{policy_uuid}/',
      tags: ['policies'],
      description: 'Password Policy Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ policy_uuid: type('string.uuid') })),
  patchPoliciesPasswordPolicyUuid: oc
    .route({
      method: 'PATCH',
      path: '/policies/password/{policy_uuid}/',
      tags: ['policies'],
      description: 'Password Policy Viewset',
    })
    .input(
      type({
        policy_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'password_field?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Field key to check, field keys defined in Prompt stages are available.'),
        'amount_digits?': type('number.integer >= 0 & number.integer <= 2147483647'),
        'amount_uppercase?': type('number.integer >= 0 & number.integer <= 2147483647'),
        'amount_lowercase?': type('number.integer >= 0 & number.integer <= 2147483647'),
        'amount_symbols?': type('number.integer >= 0 & number.integer <= 2147483647'),
        'length_min?': type('number.integer >= 0 & number.integer <= 2147483647'),
        'symbol_charset?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'error_message?': type('string'),
        'check_static_rules?': type('boolean'),
        'check_have_i_been_pwned?': type('boolean'),
        'check_zxcvbn?': type('boolean'),
        'hibp_allowed_count?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
          'How many times the password hash is allowed to be on haveibeenpwned',
        ),
        'zxcvbn_score_threshold?': type(
          'number.integer >= 0 & number.integer <= 2147483647',
        ).describe('If the zxcvbn score is equal or less than this value, the policy will fail.'),
      }),
    )
    .output(PasswordPolicySchema),
  getPoliciesPasswordPolicyUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/policies/password/{policy_uuid}/used_by/',
      tags: ['policies'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ policy_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getPoliciesPasswordExpiry: oc
    .route({
      method: 'GET',
      path: '/policies/password_expiry/',
      tags: ['policies'],
      description: 'Password Expiry Viewset',
    })
    .input(
      type({
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'days?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'deny_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'policy_uuid?': type('string.uuid'),
        'search?': type('string'),
      }),
    )
    .output(PaginatedPasswordExpiryPolicyListSchema),
  postPoliciesPasswordExpiry: oc
    .route({
      method: 'POST',
      path: '/policies/password_expiry/',
      tags: ['policies'],
      description: 'Password Expiry Viewset',
      successStatus: 201,
    })
    .input(PasswordExpiryPolicyRequestSchema)
    .output(PasswordExpiryPolicySchema),
  getPoliciesPasswordExpiryPolicyUuid: oc
    .route({
      method: 'GET',
      path: '/policies/password_expiry/{policy_uuid}/',
      tags: ['policies'],
      description: 'Password Expiry Viewset',
    })
    .input(type({ policy_uuid: type('string.uuid') }))
    .output(PasswordExpiryPolicySchema),
  putPoliciesPasswordExpiryPolicyUuid: oc
    .route({
      method: 'PUT',
      path: '/policies/password_expiry/{policy_uuid}/',
      tags: ['policies'],
      description: 'Password Expiry Viewset',
    })
    .input(
      type({
        policy_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        days: type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'deny_only?': type('boolean'),
      }),
    )
    .output(PasswordExpiryPolicySchema),
  deletePoliciesPasswordExpiryPolicyUuid: oc
    .route({
      method: 'DELETE',
      path: '/policies/password_expiry/{policy_uuid}/',
      tags: ['policies'],
      description: 'Password Expiry Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ policy_uuid: type('string.uuid') })),
  patchPoliciesPasswordExpiryPolicyUuid: oc
    .route({
      method: 'PATCH',
      path: '/policies/password_expiry/{policy_uuid}/',
      tags: ['policies'],
      description: 'Password Expiry Viewset',
    })
    .input(
      type({
        policy_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'days?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'deny_only?': type('boolean'),
      }),
    )
    .output(PasswordExpiryPolicySchema),
  getPoliciesPasswordExpiryPolicyUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/policies/password_expiry/{policy_uuid}/used_by/',
      tags: ['policies'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ policy_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getPoliciesReputation: oc
    .route({
      method: 'GET',
      path: '/policies/reputation/',
      tags: ['policies'],
      description: 'Reputation Policy Viewset',
    })
    .input(
      type({
        'check_ip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'check_username?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'policy_uuid?': type('string.uuid'),
        'search?': type('string'),
        'threshold?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaginatedReputationPolicyListSchema),
  postPoliciesReputation: oc
    .route({
      method: 'POST',
      path: '/policies/reputation/',
      tags: ['policies'],
      description: 'Reputation Policy Viewset',
      successStatus: 201,
    })
    .input(ReputationPolicyRequestSchema)
    .output(ReputationPolicySchema),
  getPoliciesReputationPolicyUuid: oc
    .route({
      method: 'GET',
      path: '/policies/reputation/{policy_uuid}/',
      tags: ['policies'],
      description: 'Reputation Policy Viewset',
    })
    .input(type({ policy_uuid: type('string.uuid') }))
    .output(ReputationPolicySchema),
  putPoliciesReputationPolicyUuid: oc
    .route({
      method: 'PUT',
      path: '/policies/reputation/{policy_uuid}/',
      tags: ['policies'],
      description: 'Reputation Policy Viewset',
    })
    .input(
      type({
        policy_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'check_ip?': type('boolean'),
        'check_username?': type('boolean'),
        'threshold?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(ReputationPolicySchema),
  deletePoliciesReputationPolicyUuid: oc
    .route({
      method: 'DELETE',
      path: '/policies/reputation/{policy_uuid}/',
      tags: ['policies'],
      description: 'Reputation Policy Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ policy_uuid: type('string.uuid') })),
  patchPoliciesReputationPolicyUuid: oc
    .route({
      method: 'PATCH',
      path: '/policies/reputation/{policy_uuid}/',
      tags: ['policies'],
      description: 'Reputation Policy Viewset',
    })
    .input(
      type({
        policy_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'check_ip?': type('boolean'),
        'check_username?': type('boolean'),
        'threshold?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(ReputationPolicySchema),
  getPoliciesReputationPolicyUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/policies/reputation/{policy_uuid}/used_by/',
      tags: ['policies'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ policy_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getPoliciesReputationScores: oc
    .route({
      method: 'GET',
      path: '/policies/reputation/scores/',
      tags: ['policies'],
      description: 'Reputation Viewset',
    })
    .input(
      type({
        'identifier?': type('string'),
        'identifier_in?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'ip?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'score?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedReputationListSchema),
  getPoliciesReputationScoresReputationUuid: oc
    .route({
      method: 'GET',
      path: '/policies/reputation/scores/{reputation_uuid}/',
      tags: ['policies'],
      description: 'Reputation Viewset',
    })
    .input(type({ reputation_uuid: type('string.uuid') }))
    .output(ReputationSchema),
  deletePoliciesReputationScoresReputationUuid: oc
    .route({
      method: 'DELETE',
      path: '/policies/reputation/scores/{reputation_uuid}/',
      tags: ['policies'],
      description: 'Reputation Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ reputation_uuid: type('string.uuid') })),
  getPoliciesReputationScoresReputationUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/policies/reputation/scores/{reputation_uuid}/used_by/',
      tags: ['policies'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ reputation_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getPoliciesUniquePassword: oc
    .route({
      method: 'GET',
      path: '/policies/unique_password/',
      tags: ['policies'],
      description: 'Password Uniqueness Policy Viewset',
    })
    .input(
      type({
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': type('string'),
        'num_historical_passwords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'password_field?': type('string'),
        'policy_uuid?': type('string.uuid'),
        'search?': type('string'),
      }),
    )
    .output(PaginatedUniquePasswordPolicyListSchema),
  postPoliciesUniquePassword: oc
    .route({
      method: 'POST',
      path: '/policies/unique_password/',
      tags: ['policies'],
      description: 'Password Uniqueness Policy Viewset',
      successStatus: 201,
    })
    .input(UniquePasswordPolicyRequestSchema)
    .output(UniquePasswordPolicySchema),
  getPoliciesUniquePasswordPolicyUuid: oc
    .route({
      method: 'GET',
      path: '/policies/unique_password/{policy_uuid}/',
      tags: ['policies'],
      description: 'Password Uniqueness Policy Viewset',
    })
    .input(type({ policy_uuid: type('string.uuid') }))
    .output(UniquePasswordPolicySchema),
  putPoliciesUniquePasswordPolicyUuid: oc
    .route({
      method: 'PUT',
      path: '/policies/unique_password/{policy_uuid}/',
      tags: ['policies'],
      description: 'Password Uniqueness Policy Viewset',
    })
    .input(
      type({
        policy_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'password_field?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Field key to check, field keys defined in Prompt stages are available.'),
        'num_historical_passwords?': type(
          'number.integer >= 0 & number.integer <= 2147483647',
        ).describe('Number of passwords to check against.'),
      }),
    )
    .output(UniquePasswordPolicySchema),
  deletePoliciesUniquePasswordPolicyUuid: oc
    .route({
      method: 'DELETE',
      path: '/policies/unique_password/{policy_uuid}/',
      tags: ['policies'],
      description: 'Password Uniqueness Policy Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ policy_uuid: type('string.uuid') })),
  patchPoliciesUniquePasswordPolicyUuid: oc
    .route({
      method: 'PATCH',
      path: '/policies/unique_password/{policy_uuid}/',
      tags: ['policies'],
      description: 'Password Uniqueness Policy Viewset',
    })
    .input(
      type({
        policy_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'execution_logging?': type('boolean').describe(
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
        ),
        'password_field?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Field key to check, field keys defined in Prompt stages are available.'),
        'num_historical_passwords?': type(
          'number.integer >= 0 & number.integer <= 2147483647',
        ).describe('Number of passwords to check against.'),
      }),
    )
    .output(UniquePasswordPolicySchema),
  getPoliciesUniquePasswordPolicyUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/policies/unique_password/{policy_uuid}/used_by/',
      tags: ['policies'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ policy_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getPropertymappingsAll: oc
    .route({
      method: 'GET',
      path: '/propertymappings/all/',
      tags: ['propertymappings'],
      description: 'PropertyMapping Viewset',
    })
    .input(
      type({
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedPropertyMappingListSchema),
  getPropertymappingsAllPmUuid: oc
    .route({
      method: 'GET',
      path: '/propertymappings/all/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'PropertyMapping Viewset',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(PropertyMappingSchema),
  deletePropertymappingsAllPmUuid: oc
    .route({
      method: 'DELETE',
      path: '/propertymappings/all/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'PropertyMapping Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ pm_uuid: type('string.uuid') })),
  postPropertymappingsAllPmUuidTest: oc
    .route({
      method: 'POST',
      path: '/propertymappings/all/{pm_uuid}/test/',
      tags: ['propertymappings'],
      description: 'Test Property Mapping',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'format_result?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'user?': type('number.integer | null'),
        'context?': type({ '[string]': 'unknown' }),
        'group?': type('string.uuid | null'),
      }),
    )
    .output(PropertyMappingTestResultSchema),
  getPropertymappingsAllPmUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/propertymappings/all/{pm_uuid}/used_by/',
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getPropertymappingsAllTypes: oc
    .route({
      method: 'GET',
      path: '/propertymappings/all/types/',
      tags: ['propertymappings'],
      description: 'Get all creatable types',
    })
    .output(type(TypeCreateSchema).array()),
  getPropertymappingsNotification: oc
    .route({
      method: 'GET',
      path: '/propertymappings/notification/',
      tags: ['propertymappings'],
      description: 'NotificationWebhookMapping Viewset',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedNotificationWebhookMappingListSchema),
  postPropertymappingsNotification: oc
    .route({
      method: 'POST',
      path: '/propertymappings/notification/',
      tags: ['propertymappings'],
      description: 'NotificationWebhookMapping Viewset',
      successStatus: 201,
    })
    .input(NotificationWebhookMappingRequestSchema)
    .output(NotificationWebhookMappingSchema),
  getPropertymappingsNotificationPmUuid: oc
    .route({
      method: 'GET',
      path: '/propertymappings/notification/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'NotificationWebhookMapping Viewset',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(NotificationWebhookMappingSchema),
  putPropertymappingsNotificationPmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/notification/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'NotificationWebhookMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        expression: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(NotificationWebhookMappingSchema),
  deletePropertymappingsNotificationPmUuid: oc
    .route({
      method: 'DELETE',
      path: '/propertymappings/notification/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'NotificationWebhookMapping Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ pm_uuid: type('string.uuid') })),
  patchPropertymappingsNotificationPmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/notification/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'NotificationWebhookMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'expression?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(NotificationWebhookMappingSchema),
  getPropertymappingsNotificationPmUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/propertymappings/notification/{pm_uuid}/used_by/',
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getPropertymappingsProviderGoogleWorkspace: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/google_workspace/',
      tags: ['propertymappings'],
      description: 'GoogleWorkspaceProviderMapping Viewset',
    })
    .input(
      type({
        'expression?': type('string'),
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pm_uuid?': type('string.uuid'),
        'search?': type('string'),
      }),
    )
    .output(PaginatedGoogleWorkspaceProviderMappingListSchema),
  postPropertymappingsProviderGoogleWorkspace: oc
    .route({
      method: 'POST',
      path: '/propertymappings/provider/google_workspace/',
      tags: ['propertymappings'],
      description: 'GoogleWorkspaceProviderMapping Viewset',
      successStatus: 201,
    })
    .input(GoogleWorkspaceProviderMappingRequestSchema)
    .output(GoogleWorkspaceProviderMappingSchema),
  getPropertymappingsProviderGoogleWorkspacePmUuid: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/google_workspace/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'GoogleWorkspaceProviderMapping Viewset',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(GoogleWorkspaceProviderMappingSchema),
  putPropertymappingsProviderGoogleWorkspacePmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/provider/google_workspace/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'GoogleWorkspaceProviderMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        expression: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GoogleWorkspaceProviderMappingSchema),
  deletePropertymappingsProviderGoogleWorkspacePmUuid: oc
    .route({
      method: 'DELETE',
      path: '/propertymappings/provider/google_workspace/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'GoogleWorkspaceProviderMapping Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ pm_uuid: type('string.uuid') })),
  patchPropertymappingsProviderGoogleWorkspacePmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/provider/google_workspace/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'GoogleWorkspaceProviderMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'expression?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GoogleWorkspaceProviderMappingSchema),
  getPropertymappingsProviderGoogleWorkspacePmUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/google_workspace/{pm_uuid}/used_by/',
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getPropertymappingsProviderMicrosoftEntra: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/microsoft_entra/',
      tags: ['propertymappings'],
      description: 'MicrosoftEntraProviderMapping Viewset',
    })
    .input(
      type({
        'expression?': type('string'),
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pm_uuid?': type('string.uuid'),
        'search?': type('string'),
      }),
    )
    .output(PaginatedMicrosoftEntraProviderMappingListSchema),
  postPropertymappingsProviderMicrosoftEntra: oc
    .route({
      method: 'POST',
      path: '/propertymappings/provider/microsoft_entra/',
      tags: ['propertymappings'],
      description: 'MicrosoftEntraProviderMapping Viewset',
      successStatus: 201,
    })
    .input(MicrosoftEntraProviderMappingRequestSchema)
    .output(MicrosoftEntraProviderMappingSchema),
  getPropertymappingsProviderMicrosoftEntraPmUuid: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/microsoft_entra/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'MicrosoftEntraProviderMapping Viewset',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(MicrosoftEntraProviderMappingSchema),
  putPropertymappingsProviderMicrosoftEntraPmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/provider/microsoft_entra/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'MicrosoftEntraProviderMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        expression: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(MicrosoftEntraProviderMappingSchema),
  deletePropertymappingsProviderMicrosoftEntraPmUuid: oc
    .route({
      method: 'DELETE',
      path: '/propertymappings/provider/microsoft_entra/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'MicrosoftEntraProviderMapping Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ pm_uuid: type('string.uuid') })),
  patchPropertymappingsProviderMicrosoftEntraPmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/provider/microsoft_entra/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'MicrosoftEntraProviderMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'expression?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(MicrosoftEntraProviderMappingSchema),
  getPropertymappingsProviderMicrosoftEntraPmUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/microsoft_entra/{pm_uuid}/used_by/',
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getPropertymappingsProviderRac: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/rac/',
      tags: ['propertymappings'],
      description: 'RACPropertyMapping Viewset',
    })
    .input(
      type({
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedRACPropertyMappingListSchema),
  postPropertymappingsProviderRac: oc
    .route({
      method: 'POST',
      path: '/propertymappings/provider/rac/',
      tags: ['propertymappings'],
      description: 'RACPropertyMapping Viewset',
      successStatus: 201,
    })
    .input(RACPropertyMappingRequestSchema)
    .output(RACPropertyMappingSchema),
  getPropertymappingsProviderRacPmUuid: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/rac/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'RACPropertyMapping Viewset',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(RACPropertyMappingSchema),
  putPropertymappingsProviderRacPmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/provider/rac/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'RACPropertyMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'expression?': type('string'),
        static_settings: type({ '[string]': 'unknown' }),
      }),
    )
    .output(RACPropertyMappingSchema),
  deletePropertymappingsProviderRacPmUuid: oc
    .route({
      method: 'DELETE',
      path: '/propertymappings/provider/rac/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'RACPropertyMapping Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ pm_uuid: type('string.uuid') })),
  patchPropertymappingsProviderRacPmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/provider/rac/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'RACPropertyMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'expression?': type('string'),
        'static_settings?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(RACPropertyMappingSchema),
  getPropertymappingsProviderRacPmUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/rac/{pm_uuid}/used_by/',
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getPropertymappingsProviderRadius: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/radius/',
      tags: ['propertymappings'],
      description: 'RadiusProviderPropertyMapping Viewset',
    })
    .input(
      type({
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedRadiusProviderPropertyMappingListSchema),
  postPropertymappingsProviderRadius: oc
    .route({
      method: 'POST',
      path: '/propertymappings/provider/radius/',
      tags: ['propertymappings'],
      description: 'RadiusProviderPropertyMapping Viewset',
      successStatus: 201,
    })
    .input(RadiusProviderPropertyMappingRequestSchema)
    .output(RadiusProviderPropertyMappingSchema),
  getPropertymappingsProviderRadiusPmUuid: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/radius/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'RadiusProviderPropertyMapping Viewset',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(RadiusProviderPropertyMappingSchema),
  putPropertymappingsProviderRadiusPmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/provider/radius/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'RadiusProviderPropertyMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        expression: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(RadiusProviderPropertyMappingSchema),
  deletePropertymappingsProviderRadiusPmUuid: oc
    .route({
      method: 'DELETE',
      path: '/propertymappings/provider/radius/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'RadiusProviderPropertyMapping Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ pm_uuid: type('string.uuid') })),
  patchPropertymappingsProviderRadiusPmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/provider/radius/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'RadiusProviderPropertyMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'expression?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(RadiusProviderPropertyMappingSchema),
  getPropertymappingsProviderRadiusPmUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/radius/{pm_uuid}/used_by/',
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getPropertymappingsProviderSaml: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/saml/',
      tags: ['propertymappings'],
      description: 'SAMLPropertyMapping Viewset',
    })
    .input(
      type({
        'friendly_name?': type('string'),
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'saml_name?': type('string'),
        'search?': type('string'),
      }),
    )
    .output(PaginatedSAMLPropertyMappingListSchema),
  postPropertymappingsProviderSaml: oc
    .route({
      method: 'POST',
      path: '/propertymappings/provider/saml/',
      tags: ['propertymappings'],
      description: 'SAMLPropertyMapping Viewset',
      successStatus: 201,
    })
    .input(SAMLPropertyMappingRequestSchema)
    .output(SAMLPropertyMappingSchema),
  getPropertymappingsProviderSamlPmUuid: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/saml/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'SAMLPropertyMapping Viewset',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(SAMLPropertyMappingSchema),
  putPropertymappingsProviderSamlPmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/provider/saml/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'SAMLPropertyMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        expression: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        saml_name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'friendly_name?': type('string | null'),
      }),
    )
    .output(SAMLPropertyMappingSchema),
  deletePropertymappingsProviderSamlPmUuid: oc
    .route({
      method: 'DELETE',
      path: '/propertymappings/provider/saml/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'SAMLPropertyMapping Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ pm_uuid: type('string.uuid') })),
  patchPropertymappingsProviderSamlPmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/provider/saml/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'SAMLPropertyMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'expression?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'saml_name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'friendly_name?': type('string | null'),
      }),
    )
    .output(SAMLPropertyMappingSchema),
  getPropertymappingsProviderSamlPmUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/saml/{pm_uuid}/used_by/',
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getPropertymappingsProviderScim: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/scim/',
      tags: ['propertymappings'],
      description: 'SCIMMapping Viewset',
    })
    .input(
      type({
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedSCIMMappingListSchema),
  postPropertymappingsProviderScim: oc
    .route({
      method: 'POST',
      path: '/propertymappings/provider/scim/',
      tags: ['propertymappings'],
      description: 'SCIMMapping Viewset',
      successStatus: 201,
    })
    .input(SCIMMappingRequestSchema)
    .output(SCIMMappingSchema),
  getPropertymappingsProviderScimPmUuid: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/scim/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'SCIMMapping Viewset',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(SCIMMappingSchema),
  putPropertymappingsProviderScimPmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/provider/scim/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'SCIMMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        expression: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(SCIMMappingSchema),
  deletePropertymappingsProviderScimPmUuid: oc
    .route({
      method: 'DELETE',
      path: '/propertymappings/provider/scim/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'SCIMMapping Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ pm_uuid: type('string.uuid') })),
  patchPropertymappingsProviderScimPmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/provider/scim/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'SCIMMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'expression?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(SCIMMappingSchema),
  getPropertymappingsProviderScimPmUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/scim/{pm_uuid}/used_by/',
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getPropertymappingsProviderScope: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/scope/',
      tags: ['propertymappings'],
      description: 'ScopeMapping Viewset',
    })
    .input(
      type({
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'scope_name?': type('string'),
        'search?': type('string'),
      }),
    )
    .output(PaginatedScopeMappingListSchema),
  postPropertymappingsProviderScope: oc
    .route({
      method: 'POST',
      path: '/propertymappings/provider/scope/',
      tags: ['propertymappings'],
      description: 'ScopeMapping Viewset',
      successStatus: 201,
    })
    .input(ScopeMappingRequestSchema)
    .output(ScopeMappingSchema),
  getPropertymappingsProviderScopePmUuid: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/scope/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'ScopeMapping Viewset',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(ScopeMappingSchema),
  putPropertymappingsProviderScopePmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/provider/scope/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'ScopeMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        expression: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        scope_name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Scope name requested by the client'),
        'description?': type('string').describe(
          "Description shown to the user when consenting. If left empty, the user won't be informed.",
        ),
      }),
    )
    .output(ScopeMappingSchema),
  deletePropertymappingsProviderScopePmUuid: oc
    .route({
      method: 'DELETE',
      path: '/propertymappings/provider/scope/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'ScopeMapping Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ pm_uuid: type('string.uuid') })),
  patchPropertymappingsProviderScopePmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/provider/scope/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'ScopeMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'expression?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'scope_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Scope name requested by the client'),
        'description?': type('string').describe(
          "Description shown to the user when consenting. If left empty, the user won't be informed.",
        ),
      }),
    )
    .output(ScopeMappingSchema),
  getPropertymappingsProviderScopePmUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/scope/{pm_uuid}/used_by/',
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getPropertymappingsSourceKerberos: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/kerberos/',
      tags: ['propertymappings'],
      description: 'KerberosSource PropertyMapping Viewset',
    })
    .input(
      type({
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedKerberosSourcePropertyMappingListSchema),
  postPropertymappingsSourceKerberos: oc
    .route({
      method: 'POST',
      path: '/propertymappings/source/kerberos/',
      tags: ['propertymappings'],
      description: 'KerberosSource PropertyMapping Viewset',
      successStatus: 201,
    })
    .input(KerberosSourcePropertyMappingRequestSchema)
    .output(KerberosSourcePropertyMappingSchema),
  getPropertymappingsSourceKerberosPmUuid: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/kerberos/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'KerberosSource PropertyMapping Viewset',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(KerberosSourcePropertyMappingSchema),
  putPropertymappingsSourceKerberosPmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/source/kerberos/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'KerberosSource PropertyMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        expression: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(KerberosSourcePropertyMappingSchema),
  deletePropertymappingsSourceKerberosPmUuid: oc
    .route({
      method: 'DELETE',
      path: '/propertymappings/source/kerberos/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'KerberosSource PropertyMapping Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ pm_uuid: type('string.uuid') })),
  patchPropertymappingsSourceKerberosPmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/source/kerberos/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'KerberosSource PropertyMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'expression?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(KerberosSourcePropertyMappingSchema),
  getPropertymappingsSourceKerberosPmUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/kerberos/{pm_uuid}/used_by/',
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getPropertymappingsSourceLdap: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/ldap/',
      tags: ['propertymappings'],
      description: 'LDAP PropertyMapping Viewset',
    })
    .input(
      type({
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedLDAPSourcePropertyMappingListSchema),
  postPropertymappingsSourceLdap: oc
    .route({
      method: 'POST',
      path: '/propertymappings/source/ldap/',
      tags: ['propertymappings'],
      description: 'LDAP PropertyMapping Viewset',
      successStatus: 201,
    })
    .input(LDAPSourcePropertyMappingRequestSchema)
    .output(LDAPSourcePropertyMappingSchema),
  getPropertymappingsSourceLdapPmUuid: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/ldap/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'LDAP PropertyMapping Viewset',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(LDAPSourcePropertyMappingSchema),
  putPropertymappingsSourceLdapPmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/source/ldap/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'LDAP PropertyMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        expression: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(LDAPSourcePropertyMappingSchema),
  deletePropertymappingsSourceLdapPmUuid: oc
    .route({
      method: 'DELETE',
      path: '/propertymappings/source/ldap/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'LDAP PropertyMapping Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ pm_uuid: type('string.uuid') })),
  patchPropertymappingsSourceLdapPmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/source/ldap/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'LDAP PropertyMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'expression?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(LDAPSourcePropertyMappingSchema),
  getPropertymappingsSourceLdapPmUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/ldap/{pm_uuid}/used_by/',
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getPropertymappingsSourceOauth: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/oauth/',
      tags: ['propertymappings'],
      description: 'OAuthSourcePropertyMapping Viewset',
    })
    .input(
      type({
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedOAuthSourcePropertyMappingListSchema),
  postPropertymappingsSourceOauth: oc
    .route({
      method: 'POST',
      path: '/propertymappings/source/oauth/',
      tags: ['propertymappings'],
      description: 'OAuthSourcePropertyMapping Viewset',
      successStatus: 201,
    })
    .input(OAuthSourcePropertyMappingRequestSchema)
    .output(OAuthSourcePropertyMappingSchema),
  getPropertymappingsSourceOauthPmUuid: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/oauth/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'OAuthSourcePropertyMapping Viewset',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(OAuthSourcePropertyMappingSchema),
  putPropertymappingsSourceOauthPmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/source/oauth/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'OAuthSourcePropertyMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        expression: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(OAuthSourcePropertyMappingSchema),
  deletePropertymappingsSourceOauthPmUuid: oc
    .route({
      method: 'DELETE',
      path: '/propertymappings/source/oauth/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'OAuthSourcePropertyMapping Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ pm_uuid: type('string.uuid') })),
  patchPropertymappingsSourceOauthPmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/source/oauth/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'OAuthSourcePropertyMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'expression?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(OAuthSourcePropertyMappingSchema),
  getPropertymappingsSourceOauthPmUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/oauth/{pm_uuid}/used_by/',
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getPropertymappingsSourcePlex: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/plex/',
      tags: ['propertymappings'],
      description: 'PlexSourcePropertyMapping Viewset',
    })
    .input(
      type({
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedPlexSourcePropertyMappingListSchema),
  postPropertymappingsSourcePlex: oc
    .route({
      method: 'POST',
      path: '/propertymappings/source/plex/',
      tags: ['propertymappings'],
      description: 'PlexSourcePropertyMapping Viewset',
      successStatus: 201,
    })
    .input(PlexSourcePropertyMappingRequestSchema)
    .output(PlexSourcePropertyMappingSchema),
  getPropertymappingsSourcePlexPmUuid: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/plex/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'PlexSourcePropertyMapping Viewset',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(PlexSourcePropertyMappingSchema),
  putPropertymappingsSourcePlexPmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/source/plex/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'PlexSourcePropertyMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        expression: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(PlexSourcePropertyMappingSchema),
  deletePropertymappingsSourcePlexPmUuid: oc
    .route({
      method: 'DELETE',
      path: '/propertymappings/source/plex/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'PlexSourcePropertyMapping Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ pm_uuid: type('string.uuid') })),
  patchPropertymappingsSourcePlexPmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/source/plex/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'PlexSourcePropertyMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'expression?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(PlexSourcePropertyMappingSchema),
  getPropertymappingsSourcePlexPmUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/plex/{pm_uuid}/used_by/',
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getPropertymappingsSourceSaml: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/saml/',
      tags: ['propertymappings'],
      description: 'SAMLSourcePropertyMapping Viewset',
    })
    .input(
      type({
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedSAMLSourcePropertyMappingListSchema),
  postPropertymappingsSourceSaml: oc
    .route({
      method: 'POST',
      path: '/propertymappings/source/saml/',
      tags: ['propertymappings'],
      description: 'SAMLSourcePropertyMapping Viewset',
      successStatus: 201,
    })
    .input(SAMLSourcePropertyMappingRequestSchema)
    .output(SAMLSourcePropertyMappingSchema),
  getPropertymappingsSourceSamlPmUuid: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/saml/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'SAMLSourcePropertyMapping Viewset',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(SAMLSourcePropertyMappingSchema),
  putPropertymappingsSourceSamlPmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/source/saml/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'SAMLSourcePropertyMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        expression: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(SAMLSourcePropertyMappingSchema),
  deletePropertymappingsSourceSamlPmUuid: oc
    .route({
      method: 'DELETE',
      path: '/propertymappings/source/saml/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'SAMLSourcePropertyMapping Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ pm_uuid: type('string.uuid') })),
  patchPropertymappingsSourceSamlPmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/source/saml/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'SAMLSourcePropertyMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'expression?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(SAMLSourcePropertyMappingSchema),
  getPropertymappingsSourceSamlPmUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/saml/{pm_uuid}/used_by/',
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getPropertymappingsSourceScim: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/scim/',
      tags: ['propertymappings'],
      description: 'SCIMSourcePropertyMapping Viewset',
    })
    .input(
      type({
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedSCIMSourcePropertyMappingListSchema),
  postPropertymappingsSourceScim: oc
    .route({
      method: 'POST',
      path: '/propertymappings/source/scim/',
      tags: ['propertymappings'],
      description: 'SCIMSourcePropertyMapping Viewset',
      successStatus: 201,
    })
    .input(SCIMSourcePropertyMappingRequestSchema)
    .output(SCIMSourcePropertyMappingSchema),
  getPropertymappingsSourceScimPmUuid: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/scim/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'SCIMSourcePropertyMapping Viewset',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(SCIMSourcePropertyMappingSchema),
  putPropertymappingsSourceScimPmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/source/scim/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'SCIMSourcePropertyMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        expression: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(SCIMSourcePropertyMappingSchema),
  deletePropertymappingsSourceScimPmUuid: oc
    .route({
      method: 'DELETE',
      path: '/propertymappings/source/scim/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'SCIMSourcePropertyMapping Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ pm_uuid: type('string.uuid') })),
  patchPropertymappingsSourceScimPmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/source/scim/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'SCIMSourcePropertyMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'expression?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(SCIMSourcePropertyMappingSchema),
  getPropertymappingsSourceScimPmUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/scim/{pm_uuid}/used_by/',
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getPropertymappingsSourceTelegram: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/telegram/',
      tags: ['propertymappings'],
      description: 'TelegramSourcePropertyMapping Viewset',
    })
    .input(
      type({
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedTelegramSourcePropertyMappingListSchema),
  postPropertymappingsSourceTelegram: oc
    .route({
      method: 'POST',
      path: '/propertymappings/source/telegram/',
      tags: ['propertymappings'],
      description: 'TelegramSourcePropertyMapping Viewset',
      successStatus: 201,
    })
    .input(TelegramSourcePropertyMappingRequestSchema)
    .output(TelegramSourcePropertyMappingSchema),
  getPropertymappingsSourceTelegramPmUuid: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/telegram/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'TelegramSourcePropertyMapping Viewset',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(TelegramSourcePropertyMappingSchema),
  putPropertymappingsSourceTelegramPmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/source/telegram/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'TelegramSourcePropertyMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        expression: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(TelegramSourcePropertyMappingSchema),
  deletePropertymappingsSourceTelegramPmUuid: oc
    .route({
      method: 'DELETE',
      path: '/propertymappings/source/telegram/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'TelegramSourcePropertyMapping Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ pm_uuid: type('string.uuid') })),
  patchPropertymappingsSourceTelegramPmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/source/telegram/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'TelegramSourcePropertyMapping Viewset',
    })
    .input(
      type({
        pm_uuid: type('string.uuid'),
        'managed?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'expression?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(TelegramSourcePropertyMappingSchema),
  getPropertymappingsSourceTelegramPmUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/telegram/{pm_uuid}/used_by/',
      tags: ['propertymappings'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ pm_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getProvidersAll: oc
    .route({
      method: 'GET',
      path: '/providers/all/',
      tags: ['providers'],
      description: 'Provider Viewset',
    })
    .input(
      type({
        'application__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'backchannel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedProviderListSchema),
  getProvidersAllId: oc
    .route({
      method: 'GET',
      path: '/providers/all/{id}/',
      tags: ['providers'],
      description: 'Provider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ProviderSchema),
  deleteProvidersAllId: oc
    .route({
      method: 'DELETE',
      path: '/providers/all/{id}/',
      tags: ['providers'],
      description: 'Provider Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getProvidersAllIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/providers/all/{id}/used_by/',
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getProvidersAllTypes: oc
    .route({
      method: 'GET',
      path: '/providers/all/types/',
      tags: ['providers'],
      description: 'Get all creatable types',
    })
    .output(type(TypeCreateSchema).array()),
  getProvidersGoogleWorkspace: oc
    .route({
      method: 'GET',
      path: '/providers/google_workspace/',
      tags: ['providers'],
      description: 'GoogleWorkspaceProvider Viewset',
    })
    .input(
      type({
        'delegated_subject?': type('string'),
        'exclude_users_service_account?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'group_filters?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedGoogleWorkspaceProviderListSchema),
  postProvidersGoogleWorkspace: oc
    .route({
      method: 'POST',
      path: '/providers/google_workspace/',
      tags: ['providers'],
      description: 'GoogleWorkspaceProvider Viewset',
      successStatus: 201,
    })
    .input(GoogleWorkspaceProviderRequestSchema)
    .output(GoogleWorkspaceProviderSchema),
  getProvidersGoogleWorkspaceId: oc
    .route({
      method: 'GET',
      path: '/providers/google_workspace/{id}/',
      tags: ['providers'],
      description: 'GoogleWorkspaceProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(GoogleWorkspaceProviderSchema),
  putProvidersGoogleWorkspaceId: oc
    .route({
      method: 'PUT',
      path: '/providers/google_workspace/{id}/',
      tags: ['providers'],
      description: 'GoogleWorkspaceProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'property_mappings?': type('string.uuid[]'),
        'property_mappings_group?': type('string.uuid[]').describe(
          'Property mappings used for group creation/updating.',
        ),
        delegated_subject: type('string.email')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
        credentials: type({ '[string]': 'unknown' }),
        'scopes?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'exclude_users_service_account?': type('boolean'),
        'group_filters?': type('string.uuid[]').describe(
          'Group filters used to define sync-scope for groups.',
        ),
        'user_delete_action?': OutgoingSyncDeleteActionSchema,
        'group_delete_action?': OutgoingSyncDeleteActionSchema,
        default_group_email_domain: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
          'Controls the number of objects synced in a single task',
        ),
        'sync_page_timeout?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Timeout for synchronization of a single page'),
        'dry_run?': type('boolean').describe(
          'When enabled, provider will not modify or create objects in the remote system.',
        ),
        'discovery_enabled?': type('boolean').describe(
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
        ),
      }),
    )
    .output(GoogleWorkspaceProviderSchema),
  deleteProvidersGoogleWorkspaceId: oc
    .route({
      method: 'DELETE',
      path: '/providers/google_workspace/{id}/',
      tags: ['providers'],
      description: 'GoogleWorkspaceProvider Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchProvidersGoogleWorkspaceId: oc
    .route({
      method: 'PATCH',
      path: '/providers/google_workspace/{id}/',
      tags: ['providers'],
      description: 'GoogleWorkspaceProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'property_mappings?': type('string.uuid[]'),
        'property_mappings_group?': type('string.uuid[]').describe(
          'Property mappings used for group creation/updating.',
        ),
        'delegated_subject?': type('string.email')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
        'credentials?': type({ '[string]': 'unknown' }),
        'scopes?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'exclude_users_service_account?': type('boolean'),
        'group_filters?': type('string.uuid[]').describe(
          'Group filters used to define sync-scope for groups.',
        ),
        'user_delete_action?': OutgoingSyncDeleteActionSchema,
        'group_delete_action?': OutgoingSyncDeleteActionSchema,
        'default_group_email_domain?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
          'Controls the number of objects synced in a single task',
        ),
        'sync_page_timeout?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Timeout for synchronization of a single page'),
        'dry_run?': type('boolean').describe(
          'When enabled, provider will not modify or create objects in the remote system.',
        ),
        'discovery_enabled?': type('boolean').describe(
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
        ),
      }),
    )
    .output(GoogleWorkspaceProviderSchema),
  postProvidersGoogleWorkspaceIdSyncObject: oc
    .route({
      method: 'POST',
      path: '/providers/google_workspace/{id}/sync/object/',
      tags: ['providers'],
      description: 'Sync/Re-sync a single user/group object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        sync_object_model: SyncObjectModelEnumSchema,
        sync_object_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'override_dry_run?': type('boolean'),
      }),
    )
    .output(SyncObjectResultSchema),
  getProvidersGoogleWorkspaceIdSyncStatus: oc
    .route({
      method: 'GET',
      path: '/providers/google_workspace/{id}/sync/status/',
      tags: ['providers'],
      description: "Get provider's sync status",
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SyncStatusSchema),
  getProvidersGoogleWorkspaceIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/providers/google_workspace/{id}/used_by/',
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getProvidersGoogleWorkspaceGroups: oc
    .route({
      method: 'GET',
      path: '/providers/google_workspace_groups/',
      tags: ['providers'],
      description: 'GoogleWorkspaceProviderGroup Viewset',
    })
    .input(
      type({
        'group__group_uuid?': type('string.uuid'),
        'group__name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'provider__id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedGoogleWorkspaceProviderGroupListSchema),
  postProvidersGoogleWorkspaceGroups: oc
    .route({
      method: 'POST',
      path: '/providers/google_workspace_groups/',
      tags: ['providers'],
      description: 'GoogleWorkspaceProviderGroup Viewset',
      successStatus: 201,
    })
    .input(GoogleWorkspaceProviderGroupRequestSchema)
    .output(GoogleWorkspaceProviderGroupSchema),
  getProvidersGoogleWorkspaceGroupsId: oc
    .route({
      method: 'GET',
      path: '/providers/google_workspace_groups/{id}/',
      tags: ['providers'],
      description: 'GoogleWorkspaceProviderGroup Viewset',
    })
    .input(type({ id: type('string.uuid') }))
    .output(GoogleWorkspaceProviderGroupSchema),
  deleteProvidersGoogleWorkspaceGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/providers/google_workspace_groups/{id}/',
      tags: ['providers'],
      description: 'GoogleWorkspaceProviderGroup Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ id: type('string.uuid') })),
  getProvidersGoogleWorkspaceGroupsIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/providers/google_workspace_groups/{id}/used_by/',
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getProvidersGoogleWorkspaceUsers: oc
    .route({
      method: 'GET',
      path: '/providers/google_workspace_users/',
      tags: ['providers'],
      description: 'GoogleWorkspaceProviderUser Viewset',
    })
    .input(
      type({
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'provider__id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'user__id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'user__username?': type('string'),
      }),
    )
    .output(PaginatedGoogleWorkspaceProviderUserListSchema),
  postProvidersGoogleWorkspaceUsers: oc
    .route({
      method: 'POST',
      path: '/providers/google_workspace_users/',
      tags: ['providers'],
      description: 'GoogleWorkspaceProviderUser Viewset',
      successStatus: 201,
    })
    .input(GoogleWorkspaceProviderUserRequestSchema)
    .output(GoogleWorkspaceProviderUserSchema),
  getProvidersGoogleWorkspaceUsersId: oc
    .route({
      method: 'GET',
      path: '/providers/google_workspace_users/{id}/',
      tags: ['providers'],
      description: 'GoogleWorkspaceProviderUser Viewset',
    })
    .input(type({ id: type('string.uuid') }))
    .output(GoogleWorkspaceProviderUserSchema),
  deleteProvidersGoogleWorkspaceUsersId: oc
    .route({
      method: 'DELETE',
      path: '/providers/google_workspace_users/{id}/',
      tags: ['providers'],
      description: 'GoogleWorkspaceProviderUser Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ id: type('string.uuid') })),
  getProvidersGoogleWorkspaceUsersIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/providers/google_workspace_users/{id}/used_by/',
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getProvidersLdap: oc
    .route({
      method: 'GET',
      path: '/providers/ldap/',
      tags: ['providers'],
      description: 'LDAPProvider Viewset',
    })
    .input(
      type({
        'application__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'authorization_flow__slug__iexact?': type('string'),
        'base_dn__iexact?': type('string'),
        'certificate__kp_uuid__iexact?': type('string.uuid'),
        'certificate__name__iexact?': type('string'),
        'gid_start_number__iexact?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name__iexact?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'tls_server_name__iexact?': type('string'),
        'uid_start_number__iexact?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaginatedLDAPProviderListSchema),
  postProvidersLdap: oc
    .route({
      method: 'POST',
      path: '/providers/ldap/',
      tags: ['providers'],
      description: 'LDAPProvider Viewset',
      successStatus: 201,
    })
    .input(LDAPProviderRequestSchema)
    .output(LDAPProviderSchema),
  getProvidersLdapId: oc
    .route({
      method: 'GET',
      path: '/providers/ldap/{id}/',
      tags: ['providers'],
      description: 'LDAPProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(LDAPProviderSchema),
  putProvidersLdapId: oc
    .route({
      method: 'PUT',
      path: '/providers/ldap/{id}/',
      tags: ['providers'],
      description: 'LDAPProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        authorization_flow: type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        invalidation_flow: type('string.uuid').describe(
          'Flow used ending the session from a provider.',
        ),
        'property_mappings?': type('string.uuid[]'),
        'base_dn?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('DN under which objects are accessible.'),
        'certificate?': type('string.uuid | null'),
        'tls_server_name?': type('string'),
        'uid_start_number?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
        ),
        'gid_start_number?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
        ),
        'search_mode?': LDAPAPIAccessModeSchema,
        'bind_mode?': LDAPAPIAccessModeSchema,
        'mfa_support?': type('boolean').describe(
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
        ),
      }),
    )
    .output(LDAPProviderSchema),
  deleteProvidersLdapId: oc
    .route({
      method: 'DELETE',
      path: '/providers/ldap/{id}/',
      tags: ['providers'],
      description: 'LDAPProvider Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchProvidersLdapId: oc
    .route({
      method: 'PATCH',
      path: '/providers/ldap/{id}/',
      tags: ['providers'],
      description: 'LDAPProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        'authorization_flow?': type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        'invalidation_flow?': type('string.uuid').describe(
          'Flow used ending the session from a provider.',
        ),
        'property_mappings?': type('string.uuid[]'),
        'base_dn?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('DN under which objects are accessible.'),
        'certificate?': type('string.uuid | null'),
        'tls_server_name?': type('string'),
        'uid_start_number?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
        ),
        'gid_start_number?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
        ),
        'search_mode?': LDAPAPIAccessModeSchema,
        'bind_mode?': LDAPAPIAccessModeSchema,
        'mfa_support?': type('boolean').describe(
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
        ),
      }),
    )
    .output(LDAPProviderSchema),
  getProvidersLdapIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/providers/ldap/{id}/used_by/',
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getProvidersMicrosoftEntra: oc
    .route({
      method: 'GET',
      path: '/providers/microsoft_entra/',
      tags: ['providers'],
      description: 'MicrosoftEntraProvider Viewset',
    })
    .input(
      type({
        'exclude_users_service_account?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'group_filters?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedMicrosoftEntraProviderListSchema),
  postProvidersMicrosoftEntra: oc
    .route({
      method: 'POST',
      path: '/providers/microsoft_entra/',
      tags: ['providers'],
      description: 'MicrosoftEntraProvider Viewset',
      successStatus: 201,
    })
    .input(MicrosoftEntraProviderRequestSchema)
    .output(MicrosoftEntraProviderSchema),
  getProvidersMicrosoftEntraId: oc
    .route({
      method: 'GET',
      path: '/providers/microsoft_entra/{id}/',
      tags: ['providers'],
      description: 'MicrosoftEntraProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(MicrosoftEntraProviderSchema),
  putProvidersMicrosoftEntraId: oc
    .route({
      method: 'PUT',
      path: '/providers/microsoft_entra/{id}/',
      tags: ['providers'],
      description: 'MicrosoftEntraProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'property_mappings?': type('string.uuid[]'),
        'property_mappings_group?': type('string.uuid[]').describe(
          'Property mappings used for group creation/updating.',
        ),
        client_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        client_secret: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        tenant_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'exclude_users_service_account?': type('boolean'),
        'group_filters?': type('string.uuid[]').describe(
          'Group filters used to define sync-scope for groups.',
        ),
        'user_delete_action?': OutgoingSyncDeleteActionSchema,
        'group_delete_action?': OutgoingSyncDeleteActionSchema,
        'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
          'Controls the number of objects synced in a single task',
        ),
        'discovery_enabled?': type('boolean').describe(
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
        ),
        'sync_page_timeout?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Timeout for synchronization of a single page'),
        'dry_run?': type('boolean').describe(
          'When enabled, provider will not modify or create objects in the remote system.',
        ),
      }),
    )
    .output(MicrosoftEntraProviderSchema),
  deleteProvidersMicrosoftEntraId: oc
    .route({
      method: 'DELETE',
      path: '/providers/microsoft_entra/{id}/',
      tags: ['providers'],
      description: 'MicrosoftEntraProvider Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchProvidersMicrosoftEntraId: oc
    .route({
      method: 'PATCH',
      path: '/providers/microsoft_entra/{id}/',
      tags: ['providers'],
      description: 'MicrosoftEntraProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'property_mappings?': type('string.uuid[]'),
        'property_mappings_group?': type('string.uuid[]').describe(
          'Property mappings used for group creation/updating.',
        ),
        'client_id?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'client_secret?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'tenant_id?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'exclude_users_service_account?': type('boolean'),
        'group_filters?': type('string.uuid[]').describe(
          'Group filters used to define sync-scope for groups.',
        ),
        'user_delete_action?': OutgoingSyncDeleteActionSchema,
        'group_delete_action?': OutgoingSyncDeleteActionSchema,
        'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
          'Controls the number of objects synced in a single task',
        ),
        'discovery_enabled?': type('boolean').describe(
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
        ),
        'sync_page_timeout?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Timeout for synchronization of a single page'),
        'dry_run?': type('boolean').describe(
          'When enabled, provider will not modify or create objects in the remote system.',
        ),
      }),
    )
    .output(MicrosoftEntraProviderSchema),
  postProvidersMicrosoftEntraIdSyncObject: oc
    .route({
      method: 'POST',
      path: '/providers/microsoft_entra/{id}/sync/object/',
      tags: ['providers'],
      description: 'Sync/Re-sync a single user/group object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        sync_object_model: SyncObjectModelEnumSchema,
        sync_object_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'override_dry_run?': type('boolean'),
      }),
    )
    .output(SyncObjectResultSchema),
  getProvidersMicrosoftEntraIdSyncStatus: oc
    .route({
      method: 'GET',
      path: '/providers/microsoft_entra/{id}/sync/status/',
      tags: ['providers'],
      description: "Get provider's sync status",
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SyncStatusSchema),
  getProvidersMicrosoftEntraIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/providers/microsoft_entra/{id}/used_by/',
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getProvidersMicrosoftEntraGroups: oc
    .route({
      method: 'GET',
      path: '/providers/microsoft_entra_groups/',
      tags: ['providers'],
      description: 'MicrosoftEntraProviderGroup Viewset',
    })
    .input(
      type({
        'group__group_uuid?': type('string.uuid'),
        'group__name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'provider__id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedMicrosoftEntraProviderGroupListSchema),
  postProvidersMicrosoftEntraGroups: oc
    .route({
      method: 'POST',
      path: '/providers/microsoft_entra_groups/',
      tags: ['providers'],
      description: 'MicrosoftEntraProviderGroup Viewset',
      successStatus: 201,
    })
    .input(MicrosoftEntraProviderGroupRequestSchema)
    .output(MicrosoftEntraProviderGroupSchema),
  getProvidersMicrosoftEntraGroupsId: oc
    .route({
      method: 'GET',
      path: '/providers/microsoft_entra_groups/{id}/',
      tags: ['providers'],
      description: 'MicrosoftEntraProviderGroup Viewset',
    })
    .input(type({ id: type('string.uuid') }))
    .output(MicrosoftEntraProviderGroupSchema),
  deleteProvidersMicrosoftEntraGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/providers/microsoft_entra_groups/{id}/',
      tags: ['providers'],
      description: 'MicrosoftEntraProviderGroup Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ id: type('string.uuid') })),
  getProvidersMicrosoftEntraGroupsIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/providers/microsoft_entra_groups/{id}/used_by/',
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getProvidersMicrosoftEntraUsers: oc
    .route({
      method: 'GET',
      path: '/providers/microsoft_entra_users/',
      tags: ['providers'],
      description: 'MicrosoftEntraProviderUser Viewset',
    })
    .input(
      type({
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'provider__id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'user__id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'user__username?': type('string'),
      }),
    )
    .output(PaginatedMicrosoftEntraProviderUserListSchema),
  postProvidersMicrosoftEntraUsers: oc
    .route({
      method: 'POST',
      path: '/providers/microsoft_entra_users/',
      tags: ['providers'],
      description: 'MicrosoftEntraProviderUser Viewset',
      successStatus: 201,
    })
    .input(MicrosoftEntraProviderUserRequestSchema)
    .output(MicrosoftEntraProviderUserSchema),
  getProvidersMicrosoftEntraUsersId: oc
    .route({
      method: 'GET',
      path: '/providers/microsoft_entra_users/{id}/',
      tags: ['providers'],
      description: 'MicrosoftEntraProviderUser Viewset',
    })
    .input(type({ id: type('string.uuid') }))
    .output(MicrosoftEntraProviderUserSchema),
  deleteProvidersMicrosoftEntraUsersId: oc
    .route({
      method: 'DELETE',
      path: '/providers/microsoft_entra_users/{id}/',
      tags: ['providers'],
      description: 'MicrosoftEntraProviderUser Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ id: type('string.uuid') })),
  getProvidersMicrosoftEntraUsersIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/providers/microsoft_entra_users/{id}/used_by/',
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getProvidersOauth2: oc
    .route({
      method: 'GET',
      path: '/providers/oauth2/',
      tags: ['providers'],
      description: 'OAuth2Provider Viewset',
    })
    .input(
      type({
        'access_code_validity?': type('string'),
        'access_token_validity?': type('string'),
        'application?': type('string.uuid'),
        'authorization_flow?': type('string.uuid'),
        'client_id?': type('string'),
        'client_type?': ClientTypeEnumSchema.describe(
          'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable\n\n',
        ),
        'include_claims_in_id_token?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'issuer_mode?': IssuerModeEnumSchema.describe(
          'Configure how the issuer field of the ID Token should be filled.\n\n',
        ),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'property_mappings?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'refresh_token_validity?': type('string'),
        'search?': type('string'),
        'signing_key?': type('string.uuid'),
        'sub_mode?': SubModeEnumSchema.describe(
          'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.\n\n',
        ),
      }),
    )
    .output(PaginatedOAuth2ProviderListSchema),
  postProvidersOauth2: oc
    .route({
      method: 'POST',
      path: '/providers/oauth2/',
      tags: ['providers'],
      description: 'OAuth2Provider Viewset',
      successStatus: 201,
    })
    .input(OAuth2ProviderRequestSchema)
    .output(OAuth2ProviderSchema),
  getProvidersOauth2Dcr: oc
    .route({
      method: 'GET',
      path: '/providers/oauth2-dcr/',
      tags: ['providers'],
      description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
    })
    .input(
      type({
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'provider?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedOAuth2DynamicClientRegistrationListSchema),
  postProvidersOauth2Dcr: oc
    .route({
      method: 'POST',
      path: '/providers/oauth2-dcr/',
      tags: ['providers'],
      description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
      successStatus: 201,
    })
    .input(OAuth2DynamicClientRegistrationRequestSchema)
    .output(OAuth2DynamicClientRegistrationSchema),
  getProvidersOauth2DcrPbmUuid: oc
    .route({
      method: 'GET',
      path: '/providers/oauth2-dcr/{pbm_uuid}/',
      tags: ['providers'],
      description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
    })
    .input(type({ pbm_uuid: type('string.uuid') }))
    .output(OAuth2DynamicClientRegistrationSchema),
  putProvidersOauth2DcrPbmUuid: oc
    .route({
      method: 'PUT',
      path: '/providers/oauth2-dcr/{pbm_uuid}/',
      tags: ['providers'],
      description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
    })
    .input(
      type({
        pbm_uuid: type('string.uuid'),
        provider: type('number.integer'),
        'default_application_group?': type('string').describe(
          'Group to assign to automatically created applications.',
        ),
        'override_authorization_flow?': type('string.uuid | null').describe(
          'Authorization flow applied to dynamically registered clients.',
        ),
        'override_invalidation_flow?': type('string.uuid | null'),
        'override_property_mappings?': type('string.uuid[]').describe(
          'Scope mappings applied to dynamically registered clients.',
        ),
        'access_token_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
          ),
        'refresh_token_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
          ),
        'allowed_grant_types?': type(GrantTypeEnumSchema)
          .array()
          .describe('If empty, all grant types are allowed.'),
        'policy_engine_mode?': PolicyEngineModeSchema,
      }),
    )
    .output(OAuth2DynamicClientRegistrationSchema),
  deleteProvidersOauth2DcrPbmUuid: oc
    .route({
      method: 'DELETE',
      path: '/providers/oauth2-dcr/{pbm_uuid}/',
      tags: ['providers'],
      description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ pbm_uuid: type('string.uuid') })),
  patchProvidersOauth2DcrPbmUuid: oc
    .route({
      method: 'PATCH',
      path: '/providers/oauth2-dcr/{pbm_uuid}/',
      tags: ['providers'],
      description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
    })
    .input(
      type({
        pbm_uuid: type('string.uuid'),
        'provider?': type('number.integer'),
        'default_application_group?': type('string').describe(
          'Group to assign to automatically created applications.',
        ),
        'override_authorization_flow?': type('string.uuid | null').describe(
          'Authorization flow applied to dynamically registered clients.',
        ),
        'override_invalidation_flow?': type('string.uuid | null'),
        'override_property_mappings?': type('string.uuid[]').describe(
          'Scope mappings applied to dynamically registered clients.',
        ),
        'access_token_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
          ),
        'refresh_token_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
          ),
        'allowed_grant_types?': type(GrantTypeEnumSchema)
          .array()
          .describe('If empty, all grant types are allowed.'),
        'policy_engine_mode?': PolicyEngineModeSchema,
      }),
    )
    .output(OAuth2DynamicClientRegistrationSchema),
  getProvidersOauth2Id: oc
    .route({
      method: 'GET',
      path: '/providers/oauth2/{id}/',
      tags: ['providers'],
      description: 'OAuth2Provider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(OAuth2ProviderSchema),
  putProvidersOauth2Id: oc
    .route({
      method: 'PUT',
      path: '/providers/oauth2/{id}/',
      tags: ['providers'],
      description: 'OAuth2Provider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        authorization_flow: type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        invalidation_flow: type('string.uuid').describe(
          'Flow used ending the session from a provider.',
        ),
        'property_mappings?': type('string.uuid[]'),
        'client_type?': ClientTypeEnumSchema.describe(
          'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable',
        ),
        'grant_types?': type(GrantTypeEnumSchema).array(),
        'client_id?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'client_secret?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'access_code_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'access_token_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'refresh_token_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'refresh_token_threshold?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
          ),
        'include_claims_in_id_token?': type('boolean').describe(
          "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
        ),
        'signing_key?': type('string.uuid | null').describe('Key used to sign the tokens.'),
        'encryption_key?': type('string.uuid | null').describe(
          'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
        ),
        redirect_uris: type(RedirectURIRequestSchema).array(),
        'logout_uri?': type('string.url'),
        'logout_method?': OAuth2ProviderLogoutMethodEnumSchema.describe(
          'Backchannel logs out with server to server calls. Frontchannel uses iframes in your browser',
        ),
        'sub_mode?': SubModeEnumSchema.describe(
          'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.',
        ),
        'issuer_mode?': IssuerModeEnumSchema.describe(
          'Configure how the issuer field of the ID Token should be filled.',
        ),
        'jwt_federation_sources?': type('string.uuid[]'),
        'jwt_federation_providers?': type('number.integer[]'),
      }),
    )
    .output(OAuth2ProviderSchema),
  deleteProvidersOauth2Id: oc
    .route({
      method: 'DELETE',
      path: '/providers/oauth2/{id}/',
      tags: ['providers'],
      description: 'OAuth2Provider Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchProvidersOauth2Id: oc
    .route({
      method: 'PATCH',
      path: '/providers/oauth2/{id}/',
      tags: ['providers'],
      description: 'OAuth2Provider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        'authorization_flow?': type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        'invalidation_flow?': type('string.uuid').describe(
          'Flow used ending the session from a provider.',
        ),
        'property_mappings?': type('string.uuid[]'),
        'client_type?': ClientTypeEnumSchema.describe(
          'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable',
        ),
        'grant_types?': type(GrantTypeEnumSchema).array(),
        'client_id?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'client_secret?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'access_code_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'access_token_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'refresh_token_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'refresh_token_threshold?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
          ),
        'include_claims_in_id_token?': type('boolean').describe(
          "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
        ),
        'signing_key?': type('string.uuid | null').describe('Key used to sign the tokens.'),
        'encryption_key?': type('string.uuid | null').describe(
          'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
        ),
        'redirect_uris?': type(RedirectURIRequestSchema).array(),
        'logout_uri?': type('string.url'),
        'logout_method?': OAuth2ProviderLogoutMethodEnumSchema.describe(
          'Backchannel logs out with server to server calls. Frontchannel uses iframes in your browser',
        ),
        'sub_mode?': SubModeEnumSchema.describe(
          'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.',
        ),
        'issuer_mode?': IssuerModeEnumSchema.describe(
          'Configure how the issuer field of the ID Token should be filled.',
        ),
        'jwt_federation_sources?': type('string.uuid[]'),
        'jwt_federation_providers?': type('number.integer[]'),
      }),
    )
    .output(OAuth2ProviderSchema),
  getProvidersOauth2IdPreviewUser: oc
    .route({
      method: 'GET',
      path: '/providers/oauth2/{id}/preview_user/',
      tags: ['providers'],
      description: 'Preview user data for provider',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'for_user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PropertyMappingPreviewSchema),
  getProvidersOauth2IdSetupUrls: oc
    .route({
      method: 'GET',
      path: '/providers/oauth2/{id}/setup_urls/',
      tags: ['providers'],
      description: 'Get Providers setup URLs',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(OAuth2ProviderSetupURLsSchema),
  getProvidersOauth2IdUsedBy: oc
    .route({
      method: 'GET',
      path: '/providers/oauth2/{id}/used_by/',
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getProvidersProxy: oc
    .route({
      method: 'GET',
      path: '/providers/proxy/',
      tags: ['providers'],
      description: 'ProxyProvider Viewset',
    })
    .input(
      type({
        'application__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'authorization_flow__slug__iexact?': type('string'),
        'basic_auth_enabled__iexact?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'basic_auth_password_attribute__iexact?': type('string'),
        'basic_auth_user_attribute__iexact?': type('string'),
        'certificate__kp_uuid__iexact?': type('string.uuid'),
        'certificate__name__iexact?': type('string'),
        'cookie_domain__iexact?': type('string'),
        'external_host__iexact?': type('string'),
        'internal_host__iexact?': type('string'),
        'internal_host_ssl_validation__iexact?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'mode__iexact?': type('string'),
        'name__iexact?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'property_mappings__iexact?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'search?': type('string'),
        'skip_path_regex__iexact?': type('string'),
      }),
    )
    .output(PaginatedProxyProviderListSchema),
  postProvidersProxy: oc
    .route({
      method: 'POST',
      path: '/providers/proxy/',
      tags: ['providers'],
      description: 'ProxyProvider Viewset',
      successStatus: 201,
    })
    .input(ProxyProviderRequestSchema)
    .output(ProxyProviderSchema),
  getProvidersProxyId: oc
    .route({
      method: 'GET',
      path: '/providers/proxy/{id}/',
      tags: ['providers'],
      description: 'ProxyProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ProxyProviderSchema),
  putProvidersProxyId: oc
    .route({
      method: 'PUT',
      path: '/providers/proxy/{id}/',
      tags: ['providers'],
      description: 'ProxyProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        authorization_flow: type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        invalidation_flow: type('string.uuid').describe(
          'Flow used ending the session from a provider.',
        ),
        'property_mappings?': type('string.uuid[]'),
        'internal_host?': type('string.url'),
        external_host: type('string.url').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'internal_host_ssl_validation?': type('boolean').describe(
          'Validate SSL Certificates of upstream servers',
        ),
        'certificate?': type('string.uuid | null'),
        'skip_path_regex?': type('string').describe(
          'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
        ),
        'basic_auth_enabled?': type('boolean').describe(
          'Set a custom HTTP-Basic Authentication header based on values from authentik.',
        ),
        'basic_auth_password_attribute?': type('string').describe(
          'User/Group Attribute used for the password part of the HTTP-Basic Header.',
        ),
        'basic_auth_user_attribute?': type('string').describe(
          "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
        ),
        'mode?': ProxyModeSchema.describe(
          'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
        ),
        'intercept_header_auth?': type('boolean').describe(
          'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
        ),
        'cookie_domain?': type('string'),
        'jwt_federation_sources?': type('string.uuid[]'),
        'jwt_federation_providers?': type('number.integer[]'),
        'access_token_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'refresh_token_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
      }),
    )
    .output(ProxyProviderSchema),
  deleteProvidersProxyId: oc
    .route({
      method: 'DELETE',
      path: '/providers/proxy/{id}/',
      tags: ['providers'],
      description: 'ProxyProvider Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchProvidersProxyId: oc
    .route({
      method: 'PATCH',
      path: '/providers/proxy/{id}/',
      tags: ['providers'],
      description: 'ProxyProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        'authorization_flow?': type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        'invalidation_flow?': type('string.uuid').describe(
          'Flow used ending the session from a provider.',
        ),
        'property_mappings?': type('string.uuid[]'),
        'internal_host?': type('string.url'),
        'external_host?': type('string.url').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'internal_host_ssl_validation?': type('boolean').describe(
          'Validate SSL Certificates of upstream servers',
        ),
        'certificate?': type('string.uuid | null'),
        'skip_path_regex?': type('string').describe(
          'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
        ),
        'basic_auth_enabled?': type('boolean').describe(
          'Set a custom HTTP-Basic Authentication header based on values from authentik.',
        ),
        'basic_auth_password_attribute?': type('string').describe(
          'User/Group Attribute used for the password part of the HTTP-Basic Header.',
        ),
        'basic_auth_user_attribute?': type('string').describe(
          "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
        ),
        'mode?': ProxyModeSchema.describe(
          'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
        ),
        'intercept_header_auth?': type('boolean').describe(
          'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
        ),
        'cookie_domain?': type('string'),
        'jwt_federation_sources?': type('string.uuid[]'),
        'jwt_federation_providers?': type('number.integer[]'),
        'access_token_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'refresh_token_validity?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
      }),
    )
    .output(ProxyProviderSchema),
  getProvidersProxyIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/providers/proxy/{id}/used_by/',
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getProvidersRac: oc
    .route({
      method: 'GET',
      path: '/providers/rac/',
      tags: ['providers'],
      description: 'RACProvider Viewset',
    })
    .input(
      type({
        'application__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'name__iexact?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedRACProviderListSchema),
  postProvidersRac: oc
    .route({
      method: 'POST',
      path: '/providers/rac/',
      tags: ['providers'],
      description: 'RACProvider Viewset',
      successStatus: 201,
    })
    .input(RACProviderRequestSchema)
    .output(RACProviderSchema),
  getProvidersRacId: oc
    .route({
      method: 'GET',
      path: '/providers/rac/{id}/',
      tags: ['providers'],
      description: 'RACProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(RACProviderSchema),
  putProvidersRacId: oc
    .route({
      method: 'PUT',
      path: '/providers/rac/{id}/',
      tags: ['providers'],
      description: 'RACProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        authorization_flow: type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        'property_mappings?': type('string.uuid[]'),
        'settings?': type({ '[string]': 'unknown' }),
        'access_group?': type('string.uuid | null').describe(
          'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
        ),
        'maximum_connections?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
        ),
        'auth_mode?': RACProviderAuthModeEnumSchema,
        'connection_expiry?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
        'delete_token_on_disconnect?': type('boolean').describe(
          'When set to true, connection tokens will be deleted upon disconnect.',
        ),
      }),
    )
    .output(RACProviderSchema),
  deleteProvidersRacId: oc
    .route({
      method: 'DELETE',
      path: '/providers/rac/{id}/',
      tags: ['providers'],
      description: 'RACProvider Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchProvidersRacId: oc
    .route({
      method: 'PATCH',
      path: '/providers/rac/{id}/',
      tags: ['providers'],
      description: 'RACProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        'authorization_flow?': type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        'property_mappings?': type('string.uuid[]'),
        'settings?': type({ '[string]': 'unknown' }),
        'access_group?': type('string.uuid | null').describe(
          'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
        ),
        'maximum_connections?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
        ),
        'auth_mode?': RACProviderAuthModeEnumSchema,
        'connection_expiry?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
        'delete_token_on_disconnect?': type('boolean').describe(
          'When set to true, connection tokens will be deleted upon disconnect.',
        ),
      }),
    )
    .output(RACProviderSchema),
  getProvidersRacIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/providers/rac/{id}/used_by/',
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getProvidersRadius: oc
    .route({
      method: 'GET',
      path: '/providers/radius/',
      tags: ['providers'],
      description: 'RadiusProvider Viewset',
    })
    .input(
      type({
        'application__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'authorization_flow__slug__iexact?': type('string'),
        'client_networks__iexact?': type('string'),
        'name__iexact?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedRadiusProviderListSchema),
  postProvidersRadius: oc
    .route({
      method: 'POST',
      path: '/providers/radius/',
      tags: ['providers'],
      description: 'RadiusProvider Viewset',
      successStatus: 201,
    })
    .input(RadiusProviderRequestSchema)
    .output(RadiusProviderSchema),
  getProvidersRadiusId: oc
    .route({
      method: 'GET',
      path: '/providers/radius/{id}/',
      tags: ['providers'],
      description: 'RadiusProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(RadiusProviderSchema),
  putProvidersRadiusId: oc
    .route({
      method: 'PUT',
      path: '/providers/radius/{id}/',
      tags: ['providers'],
      description: 'RadiusProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        authorization_flow: type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        invalidation_flow: type('string.uuid').describe(
          'Flow used ending the session from a provider.',
        ),
        'property_mappings?': type('string.uuid[]'),
        'client_networks?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
          ),
        'shared_secret?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Shared secret between clients and server to hash packets.'),
        'mfa_support?': type('boolean').describe(
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
        ),
        'certificate?': type('string.uuid | null'),
      }),
    )
    .output(RadiusProviderSchema),
  deleteProvidersRadiusId: oc
    .route({
      method: 'DELETE',
      path: '/providers/radius/{id}/',
      tags: ['providers'],
      description: 'RadiusProvider Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchProvidersRadiusId: oc
    .route({
      method: 'PATCH',
      path: '/providers/radius/{id}/',
      tags: ['providers'],
      description: 'RadiusProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        'authorization_flow?': type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        'invalidation_flow?': type('string.uuid').describe(
          'Flow used ending the session from a provider.',
        ),
        'property_mappings?': type('string.uuid[]'),
        'client_networks?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
          ),
        'shared_secret?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Shared secret between clients and server to hash packets.'),
        'mfa_support?': type('boolean').describe(
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
        ),
        'certificate?': type('string.uuid | null'),
      }),
    )
    .output(RadiusProviderSchema),
  getProvidersRadiusIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/providers/radius/{id}/used_by/',
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getProvidersSaml: oc
    .route({
      method: 'GET',
      path: '/providers/saml/',
      tags: ['providers'],
      description: 'SAMLProvider Viewset',
    })
    .input(
      type({
        'acs_url?': type('string'),
        'assertion_valid_not_before?': type('string'),
        'assertion_valid_not_on_or_after?': type('string'),
        'audience?': type('string'),
        'authentication_flow?': type('string.uuid'),
        'authn_context_class_ref_mapping?': type('string.uuid'),
        'authorization_flow?': type('string.uuid'),
        'backchannel_application?': type('string.uuid'),
        'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
        'default_relay_state?': type('string'),
        'digest_algorithm?': DigestAlgorithmEnumSchema,
        'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
          'Block cipher used to encrypt the assertion.\n\n',
        ),
        'encryption_kp?': type('string.uuid'),
        'ignore_force_authn?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'invalidation_flow?': type('string.uuid'),
        'is_backchannel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'issuer_override?': type('string'),
        'jwt_federation_providers?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'logout_method?': SAMLLogoutMethodsSchema.describe(
          'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).\n\n',
        ),
        'name?': type('string'),
        'name_id_mapping?': type('string.uuid'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'property_mappings?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'search?': type('string'),
        'session_valid_not_on_or_after?': type('string'),
        'sign_assertion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sign_logout_request?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'sign_logout_response?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'sign_response?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'signature_algorithm?': SignatureAlgorithmEnumSchema,
        'signing_kp?': type('string.uuid'),
        'sls_binding?': SAMLBindingsEnumSchema.describe(
          'This determines how authentik sends the logout response back to the Service Provider.\n\n',
        ),
        'sls_url?': type('string'),
        'sp_binding?': SAMLBindingsEnumSchema.describe(
          'This determines how authentik sends the response back to the Service Provider.\n\n',
        ),
        'verification_kp?': type('string.uuid'),
      }),
    )
    .output(PaginatedSAMLProviderListSchema),
  postProvidersSaml: oc
    .route({
      method: 'POST',
      path: '/providers/saml/',
      tags: ['providers'],
      description: 'SAMLProvider Viewset',
      successStatus: 201,
    })
    .input(SAMLProviderRequestSchema)
    .output(SAMLProviderSchema),
  getProvidersSamlId: oc
    .route({
      method: 'GET',
      path: '/providers/saml/{id}/',
      tags: ['providers'],
      description: 'SAMLProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SAMLProviderSchema),
  putProvidersSamlId: oc
    .route({
      method: 'PUT',
      path: '/providers/saml/{id}/',
      tags: ['providers'],
      description: 'SAMLProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        authorization_flow: type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        invalidation_flow: type('string.uuid').describe(
          'Flow used ending the session from a provider.',
        ),
        'property_mappings?': type('string.uuid[]'),
        acs_url: type('string.url').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'sls_url?': type('string.url').describe(
          'Single Logout Service URL where the logout response should be sent.',
        ),
        'audience?': type('string').describe(
          'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
        ),
        'issuer_override?': type('string').describe(
          'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
        ),
        'assertion_valid_not_before?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
          ),
        'assertion_valid_not_on_or_after?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'session_valid_not_on_or_after?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'name_id_mapping?': type('string.uuid | null').describe(
          'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
        ),
        'authn_context_class_ref_mapping?': type('string.uuid | null').describe(
          'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
        ),
        'digest_algorithm?': DigestAlgorithmEnumSchema,
        'signature_algorithm?': SignatureAlgorithmEnumSchema,
        'signing_kp?': type('string.uuid | null').describe(
          'Keypair used to sign outgoing Responses going to the Service Provider.',
        ),
        'verification_kp?': type('string.uuid | null').describe(
          "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
        ),
        'encryption_kp?': type('string.uuid | null').describe(
          'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        ),
        'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
          'Block cipher used to encrypt the assertion.',
        ),
        'sign_assertion?': type('boolean'),
        'sign_response?': type('boolean'),
        'sign_logout_request?': type('boolean'),
        'sign_logout_response?': type('boolean'),
        'ignore_force_authn?': type('boolean').describe(
          'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
        ),
        'sp_binding?': SAMLBindingsEnumSchema.describe(
          'This determines how authentik sends the response back to the Service Provider.',
        ),
        'sls_binding?': SAMLBindingsEnumSchema.describe(
          'This determines how authentik sends the logout response back to the Service Provider.',
        ),
        'logout_method?': SAMLLogoutMethodsSchema.describe(
          'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).',
        ),
        'default_relay_state?': type('string').describe(
          'Default relay_state value for IDP-initiated logins',
        ),
        'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
        'jwt_federation_providers?': type('number.integer[]').describe(
          'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
        ),
      }),
    )
    .output(SAMLProviderSchema),
  deleteProvidersSamlId: oc
    .route({
      method: 'DELETE',
      path: '/providers/saml/{id}/',
      tags: ['providers'],
      description: 'SAMLProvider Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchProvidersSamlId: oc
    .route({
      method: 'PATCH',
      path: '/providers/saml/{id}/',
      tags: ['providers'],
      description: 'SAMLProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        'authorization_flow?': type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        'invalidation_flow?': type('string.uuid').describe(
          'Flow used ending the session from a provider.',
        ),
        'property_mappings?': type('string.uuid[]'),
        'acs_url?': type('string.url').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'sls_url?': type('string.url').describe(
          'Single Logout Service URL where the logout response should be sent.',
        ),
        'audience?': type('string').describe(
          'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
        ),
        'issuer_override?': type('string').describe(
          'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
        ),
        'assertion_valid_not_before?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
          ),
        'assertion_valid_not_on_or_after?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'session_valid_not_on_or_after?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'name_id_mapping?': type('string.uuid | null').describe(
          'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
        ),
        'authn_context_class_ref_mapping?': type('string.uuid | null').describe(
          'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
        ),
        'digest_algorithm?': DigestAlgorithmEnumSchema,
        'signature_algorithm?': SignatureAlgorithmEnumSchema,
        'signing_kp?': type('string.uuid | null').describe(
          'Keypair used to sign outgoing Responses going to the Service Provider.',
        ),
        'verification_kp?': type('string.uuid | null').describe(
          "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
        ),
        'encryption_kp?': type('string.uuid | null').describe(
          'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        ),
        'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
          'Block cipher used to encrypt the assertion.',
        ),
        'sign_assertion?': type('boolean'),
        'sign_response?': type('boolean'),
        'sign_logout_request?': type('boolean'),
        'sign_logout_response?': type('boolean'),
        'ignore_force_authn?': type('boolean').describe(
          'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
        ),
        'sp_binding?': SAMLBindingsEnumSchema.describe(
          'This determines how authentik sends the response back to the Service Provider.',
        ),
        'sls_binding?': SAMLBindingsEnumSchema.describe(
          'This determines how authentik sends the logout response back to the Service Provider.',
        ),
        'logout_method?': SAMLLogoutMethodsSchema.describe(
          'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).',
        ),
        'default_relay_state?': type('string').describe(
          'Default relay_state value for IDP-initiated logins',
        ),
        'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
        'jwt_federation_providers?': type('number.integer[]').describe(
          'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
        ),
      }),
    )
    .output(SAMLProviderSchema),
  getProvidersSamlIdMetadata: oc
    .route({
      method: 'GET',
      path: '/providers/saml/{id}/metadata/',
      tags: ['providers'],
      description: 'Return metadata as XML string',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force_binding?': ForceBindingEnumSchema.describe(
          'Optionally force the metadata to only include one binding.',
        ),
      }),
    )
    .output(SAMLMetadataSchema),
  getProvidersSamlIdPreviewUser: oc
    .route({
      method: 'GET',
      path: '/providers/saml/{id}/preview_user/',
      tags: ['providers'],
      description: 'Preview user data for provider',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'for_user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PropertyMappingPreviewSchema),
  getProvidersSamlIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/providers/saml/{id}/used_by/',
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  postProvidersSamlImportMetadata: oc
    .route({
      method: 'POST',
      path: '/providers/saml/import_metadata/',
      tags: ['providers'],
      description: 'Create provider from SAML Metadata',
      successStatus: 201,
    })
    .output(SAMLProviderSchema),
  getProvidersScim: oc
    .route({
      method: 'GET',
      path: '/providers/scim/',
      tags: ['providers'],
      description: 'SCIMProvider Viewset',
    })
    .input(
      type({
        'exclude_users_service_account?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'group_filters?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'url?': type('string'),
      }),
    )
    .output(PaginatedSCIMProviderListSchema),
  postProvidersScim: oc
    .route({
      method: 'POST',
      path: '/providers/scim/',
      tags: ['providers'],
      description: 'SCIMProvider Viewset',
      successStatus: 201,
    })
    .input(SCIMProviderRequestSchema)
    .output(SCIMProviderSchema),
  getProvidersScimId: oc
    .route({
      method: 'GET',
      path: '/providers/scim/{id}/',
      tags: ['providers'],
      description: 'SCIMProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SCIMProviderSchema),
  putProvidersScimId: oc
    .route({
      method: 'PUT',
      path: '/providers/scim/{id}/',
      tags: ['providers'],
      description: 'SCIMProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'property_mappings?': type('string.uuid[]'),
        'property_mappings_group?': type('string.uuid[]').describe(
          'Property mappings used for group creation/updating.',
        ),
        url: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Base URL to SCIM requests, usually ends in /v2'),
        'verify_certificates?': type('boolean'),
        'token?': type('string').describe('Authentication token'),
        'auth_mode?': SCIMAuthenticationModeEnumSchema,
        'auth_basic_user?': type('string').describe('Username used for Basic authentication'),
        'auth_basic_password?': type('string').describe('Password used for Basic authentication'),
        'auth_oauth?': type('string.uuid | null').describe('OAuth Source used for authentication'),
        'auth_oauth_params?': type({ '[string]': 'unknown' }).describe(
          'Additional OAuth parameters, such as grant_type',
        ),
        'compatibility_mode?': CompatibilityModeEnumSchema.describe(
          'Alter authentik behavior for vendor-specific SCIM implementations.',
        ),
        'service_provider_config_cache_timeout?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.',
          ),
        'exclude_users_service_account?': type('boolean'),
        'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
          'Controls the number of objects synced in a single task',
        ),
        'sync_page_timeout?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Timeout for synchronization of a single page'),
        'discovery_enabled?': type('boolean').describe(
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
        ),
        'group_filters?': type('string.uuid[]').describe(
          'Group filters used to define sync-scope for groups.',
        ),
        'dry_run?': type('boolean').describe(
          'When enabled, provider will not modify or create objects in the remote system.',
        ),
      }),
    )
    .output(SCIMProviderSchema),
  deleteProvidersScimId: oc
    .route({
      method: 'DELETE',
      path: '/providers/scim/{id}/',
      tags: ['providers'],
      description: 'SCIMProvider Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchProvidersScimId: oc
    .route({
      method: 'PATCH',
      path: '/providers/scim/{id}/',
      tags: ['providers'],
      description: 'SCIMProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'property_mappings?': type('string.uuid[]'),
        'property_mappings_group?': type('string.uuid[]').describe(
          'Property mappings used for group creation/updating.',
        ),
        'url?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Base URL to SCIM requests, usually ends in /v2'),
        'verify_certificates?': type('boolean'),
        'token?': type('string').describe('Authentication token'),
        'auth_mode?': SCIMAuthenticationModeEnumSchema,
        'auth_basic_user?': type('string').describe('Username used for Basic authentication'),
        'auth_basic_password?': type('string').describe('Password used for Basic authentication'),
        'auth_oauth?': type('string.uuid | null').describe('OAuth Source used for authentication'),
        'auth_oauth_params?': type({ '[string]': 'unknown' }).describe(
          'Additional OAuth parameters, such as grant_type',
        ),
        'compatibility_mode?': CompatibilityModeEnumSchema.describe(
          'Alter authentik behavior for vendor-specific SCIM implementations.',
        ),
        'service_provider_config_cache_timeout?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.',
          ),
        'exclude_users_service_account?': type('boolean'),
        'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
          'Controls the number of objects synced in a single task',
        ),
        'sync_page_timeout?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Timeout for synchronization of a single page'),
        'discovery_enabled?': type('boolean').describe(
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
        ),
        'group_filters?': type('string.uuid[]').describe(
          'Group filters used to define sync-scope for groups.',
        ),
        'dry_run?': type('boolean').describe(
          'When enabled, provider will not modify or create objects in the remote system.',
        ),
      }),
    )
    .output(SCIMProviderSchema),
  postProvidersScimIdSyncObject: oc
    .route({
      method: 'POST',
      path: '/providers/scim/{id}/sync/object/',
      tags: ['providers'],
      description: 'Sync/Re-sync a single user/group object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        sync_object_model: SyncObjectModelEnumSchema,
        sync_object_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'override_dry_run?': type('boolean'),
      }),
    )
    .output(SyncObjectResultSchema),
  getProvidersScimIdSyncStatus: oc
    .route({
      method: 'GET',
      path: '/providers/scim/{id}/sync/status/',
      tags: ['providers'],
      description: "Get provider's sync status",
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SyncStatusSchema),
  getProvidersScimIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/providers/scim/{id}/used_by/',
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getProvidersScimGroups: oc
    .route({
      method: 'GET',
      path: '/providers/scim_groups/',
      tags: ['providers'],
      description: 'SCIMProviderGroup Viewset',
    })
    .input(
      type({
        'group__group_uuid?': type('string.uuid'),
        'group__name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'provider__id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedSCIMProviderGroupListSchema),
  postProvidersScimGroups: oc
    .route({
      method: 'POST',
      path: '/providers/scim_groups/',
      tags: ['providers'],
      description: 'SCIMProviderGroup Viewset',
      successStatus: 201,
    })
    .input(SCIMProviderGroupRequestSchema)
    .output(SCIMProviderGroupSchema),
  getProvidersScimGroupsId: oc
    .route({
      method: 'GET',
      path: '/providers/scim_groups/{id}/',
      tags: ['providers'],
      description: 'SCIMProviderGroup Viewset',
    })
    .input(type({ id: type('string.uuid') }))
    .output(SCIMProviderGroupSchema),
  deleteProvidersScimGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/providers/scim_groups/{id}/',
      tags: ['providers'],
      description: 'SCIMProviderGroup Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ id: type('string.uuid') })),
  getProvidersScimGroupsIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/providers/scim_groups/{id}/used_by/',
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getProvidersScimUsers: oc
    .route({
      method: 'GET',
      path: '/providers/scim_users/',
      tags: ['providers'],
      description: 'SCIMProviderUser Viewset',
    })
    .input(
      type({
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'provider__id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'user__id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'user__username?': type('string'),
      }),
    )
    .output(PaginatedSCIMProviderUserListSchema),
  postProvidersScimUsers: oc
    .route({
      method: 'POST',
      path: '/providers/scim_users/',
      tags: ['providers'],
      description: 'SCIMProviderUser Viewset',
      successStatus: 201,
    })
    .input(SCIMProviderUserRequestSchema)
    .output(SCIMProviderUserSchema),
  getProvidersScimUsersId: oc
    .route({
      method: 'GET',
      path: '/providers/scim_users/{id}/',
      tags: ['providers'],
      description: 'SCIMProviderUser Viewset',
    })
    .input(type({ id: type('string.uuid') }))
    .output(SCIMProviderUserSchema),
  deleteProvidersScimUsersId: oc
    .route({
      method: 'DELETE',
      path: '/providers/scim_users/{id}/',
      tags: ['providers'],
      description: 'SCIMProviderUser Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ id: type('string.uuid') })),
  getProvidersScimUsersIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/providers/scim_users/{id}/used_by/',
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getProvidersSsf: oc
    .route({
      method: 'GET',
      path: '/providers/ssf/',
      tags: ['providers'],
      description: 'SSFProvider Viewset',
    })
    .input(
      type({
        'application__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'name__iexact?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedSSFProviderListSchema),
  postProvidersSsf: oc
    .route({
      method: 'POST',
      path: '/providers/ssf/',
      tags: ['providers'],
      description: 'SSFProvider Viewset',
      successStatus: 201,
    })
    .input(SSFProviderRequestSchema)
    .output(SSFProviderSchema),
  getProvidersSsfId: oc
    .route({
      method: 'GET',
      path: '/providers/ssf/{id}/',
      tags: ['providers'],
      description: 'SSFProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SSFProviderSchema),
  putProvidersSsfId: oc
    .route({
      method: 'PUT',
      path: '/providers/ssf/{id}/',
      tags: ['providers'],
      description: 'SSFProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        signing_key: type('string.uuid').describe('Key used to sign the SSF Events.'),
        'oidc_auth_providers?': type('number.integer[]'),
        'event_retention?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'push_verify_certificates?': type('boolean'),
      }),
    )
    .output(SSFProviderSchema),
  deleteProvidersSsfId: oc
    .route({
      method: 'DELETE',
      path: '/providers/ssf/{id}/',
      tags: ['providers'],
      description: 'SSFProvider Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchProvidersSsfId: oc
    .route({
      method: 'PATCH',
      path: '/providers/ssf/{id}/',
      tags: ['providers'],
      description: 'SSFProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'signing_key?': type('string.uuid').describe('Key used to sign the SSF Events.'),
        'oidc_auth_providers?': type('number.integer[]'),
        'event_retention?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'push_verify_certificates?': type('boolean'),
      }),
    )
    .output(SSFProviderSchema),
  getProvidersSsfIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/providers/ssf/{id}/used_by/',
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getProvidersWsfed: oc
    .route({
      method: 'GET',
      path: '/providers/wsfed/',
      tags: ['providers'],
      description: 'WSFederationProvider Viewset',
    })
    .input(
      type({
        'acs_url?': type('string'),
        'assertion_valid_not_before?': type('string'),
        'assertion_valid_not_on_or_after?': type('string'),
        'audience?': type('string'),
        'authentication_flow?': type('string.uuid'),
        'authn_context_class_ref_mapping?': type('string.uuid'),
        'authorization_flow?': type('string.uuid'),
        'backchannel_application?': type('string.uuid'),
        'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
        'default_relay_state?': type('string'),
        'digest_algorithm?': DigestAlgorithmEnumSchema,
        'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
          'Block cipher used to encrypt the assertion.\n\n',
        ),
        'encryption_kp?': type('string.uuid'),
        'ignore_force_authn?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'invalidation_flow?': type('string.uuid'),
        'is_backchannel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'issuer_override?': type('string'),
        'jwt_federation_providers?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'logout_method?': SAMLLogoutMethodsSchema.describe(
          'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).\n\n',
        ),
        'name?': type('string'),
        'name_id_mapping?': type('string.uuid'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'property_mappings?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'saml_version?': WSFedSAMLVersionEnumSchema.describe(
          'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.\n\n',
        ),
        'search?': type('string'),
        'session_valid_not_on_or_after?': type('string'),
        'sign_assertion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sign_logout_request?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'sign_logout_response?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'sign_response?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'signature_algorithm?': SignatureAlgorithmEnumSchema,
        'signing_kp?': type('string.uuid'),
        'sls_binding?': SAMLBindingsEnumSchema.describe(
          'This determines how authentik sends the logout response back to the Service Provider.\n\n',
        ),
        'sls_url?': type('string'),
        'sp_binding?': SAMLBindingsEnumSchema.describe(
          'This determines how authentik sends the response back to the Service Provider.\n\n',
        ),
        'verification_kp?': type('string.uuid'),
      }),
    )
    .output(PaginatedWSFederationProviderListSchema),
  postProvidersWsfed: oc
    .route({
      method: 'POST',
      path: '/providers/wsfed/',
      tags: ['providers'],
      description: 'WSFederationProvider Viewset',
      successStatus: 201,
    })
    .input(WSFederationProviderRequestSchema)
    .output(WSFederationProviderSchema),
  getProvidersWsfedId: oc
    .route({
      method: 'GET',
      path: '/providers/wsfed/{id}/',
      tags: ['providers'],
      description: 'WSFederationProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(WSFederationProviderSchema),
  putProvidersWsfedId: oc
    .route({
      method: 'PUT',
      path: '/providers/wsfed/{id}/',
      tags: ['providers'],
      description: 'WSFederationProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        authorization_flow: type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        invalidation_flow: type('string.uuid').describe(
          'Flow used ending the session from a provider.',
        ),
        'property_mappings?': type('string.uuid[]'),
        reply_url: type('string.url').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        wtrealm: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'assertion_valid_not_before?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
          ),
        'assertion_valid_not_on_or_after?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'session_valid_not_on_or_after?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'name_id_mapping?': type('string.uuid | null').describe(
          'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
        ),
        'authn_context_class_ref_mapping?': type('string.uuid | null').describe(
          'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
        ),
        'saml_version?': WSFedSAMLVersionEnumSchema.describe(
          'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.',
        ),
        'digest_algorithm?': DigestAlgorithmEnumSchema,
        'signature_algorithm?': SignatureAlgorithmEnumSchema,
        'signing_kp?': type('string.uuid | null').describe(
          'Keypair used to sign outgoing Responses going to the Service Provider.',
        ),
        'encryption_kp?': type('string.uuid | null').describe(
          'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        ),
        'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
          'Block cipher used to encrypt the assertion.',
        ),
        'sign_assertion?': type('boolean'),
        'sign_logout_request?': type('boolean'),
        'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
      }),
    )
    .output(WSFederationProviderSchema),
  deleteProvidersWsfedId: oc
    .route({
      method: 'DELETE',
      path: '/providers/wsfed/{id}/',
      tags: ['providers'],
      description: 'WSFederationProvider Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchProvidersWsfedId: oc
    .route({
      method: 'PATCH',
      path: '/providers/wsfed/{id}/',
      tags: ['providers'],
      description: 'WSFederationProvider Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        ),
        'authorization_flow?': type('string.uuid').describe(
          'Flow used when authorizing this provider.',
        ),
        'invalidation_flow?': type('string.uuid').describe(
          'Flow used ending the session from a provider.',
        ),
        'property_mappings?': type('string.uuid[]'),
        'reply_url?': type('string.url').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'wtrealm?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'assertion_valid_not_before?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
          ),
        'assertion_valid_not_on_or_after?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'session_valid_not_on_or_after?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          ),
        'name_id_mapping?': type('string.uuid | null').describe(
          'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
        ),
        'authn_context_class_ref_mapping?': type('string.uuid | null').describe(
          'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
        ),
        'saml_version?': WSFedSAMLVersionEnumSchema.describe(
          'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.',
        ),
        'digest_algorithm?': DigestAlgorithmEnumSchema,
        'signature_algorithm?': SignatureAlgorithmEnumSchema,
        'signing_kp?': type('string.uuid | null').describe(
          'Keypair used to sign outgoing Responses going to the Service Provider.',
        ),
        'encryption_kp?': type('string.uuid | null').describe(
          'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        ),
        'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
          'Block cipher used to encrypt the assertion.',
        ),
        'sign_assertion?': type('boolean'),
        'sign_logout_request?': type('boolean'),
        'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
      }),
    )
    .output(WSFederationProviderSchema),
  getProvidersWsfedIdMetadata: oc
    .route({
      method: 'GET',
      path: '/providers/wsfed/{id}/metadata/',
      tags: ['providers'],
      description: 'Return metadata as XML string',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force_binding?': ForceBindingEnumSchema.describe(
          'Optionally force the metadata to only include one binding.',
        ),
      }),
    )
    .output(SAMLMetadataSchema),
  getProvidersWsfedIdPreviewUser: oc
    .route({
      method: 'GET',
      path: '/providers/wsfed/{id}/preview_user/',
      tags: ['providers'],
      description: 'Preview user data for provider',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'for_user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PropertyMappingPreviewSchema),
  getProvidersWsfedIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/providers/wsfed/{id}/used_by/',
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getRacConnectionTokens: oc
    .route({
      method: 'GET',
      path: '/rac/connection_tokens/',
      tags: ['rac'],
      description: 'ConnectionToken Viewset',
    })
    .input(
      type({
        'device?': type('string.uuid'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'provider?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'session__user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaginatedConnectionTokenListSchema),
  getRacConnectionTokensConnectionTokenUuid: oc
    .route({
      method: 'GET',
      path: '/rac/connection_tokens/{connection_token_uuid}/',
      tags: ['rac'],
      description: 'ConnectionToken Viewset',
    })
    .input(type({ connection_token_uuid: type('string.uuid') }))
    .output(ConnectionTokenSchema),
  putRacConnectionTokensConnectionTokenUuid: oc
    .route({
      method: 'PUT',
      path: '/rac/connection_tokens/{connection_token_uuid}/',
      tags: ['rac'],
      description: 'ConnectionToken Viewset',
    })
    .input(
      type({
        connection_token_uuid: type('string.uuid'),
        'pk?': type('string.uuid'),
        provider: type('number.integer'),
        device: type('string.uuid'),
      }),
    )
    .output(ConnectionTokenSchema),
  deleteRacConnectionTokensConnectionTokenUuid: oc
    .route({
      method: 'DELETE',
      path: '/rac/connection_tokens/{connection_token_uuid}/',
      tags: ['rac'],
      description: 'ConnectionToken Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ connection_token_uuid: type('string.uuid') })),
  patchRacConnectionTokensConnectionTokenUuid: oc
    .route({
      method: 'PATCH',
      path: '/rac/connection_tokens/{connection_token_uuid}/',
      tags: ['rac'],
      description: 'ConnectionToken Viewset',
    })
    .input(
      type({
        connection_token_uuid: type('string.uuid'),
        'pk?': type('string.uuid'),
        'provider?': type('number.integer'),
        'device?': type('string.uuid'),
      }),
    )
    .output(ConnectionTokenSchema),
  getRacConnectionTokensConnectionTokenUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/rac/connection_tokens/{connection_token_uuid}/used_by/',
      tags: ['rac'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ connection_token_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getRacDevices: oc
    .route({
      method: 'GET',
      path: '/rac/devices/',
      tags: ['rac'],
      description: 'List devices accessible through a RAC provider',
    })
    .input(
      type({
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        provider: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedRACDeviceListSchema),
  getRbacCustomPermissions: oc
    .route({
      method: 'GET',
      path: '/rbac/custom_permissions/',
      tags: ['rbac'],
      description: 'Custom permissions',
    })
    .input(
      type({
        'codename?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedCustomPermissionListSchema),
  postRbacCustomPermissions: oc
    .route({
      method: 'POST',
      path: '/rbac/custom_permissions/',
      tags: ['rbac'],
      description: 'Custom permissions',
      successStatus: 201,
    })
    .input(CustomPermissionRequestSchema)
    .output(CustomPermissionSchema),
  getRbacCustomPermissionsId: oc
    .route({
      method: 'GET',
      path: '/rbac/custom_permissions/{id}/',
      tags: ['rbac'],
      description: 'Custom permissions',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CustomPermissionSchema),
  putRbacCustomPermissionsId: oc
    .route({
      method: 'PUT',
      path: '/rbac/custom_permissions/{id}/',
      tags: ['rbac'],
      description: 'Custom permissions',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        codename: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        model: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(CustomPermissionSchema),
  deleteRbacCustomPermissionsId: oc
    .route({
      method: 'DELETE',
      path: '/rbac/custom_permissions/{id}/',
      tags: ['rbac'],
      description: 'Custom permissions',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchRbacCustomPermissionsId: oc
    .route({
      method: 'PATCH',
      path: '/rbac/custom_permissions/{id}/',
      tags: ['rbac'],
      description: 'Custom permissions',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'codename?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'model?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(CustomPermissionSchema),
  getRbacEndpoints: oc
    .route({ method: 'GET', path: '/rbac/endpoints/', tags: ['rbac'] })
    .output(type(EndpointSchema).array()),
  getRbacInitialPermissions: oc
    .route({
      method: 'GET',
      path: '/rbac/initial_permissions/',
      tags: ['rbac'],
      description: 'InitialPermissions viewset',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedInitialPermissionsListSchema),
  postRbacInitialPermissions: oc
    .route({
      method: 'POST',
      path: '/rbac/initial_permissions/',
      tags: ['rbac'],
      description: 'InitialPermissions viewset',
      successStatus: 201,
    })
    .input(InitialPermissionsRequestSchema)
    .output(InitialPermissionsSchema),
  getRbacInitialPermissionsId: oc
    .route({
      method: 'GET',
      path: '/rbac/initial_permissions/{id}/',
      tags: ['rbac'],
      description: 'InitialPermissions viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(InitialPermissionsSchema),
  putRbacInitialPermissionsId: oc
    .route({
      method: 'PUT',
      path: '/rbac/initial_permissions/{id}/',
      tags: ['rbac'],
      description: 'InitialPermissions viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
        role: type('string.uuid'),
        'permissions?': type('number.integer[]'),
      }),
    )
    .output(InitialPermissionsSchema),
  deleteRbacInitialPermissionsId: oc
    .route({
      method: 'DELETE',
      path: '/rbac/initial_permissions/{id}/',
      tags: ['rbac'],
      description: 'InitialPermissions viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchRbacInitialPermissionsId: oc
    .route({
      method: 'PATCH',
      path: '/rbac/initial_permissions/{id}/',
      tags: ['rbac'],
      description: 'InitialPermissions viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
        'role?': type('string.uuid'),
        'permissions?': type('number.integer[]'),
      }),
    )
    .output(InitialPermissionsSchema),
  getRbacInitialPermissionsIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/rbac/initial_permissions/{id}/used_by/',
      tags: ['rbac'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getRbacPermissionChecks: oc
    .route({
      method: 'GET',
      path: '/rbac/permission_checks/',
      tags: ['rbac'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedPermissionCheckListSchema),
  postRbacPermissionChecks: oc
    .route({
      method: 'POST',
      path: '/rbac/permission_checks/',
      tags: ['rbac'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      successStatus: 201,
    })
    .input(PermissionCheckRequestSchema)
    .output(PermissionCheckSchema),
  getRbacPermissionChecksCheckUuid: oc
    .route({
      method: 'GET',
      path: '/rbac/permission_checks/{check_uuid}/',
      tags: ['rbac'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(type({ check_uuid: type('string.uuid') }))
    .output(PermissionCheckSchema),
  putRbacPermissionChecksCheckUuid: oc
    .route({
      method: 'PUT',
      path: '/rbac/permission_checks/{check_uuid}/',
      tags: ['rbac'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        check_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        expression: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        endpoints: type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
      }),
    )
    .output(PermissionCheckSchema),
  deleteRbacPermissionChecksCheckUuid: oc
    .route({
      method: 'DELETE',
      path: '/rbac/permission_checks/{check_uuid}/',
      tags: ['rbac'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ check_uuid: type('string.uuid') })),
  patchRbacPermissionChecksCheckUuid: oc
    .route({
      method: 'PATCH',
      path: '/rbac/permission_checks/{check_uuid}/',
      tags: ['rbac'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        check_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'expression?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'endpoints?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
      }),
    )
    .output(PermissionCheckSchema),
  getRbacPermissionChecksCheckUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/rbac/permission_checks/{check_uuid}/used_by/',
      tags: ['rbac'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ check_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getRbacPermissions: oc
    .route({
      method: 'GET',
      path: '/rbac/permissions/',
      tags: ['rbac'],
      description: 'Read-only list of all permissions, filterable by model and app',
    })
    .input(
      type({
        'codename?': type('string'),
        'content_type__app_label?': type('string'),
        'content_type__model?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'role?': type('string'),
        'search?': type('string'),
      }),
    )
    .output(PaginatedPermissionListSchema),
  getRbacPermissionsId: oc
    .route({
      method: 'GET',
      path: '/rbac/permissions/{id}/',
      tags: ['rbac'],
      description: 'Read-only list of all permissions, filterable by model and app',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PermissionSchema),
  getRbacPermissionsAssignedByRoles: oc
    .route({
      method: 'GET',
      path: '/rbac/permissions/assigned_by_roles/',
      tags: ['rbac'],
      description: 'Get assigned object permissions for a single object',
    })
    .input(
      type({
        model: type('string'),
        'object_pk?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedRoleAssignedObjectPermissionListSchema),
  postRbacPermissionsAssignedByRolesUuidAssign: oc
    .route({
      method: 'POST',
      path: '/rbac/permissions/assigned_by_roles/{uuid}/assign/',
      tags: ['rbac'],
      description:
        'Assign permission(s) to role. When `object_pk` is set, the permissions\nare only assigned to the specific object, otherwise they are assigned globally.',
    })
    .input(
      type({
        uuid: type('string.uuid'),
        permissions: type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'model?': ModelEnumSchema,
        'object_pk?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(type(PermissionAssignResultSchema).array()),
  patchRbacPermissionsAssignedByRolesUuidUnassign: oc
    .route({
      method: 'PATCH',
      path: '/rbac/permissions/assigned_by_roles/{uuid}/unassign/',
      tags: ['rbac'],
      description:
        'Unassign permission(s) to role. When `object_pk` is set, the permissions\nare only assigned to the specific object, otherwise they are assigned globally.',
      successStatus: 204,
      successDescription: 'Successfully unassigned',
    })
    .input(
      type({
        uuid: type('string.uuid'),
        'permissions?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'model?': ModelEnumSchema,
        'object_pk?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
  getRbacPermissionsRoles: oc
    .route({
      method: 'GET',
      path: '/rbac/permissions/roles/',
      tags: ['rbac'],
      description: "Get a role's assigned object permissions",
    })
    .input(
      type({
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'uuid?': type('string.uuid'),
      }),
    )
    .output(PaginatedExtraRoleObjectPermissionListSchema),
  getRbacRoles: oc
    .route({ method: 'GET', path: '/rbac/roles/', tags: ['rbac'], description: 'Role viewset' })
    .input(
      type({
        'groups?': type('string.uuid'),
        'inherited?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'managed?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'users?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaginatedRoleListSchema),
  postRbacRoles: oc
    .route({
      method: 'POST',
      path: '/rbac/roles/',
      tags: ['rbac'],
      description: 'Role viewset',
      successStatus: 201,
    })
    .input(RoleRequestSchema)
    .output(RoleSchema),
  getRbacRolesUuid: oc
    .route({
      method: 'GET',
      path: '/rbac/roles/{uuid}/',
      tags: ['rbac'],
      description: 'Role viewset',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(RoleSchema),
  putRbacRolesUuid: oc
    .route({
      method: 'PUT',
      path: '/rbac/roles/{uuid}/',
      tags: ['rbac'],
      description: 'Role viewset',
    })
    .input(
      type({
        uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(RoleSchema),
  deleteRbacRolesUuid: oc
    .route({
      method: 'DELETE',
      path: '/rbac/roles/{uuid}/',
      tags: ['rbac'],
      description: 'Role viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ uuid: type('string.uuid') })),
  patchRbacRolesUuid: oc
    .route({
      method: 'PATCH',
      path: '/rbac/roles/{uuid}/',
      tags: ['rbac'],
      description: 'Role viewset',
    })
    .input(
      type({
        uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(RoleSchema),
  postRbacRolesUuidAddUser: oc
    .route({
      method: 'POST',
      path: '/rbac/roles/{uuid}/add_user/',
      tags: ['rbac'],
      description: 'Add user to role',
      successStatus: 204,
      successDescription: 'User added',
    })
    .input(type({ uuid: type('string.uuid'), pk: type('number.integer') })),
  postRbacRolesUuidRemoveUser: oc
    .route({
      method: 'POST',
      path: '/rbac/roles/{uuid}/remove_user/',
      tags: ['rbac'],
      description: 'Remove user from role',
      successStatus: 204,
      successDescription: 'User removed',
    })
    .input(type({ uuid: type('string.uuid'), pk: type('number.integer') })),
  getRbacRolesUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/rbac/roles/{uuid}/used_by/',
      tags: ['rbac'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getReportsExports: oc
    .route({ method: 'GET', path: '/reports/exports/', tags: ['reports'] })
    .input(
      type({
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedDataExportListSchema),
  getReportsExportsId: oc
    .route({ method: 'GET', path: '/reports/exports/{id}/', tags: ['reports'] })
    .input(type({ id: type('string.uuid') }))
    .output(DataExportSchema),
  deleteReportsExportsId: oc
    .route({
      method: 'DELETE',
      path: '/reports/exports/{id}/',
      tags: ['reports'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ id: type('string.uuid') })),
  getRequestsGrantRequests: oc
    .route({ method: 'GET', path: '/requests/grant-requests/', tags: ['requests'] })
    .input(
      type({
        'agent_owner?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created_by?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'status?': RequestStatusSchema,
      }),
    )
    .output(PaginatedGrantRequestListSchema),
  postRequestsGrantRequests: oc
    .route({ method: 'POST', path: '/requests/grant-requests/', tags: ['requests'] })
    .input(GrantRequestCreateRequestSchema)
    .output(LinkSchema),
  getRequestsGrantRequestsUuid: oc
    .route({ method: 'GET', path: '/requests/grant-requests/{uuid}/', tags: ['requests'] })
    .input(type({ uuid: type('string.uuid') }))
    .output(GrantRequestSchema),
  deleteRequestsGrantRequestsUuid: oc
    .route({
      method: 'DELETE',
      path: '/requests/grant-requests/{uuid}/',
      tags: ['requests'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ uuid: type('string.uuid') })),
  patchRequestsGrantRequestsUuidFulfill: oc
    .route({
      method: 'PATCH',
      path: '/requests/grant-requests/{uuid}/fulfill/',
      tags: ['requests'],
      successStatus: 204,
      successDescription: 'Request fulfilled',
    })
    .input(
      type({
        uuid: type('string.uuid'),
        'data?': type({ '[string]': 'unknown' }),
        'status?': RequestStatusSchema,
      }),
    ),
  deleteRequestsGrantRequestsUuidRevoke: oc
    .route({
      method: 'DELETE',
      path: '/requests/grant-requests/{uuid}/revoke/',
      tags: ['requests'],
      description:
        'Immediately end an active grant. Available to the same reviewers who could\napprove it in the first place.',
      successStatus: 204,
      successDescription: 'Grant revoked',
    })
    .input(type({ uuid: type('string.uuid') })),
  postRequestsGrantRequestsAgent: oc
    .route({
      method: 'POST',
      path: '/requests/grant-requests/agent/',
      tags: ['requests'],
      description:
        "Delegate access an agent's owner already holds to the agent, time-boxed. Unlike\n`create` this persists the request directly instead of returning a flow link -- an agent\nauthenticates with an API token and has no browser to run a flow in, so no justification\nis ever collected. That is why the agent may only ask for what its owner already has:\nthe owner's approval is then the whole decision, and no reviewer is asked to judge a\nrequest with nothing in it. The returned `fulfill_url` is what the agent hands to its\nowner so they can act on it.",
      successStatus: 201,
    })
    .input(AgentGrantRequestCreateRequestSchema)
    .output(AgentGrantRequestCreatedSchema),
  getRequestsGrantRequestsPendingReview: oc
    .route({
      method: 'GET',
      path: '/requests/grant-requests/pending_review/',
      tags: ['requests'],
      description: 'List pending grant requests the current user is eligible to review.',
    })
    .input(
      type({
        'agent_owner?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created_by?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'status?': RequestStatusSchema,
      }),
    )
    .output(PaginatedGrantRequestListSchema),
  getRequestsRuleBindings: oc
    .route({
      method: 'GET',
      path: '/requests/rule-bindings/',
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rule?': type('string.uuid'),
        'search?': type('string'),
        'target?': type('string.uuid'),
      }),
    )
    .output(PaginatedRequestRuleBindingListSchema),
  postRequestsRuleBindings: oc
    .route({
      method: 'POST',
      path: '/requests/rule-bindings/',
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      successStatus: 201,
    })
    .input(RequestRuleBindingRequestSchema)
    .output(RequestRuleBindingSchema),
  getRequestsRuleBindingsUuid: oc
    .route({
      method: 'GET',
      path: '/requests/rule-bindings/{uuid}/',
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(RequestRuleBindingSchema),
  putRequestsRuleBindingsUuid: oc
    .route({
      method: 'PUT',
      path: '/requests/rule-bindings/{uuid}/',
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        uuid: type('string.uuid'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        rule: type('string.uuid'),
        target: type('string.uuid'),
        'expiry_pending?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'How long a request against this binding stays pending before it automatically lapses if not approved or denied.',
          ),
        'expiry_granted_max?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The maximum duration a grant approved against this binding can last.'),
      }),
    )
    .output(RequestRuleBindingSchema),
  deleteRequestsRuleBindingsUuid: oc
    .route({
      method: 'DELETE',
      path: '/requests/rule-bindings/{uuid}/',
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ uuid: type('string.uuid') })),
  patchRequestsRuleBindingsUuid: oc
    .route({
      method: 'PATCH',
      path: '/requests/rule-bindings/{uuid}/',
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        uuid: type('string.uuid'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        'rule?': type('string.uuid'),
        'target?': type('string.uuid'),
        'expiry_pending?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'How long a request against this binding stays pending before it automatically lapses if not approved or denied.',
          ),
        'expiry_granted_max?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The maximum duration a grant approved against this binding can last.'),
      }),
    )
    .output(RequestRuleBindingSchema),
  getRequestsRuleBindingsUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/requests/rule-bindings/{uuid}/used_by/',
      tags: ['requests'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getRequestsRuleChildBindings: oc
    .route({
      method: 'GET',
      path: '/requests/rule-child-bindings/',
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        'binding?': type('string.uuid'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'target?': type('string.uuid'),
      }),
    )
    .output(PaginatedRequestRuleChildBindingListSchema),
  postRequestsRuleChildBindings: oc
    .route({
      method: 'POST',
      path: '/requests/rule-child-bindings/',
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      successStatus: 201,
    })
    .input(RequestRuleChildBindingRequestSchema)
    .output(RequestRuleChildBindingSchema),
  getRequestsRuleChildBindingsUuid: oc
    .route({
      method: 'GET',
      path: '/requests/rule-child-bindings/{uuid}/',
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(RequestRuleChildBindingSchema),
  putRequestsRuleChildBindingsUuid: oc
    .route({
      method: 'PUT',
      path: '/requests/rule-child-bindings/{uuid}/',
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        uuid: type('string.uuid'),
        binding: type('string.uuid'),
        target: type('string.uuid'),
      }),
    )
    .output(RequestRuleChildBindingSchema),
  deleteRequestsRuleChildBindingsUuid: oc
    .route({
      method: 'DELETE',
      path: '/requests/rule-child-bindings/{uuid}/',
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ uuid: type('string.uuid') })),
  patchRequestsRuleChildBindingsUuid: oc
    .route({
      method: 'PATCH',
      path: '/requests/rule-child-bindings/{uuid}/',
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        uuid: type('string.uuid'),
        'binding?': type('string.uuid'),
        'target?': type('string.uuid'),
      }),
    )
    .output(RequestRuleChildBindingSchema),
  getRequestsRuleChildBindingsUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/requests/rule-child-bindings/{uuid}/used_by/',
      tags: ['requests'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getRequestsRules: oc
    .route({
      method: 'GET',
      path: '/requests/rules/',
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pbm_uuid?': type('string.uuid'),
        'request_flow__slug?': type('string'),
        'search?': type('string'),
      }),
    )
    .output(PaginatedRequestRuleListSchema),
  postRequestsRules: oc
    .route({
      method: 'POST',
      path: '/requests/rules/',
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      successStatus: 201,
    })
    .input(RequestRuleRequestSchema)
    .output(RequestRuleSchema),
  getRequestsRulesUuid: oc
    .route({
      method: 'GET',
      path: '/requests/rules/{uuid}/',
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(RequestRuleSchema),
  putRequestsRulesUuid: oc
    .route({
      method: 'PUT',
      path: '/requests/rules/{uuid}/',
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        uuid: type('string.uuid'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'notification_transports?': type('string.uuid[]'),
        'notification_mode?': NotificationModeEnumSchema,
        'min_reviewers?': type('number.integer >= 0 & number.integer <= 32767'),
        'min_reviewers_is_per_group?': type('boolean'),
        'request_flow?': type('string.uuid | null'),
      }),
    )
    .output(RequestRuleSchema),
  deleteRequestsRulesUuid: oc
    .route({
      method: 'DELETE',
      path: '/requests/rules/{uuid}/',
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ uuid: type('string.uuid') })),
  patchRequestsRulesUuid: oc
    .route({
      method: 'PATCH',
      path: '/requests/rules/{uuid}/',
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        uuid: type('string.uuid'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'notification_transports?': type('string.uuid[]'),
        'notification_mode?': NotificationModeEnumSchema,
        'min_reviewers?': type('number.integer >= 0 & number.integer <= 32767'),
        'min_reviewers_is_per_group?': type('boolean'),
        'request_flow?': type('string.uuid | null'),
      }),
    )
    .output(RequestRuleSchema),
  getRequestsRulesUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/requests/rules/{uuid}/used_by/',
      tags: ['requests'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getRootConfig: oc
    .route({
      method: 'GET',
      path: '/root/config/',
      tags: ['root'],
      description: 'Retrieve public configuration options',
    })
    .output(ConfigSchema),
  getSchema: oc
    .route({
      method: 'GET',
      path: '/schema/',
      tags: ['schema'],
      description:
        'OpenApi3 schema for this API. Format can be selected via content negotiation.\n\n- YAML: application/vnd.oai.openapi\n- JSON: application/vnd.oai.openapi+json',
    })
    .input(type({ 'format?': FormatEnumSchema, 'lang?': LangEnumSchema }))
    .output(type({ '[string]': 'unknown' })),
  getSourcesAll: oc
    .route({
      method: 'GET',
      path: '/sources/all/',
      tags: ['sources'],
      description: 'Source Viewset',
    })
    .input(
      type({
        'managed?': type('string'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pbm_uuid?': type('string.uuid'),
        'search?': type('string'),
        'slug?': type('string'),
      }),
    )
    .output(PaginatedSourceListSchema),
  getSourcesAllSlug: oc
    .route({
      method: 'GET',
      path: '/sources/all/{slug}/',
      tags: ['sources'],
      description: 'Source Viewset',
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(SourceSchema),
  deleteSourcesAllSlug: oc
    .route({
      method: 'DELETE',
      path: '/sources/all/{slug}/',
      tags: ['sources'],
      description: 'Prevent deletion of built-in sources',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') })),
  getSourcesAllSlugUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/all/{slug}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(type(UsedBySchema).array()),
  getSourcesAllTypes: oc
    .route({
      method: 'GET',
      path: '/sources/all/types/',
      tags: ['sources'],
      description: 'Get all creatable types',
    })
    .output(type(TypeCreateSchema).array()),
  getSourcesAllUserSettings: oc
    .route({
      method: 'GET',
      path: '/sources/all/user_settings/',
      tags: ['sources'],
      description: 'Get all sources the user can configure',
    })
    .output(type(UserSettingSchema).array()),
  getSourcesGroupConnectionsAll: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/all/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        'group?': type('string.uuid'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'source__slug?': type('string'),
      }),
    )
    .output(PaginatedGroupSourceConnectionListSchema),
  getSourcesGroupConnectionsAllId: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/all/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(GroupSourceConnectionSchema),
  putSourcesGroupConnectionsAllId: oc
    .route({
      method: 'PUT',
      path: '/sources/group_connections/all/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        source: type('string.uuid'),
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupSourceConnectionSchema),
  deleteSourcesGroupConnectionsAllId: oc
    .route({
      method: 'DELETE',
      path: '/sources/group_connections/all/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchSourcesGroupConnectionsAllId: oc
    .route({
      method: 'PATCH',
      path: '/sources/group_connections/all/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'source?': type('string.uuid'),
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupSourceConnectionSchema),
  getSourcesGroupConnectionsAllIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/all/{id}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getSourcesGroupConnectionsKerberos: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/kerberos/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        'group?': type('string.uuid'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'source__slug?': type('string'),
      }),
    )
    .output(PaginatedGroupKerberosSourceConnectionListSchema),
  postSourcesGroupConnectionsKerberos: oc
    .route({
      method: 'POST',
      path: '/sources/group_connections/kerberos/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      successStatus: 201,
    })
    .input(GroupKerberosSourceConnectionRequestSchema)
    .output(GroupKerberosSourceConnectionSchema),
  getSourcesGroupConnectionsKerberosId: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/kerberos/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(GroupKerberosSourceConnectionSchema),
  putSourcesGroupConnectionsKerberosId: oc
    .route({
      method: 'PUT',
      path: '/sources/group_connections/kerberos/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        source: type('string.uuid'),
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupKerberosSourceConnectionSchema),
  deleteSourcesGroupConnectionsKerberosId: oc
    .route({
      method: 'DELETE',
      path: '/sources/group_connections/kerberos/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchSourcesGroupConnectionsKerberosId: oc
    .route({
      method: 'PATCH',
      path: '/sources/group_connections/kerberos/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'source?': type('string.uuid'),
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupKerberosSourceConnectionSchema),
  getSourcesGroupConnectionsKerberosIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/kerberos/{id}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getSourcesGroupConnectionsLdap: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/ldap/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        'group?': type('string.uuid'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'source__slug?': type('string'),
      }),
    )
    .output(PaginatedGroupLDAPSourceConnectionListSchema),
  postSourcesGroupConnectionsLdap: oc
    .route({
      method: 'POST',
      path: '/sources/group_connections/ldap/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      successStatus: 201,
    })
    .input(GroupLDAPSourceConnectionRequestSchema)
    .output(GroupLDAPSourceConnectionSchema),
  getSourcesGroupConnectionsLdapId: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/ldap/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(GroupLDAPSourceConnectionSchema),
  putSourcesGroupConnectionsLdapId: oc
    .route({
      method: 'PUT',
      path: '/sources/group_connections/ldap/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        source: type('string.uuid'),
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupLDAPSourceConnectionSchema),
  deleteSourcesGroupConnectionsLdapId: oc
    .route({
      method: 'DELETE',
      path: '/sources/group_connections/ldap/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchSourcesGroupConnectionsLdapId: oc
    .route({
      method: 'PATCH',
      path: '/sources/group_connections/ldap/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'source?': type('string.uuid'),
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupLDAPSourceConnectionSchema),
  getSourcesGroupConnectionsLdapIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/ldap/{id}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getSourcesGroupConnectionsOauth: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/oauth/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        'group?': type('string.uuid'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'source__slug?': type('string'),
      }),
    )
    .output(PaginatedGroupOAuthSourceConnectionListSchema),
  postSourcesGroupConnectionsOauth: oc
    .route({
      method: 'POST',
      path: '/sources/group_connections/oauth/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      successStatus: 201,
    })
    .input(GroupOAuthSourceConnectionRequestSchema)
    .output(GroupOAuthSourceConnectionSchema),
  getSourcesGroupConnectionsOauthId: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/oauth/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(GroupOAuthSourceConnectionSchema),
  putSourcesGroupConnectionsOauthId: oc
    .route({
      method: 'PUT',
      path: '/sources/group_connections/oauth/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        source: type('string.uuid'),
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupOAuthSourceConnectionSchema),
  deleteSourcesGroupConnectionsOauthId: oc
    .route({
      method: 'DELETE',
      path: '/sources/group_connections/oauth/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchSourcesGroupConnectionsOauthId: oc
    .route({
      method: 'PATCH',
      path: '/sources/group_connections/oauth/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'source?': type('string.uuid'),
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupOAuthSourceConnectionSchema),
  getSourcesGroupConnectionsOauthIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/oauth/{id}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getSourcesGroupConnectionsPlex: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/plex/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        'group?': type('string.uuid'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'source__slug?': type('string'),
      }),
    )
    .output(PaginatedGroupPlexSourceConnectionListSchema),
  postSourcesGroupConnectionsPlex: oc
    .route({
      method: 'POST',
      path: '/sources/group_connections/plex/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      successStatus: 201,
    })
    .input(GroupPlexSourceConnectionRequestSchema)
    .output(GroupPlexSourceConnectionSchema),
  getSourcesGroupConnectionsPlexId: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/plex/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(GroupPlexSourceConnectionSchema),
  putSourcesGroupConnectionsPlexId: oc
    .route({
      method: 'PUT',
      path: '/sources/group_connections/plex/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        source: type('string.uuid'),
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupPlexSourceConnectionSchema),
  deleteSourcesGroupConnectionsPlexId: oc
    .route({
      method: 'DELETE',
      path: '/sources/group_connections/plex/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchSourcesGroupConnectionsPlexId: oc
    .route({
      method: 'PATCH',
      path: '/sources/group_connections/plex/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'source?': type('string.uuid'),
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupPlexSourceConnectionSchema),
  getSourcesGroupConnectionsPlexIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/plex/{id}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getSourcesGroupConnectionsSaml: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/saml/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        'group?': type('string.uuid'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'source__slug?': type('string'),
      }),
    )
    .output(PaginatedGroupSAMLSourceConnectionListSchema),
  postSourcesGroupConnectionsSaml: oc
    .route({
      method: 'POST',
      path: '/sources/group_connections/saml/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      successStatus: 201,
    })
    .input(GroupSAMLSourceConnectionRequestSchema)
    .output(GroupSAMLSourceConnectionSchema),
  getSourcesGroupConnectionsSamlId: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/saml/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(GroupSAMLSourceConnectionSchema),
  putSourcesGroupConnectionsSamlId: oc
    .route({
      method: 'PUT',
      path: '/sources/group_connections/saml/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        source: type('string.uuid'),
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupSAMLSourceConnectionSchema),
  deleteSourcesGroupConnectionsSamlId: oc
    .route({
      method: 'DELETE',
      path: '/sources/group_connections/saml/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchSourcesGroupConnectionsSamlId: oc
    .route({
      method: 'PATCH',
      path: '/sources/group_connections/saml/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'source?': type('string.uuid'),
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupSAMLSourceConnectionSchema),
  getSourcesGroupConnectionsSamlIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/saml/{id}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getSourcesGroupConnectionsTelegram: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/telegram/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        'group?': type('string.uuid'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'source__slug?': type('string'),
      }),
    )
    .output(PaginatedGroupTelegramSourceConnectionListSchema),
  postSourcesGroupConnectionsTelegram: oc
    .route({
      method: 'POST',
      path: '/sources/group_connections/telegram/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      successStatus: 201,
    })
    .input(GroupTelegramSourceConnectionRequestSchema)
    .output(GroupTelegramSourceConnectionSchema),
  getSourcesGroupConnectionsTelegramId: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/telegram/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(GroupTelegramSourceConnectionSchema),
  putSourcesGroupConnectionsTelegramId: oc
    .route({
      method: 'PUT',
      path: '/sources/group_connections/telegram/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        source: type('string.uuid'),
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupTelegramSourceConnectionSchema),
  deleteSourcesGroupConnectionsTelegramId: oc
    .route({
      method: 'DELETE',
      path: '/sources/group_connections/telegram/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchSourcesGroupConnectionsTelegramId: oc
    .route({
      method: 'PATCH',
      path: '/sources/group_connections/telegram/{id}/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'source?': type('string.uuid'),
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GroupTelegramSourceConnectionSchema),
  getSourcesGroupConnectionsTelegramIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/telegram/{id}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getSourcesKerberos: oc
    .route({
      method: 'GET',
      path: '/sources/kerberos/',
      tags: ['sources'],
      description: 'Kerberos Source Viewset',
    })
    .input(
      type({
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'kadmin_type?': KadminTypeEnumSchema.describe('KAdmin server type\n\n'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'password_login_update_internal_password?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'pbm_uuid?': type('string.uuid'),
        'realm?': type('string'),
        'search?': type('string'),
        'slug?': type('string'),
        'spnego_server_name?': type('string'),
        'sync_principal?': type('string'),
        'sync_users?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sync_users_password?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(PaginatedKerberosSourceListSchema),
  postSourcesKerberos: oc
    .route({
      method: 'POST',
      path: '/sources/kerberos/',
      tags: ['sources'],
      description: 'Kerberos Source Viewset',
      successStatus: 201,
    })
    .input(KerberosSourceRequestSchema)
    .output(KerberosSourceSchema),
  getSourcesKerberosSlug: oc
    .route({
      method: 'GET',
      path: '/sources/kerberos/{slug}/',
      tags: ['sources'],
      description: 'Kerberos Source Viewset',
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(KerberosSourceSchema),
  putSourcesKerberosSlug: oc
    .route({
      method: 'PUT',
      path: '/sources/kerberos/{slug}/',
      tags: ['sources'],
      description: 'Kerberos Source Viewset',
    })
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': type('boolean'),
        'promoted?': type('boolean').describe(
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow to use when authenticating existing users.',
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Flow to use when enrolling new users.',
        ),
        'user_property_mappings?': type('string.uuid[]'),
        'group_property_mappings?': type('string.uuid[]'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
        ),
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'icon?': type('string'),
        'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
          'How the source determines if an existing group should be used or a new group created.',
        ),
        realm: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Kerberos realm'),
        'krb5_conf?': type('string').describe(
          'Custom krb5.conf to use. Uses the system one by default',
        ),
        'kadmin_type?': KadminTypeEnumSchema.describe('KAdmin server type'),
        'sync_users?': type('boolean').describe('Sync users from Kerberos into authentik'),
        'sync_users_password?': type('boolean').describe(
          'When a user changes their password, sync it back to Kerberos',
        ),
        'sync_principal?': type('string').describe('Principal to authenticate to kadmin for sync.'),
        'sync_password?': type('string').describe('Password to authenticate to kadmin for sync'),
        'sync_keytab?': type('string').describe(
          'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
        ),
        'sync_ccache?': type('string').describe(
          'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
        ),
        'spnego_server_name?': type('string').describe(
          'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
        ),
        'spnego_keytab?': type('string').describe(
          'SPNEGO keytab base64-encoded or path to keytab in the form FILE:path',
        ),
        'spnego_ccache?': type('string').describe(
          'Credential cache to use for SPNEGO in form type:residual',
        ),
        'password_login_update_internal_password?': type('boolean').describe(
          'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
        ),
        'sync_outgoing_trigger_mode?': SyncOutgoingTriggerModeEnumSchema.describe(
          'When to trigger sync for outgoing providers',
        ),
      }),
    )
    .output(KerberosSourceSchema),
  deleteSourcesKerberosSlug: oc
    .route({
      method: 'DELETE',
      path: '/sources/kerberos/{slug}/',
      tags: ['sources'],
      description: 'Kerberos Source Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') })),
  patchSourcesKerberosSlug: oc
    .route({
      method: 'PATCH',
      path: '/sources/kerberos/{slug}/',
      tags: ['sources'],
      description: 'Kerberos Source Viewset',
    })
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': type('boolean'),
        'promoted?': type('boolean').describe(
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow to use when authenticating existing users.',
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Flow to use when enrolling new users.',
        ),
        'user_property_mappings?': type('string.uuid[]'),
        'group_property_mappings?': type('string.uuid[]'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
        ),
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'icon?': type('string'),
        'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
          'How the source determines if an existing group should be used or a new group created.',
        ),
        'realm?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Kerberos realm'),
        'krb5_conf?': type('string').describe(
          'Custom krb5.conf to use. Uses the system one by default',
        ),
        'kadmin_type?': KadminTypeEnumSchema.describe('KAdmin server type'),
        'sync_users?': type('boolean').describe('Sync users from Kerberos into authentik'),
        'sync_users_password?': type('boolean').describe(
          'When a user changes their password, sync it back to Kerberos',
        ),
        'sync_principal?': type('string').describe('Principal to authenticate to kadmin for sync.'),
        'sync_password?': type('string').describe('Password to authenticate to kadmin for sync'),
        'sync_keytab?': type('string').describe(
          'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
        ),
        'sync_ccache?': type('string').describe(
          'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
        ),
        'spnego_server_name?': type('string').describe(
          'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
        ),
        'spnego_keytab?': type('string').describe(
          'SPNEGO keytab base64-encoded or path to keytab in the form FILE:path',
        ),
        'spnego_ccache?': type('string').describe(
          'Credential cache to use for SPNEGO in form type:residual',
        ),
        'password_login_update_internal_password?': type('boolean').describe(
          'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
        ),
        'sync_outgoing_trigger_mode?': SyncOutgoingTriggerModeEnumSchema.describe(
          'When to trigger sync for outgoing providers',
        ),
      }),
    )
    .output(KerberosSourceSchema),
  getSourcesKerberosSlugSyncStatus: oc
    .route({
      method: 'GET',
      path: '/sources/kerberos/{slug}/sync/status/',
      tags: ['sources'],
      description: "Get provider's sync status",
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(SyncStatusSchema),
  getSourcesKerberosSlugUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/kerberos/{slug}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(type(UsedBySchema).array()),
  getSourcesLdap: oc
    .route({
      method: 'GET',
      path: '/sources/ldap/',
      tags: ['sources'],
      description: 'LDAP Source Viewset',
    })
    .input(
      type({
        'additional_group_dn?': type('string'),
        'additional_user_dn?': type('string'),
        'base_dn?': type('string'),
        'bind_cn?': type('string'),
        'client_certificate?': type('string.uuid'),
        'delete_not_found_objects?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'group_membership_field?': type('string'),
        'group_object_filter?': type('string'),
        'group_property_mappings?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'lookup_groups_from_user?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'name?': type('string'),
        'object_uniqueness_field?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'password_login_update_internal_password?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'pbm_uuid?': type('string.uuid'),
        'peer_certificate?': type('string.uuid'),
        'search?': type('string'),
        'server_uri?': type('string'),
        'service_bind_method?': ServiceBindMethodEnumSchema.describe(
          'Authentication method used for LDAP synchronization and writeback.\n\n',
        ),
        'slug?': type('string'),
        'sni?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'start_tls?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sync_group_hierarchy?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'sync_groups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sync_parent_group?': type('string.uuid'),
        'sync_users?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sync_users_password?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'user_membership_attribute?': type('string'),
        'user_object_filter?': type('string'),
        'user_property_mappings?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
      }),
    )
    .output(PaginatedLDAPSourceListSchema),
  postSourcesLdap: oc
    .route({
      method: 'POST',
      path: '/sources/ldap/',
      tags: ['sources'],
      description: 'LDAP Source Viewset',
      successStatus: 201,
    })
    .input(LDAPSourceRequestSchema)
    .output(LDAPSourceSchema),
  getSourcesLdapSlug: oc
    .route({
      method: 'GET',
      path: '/sources/ldap/{slug}/',
      tags: ['sources'],
      description: 'LDAP Source Viewset',
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(LDAPSourceSchema),
  putSourcesLdapSlug: oc
    .route({
      method: 'PUT',
      path: '/sources/ldap/{slug}/',
      tags: ['sources'],
      description: 'LDAP Source Viewset',
    })
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': type('boolean'),
        'promoted?': type('boolean').describe(
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow to use when authenticating existing users.',
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Flow to use when enrolling new users.',
        ),
        'user_property_mappings?': type('string.uuid[]'),
        'group_property_mappings?': type('string.uuid[]'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
        ),
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'icon?': type('string'),
        server_uri: type('string.url').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'peer_certificate?': type('string.uuid | null').describe(
          "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
        ),
        'client_certificate?': type('string.uuid | null').describe(
          "Client certificate to authenticate against the LDAP Server's Certificate.",
        ),
        'bind_cn?': type('string'),
        'bind_password?': type('string'),
        'service_bind_method?': ServiceBindMethodEnumSchema.describe(
          'Authentication method used for LDAP synchronization and writeback.',
        ),
        'start_tls?': type('boolean'),
        'sni?': type('boolean'),
        base_dn: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'additional_user_dn?': type('string').describe('Prepended to Base DN for User-queries.'),
        'additional_group_dn?': type('string').describe('Prepended to Base DN for Group-queries.'),
        'user_object_filter?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Consider Objects matching this filter to be Users.'),
        'group_object_filter?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Consider Objects matching this filter to be Groups.'),
        'group_membership_field?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Field which contains members of a group.'),
        'user_membership_attribute?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Attribute which matches the value of `group_membership_field`.'),
        'object_uniqueness_field?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Field which contains a unique Identifier.'),
        'password_login_update_internal_password?': type('boolean').describe(
          'Update internal authentik password when login succeeds with LDAP',
        ),
        'sync_users?': type('boolean'),
        'sync_users_password?': type('boolean').describe(
          'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
        ),
        'sync_groups?': type('boolean'),
        'sync_parent_group?': type('string.uuid | null'),
        'lookup_groups_from_user?': type('boolean').describe(
          'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
        ),
        'delete_not_found_objects?': type('boolean').describe(
          'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
        ),
        'sync_outgoing_trigger_mode?': SyncOutgoingTriggerModeEnumSchema.describe(
          'When to trigger sync for outgoing providers',
        ),
        'sync_group_hierarchy?': type('boolean').describe(
          'Sync group parentage/hierarchy from LDAP directories.',
        ),
      }),
    )
    .output(LDAPSourceSchema),
  deleteSourcesLdapSlug: oc
    .route({
      method: 'DELETE',
      path: '/sources/ldap/{slug}/',
      tags: ['sources'],
      description: 'LDAP Source Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') })),
  patchSourcesLdapSlug: oc
    .route({
      method: 'PATCH',
      path: '/sources/ldap/{slug}/',
      tags: ['sources'],
      description: 'LDAP Source Viewset',
    })
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': type('boolean'),
        'promoted?': type('boolean').describe(
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow to use when authenticating existing users.',
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Flow to use when enrolling new users.',
        ),
        'user_property_mappings?': type('string.uuid[]'),
        'group_property_mappings?': type('string.uuid[]'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
        ),
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'icon?': type('string'),
        'server_uri?': type('string.url').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'peer_certificate?': type('string.uuid | null').describe(
          "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
        ),
        'client_certificate?': type('string.uuid | null').describe(
          "Client certificate to authenticate against the LDAP Server's Certificate.",
        ),
        'bind_cn?': type('string'),
        'bind_password?': type('string'),
        'service_bind_method?': ServiceBindMethodEnumSchema.describe(
          'Authentication method used for LDAP synchronization and writeback.',
        ),
        'start_tls?': type('boolean'),
        'sni?': type('boolean'),
        'base_dn?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'additional_user_dn?': type('string').describe('Prepended to Base DN for User-queries.'),
        'additional_group_dn?': type('string').describe('Prepended to Base DN for Group-queries.'),
        'user_object_filter?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Consider Objects matching this filter to be Users.'),
        'group_object_filter?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Consider Objects matching this filter to be Groups.'),
        'group_membership_field?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Field which contains members of a group.'),
        'user_membership_attribute?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Attribute which matches the value of `group_membership_field`.'),
        'object_uniqueness_field?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Field which contains a unique Identifier.'),
        'password_login_update_internal_password?': type('boolean').describe(
          'Update internal authentik password when login succeeds with LDAP',
        ),
        'sync_users?': type('boolean'),
        'sync_users_password?': type('boolean').describe(
          'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
        ),
        'sync_groups?': type('boolean'),
        'sync_parent_group?': type('string.uuid | null'),
        'lookup_groups_from_user?': type('boolean').describe(
          'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
        ),
        'delete_not_found_objects?': type('boolean').describe(
          'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
        ),
        'sync_outgoing_trigger_mode?': SyncOutgoingTriggerModeEnumSchema.describe(
          'When to trigger sync for outgoing providers',
        ),
        'sync_group_hierarchy?': type('boolean').describe(
          'Sync group parentage/hierarchy from LDAP directories.',
        ),
      }),
    )
    .output(LDAPSourceSchema),
  getSourcesLdapSlugDebug: oc
    .route({
      method: 'GET',
      path: '/sources/ldap/{slug}/debug/',
      tags: ['sources'],
      description: 'Get raw LDAP data to debug',
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(LDAPDebugSchema),
  getSourcesLdapSlugSyncStatus: oc
    .route({
      method: 'GET',
      path: '/sources/ldap/{slug}/sync/status/',
      tags: ['sources'],
      description: "Get provider's sync status",
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(SyncStatusSchema),
  getSourcesLdapSlugUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/ldap/{slug}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(type(UsedBySchema).array()),
  getSourcesOauth: oc
    .route({
      method: 'GET',
      path: '/sources/oauth/',
      tags: ['sources'],
      description: 'Source Viewset',
    })
    .input(
      type({
        'access_token_url?': type('string'),
        'additional_scopes?': type('string'),
        'authentication_flow?': type('string.uuid'),
        'authorization_url?': type('string'),
        'consumer_key?': type('string'),
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enrollment_flow?': type('string.uuid'),
        'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
          'How the source determines if an existing group should be used or a new group created.\n\n',
        ),
        'has_jwks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pbm_uuid?': type('string.uuid'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        'profile_url?': type('string'),
        'provider_type?': type('string'),
        'request_token_url?': type('string'),
        'search?': type('string'),
        'slug?': type('string'),
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
        ),
      }),
    )
    .output(PaginatedOAuthSourceListSchema),
  postSourcesOauth: oc
    .route({
      method: 'POST',
      path: '/sources/oauth/',
      tags: ['sources'],
      description: 'Source Viewset',
      successStatus: 201,
    })
    .input(OAuthSourceRequestSchema)
    .output(OAuthSourceSchema),
  getSourcesOauthSlug: oc
    .route({
      method: 'GET',
      path: '/sources/oauth/{slug}/',
      tags: ['sources'],
      description: 'Source Viewset',
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(OAuthSourceSchema),
  putSourcesOauthSlug: oc
    .route({
      method: 'PUT',
      path: '/sources/oauth/{slug}/',
      tags: ['sources'],
      description: 'Source Viewset',
    })
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': type('boolean'),
        'promoted?': type('boolean').describe(
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow to use when authenticating existing users.',
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Flow to use when enrolling new users.',
        ),
        'user_property_mappings?': type('string.uuid[]'),
        'group_property_mappings?': type('string.uuid[]'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
        ),
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'icon?': type('string'),
        'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
          'How the source determines if an existing group should be used or a new group created.',
        ),
        provider_type: ProviderTypeEnumSchema,
        'request_token_url?': type('string | null').describe(
          'URL used to request the initial token. This URL is only required for OAuth 1.',
        ),
        'authorization_url?': type('string | null').describe(
          'URL the user is redirect to to conest the flow.',
        ),
        'access_token_url?': type('string | null').describe(
          'URL used by authentik to retrieve tokens.',
        ),
        'profile_url?': type('string | null').describe(
          'URL used by authentik to get user information.',
        ),
        'pkce?': PKCEMethodEnumSchema,
        consumer_key: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'consumer_secret?': type('string'),
        'additional_scopes?': type('string'),
        'oidc_well_known_url?': type('string'),
        'oidc_jwks_url?': type('string'),
        'oidc_jwks?': type({ '[string]': 'unknown' }),
        'authorization_code_auth_method?': AuthorizationCodeAuthMethodEnumSchema.describe(
          'How to perform authentication during an authorization_code token request flow',
        ),
      }),
    )
    .output(OAuthSourceSchema),
  deleteSourcesOauthSlug: oc
    .route({
      method: 'DELETE',
      path: '/sources/oauth/{slug}/',
      tags: ['sources'],
      description: 'Source Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') })),
  patchSourcesOauthSlug: oc
    .route({
      method: 'PATCH',
      path: '/sources/oauth/{slug}/',
      tags: ['sources'],
      description: 'Source Viewset',
    })
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': type('boolean'),
        'promoted?': type('boolean').describe(
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow to use when authenticating existing users.',
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Flow to use when enrolling new users.',
        ),
        'user_property_mappings?': type('string.uuid[]'),
        'group_property_mappings?': type('string.uuid[]'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
        ),
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'icon?': type('string'),
        'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
          'How the source determines if an existing group should be used or a new group created.',
        ),
        'provider_type?': ProviderTypeEnumSchema,
        'request_token_url?': type('string | null').describe(
          'URL used to request the initial token. This URL is only required for OAuth 1.',
        ),
        'authorization_url?': type('string | null').describe(
          'URL the user is redirect to to conest the flow.',
        ),
        'access_token_url?': type('string | null').describe(
          'URL used by authentik to retrieve tokens.',
        ),
        'profile_url?': type('string | null').describe(
          'URL used by authentik to get user information.',
        ),
        'pkce?': PKCEMethodEnumSchema,
        'consumer_key?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'consumer_secret?': type('string'),
        'additional_scopes?': type('string'),
        'oidc_well_known_url?': type('string'),
        'oidc_jwks_url?': type('string'),
        'oidc_jwks?': type({ '[string]': 'unknown' }),
        'authorization_code_auth_method?': AuthorizationCodeAuthMethodEnumSchema.describe(
          'How to perform authentication during an authorization_code token request flow',
        ),
      }),
    )
    .output(OAuthSourceSchema),
  getSourcesOauthSlugUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/oauth/{slug}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(type(UsedBySchema).array()),
  getSourcesOauthSourceTypes: oc
    .route({
      method: 'GET',
      path: '/sources/oauth/source_types/',
      tags: ['sources'],
      description:
        "Get all creatable source types. If ?name is set, only returns the type for <name>.\nIf <name> isn't found, returns the default type.",
    })
    .input(type({ 'name?': type('string') }))
    .output(type(SourceTypeSchema).array()),
  getSourcesPlex: oc
    .route({
      method: 'GET',
      path: '/sources/plex/',
      tags: ['sources'],
      description: 'Plex source Viewset',
    })
    .input(
      type({
        'allow_friends?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'authentication_flow?': type('string.uuid'),
        'client_id?': type('string'),
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enrollment_flow?': type('string.uuid'),
        'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
          'How the source determines if an existing group should be used or a new group created.\n\n',
        ),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pbm_uuid?': type('string.uuid'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        'search?': type('string'),
        'slug?': type('string'),
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
        ),
      }),
    )
    .output(PaginatedPlexSourceListSchema),
  postSourcesPlex: oc
    .route({
      method: 'POST',
      path: '/sources/plex/',
      tags: ['sources'],
      description: 'Plex source Viewset',
      successStatus: 201,
    })
    .input(PlexSourceRequestSchema)
    .output(PlexSourceSchema),
  getSourcesPlexSlug: oc
    .route({
      method: 'GET',
      path: '/sources/plex/{slug}/',
      tags: ['sources'],
      description: 'Plex source Viewset',
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(PlexSourceSchema),
  putSourcesPlexSlug: oc
    .route({
      method: 'PUT',
      path: '/sources/plex/{slug}/',
      tags: ['sources'],
      description: 'Plex source Viewset',
    })
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': type('boolean'),
        'promoted?': type('boolean').describe(
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow to use when authenticating existing users.',
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Flow to use when enrolling new users.',
        ),
        'user_property_mappings?': type('string.uuid[]'),
        'group_property_mappings?': type('string.uuid[]'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
        ),
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'icon?': type('string'),
        'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
          'How the source determines if an existing group should be used or a new group created.',
        ),
        'client_id?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Client identifier used to talk to Plex.'),
        'allowed_servers?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .array()
          .describe(
            'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
          ),
        'allow_friends?': type('boolean').describe(
          "Allow friends to authenticate, even if you don't share a server.",
        ),
        plex_token: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Plex token used to check friends'),
      }),
    )
    .output(PlexSourceSchema),
  deleteSourcesPlexSlug: oc
    .route({
      method: 'DELETE',
      path: '/sources/plex/{slug}/',
      tags: ['sources'],
      description: 'Plex source Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') })),
  patchSourcesPlexSlug: oc
    .route({
      method: 'PATCH',
      path: '/sources/plex/{slug}/',
      tags: ['sources'],
      description: 'Plex source Viewset',
    })
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': type('boolean'),
        'promoted?': type('boolean').describe(
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow to use when authenticating existing users.',
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Flow to use when enrolling new users.',
        ),
        'user_property_mappings?': type('string.uuid[]'),
        'group_property_mappings?': type('string.uuid[]'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
        ),
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'icon?': type('string'),
        'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
          'How the source determines if an existing group should be used or a new group created.',
        ),
        'client_id?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Client identifier used to talk to Plex.'),
        'allowed_servers?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .array()
          .describe(
            'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
          ),
        'allow_friends?': type('boolean').describe(
          "Allow friends to authenticate, even if you don't share a server.",
        ),
        'plex_token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Plex token used to check friends'),
      }),
    )
    .output(PlexSourceSchema),
  getSourcesPlexSlugUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/plex/{slug}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(type(UsedBySchema).array()),
  postSourcesPlexRedeemToken: oc
    .route({
      method: 'POST',
      path: '/sources/plex/redeem_token/',
      tags: ['sources'],
      description:
        "Redeem a plex token, check it's access to resources against what's allowed\nfor the source, and redirect to an authentication/enrollment flow.",
    })
    .input(
      type({
        'slug?': type('string'),
        plex_token: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(RedirectChallengeSchema),
  postSourcesPlexRedeemTokenAuthenticated: oc
    .route({
      method: 'POST',
      path: '/sources/plex/redeem_token_authenticated/',
      tags: ['sources'],
      description: 'Redeem a plex token for an authenticated user, creating a connection',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        'slug?': type('string'),
        plex_token: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
  getSourcesSaml: oc
    .route({
      method: 'GET',
      path: '/sources/saml/',
      tags: ['sources'],
      description: 'SAMLSource Viewset',
    })
    .input(
      type({
        'allow_idp_initiated?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'authentication_flow?': type('string.uuid'),
        'binding_type?': BindingTypeEnumSchema,
        'digest_algorithm?': DigestAlgorithmEnumSchema,
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enrollment_flow?': type('string.uuid'),
        'force_authn?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'issuer_override?': type('string'),
        'managed?': type('string'),
        'name?': type('string'),
        'name_id_policy?': SAMLNameIDPolicyEnumSchema.describe(
          'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.\n\n',
        ),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pbm_uuid?': type('string.uuid'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        'pre_authentication_flow?': type('string.uuid'),
        'search?': type('string'),
        'signature_algorithm?': SignatureAlgorithmEnumSchema,
        'signed_assertion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'signed_response?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'signing_kp?': type('string.uuid'),
        'slo_url?': type('string'),
        'slug?': type('string'),
        'sso_url?': type('string'),
        'temporary_user_delete_after?': type('string'),
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
        ),
        'verification_kp?': type('string.uuid'),
      }),
    )
    .output(PaginatedSAMLSourceListSchema),
  postSourcesSaml: oc
    .route({
      method: 'POST',
      path: '/sources/saml/',
      tags: ['sources'],
      description: 'SAMLSource Viewset',
      successStatus: 201,
    })
    .input(SAMLSourceRequestSchema)
    .output(SAMLSourceSchema),
  getSourcesSamlSlug: oc
    .route({
      method: 'GET',
      path: '/sources/saml/{slug}/',
      tags: ['sources'],
      description: 'SAMLSource Viewset',
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(SAMLSourceSchema),
  putSourcesSamlSlug: oc
    .route({
      method: 'PUT',
      path: '/sources/saml/{slug}/',
      tags: ['sources'],
      description: 'SAMLSource Viewset',
    })
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': type('boolean'),
        'promoted?': type('boolean').describe(
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow to use when authenticating existing users.',
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Flow to use when enrolling new users.',
        ),
        'user_property_mappings?': type('string.uuid[]'),
        'group_property_mappings?': type('string.uuid[]'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
        ),
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'icon?': type('string'),
        'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
          'How the source determines if an existing group should be used or a new group created.',
        ),
        pre_authentication_flow: type('string.uuid').describe('Flow used before authentication.'),
        'issuer_override?': type('string').describe(
          'Also known as Entity ID. Defaults to the Metadata URL.',
        ),
        sso_url: type('string.url')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('URL that the initial Login request is sent to.'),
        'slo_url?': type('string.url | null').describe(
          'Optional URL if your IDP supports Single-Logout.',
        ),
        'allow_idp_initiated?': type('boolean').describe(
          'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
        ),
        'force_authn?': type('boolean').describe(
          'When enabled, the IdP will re-authenticate the user even if a session exists.',
        ),
        'name_id_policy?': SAMLNameIDPolicyEnumSchema.describe(
          'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.',
        ),
        'binding_type?': BindingTypeEnumSchema,
        'verification_kp?': type('string.uuid | null').describe(
          "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
        ),
        'signing_kp?': type('string.uuid | null').describe(
          'Keypair used to sign outgoing Responses going to the Identity Provider.',
        ),
        'digest_algorithm?': DigestAlgorithmEnumSchema,
        'signature_algorithm?': SignatureAlgorithmEnumSchema,
        'temporary_user_delete_after?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
          ),
        'encryption_kp?': type('string.uuid | null').describe(
          'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        ),
        'signed_assertion?': type('boolean'),
        'signed_response?': type('boolean'),
      }),
    )
    .output(SAMLSourceSchema),
  deleteSourcesSamlSlug: oc
    .route({
      method: 'DELETE',
      path: '/sources/saml/{slug}/',
      tags: ['sources'],
      description: 'SAMLSource Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') })),
  patchSourcesSamlSlug: oc
    .route({
      method: 'PATCH',
      path: '/sources/saml/{slug}/',
      tags: ['sources'],
      description: 'SAMLSource Viewset',
    })
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': type('boolean'),
        'promoted?': type('boolean').describe(
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow to use when authenticating existing users.',
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Flow to use when enrolling new users.',
        ),
        'user_property_mappings?': type('string.uuid[]'),
        'group_property_mappings?': type('string.uuid[]'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
        ),
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'icon?': type('string'),
        'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
          'How the source determines if an existing group should be used or a new group created.',
        ),
        'pre_authentication_flow?': type('string.uuid').describe(
          'Flow used before authentication.',
        ),
        'issuer_override?': type('string').describe(
          'Also known as Entity ID. Defaults to the Metadata URL.',
        ),
        'sso_url?': type('string.url')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('URL that the initial Login request is sent to.'),
        'slo_url?': type('string.url | null').describe(
          'Optional URL if your IDP supports Single-Logout.',
        ),
        'allow_idp_initiated?': type('boolean').describe(
          'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
        ),
        'force_authn?': type('boolean').describe(
          'When enabled, the IdP will re-authenticate the user even if a session exists.',
        ),
        'name_id_policy?': SAMLNameIDPolicyEnumSchema.describe(
          'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.',
        ),
        'binding_type?': BindingTypeEnumSchema,
        'verification_kp?': type('string.uuid | null').describe(
          "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
        ),
        'signing_kp?': type('string.uuid | null').describe(
          'Keypair used to sign outgoing Responses going to the Identity Provider.',
        ),
        'digest_algorithm?': DigestAlgorithmEnumSchema,
        'signature_algorithm?': SignatureAlgorithmEnumSchema,
        'temporary_user_delete_after?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
          ),
        'encryption_kp?': type('string.uuid | null').describe(
          'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        ),
        'signed_assertion?': type('boolean'),
        'signed_response?': type('boolean'),
      }),
    )
    .output(SAMLSourceSchema),
  getSourcesSamlSlugMetadata: oc
    .route({
      method: 'GET',
      path: '/sources/saml/{slug}/metadata/',
      tags: ['sources'],
      description: 'Return metadata as XML string',
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(SAMLMetadataSchema),
  getSourcesSamlSlugUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/saml/{slug}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(type(UsedBySchema).array()),
  getSourcesScim: oc
    .route({
      method: 'GET',
      path: '/sources/scim/',
      tags: ['sources'],
      description: 'SCIMSource Viewset',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pbm_uuid?': type('string.uuid'),
        'search?': type('string'),
        'slug?': type('string'),
      }),
    )
    .output(PaginatedSCIMSourceListSchema),
  postSourcesScim: oc
    .route({
      method: 'POST',
      path: '/sources/scim/',
      tags: ['sources'],
      description: 'SCIMSource Viewset',
      successStatus: 201,
    })
    .input(SCIMSourceRequestSchema)
    .output(SCIMSourceSchema),
  getSourcesScimSlug: oc
    .route({
      method: 'GET',
      path: '/sources/scim/{slug}/',
      tags: ['sources'],
      description: 'SCIMSource Viewset',
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(SCIMSourceSchema),
  putSourcesScimSlug: oc
    .route({
      method: 'PUT',
      path: '/sources/scim/{slug}/',
      tags: ['sources'],
      description: 'SCIMSource Viewset',
    })
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': type('boolean'),
        'user_property_mappings?': type('string.uuid[]'),
        'group_property_mappings?': type('string.uuid[]'),
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(SCIMSourceSchema),
  deleteSourcesScimSlug: oc
    .route({
      method: 'DELETE',
      path: '/sources/scim/{slug}/',
      tags: ['sources'],
      description: 'SCIMSource Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') })),
  patchSourcesScimSlug: oc
    .route({
      method: 'PATCH',
      path: '/sources/scim/{slug}/',
      tags: ['sources'],
      description: 'SCIMSource Viewset',
    })
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': type('boolean'),
        'user_property_mappings?': type('string.uuid[]'),
        'group_property_mappings?': type('string.uuid[]'),
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(SCIMSourceSchema),
  getSourcesScimSlugUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/scim/{slug}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(type(UsedBySchema).array()),
  getSourcesScimGroups: oc
    .route({
      method: 'GET',
      path: '/sources/scim_groups/',
      tags: ['sources'],
      description: 'SCIMSourceGroup Viewset',
    })
    .input(
      type({
        'group__group_uuid?': type('string.uuid'),
        'group__name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'source__slug?': type('string'),
      }),
    )
    .output(PaginatedSCIMSourceGroupListSchema),
  postSourcesScimGroups: oc
    .route({
      method: 'POST',
      path: '/sources/scim_groups/',
      tags: ['sources'],
      description: 'SCIMSourceGroup Viewset',
      successStatus: 201,
    })
    .input(SCIMSourceGroupRequestSchema)
    .output(SCIMSourceGroupSchema),
  getSourcesScimGroupsId: oc
    .route({
      method: 'GET',
      path: '/sources/scim_groups/{id}/',
      tags: ['sources'],
      description: 'SCIMSourceGroup Viewset',
    })
    .input(type({ id: type('string') }))
    .output(SCIMSourceGroupSchema),
  putSourcesScimGroupsId: oc
    .route({
      method: 'PUT',
      path: '/sources/scim_groups/{id}/',
      tags: ['sources'],
      description: 'SCIMSourceGroup Viewset',
    })
    .input(
      type({
        id: type('string'),
        external_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        group: type('string.uuid'),
        source: type('string.uuid'),
        'attributes?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(SCIMSourceGroupSchema),
  deleteSourcesScimGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/sources/scim_groups/{id}/',
      tags: ['sources'],
      description: 'SCIMSourceGroup Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ id: type('string') })),
  patchSourcesScimGroupsId: oc
    .route({
      method: 'PATCH',
      path: '/sources/scim_groups/{id}/',
      tags: ['sources'],
      description: 'SCIMSourceGroup Viewset',
    })
    .input(
      type({
        id: type('string'),
        'external_id?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'group?': type('string.uuid'),
        'source?': type('string.uuid'),
        'attributes?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(SCIMSourceGroupSchema),
  getSourcesScimGroupsIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/scim_groups/{id}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ id: type('string') }))
    .output(type(UsedBySchema).array()),
  getSourcesScimUsers: oc
    .route({
      method: 'GET',
      path: '/sources/scim_users/',
      tags: ['sources'],
      description: 'SCIMSourceUser Viewset',
    })
    .input(
      type({
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'source__slug?': type('string'),
        'user__id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'user__username?': type('string'),
      }),
    )
    .output(PaginatedSCIMSourceUserListSchema),
  postSourcesScimUsers: oc
    .route({
      method: 'POST',
      path: '/sources/scim_users/',
      tags: ['sources'],
      description: 'SCIMSourceUser Viewset',
      successStatus: 201,
    })
    .input(SCIMSourceUserRequestSchema)
    .output(SCIMSourceUserSchema),
  getSourcesScimUsersId: oc
    .route({
      method: 'GET',
      path: '/sources/scim_users/{id}/',
      tags: ['sources'],
      description: 'SCIMSourceUser Viewset',
    })
    .input(type({ id: type('string') }))
    .output(SCIMSourceUserSchema),
  putSourcesScimUsersId: oc
    .route({
      method: 'PUT',
      path: '/sources/scim_users/{id}/',
      tags: ['sources'],
      description: 'SCIMSourceUser Viewset',
    })
    .input(
      type({
        id: type('string'),
        external_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        user: type('number.integer'),
        source: type('string.uuid'),
        'attributes?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(SCIMSourceUserSchema),
  deleteSourcesScimUsersId: oc
    .route({
      method: 'DELETE',
      path: '/sources/scim_users/{id}/',
      tags: ['sources'],
      description: 'SCIMSourceUser Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ id: type('string') })),
  patchSourcesScimUsersId: oc
    .route({
      method: 'PATCH',
      path: '/sources/scim_users/{id}/',
      tags: ['sources'],
      description: 'SCIMSourceUser Viewset',
    })
    .input(
      type({
        id: type('string'),
        'external_id?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'user?': type('number.integer'),
        'source?': type('string.uuid'),
        'attributes?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(SCIMSourceUserSchema),
  getSourcesScimUsersIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/scim_users/{id}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ id: type('string') }))
    .output(type(UsedBySchema).array()),
  getSourcesTelegram: oc
    .route({
      method: 'GET',
      path: '/sources/telegram/',
      tags: ['sources'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        'authentication_flow?': type('string.uuid'),
        'bot_username?': type('string'),
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enrollment_flow?': type('string.uuid'),
        'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
          'How the source determines if an existing group should be used or a new group created.\n\n',
        ),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pbm_uuid?': type('string.uuid'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        'request_message_access?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'search?': type('string'),
        'slug?': type('string'),
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
        ),
      }),
    )
    .output(PaginatedTelegramSourceListSchema),
  postSourcesTelegram: oc
    .route({
      method: 'POST',
      path: '/sources/telegram/',
      tags: ['sources'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      successStatus: 201,
    })
    .input(TelegramSourceRequestSchema)
    .output(TelegramSourceSchema),
  getSourcesTelegramSlug: oc
    .route({
      method: 'GET',
      path: '/sources/telegram/{slug}/',
      tags: ['sources'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(TelegramSourceSchema),
  putSourcesTelegramSlug: oc
    .route({
      method: 'PUT',
      path: '/sources/telegram/{slug}/',
      tags: ['sources'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': type('boolean'),
        'promoted?': type('boolean').describe(
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow to use when authenticating existing users.',
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Flow to use when enrolling new users.',
        ),
        'user_property_mappings?': type('string.uuid[]'),
        'group_property_mappings?': type('string.uuid[]'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
        ),
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'icon?': type('string'),
        bot_username: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Telegram bot username'),
        bot_token: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Telegram bot token'),
        'request_message_access?': type('boolean').describe(
          'Request access to send messages from your bot.',
        ),
        pre_authentication_flow: type('string.uuid').describe('Flow used before authentication.'),
      }),
    )
    .output(TelegramSourceSchema),
  deleteSourcesTelegramSlug: oc
    .route({
      method: 'DELETE',
      path: '/sources/telegram/{slug}/',
      tags: ['sources'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') })),
  patchSourcesTelegramSlug: oc
    .route({
      method: 'PATCH',
      path: '/sources/telegram/{slug}/',
      tags: ['sources'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("Source's display Name."),
        'enabled?': type('boolean'),
        'promoted?': type('boolean').describe(
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
        ),
        'authentication_flow?': type('string.uuid | null').describe(
          'Flow to use when authenticating existing users.',
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Flow to use when enrolling new users.',
        ),
        'user_property_mappings?': type('string.uuid[]'),
        'group_property_mappings?': type('string.uuid[]'),
        'policy_engine_mode?': PolicyEngineModeSchema,
        'user_matching_mode?': UserMatchingModeEnumSchema.describe(
          'How the source determines if an existing user should be authenticated or a new user enrolled.',
        ),
        'user_path_template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'icon?': type('string'),
        'bot_username?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Telegram bot username'),
        'bot_token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Telegram bot token'),
        'request_message_access?': type('boolean').describe(
          'Request access to send messages from your bot.',
        ),
        'pre_authentication_flow?': type('string.uuid').describe(
          'Flow used before authentication.',
        ),
      }),
    )
    .output(TelegramSourceSchema),
  postSourcesTelegramSlugConnectUser: oc
    .route({
      method: 'POST',
      path: '/sources/telegram/{slug}/connect_user/',
      tags: ['sources'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      successStatus: 201,
    })
    .input(
      type({
        slug: type('string').describe('Internal source name, used in URLs.'),
        id: type('number.integer'),
        'first_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'last_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'username?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'photo_url?': type('string.url').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        auth_date: type('number.integer'),
        hash: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(UserTelegramSourceConnectionSchema),
  getSourcesTelegramSlugUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/telegram/{slug}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ slug: type('string').describe('Internal source name, used in URLs.') }))
    .output(type(UsedBySchema).array()),
  getSourcesUserConnectionsAll: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/all/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'source__slug?': type('string'),
        'user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaginatedUserSourceConnectionListSchema),
  getSourcesUserConnectionsAllId: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/all/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(UserSourceConnectionSchema),
  putSourcesUserConnectionsAllId: oc
    .route({
      method: 'PUT',
      path: '/sources/user_connections/all/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        source: type('string.uuid'),
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserSourceConnectionSchema),
  deleteSourcesUserConnectionsAllId: oc
    .route({
      method: 'DELETE',
      path: '/sources/user_connections/all/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchSourcesUserConnectionsAllId: oc
    .route({
      method: 'PATCH',
      path: '/sources/user_connections/all/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'source?': type('string.uuid'),
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserSourceConnectionSchema),
  getSourcesUserConnectionsAllIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/all/{id}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getSourcesUserConnectionsKerberos: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/kerberos/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'source__slug?': type('string'),
        'user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaginatedUserKerberosSourceConnectionListSchema),
  postSourcesUserConnectionsKerberos: oc
    .route({
      method: 'POST',
      path: '/sources/user_connections/kerberos/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
      successStatus: 201,
    })
    .input(UserKerberosSourceConnectionRequestSchema)
    .output(UserKerberosSourceConnectionSchema),
  getSourcesUserConnectionsKerberosId: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/kerberos/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(UserKerberosSourceConnectionSchema),
  putSourcesUserConnectionsKerberosId: oc
    .route({
      method: 'PUT',
      path: '/sources/user_connections/kerberos/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        source: type('string.uuid'),
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserKerberosSourceConnectionSchema),
  deleteSourcesUserConnectionsKerberosId: oc
    .route({
      method: 'DELETE',
      path: '/sources/user_connections/kerberos/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchSourcesUserConnectionsKerberosId: oc
    .route({
      method: 'PATCH',
      path: '/sources/user_connections/kerberos/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'source?': type('string.uuid'),
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserKerberosSourceConnectionSchema),
  getSourcesUserConnectionsKerberosIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/kerberos/{id}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getSourcesUserConnectionsLdap: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/ldap/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'source__slug?': type('string'),
        'user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaginatedUserLDAPSourceConnectionListSchema),
  postSourcesUserConnectionsLdap: oc
    .route({
      method: 'POST',
      path: '/sources/user_connections/ldap/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
      successStatus: 201,
    })
    .input(UserLDAPSourceConnectionRequestSchema)
    .output(UserLDAPSourceConnectionSchema),
  getSourcesUserConnectionsLdapId: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/ldap/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(UserLDAPSourceConnectionSchema),
  putSourcesUserConnectionsLdapId: oc
    .route({
      method: 'PUT',
      path: '/sources/user_connections/ldap/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        source: type('string.uuid'),
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserLDAPSourceConnectionSchema),
  deleteSourcesUserConnectionsLdapId: oc
    .route({
      method: 'DELETE',
      path: '/sources/user_connections/ldap/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchSourcesUserConnectionsLdapId: oc
    .route({
      method: 'PATCH',
      path: '/sources/user_connections/ldap/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'source?': type('string.uuid'),
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserLDAPSourceConnectionSchema),
  getSourcesUserConnectionsLdapIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/ldap/{id}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getSourcesUserConnectionsOauth: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/oauth/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'source__slug?': type('string'),
        'user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaginatedUserOAuthSourceConnectionListSchema),
  postSourcesUserConnectionsOauth: oc
    .route({
      method: 'POST',
      path: '/sources/user_connections/oauth/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
      successStatus: 201,
    })
    .input(UserOAuthSourceConnectionRequestSchema)
    .output(UserOAuthSourceConnectionSchema),
  getSourcesUserConnectionsOauthId: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/oauth/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(UserOAuthSourceConnectionSchema),
  putSourcesUserConnectionsOauthId: oc
    .route({
      method: 'PUT',
      path: '/sources/user_connections/oauth/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        source: type('string.uuid'),
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'access_token?': type('string | null'),
        'expires?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(UserOAuthSourceConnectionSchema),
  deleteSourcesUserConnectionsOauthId: oc
    .route({
      method: 'DELETE',
      path: '/sources/user_connections/oauth/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchSourcesUserConnectionsOauthId: oc
    .route({
      method: 'PATCH',
      path: '/sources/user_connections/oauth/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'source?': type('string.uuid'),
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'access_token?': type('string | null'),
        'expires?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(UserOAuthSourceConnectionSchema),
  getSourcesUserConnectionsOauthIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/oauth/{id}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getSourcesUserConnectionsPlex: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/plex/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'source__slug?': type('string'),
        'user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaginatedUserPlexSourceConnectionListSchema),
  postSourcesUserConnectionsPlex: oc
    .route({
      method: 'POST',
      path: '/sources/user_connections/plex/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
      successStatus: 201,
    })
    .input(UserPlexSourceConnectionRequestSchema)
    .output(UserPlexSourceConnectionSchema),
  getSourcesUserConnectionsPlexId: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/plex/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(UserPlexSourceConnectionSchema),
  putSourcesUserConnectionsPlexId: oc
    .route({
      method: 'PUT',
      path: '/sources/user_connections/plex/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        source: type('string.uuid'),
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        plex_token: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserPlexSourceConnectionSchema),
  deleteSourcesUserConnectionsPlexId: oc
    .route({
      method: 'DELETE',
      path: '/sources/user_connections/plex/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchSourcesUserConnectionsPlexId: oc
    .route({
      method: 'PATCH',
      path: '/sources/user_connections/plex/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'source?': type('string.uuid'),
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'plex_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserPlexSourceConnectionSchema),
  getSourcesUserConnectionsPlexIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/plex/{id}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getSourcesUserConnectionsSaml: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/saml/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'source__slug?': type('string'),
        'user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaginatedUserSAMLSourceConnectionListSchema),
  postSourcesUserConnectionsSaml: oc
    .route({
      method: 'POST',
      path: '/sources/user_connections/saml/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
      successStatus: 201,
    })
    .input(UserSAMLSourceConnectionRequestSchema)
    .output(UserSAMLSourceConnectionSchema),
  getSourcesUserConnectionsSamlId: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/saml/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(UserSAMLSourceConnectionSchema),
  putSourcesUserConnectionsSamlId: oc
    .route({
      method: 'PUT',
      path: '/sources/user_connections/saml/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        source: type('string.uuid'),
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserSAMLSourceConnectionSchema),
  deleteSourcesUserConnectionsSamlId: oc
    .route({
      method: 'DELETE',
      path: '/sources/user_connections/saml/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchSourcesUserConnectionsSamlId: oc
    .route({
      method: 'PATCH',
      path: '/sources/user_connections/saml/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'source?': type('string.uuid'),
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserSAMLSourceConnectionSchema),
  getSourcesUserConnectionsSamlIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/saml/{id}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getSourcesUserConnectionsTelegram: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/telegram/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'source__slug?': type('string'),
        'user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaginatedUserTelegramSourceConnectionListSchema),
  postSourcesUserConnectionsTelegram: oc
    .route({
      method: 'POST',
      path: '/sources/user_connections/telegram/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
      successStatus: 201,
    })
    .input(UserTelegramSourceConnectionRequestSchema)
    .output(UserTelegramSourceConnectionSchema),
  getSourcesUserConnectionsTelegramId: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/telegram/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(UserTelegramSourceConnectionSchema),
  putSourcesUserConnectionsTelegramId: oc
    .route({
      method: 'PUT',
      path: '/sources/user_connections/telegram/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        source: type('string.uuid'),
        identifier: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserTelegramSourceConnectionSchema),
  deleteSourcesUserConnectionsTelegramId: oc
    .route({
      method: 'DELETE',
      path: '/sources/user_connections/telegram/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchSourcesUserConnectionsTelegramId: oc
    .route({
      method: 'PATCH',
      path: '/sources/user_connections/telegram/{id}/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'source?': type('string.uuid'),
        'identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserTelegramSourceConnectionSchema),
  getSourcesUserConnectionsTelegramIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/telegram/{id}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UsedBySchema).array()),
  getSsfStreams: oc
    .route({
      method: 'GET',
      path: '/ssf/streams/',
      tags: ['ssf'],
      description: 'SSFStream Viewset',
    })
    .input(
      type({
        'delivery_method?': DeliveryMethodEnumSchema,
        'endpoint_url?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'provider?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedSSFStreamListSchema),
  getSsfStreamsUuid: oc
    .route({
      method: 'GET',
      path: '/ssf/streams/{uuid}/',
      tags: ['ssf'],
      description: 'SSFStream Viewset',
    })
    .input(type({ uuid: type('string.uuid') }))
    .output(SSFStreamSchema),
  deleteSsfStreamsUuid: oc
    .route({
      method: 'DELETE',
      path: '/ssf/streams/{uuid}/',
      tags: ['ssf'],
      description: 'SSFStream Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ uuid: type('string.uuid') })),
  getStagesAccountLockdown: oc
    .route({
      method: 'GET',
      path: '/stages/account_lockdown/',
      tags: ['stages'],
      description: 'AccountLockdownStage Viewset',
    })
    .input(
      type({
        'deactivate_user?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'delete_sessions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'revoke_tokens?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': type('string'),
        'self_service_completion_flow?': type('string.uuid'),
        'set_unusable_password?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'stage_uuid?': type('string.uuid'),
      }),
    )
    .output(PaginatedAccountLockdownStageListSchema),
  postStagesAccountLockdown: oc
    .route({
      method: 'POST',
      path: '/stages/account_lockdown/',
      tags: ['stages'],
      description: 'AccountLockdownStage Viewset',
      successStatus: 201,
    })
    .input(AccountLockdownStageRequestSchema)
    .output(AccountLockdownStageSchema),
  getStagesAccountLockdownStageUuid: oc
    .route({
      method: 'GET',
      path: '/stages/account_lockdown/{stage_uuid}/',
      tags: ['stages'],
      description: 'AccountLockdownStage Viewset',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(AccountLockdownStageSchema),
  putStagesAccountLockdownStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/account_lockdown/{stage_uuid}/',
      tags: ['stages'],
      description: 'AccountLockdownStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'deactivate_user?': type('boolean').describe(
          'Deactivate the user account (set is_active to False)',
        ),
        'set_unusable_password?': type('boolean').describe('Set an unusable password for the user'),
        'delete_sessions?': type('boolean').describe('Delete all active sessions for the user'),
        'revoke_tokens?': type('boolean').describe(
          'Revoke all tokens for the user (API, app password, recovery, verification, OAuth)',
        ),
        'self_service_completion_flow?': type('string.uuid | null').describe(
          "Flow to redirect users to after self-service lockdown. This flow should not require authentication since the user's session is deleted.",
        ),
      }),
    )
    .output(AccountLockdownStageSchema),
  deleteStagesAccountLockdownStageUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/account_lockdown/{stage_uuid}/',
      tags: ['stages'],
      description: 'AccountLockdownStage Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ stage_uuid: type('string.uuid') })),
  patchStagesAccountLockdownStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/account_lockdown/{stage_uuid}/',
      tags: ['stages'],
      description: 'AccountLockdownStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'deactivate_user?': type('boolean').describe(
          'Deactivate the user account (set is_active to False)',
        ),
        'set_unusable_password?': type('boolean').describe('Set an unusable password for the user'),
        'delete_sessions?': type('boolean').describe('Delete all active sessions for the user'),
        'revoke_tokens?': type('boolean').describe(
          'Revoke all tokens for the user (API, app password, recovery, verification, OAuth)',
        ),
        'self_service_completion_flow?': type('string.uuid | null').describe(
          "Flow to redirect users to after self-service lockdown. This flow should not require authentication since the user's session is deleted.",
        ),
      }),
    )
    .output(AccountLockdownStageSchema),
  getStagesAccountLockdownStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/account_lockdown/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getStagesAll: oc
    .route({ method: 'GET', path: '/stages/all/', tags: ['stages'], description: 'Stage Viewset' })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedStageListSchema),
  getStagesAllStageUuid: oc
    .route({
      method: 'GET',
      path: '/stages/all/{stage_uuid}/',
      tags: ['stages'],
      description: 'Stage Viewset',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(StageSchema),
  deleteStagesAllStageUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/all/{stage_uuid}/',
      tags: ['stages'],
      description: 'Stage Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ stage_uuid: type('string.uuid') })),
  getStagesAllStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/all/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getStagesAllTypes: oc
    .route({
      method: 'GET',
      path: '/stages/all/types/',
      tags: ['stages'],
      description: 'Get all creatable types',
    })
    .output(type(TypeCreateSchema).array()),
  getStagesAllUserSettings: oc
    .route({
      method: 'GET',
      path: '/stages/all/user_settings/',
      tags: ['stages'],
      description: 'Get all stages the user can configure',
    })
    .output(type(UserSettingSchema).array()),
  getStagesAuthenticatorDuo: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/duo/',
      tags: ['stages'],
      description: 'AuthenticatorDuoStage Viewset',
    })
    .input(
      type({
        'api_hostname?': type('string'),
        'client_id?': type('string'),
        'configure_flow?': type('string.uuid'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedAuthenticatorDuoStageListSchema),
  postStagesAuthenticatorDuo: oc
    .route({
      method: 'POST',
      path: '/stages/authenticator/duo/',
      tags: ['stages'],
      description: 'AuthenticatorDuoStage Viewset',
      successStatus: 201,
    })
    .input(AuthenticatorDuoStageRequestSchema)
    .output(AuthenticatorDuoStageSchema),
  getStagesAuthenticatorDuoStageUuid: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/duo/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorDuoStage Viewset',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(AuthenticatorDuoStageSchema),
  putStagesAuthenticatorDuoStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/authenticator/duo/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorDuoStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': type('string'),
        client_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        client_secret: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        api_hostname: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'admin_integration_key?': type('string'),
        'admin_secret_key?': type('string'),
      }),
    )
    .output(AuthenticatorDuoStageSchema),
  deleteStagesAuthenticatorDuoStageUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/authenticator/duo/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorDuoStage Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ stage_uuid: type('string.uuid') })),
  patchStagesAuthenticatorDuoStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/authenticator/duo/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorDuoStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': type('string'),
        'client_id?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'client_secret?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'api_hostname?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'admin_integration_key?': type('string'),
        'admin_secret_key?': type('string'),
      }),
    )
    .output(AuthenticatorDuoStageSchema),
  postStagesAuthenticatorDuoStageUuidEnrollmentStatus: oc
    .route({
      method: 'POST',
      path: '/stages/authenticator/duo/{stage_uuid}/enrollment_status/',
      tags: ['stages'],
      description: 'Check enrollment status of user details in current session',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(DuoDeviceEnrollmentStatusSchema),
  postStagesAuthenticatorDuoStageUuidImportDeviceManual: oc
    .route({
      method: 'POST',
      path: '/stages/authenticator/duo/{stage_uuid}/import_device_manual/',
      tags: ['stages'],
      description: 'Import duo devices into authentik',
      successStatus: 204,
      successDescription: 'Enrollment successful',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        duo_user_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        username: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
  postStagesAuthenticatorDuoStageUuidImportDevicesAutomatic: oc
    .route({
      method: 'POST',
      path: '/stages/authenticator/duo/{stage_uuid}/import_devices_automatic/',
      tags: ['stages'],
      description: 'Import duo devices into authentik',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(AuthenticatorDuoStageDeviceImportResponseSchema),
  getStagesAuthenticatorDuoStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/duo/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getStagesAuthenticatorEmail: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/email/',
      tags: ['stages'],
      description: 'AuthenticatorEmailStage Viewset',
    })
    .input(
      type({
        'configure_flow?': type('string.uuid'),
        'friendly_name?': type('string'),
        'from_address?': type('string'),
        'host?': type('string'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'password?': type('string'),
        'port?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'stage_uuid?': type('string.uuid'),
        'subject?': type('string'),
        'template?': type('string'),
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'token_expiry?': type('string'),
        'use_global_settings?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'use_ssl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'use_tls?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'username?': type('string'),
      }),
    )
    .output(PaginatedAuthenticatorEmailStageListSchema),
  postStagesAuthenticatorEmail: oc
    .route({
      method: 'POST',
      path: '/stages/authenticator/email/',
      tags: ['stages'],
      description: 'AuthenticatorEmailStage Viewset',
      successStatus: 201,
    })
    .input(AuthenticatorEmailStageRequestSchema)
    .output(AuthenticatorEmailStageSchema),
  getStagesAuthenticatorEmailStageUuid: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/email/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorEmailStage Viewset',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(AuthenticatorEmailStageSchema),
  putStagesAuthenticatorEmailStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/authenticator/email/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorEmailStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': type('string'),
        'use_global_settings?': type('boolean').describe(
          'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
        ),
        'host?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'username?': type('string'),
        'password?': type('string'),
        'use_tls?': type('boolean'),
        'use_ssl?': type('boolean'),
        'timeout?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'from_address?': type('string.email')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
        'subject?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'token_expiry?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).'),
        'template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(AuthenticatorEmailStageSchema),
  deleteStagesAuthenticatorEmailStageUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/authenticator/email/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorEmailStage Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ stage_uuid: type('string.uuid') })),
  patchStagesAuthenticatorEmailStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/authenticator/email/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorEmailStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': type('string'),
        'use_global_settings?': type('boolean').describe(
          'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
        ),
        'host?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'username?': type('string'),
        'password?': type('string'),
        'use_tls?': type('boolean'),
        'use_ssl?': type('boolean'),
        'timeout?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'from_address?': type('string.email')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
        'subject?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'token_expiry?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).'),
        'template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(AuthenticatorEmailStageSchema),
  getStagesAuthenticatorEmailStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/email/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getStagesAuthenticatorEndpointGdtc: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/endpoint_gdtc/',
      tags: ['stages'],
      description: 'AuthenticatorEndpointGDTCStage Viewset',
    })
    .input(
      type({
        'configure_flow?': type('string.uuid'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedAuthenticatorEndpointGDTCStageListSchema),
  postStagesAuthenticatorEndpointGdtc: oc
    .route({
      method: 'POST',
      path: '/stages/authenticator/endpoint_gdtc/',
      tags: ['stages'],
      description: 'AuthenticatorEndpointGDTCStage Viewset',
      successStatus: 201,
    })
    .input(AuthenticatorEndpointGDTCStageRequestSchema)
    .output(AuthenticatorEndpointGDTCStageSchema),
  getStagesAuthenticatorEndpointGdtcStageUuid: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/endpoint_gdtc/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorEndpointGDTCStage Viewset',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(AuthenticatorEndpointGDTCStageSchema),
  putStagesAuthenticatorEndpointGdtcStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/authenticator/endpoint_gdtc/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorEndpointGDTCStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': type('string'),
        credentials: type({ '[string]': 'unknown' }),
      }),
    )
    .output(AuthenticatorEndpointGDTCStageSchema),
  deleteStagesAuthenticatorEndpointGdtcStageUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/authenticator/endpoint_gdtc/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorEndpointGDTCStage Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ stage_uuid: type('string.uuid') })),
  patchStagesAuthenticatorEndpointGdtcStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/authenticator/endpoint_gdtc/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorEndpointGDTCStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': type('string'),
        'credentials?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(AuthenticatorEndpointGDTCStageSchema),
  getStagesAuthenticatorEndpointGdtcStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/endpoint_gdtc/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getStagesAuthenticatorSms: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/sms/',
      tags: ['stages'],
      description: 'AuthenticatorSMSStage Viewset',
    })
    .input(
      type({
        'account_sid?': type('string'),
        'auth?': type('string'),
        'auth_password?': type('string'),
        'auth_type?': AuthTypeEnumSchema,
        'configure_flow?': type('string.uuid'),
        'friendly_name?': type('string'),
        'from_number?': type('string'),
        'mapping?': type('string.uuid'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'provider?': ProviderEnumSchema,
        'search?': type('string'),
        'stage_uuid?': type('string.uuid'),
        'verify_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(PaginatedAuthenticatorSMSStageListSchema),
  postStagesAuthenticatorSms: oc
    .route({
      method: 'POST',
      path: '/stages/authenticator/sms/',
      tags: ['stages'],
      description: 'AuthenticatorSMSStage Viewset',
      successStatus: 201,
    })
    .input(AuthenticatorSMSStageRequestSchema)
    .output(AuthenticatorSMSStageSchema),
  getStagesAuthenticatorSmsStageUuid: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/sms/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorSMSStage Viewset',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(AuthenticatorSMSStageSchema),
  putStagesAuthenticatorSmsStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/authenticator/sms/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorSMSStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': type('string'),
        provider: ProviderEnumSchema,
        from_number: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        account_sid: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        auth: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'auth_password?': type('string'),
        'auth_type?': AuthTypeEnumSchema,
        'verify_only?': type('boolean').describe(
          'When enabled, the Phone number is only used during enrollment to verify the users authenticity. Only a hash of the phone number is saved to ensure it is not reused in the future.',
        ),
        'mapping?': type('string.uuid | null').describe(
          'Optionally modify the payload being sent to custom providers.',
        ),
      }),
    )
    .output(AuthenticatorSMSStageSchema),
  deleteStagesAuthenticatorSmsStageUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/authenticator/sms/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorSMSStage Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ stage_uuid: type('string.uuid') })),
  patchStagesAuthenticatorSmsStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/authenticator/sms/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorSMSStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': type('string'),
        'provider?': ProviderEnumSchema,
        'from_number?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'account_sid?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'auth?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'auth_password?': type('string'),
        'auth_type?': AuthTypeEnumSchema,
        'verify_only?': type('boolean').describe(
          'When enabled, the Phone number is only used during enrollment to verify the users authenticity. Only a hash of the phone number is saved to ensure it is not reused in the future.',
        ),
        'mapping?': type('string.uuid | null').describe(
          'Optionally modify the payload being sent to custom providers.',
        ),
      }),
    )
    .output(AuthenticatorSMSStageSchema),
  getStagesAuthenticatorSmsStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/sms/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getStagesAuthenticatorStatic: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/static/',
      tags: ['stages'],
      description: 'AuthenticatorStaticStage Viewset',
    })
    .input(
      type({
        'configure_flow?': type('string.uuid'),
        'friendly_name?': type('string'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'stage_uuid?': type('string.uuid'),
        'token_count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'token_length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaginatedAuthenticatorStaticStageListSchema),
  postStagesAuthenticatorStatic: oc
    .route({
      method: 'POST',
      path: '/stages/authenticator/static/',
      tags: ['stages'],
      description: 'AuthenticatorStaticStage Viewset',
      successStatus: 201,
    })
    .input(AuthenticatorStaticStageRequestSchema)
    .output(AuthenticatorStaticStageSchema),
  getStagesAuthenticatorStaticStageUuid: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/static/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorStaticStage Viewset',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(AuthenticatorStaticStageSchema),
  putStagesAuthenticatorStaticStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/authenticator/static/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorStaticStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': type('string'),
        'token_count?': type('number.integer >= 0 & number.integer <= 2147483647'),
        'token_length?': type('number.integer >= 0 & number.integer <= 100'),
      }),
    )
    .output(AuthenticatorStaticStageSchema),
  deleteStagesAuthenticatorStaticStageUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/authenticator/static/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorStaticStage Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ stage_uuid: type('string.uuid') })),
  patchStagesAuthenticatorStaticStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/authenticator/static/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorStaticStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': type('string'),
        'token_count?': type('number.integer >= 0 & number.integer <= 2147483647'),
        'token_length?': type('number.integer >= 0 & number.integer <= 100'),
      }),
    )
    .output(AuthenticatorStaticStageSchema),
  getStagesAuthenticatorStaticStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/static/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getStagesAuthenticatorTotp: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/totp/',
      tags: ['stages'],
      description: 'AuthenticatorTOTPStage Viewset',
    })
    .input(
      type({
        'configure_flow?': type('string.uuid'),
        'digits?': DigitsEnumSchema,
        'friendly_name?': type('string'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'stage_uuid?': type('string.uuid'),
      }),
    )
    .output(PaginatedAuthenticatorTOTPStageListSchema),
  postStagesAuthenticatorTotp: oc
    .route({
      method: 'POST',
      path: '/stages/authenticator/totp/',
      tags: ['stages'],
      description: 'AuthenticatorTOTPStage Viewset',
      successStatus: 201,
    })
    .input(AuthenticatorTOTPStageRequestSchema)
    .output(AuthenticatorTOTPStageSchema),
  getStagesAuthenticatorTotpStageUuid: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/totp/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorTOTPStage Viewset',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(AuthenticatorTOTPStageSchema),
  putStagesAuthenticatorTotpStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/authenticator/totp/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorTOTPStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': type('string'),
        digits: DigitsEnumSchema,
      }),
    )
    .output(AuthenticatorTOTPStageSchema),
  deleteStagesAuthenticatorTotpStageUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/authenticator/totp/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorTOTPStage Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ stage_uuid: type('string.uuid') })),
  patchStagesAuthenticatorTotpStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/authenticator/totp/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorTOTPStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': type('string'),
        'digits?': DigitsEnumSchema,
      }),
    )
    .output(AuthenticatorTOTPStageSchema),
  getStagesAuthenticatorTotpStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/totp/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getStagesAuthenticatorValidate: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/validate/',
      tags: ['stages'],
      description: 'AuthenticatorValidateStage Viewset',
    })
    .input(
      type({
        'configuration_stages?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'name?': type('string'),
        'not_configured_action?': NotConfiguredActionEnumSchema,
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedAuthenticatorValidateStageListSchema),
  postStagesAuthenticatorValidate: oc
    .route({
      method: 'POST',
      path: '/stages/authenticator/validate/',
      tags: ['stages'],
      description: 'AuthenticatorValidateStage Viewset',
      successStatus: 201,
    })
    .input(AuthenticatorValidateStageRequestSchema)
    .output(AuthenticatorValidateStageSchema),
  getStagesAuthenticatorValidateStageUuid: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/validate/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorValidateStage Viewset',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(AuthenticatorValidateStageSchema),
  putStagesAuthenticatorValidateStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/authenticator/validate/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorValidateStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'not_configured_action?': NotConfiguredActionEnumSchema,
        'device_classes?': type(DeviceClassesEnumSchema)
          .array()
          .describe('Device classes which can be used to authenticate'),
        'configuration_stages?': type('string.uuid[]').describe(
          "Stages used to configure Authenticator when user doesn't have any compatible devices. After this configuration Stage passes, the user is not prompted again.",
        ),
        'last_auth_threshold?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            "If any of the user's device has been used within this threshold, this stage will be skipped",
          ),
        'webauthn_user_verification?': UserVerificationEnumSchema.describe(
          'Enforce user verification for WebAuthn devices.',
        ),
        'webauthn_hints?': type(WebAuthnHintEnumSchema).array(),
        'webauthn_additional_accepted_origins?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .array()
          .describe('Additional trusted origins for WebAuthn authentication. Matched exactly.'),
        'webauthn_allowed_device_types?': type('string.uuid[]'),
        'email_otp_throttling_factor?': type('number'),
        'sms_otp_throttling_factor?': type('number'),
        'totp_otp_throttling_factor?': type('number'),
        'static_otp_throttling_factor?': type('number'),
      }),
    )
    .output(AuthenticatorValidateStageSchema),
  deleteStagesAuthenticatorValidateStageUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/authenticator/validate/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorValidateStage Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ stage_uuid: type('string.uuid') })),
  patchStagesAuthenticatorValidateStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/authenticator/validate/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorValidateStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'not_configured_action?': NotConfiguredActionEnumSchema,
        'device_classes?': type(DeviceClassesEnumSchema)
          .array()
          .describe('Device classes which can be used to authenticate'),
        'configuration_stages?': type('string.uuid[]').describe(
          "Stages used to configure Authenticator when user doesn't have any compatible devices. After this configuration Stage passes, the user is not prompted again.",
        ),
        'last_auth_threshold?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            "If any of the user's device has been used within this threshold, this stage will be skipped",
          ),
        'webauthn_user_verification?': UserVerificationEnumSchema.describe(
          'Enforce user verification for WebAuthn devices.',
        ),
        'webauthn_hints?': type(WebAuthnHintEnumSchema).array(),
        'webauthn_additional_accepted_origins?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .array()
          .describe('Additional trusted origins for WebAuthn authentication. Matched exactly.'),
        'webauthn_allowed_device_types?': type('string.uuid[]'),
        'email_otp_throttling_factor?': type('number'),
        'sms_otp_throttling_factor?': type('number'),
        'totp_otp_throttling_factor?': type('number'),
        'static_otp_throttling_factor?': type('number'),
      }),
    )
    .output(AuthenticatorValidateStageSchema),
  getStagesAuthenticatorValidateStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/validate/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getStagesAuthenticatorWebauthn: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/webauthn/',
      tags: ['stages'],
      description: 'AuthenticatorWebAuthnStage Viewset',
    })
    .input(
      type({
        'authenticator_attachment?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(AuthenticatorAttachmentEnumSchema).or('null'),
        ),
        'configure_flow?': type('string.uuid'),
        'device_type_restrictions?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'max_attempts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'resident_key_requirement?': UserVerificationEnumSchema,
        'search?': type('string'),
        'user_verification?': UserVerificationEnumSchema,
      }),
    )
    .output(PaginatedAuthenticatorWebAuthnStageListSchema),
  postStagesAuthenticatorWebauthn: oc
    .route({
      method: 'POST',
      path: '/stages/authenticator/webauthn/',
      tags: ['stages'],
      description: 'AuthenticatorWebAuthnStage Viewset',
      successStatus: 201,
    })
    .input(AuthenticatorWebAuthnStageRequestSchema)
    .output(AuthenticatorWebAuthnStageSchema),
  getStagesAuthenticatorWebauthnStageUuid: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/webauthn/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorWebAuthnStage Viewset',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(AuthenticatorWebAuthnStageSchema),
  putStagesAuthenticatorWebauthnStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/authenticator/webauthn/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorWebAuthnStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': type('string'),
        'user_verification?': UserVerificationEnumSchema,
        'authenticator_attachment?': type(AuthenticatorAttachmentEnumSchema).or('null'),
        'resident_key_requirement?': UserVerificationEnumSchema,
        'hints?': type(WebAuthnHintEnumSchema).array(),
        'additional_accepted_origins?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .array()
          .describe('Additional trusted origins for WebAuthn registration. Matched exactly.'),
        'device_type_restrictions?': type('string.uuid[]'),
        'max_attempts?': type('number.integer >= 0 & number.integer <= 2147483647'),
      }),
    )
    .output(AuthenticatorWebAuthnStageSchema),
  deleteStagesAuthenticatorWebauthnStageUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/authenticator/webauthn/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorWebAuthnStage Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ stage_uuid: type('string.uuid') })),
  patchStagesAuthenticatorWebauthnStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/authenticator/webauthn/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorWebAuthnStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'friendly_name?': type('string'),
        'user_verification?': UserVerificationEnumSchema,
        'authenticator_attachment?': type(AuthenticatorAttachmentEnumSchema).or('null'),
        'resident_key_requirement?': UserVerificationEnumSchema,
        'hints?': type(WebAuthnHintEnumSchema).array(),
        'additional_accepted_origins?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .array()
          .describe('Additional trusted origins for WebAuthn registration. Matched exactly.'),
        'device_type_restrictions?': type('string.uuid[]'),
        'max_attempts?': type('number.integer >= 0 & number.integer <= 2147483647'),
      }),
    )
    .output(AuthenticatorWebAuthnStageSchema),
  getStagesAuthenticatorWebauthnStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/webauthn/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getStagesAuthenticatorWebauthnDeviceTypes: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/webauthn_device_types/',
      tags: ['stages'],
      description: 'WebAuthnDeviceType Viewset',
    })
    .input(
      type({
        'aaguid?': type('string.uuid'),
        'description?': type('string'),
        'icon?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedWebAuthnDeviceTypeListSchema),
  getStagesAuthenticatorWebauthnDeviceTypesAaguid: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/webauthn_device_types/{aaguid}/',
      tags: ['stages'],
      description: 'WebAuthnDeviceType Viewset',
    })
    .input(type({ aaguid: type('string.uuid') }))
    .output(WebAuthnDeviceTypeSchema),
  getStagesCaptcha: oc
    .route({
      method: 'GET',
      path: '/stages/captcha/',
      tags: ['stages'],
      description: 'CaptchaStage Viewset',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'public_key?': type('string'),
        'search?': type('string'),
      }),
    )
    .output(PaginatedCaptchaStageListSchema),
  postStagesCaptcha: oc
    .route({
      method: 'POST',
      path: '/stages/captcha/',
      tags: ['stages'],
      description: 'CaptchaStage Viewset',
      successStatus: 201,
    })
    .input(CaptchaStageRequestSchema)
    .output(CaptchaStageSchema),
  getStagesCaptchaStageUuid: oc
    .route({
      method: 'GET',
      path: '/stages/captcha/{stage_uuid}/',
      tags: ['stages'],
      description: 'CaptchaStage Viewset',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(CaptchaStageSchema),
  putStagesCaptchaStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/captcha/{stage_uuid}/',
      tags: ['stages'],
      description: 'CaptchaStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        public_key: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Public key, acquired your captcha Provider.'),
        private_key: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Private key, acquired your captcha Provider.'),
        'js_url?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'api_url?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'request_content_type?': RequestContentTypeEnumSchema,
        'interactive?': type('boolean'),
        'score_min_threshold?': type('number'),
        'score_max_threshold?': type('number'),
        'error_on_invalid_score?': type('boolean').describe(
          'When enabled and the received captcha score is outside of the given threshold, the stage will show an error message. When not enabled, the flow will continue, but the data from the captcha will be available in the context for policy decisions',
        ),
      }),
    )
    .output(CaptchaStageSchema),
  deleteStagesCaptchaStageUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/captcha/{stage_uuid}/',
      tags: ['stages'],
      description: 'CaptchaStage Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ stage_uuid: type('string.uuid') })),
  patchStagesCaptchaStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/captcha/{stage_uuid}/',
      tags: ['stages'],
      description: 'CaptchaStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'public_key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Public key, acquired your captcha Provider.'),
        'private_key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Private key, acquired your captcha Provider.'),
        'js_url?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'api_url?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'request_content_type?': RequestContentTypeEnumSchema,
        'interactive?': type('boolean'),
        'score_min_threshold?': type('number'),
        'score_max_threshold?': type('number'),
        'error_on_invalid_score?': type('boolean').describe(
          'When enabled and the received captcha score is outside of the given threshold, the stage will show an error message. When not enabled, the flow will continue, but the data from the captcha will be available in the context for policy decisions',
        ),
      }),
    )
    .output(CaptchaStageSchema),
  getStagesCaptchaStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/captcha/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getStagesConsent: oc
    .route({
      method: 'GET',
      path: '/stages/consent/',
      tags: ['stages'],
      description: 'ConsentStage Viewset',
    })
    .input(
      type({
        'consent_expire_in?': type('string'),
        'mode?': ConsentModeEnumSchema,
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'stage_uuid?': type('string.uuid'),
      }),
    )
    .output(PaginatedConsentStageListSchema),
  postStagesConsent: oc
    .route({
      method: 'POST',
      path: '/stages/consent/',
      tags: ['stages'],
      description: 'ConsentStage Viewset',
      successStatus: 201,
    })
    .input(ConsentStageRequestSchema)
    .output(ConsentStageSchema),
  getStagesConsentStageUuid: oc
    .route({
      method: 'GET',
      path: '/stages/consent/{stage_uuid}/',
      tags: ['stages'],
      description: 'ConsentStage Viewset',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(ConsentStageSchema),
  putStagesConsentStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/consent/{stage_uuid}/',
      tags: ['stages'],
      description: 'ConsentStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'mode?': ConsentModeEnumSchema,
        'consent_expire_in?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).'),
      }),
    )
    .output(ConsentStageSchema),
  deleteStagesConsentStageUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/consent/{stage_uuid}/',
      tags: ['stages'],
      description: 'ConsentStage Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ stage_uuid: type('string.uuid') })),
  patchStagesConsentStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/consent/{stage_uuid}/',
      tags: ['stages'],
      description: 'ConsentStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'mode?': ConsentModeEnumSchema,
        'consent_expire_in?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).'),
      }),
    )
    .output(ConsentStageSchema),
  getStagesConsentStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/consent/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getStagesDeny: oc
    .route({
      method: 'GET',
      path: '/stages/deny/',
      tags: ['stages'],
      description: 'DenyStage Viewset',
    })
    .input(
      type({
        'deny_message?': type('string'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'stage_uuid?': type('string.uuid'),
      }),
    )
    .output(PaginatedDenyStageListSchema),
  postStagesDeny: oc
    .route({
      method: 'POST',
      path: '/stages/deny/',
      tags: ['stages'],
      description: 'DenyStage Viewset',
      successStatus: 201,
    })
    .input(DenyStageRequestSchema)
    .output(DenyStageSchema),
  getStagesDenyStageUuid: oc
    .route({
      method: 'GET',
      path: '/stages/deny/{stage_uuid}/',
      tags: ['stages'],
      description: 'DenyStage Viewset',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(DenyStageSchema),
  putStagesDenyStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/deny/{stage_uuid}/',
      tags: ['stages'],
      description: 'DenyStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'deny_message?': type('string'),
      }),
    )
    .output(DenyStageSchema),
  deleteStagesDenyStageUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/deny/{stage_uuid}/',
      tags: ['stages'],
      description: 'DenyStage Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ stage_uuid: type('string.uuid') })),
  patchStagesDenyStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/deny/{stage_uuid}/',
      tags: ['stages'],
      description: 'DenyStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'deny_message?': type('string'),
      }),
    )
    .output(DenyStageSchema),
  getStagesDenyStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/deny/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getStagesDummy: oc
    .route({
      method: 'GET',
      path: '/stages/dummy/',
      tags: ['stages'],
      description: 'DummyStage Viewset',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'stage_uuid?': type('string.uuid'),
        'throw_error?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(PaginatedDummyStageListSchema),
  postStagesDummy: oc
    .route({
      method: 'POST',
      path: '/stages/dummy/',
      tags: ['stages'],
      description: 'DummyStage Viewset',
      successStatus: 201,
    })
    .input(DummyStageRequestSchema)
    .output(DummyStageSchema),
  getStagesDummyStageUuid: oc
    .route({
      method: 'GET',
      path: '/stages/dummy/{stage_uuid}/',
      tags: ['stages'],
      description: 'DummyStage Viewset',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(DummyStageSchema),
  putStagesDummyStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/dummy/{stage_uuid}/',
      tags: ['stages'],
      description: 'DummyStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'throw_error?': type('boolean'),
      }),
    )
    .output(DummyStageSchema),
  deleteStagesDummyStageUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/dummy/{stage_uuid}/',
      tags: ['stages'],
      description: 'DummyStage Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ stage_uuid: type('string.uuid') })),
  patchStagesDummyStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/dummy/{stage_uuid}/',
      tags: ['stages'],
      description: 'DummyStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'throw_error?': type('boolean'),
      }),
    )
    .output(DummyStageSchema),
  getStagesDummyStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/dummy/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getStagesEmail: oc
    .route({
      method: 'GET',
      path: '/stages/email/',
      tags: ['stages'],
      description: 'EmailStage Viewset',
    })
    .input(
      type({
        'activate_user_on_success?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'from_address?': type('string'),
        'host?': type('string'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'port?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'subject?': type('string'),
        'template?': type('string'),
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'token_expiry?': type('string'),
        'use_global_settings?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'use_ssl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'use_tls?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'username?': type('string'),
      }),
    )
    .output(PaginatedEmailStageListSchema),
  postStagesEmail: oc
    .route({
      method: 'POST',
      path: '/stages/email/',
      tags: ['stages'],
      description: 'EmailStage Viewset',
      successStatus: 201,
    })
    .input(EmailStageRequestSchema)
    .output(EmailStageSchema),
  getStagesEmailStageUuid: oc
    .route({
      method: 'GET',
      path: '/stages/email/{stage_uuid}/',
      tags: ['stages'],
      description: 'EmailStage Viewset',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(EmailStageSchema),
  putStagesEmailStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/email/{stage_uuid}/',
      tags: ['stages'],
      description: 'EmailStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'use_global_settings?': type('boolean').describe(
          'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
        ),
        'host?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'username?': type('string'),
        'password?': type('string'),
        'use_tls?': type('boolean'),
        'use_ssl?': type('boolean'),
        'timeout?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'from_address?': type('string.email')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
        'token_expiry?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).'),
        'subject?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'activate_user_on_success?': type('boolean').describe(
          'Activate users upon completion of stage.',
        ),
        'recovery_max_attempts?': type('number.integer >= 0 & number.integer <= 2147483647'),
        'recovery_cache_timeout?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The time window used to count recent account recovery attempts. If the number of attempts exceed recovery_max_attempts within this period, further attempts will be rate-limited. (Format: hours=1;minutes=2;seconds=3).',
          ),
      }),
    )
    .output(EmailStageSchema),
  deleteStagesEmailStageUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/email/{stage_uuid}/',
      tags: ['stages'],
      description: 'EmailStage Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ stage_uuid: type('string.uuid') })),
  patchStagesEmailStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/email/{stage_uuid}/',
      tags: ['stages'],
      description: 'EmailStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'use_global_settings?': type('boolean').describe(
          'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
        ),
        'host?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'username?': type('string'),
        'password?': type('string'),
        'use_tls?': type('boolean'),
        'use_ssl?': type('boolean'),
        'timeout?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'from_address?': type('string.email')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
        'token_expiry?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).'),
        'subject?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'activate_user_on_success?': type('boolean').describe(
          'Activate users upon completion of stage.',
        ),
        'recovery_max_attempts?': type('number.integer >= 0 & number.integer <= 2147483647'),
        'recovery_cache_timeout?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The time window used to count recent account recovery attempts. If the number of attempts exceed recovery_max_attempts within this period, further attempts will be rate-limited. (Format: hours=1;minutes=2;seconds=3).',
          ),
      }),
    )
    .output(EmailStageSchema),
  getStagesEmailStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/email/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getStagesEmailTemplates: oc
    .route({
      method: 'GET',
      path: '/stages/email/templates/',
      tags: ['stages'],
      description: 'Get all available templates, including custom templates',
    })
    .output(type(TypeCreateSchema).array()),
  getStagesEndpoints: oc
    .route({
      method: 'GET',
      path: '/stages/endpoints/',
      tags: ['stages'],
      description: 'EndpointStage Viewset',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedEndpointStageListSchema),
  postStagesEndpoints: oc
    .route({
      method: 'POST',
      path: '/stages/endpoints/',
      tags: ['stages'],
      description: 'EndpointStage Viewset',
      successStatus: 201,
    })
    .input(EndpointStageRequestSchema)
    .output(EndpointStageSchema),
  getStagesEndpointsStageUuid: oc
    .route({
      method: 'GET',
      path: '/stages/endpoints/{stage_uuid}/',
      tags: ['stages'],
      description: 'EndpointStage Viewset',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(EndpointStageSchema),
  putStagesEndpointsStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/endpoints/{stage_uuid}/',
      tags: ['stages'],
      description: 'EndpointStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        connector: type('string.uuid'),
        'mode?': StageModeEnumSchema,
      }),
    )
    .output(EndpointStageSchema),
  deleteStagesEndpointsStageUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/endpoints/{stage_uuid}/',
      tags: ['stages'],
      description: 'EndpointStage Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ stage_uuid: type('string.uuid') })),
  patchStagesEndpointsStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/endpoints/{stage_uuid}/',
      tags: ['stages'],
      description: 'EndpointStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'connector?': type('string.uuid'),
        'mode?': StageModeEnumSchema,
      }),
    )
    .output(EndpointStageSchema),
  getStagesEndpointsStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/endpoints/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getStagesIdentification: oc
    .route({
      method: 'GET',
      path: '/stages/identification/',
      tags: ['stages'],
      description: 'IdentificationStage Viewset',
    })
    .input(
      type({
        'captcha_stage?': type('string.uuid'),
        'case_insensitive_matching?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'enrollment_flow?': type('string.uuid'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'password_stage?': type('string.uuid'),
        'passwordless_flow?': type('string.uuid'),
        'recovery_flow?': type('string.uuid'),
        'search?': type('string'),
        'show_matched_user?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'show_source_labels?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'webauthn_stage?': type('string.uuid'),
      }),
    )
    .output(PaginatedIdentificationStageListSchema),
  postStagesIdentification: oc
    .route({
      method: 'POST',
      path: '/stages/identification/',
      tags: ['stages'],
      description: 'IdentificationStage Viewset',
      successStatus: 201,
    })
    .input(IdentificationStageRequestSchema)
    .output(IdentificationStageSchema),
  getStagesIdentificationStageUuid: oc
    .route({
      method: 'GET',
      path: '/stages/identification/{stage_uuid}/',
      tags: ['stages'],
      description: 'IdentificationStage Viewset',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(IdentificationStageSchema),
  putStagesIdentificationStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/identification/{stage_uuid}/',
      tags: ['stages'],
      description: 'IdentificationStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'user_fields?': type(UserFieldsEnumSchema)
          .array()
          .describe(
            'Fields of the user object to match against. (Hold shift to select multiple options)',
          ),
        'password_stage?': type('string.uuid | null').describe(
          'When set, shows a password field, instead of showing the password field as separate step.',
        ),
        'captcha_stage?': type('string.uuid | null').describe(
          'When set, adds functionality exactly like a Captcha stage, but baked into the Identification stage.',
        ),
        'case_insensitive_matching?': type('boolean').describe(
          'When enabled, user fields are matched regardless of their casing.',
        ),
        'show_matched_user?': type('boolean').describe(
          "When a valid username/email has been entered, and this option is enabled, the user's username and avatar will be shown. Otherwise, the text that the user entered will be shown",
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Optional enrollment flow, which is linked at the bottom of the page.',
        ),
        'recovery_flow?': type('string.uuid | null').describe(
          'Optional recovery flow, which is linked at the bottom of the page.',
        ),
        'passwordless_flow?': type('string.uuid | null').describe(
          'Optional passwordless flow, which is linked at the bottom of the page.',
        ),
        'sources?': type('string.uuid[]').describe('Specify which sources should be shown.'),
        'show_source_labels?': type('boolean'),
        'pretend_user_exists?': type('boolean').describe(
          'When enabled, the stage will succeed and continue even when incorrect user info is entered.',
        ),
        'enable_remember_me?': type('boolean').describe(
          "Show the user the 'Remember me on this device' toggle, allowing repeat users to skip straight to entering their password.",
        ),
        'webauthn_stage?': type('string.uuid | null').describe(
          'When set, and conditional WebAuthn is available, allow the user to use their passkey as a first factor.',
        ),
      }),
    )
    .output(IdentificationStageSchema),
  deleteStagesIdentificationStageUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/identification/{stage_uuid}/',
      tags: ['stages'],
      description: 'IdentificationStage Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ stage_uuid: type('string.uuid') })),
  patchStagesIdentificationStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/identification/{stage_uuid}/',
      tags: ['stages'],
      description: 'IdentificationStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'user_fields?': type(UserFieldsEnumSchema)
          .array()
          .describe(
            'Fields of the user object to match against. (Hold shift to select multiple options)',
          ),
        'password_stage?': type('string.uuid | null').describe(
          'When set, shows a password field, instead of showing the password field as separate step.',
        ),
        'captcha_stage?': type('string.uuid | null').describe(
          'When set, adds functionality exactly like a Captcha stage, but baked into the Identification stage.',
        ),
        'case_insensitive_matching?': type('boolean').describe(
          'When enabled, user fields are matched regardless of their casing.',
        ),
        'show_matched_user?': type('boolean').describe(
          "When a valid username/email has been entered, and this option is enabled, the user's username and avatar will be shown. Otherwise, the text that the user entered will be shown",
        ),
        'enrollment_flow?': type('string.uuid | null').describe(
          'Optional enrollment flow, which is linked at the bottom of the page.',
        ),
        'recovery_flow?': type('string.uuid | null').describe(
          'Optional recovery flow, which is linked at the bottom of the page.',
        ),
        'passwordless_flow?': type('string.uuid | null').describe(
          'Optional passwordless flow, which is linked at the bottom of the page.',
        ),
        'sources?': type('string.uuid[]').describe('Specify which sources should be shown.'),
        'show_source_labels?': type('boolean'),
        'pretend_user_exists?': type('boolean').describe(
          'When enabled, the stage will succeed and continue even when incorrect user info is entered.',
        ),
        'enable_remember_me?': type('boolean').describe(
          "Show the user the 'Remember me on this device' toggle, allowing repeat users to skip straight to entering their password.",
        ),
        'webauthn_stage?': type('string.uuid | null').describe(
          'When set, and conditional WebAuthn is available, allow the user to use their passkey as a first factor.',
        ),
      }),
    )
    .output(IdentificationStageSchema),
  getStagesIdentificationStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/identification/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getStagesInvitationInvitations: oc
    .route({
      method: 'GET',
      path: '/stages/invitation/invitations/',
      tags: ['stages'],
      description: 'Invitation Viewset',
    })
    .input(
      type({
        'created_by__username?': type('string'),
        'expires?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'flow__slug?': type('string'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedInvitationListSchema),
  postStagesInvitationInvitations: oc
    .route({
      method: 'POST',
      path: '/stages/invitation/invitations/',
      tags: ['stages'],
      description: 'Invitation Viewset',
      successStatus: 201,
    })
    .input(InvitationRequestSchema)
    .output(InvitationSchema),
  getStagesInvitationInvitationsInviteUuid: oc
    .route({
      method: 'GET',
      path: '/stages/invitation/invitations/{invite_uuid}/',
      tags: ['stages'],
      description: 'Invitation Viewset',
    })
    .input(type({ invite_uuid: type('string.uuid') }))
    .output(InvitationSchema),
  putStagesInvitationInvitationsInviteUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/invitation/invitations/{invite_uuid}/',
      tags: ['stages'],
      description: 'Invitation Viewset',
    })
    .input(
      type({
        invite_uuid: type('string.uuid'),
        name: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'expires?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'fixed_data?': type({ '[string]': 'unknown' }),
        'single_use?': type('boolean').describe(
          'When enabled, the invitation will be deleted after usage.',
        ),
        'flow?': type('string.uuid | null').describe(
          'When set, only the configured flow can use this invitation.',
        ),
      }),
    )
    .output(InvitationSchema),
  deleteStagesInvitationInvitationsInviteUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/invitation/invitations/{invite_uuid}/',
      tags: ['stages'],
      description: 'Invitation Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ invite_uuid: type('string.uuid') })),
  patchStagesInvitationInvitationsInviteUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/invitation/invitations/{invite_uuid}/',
      tags: ['stages'],
      description: 'Invitation Viewset',
    })
    .input(
      type({
        invite_uuid: type('string.uuid'),
        'name?': type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'expires?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'fixed_data?': type({ '[string]': 'unknown' }),
        'single_use?': type('boolean').describe(
          'When enabled, the invitation will be deleted after usage.',
        ),
        'flow?': type('string.uuid | null').describe(
          'When set, only the configured flow can use this invitation.',
        ),
      }),
    )
    .output(InvitationSchema),
  postStagesInvitationInvitationsInviteUuidSendEmail: oc
    .route({
      method: 'POST',
      path: '/stages/invitation/invitations/{invite_uuid}/send_email/',
      tags: ['stages'],
      description: 'Send invitation link via email to one or more addresses',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        invite_uuid: type('string.uuid'),
        email_addresses: type('unknown[]'),
        'cc_addresses?': type('unknown[]'),
        'bcc_addresses?': type('unknown[]'),
        'template?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
  getStagesInvitationInvitationsInviteUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/invitation/invitations/{invite_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ invite_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getStagesInvitationStages: oc
    .route({
      method: 'GET',
      path: '/stages/invitation/stages/',
      tags: ['stages'],
      description: 'InvitationStage Viewset',
    })
    .input(
      type({
        'continue_flow_without_invitation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'name?': type('string'),
        'no_flows?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'stage_uuid?': type('string.uuid'),
      }),
    )
    .output(PaginatedInvitationStageListSchema),
  postStagesInvitationStages: oc
    .route({
      method: 'POST',
      path: '/stages/invitation/stages/',
      tags: ['stages'],
      description: 'InvitationStage Viewset',
      successStatus: 201,
    })
    .input(InvitationStageRequestSchema)
    .output(InvitationStageSchema),
  getStagesInvitationStagesStageUuid: oc
    .route({
      method: 'GET',
      path: '/stages/invitation/stages/{stage_uuid}/',
      tags: ['stages'],
      description: 'InvitationStage Viewset',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(InvitationStageSchema),
  putStagesInvitationStagesStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/invitation/stages/{stage_uuid}/',
      tags: ['stages'],
      description: 'InvitationStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'continue_flow_without_invitation?': type('boolean').describe(
          'If this flag is set, this Stage will jump to the next Stage when no Invitation is given. By default this Stage will cancel the Flow when no invitation is given.',
        ),
      }),
    )
    .output(InvitationStageSchema),
  deleteStagesInvitationStagesStageUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/invitation/stages/{stage_uuid}/',
      tags: ['stages'],
      description: 'InvitationStage Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ stage_uuid: type('string.uuid') })),
  patchStagesInvitationStagesStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/invitation/stages/{stage_uuid}/',
      tags: ['stages'],
      description: 'InvitationStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'continue_flow_without_invitation?': type('boolean').describe(
          'If this flag is set, this Stage will jump to the next Stage when no Invitation is given. By default this Stage will cancel the Flow when no invitation is given.',
        ),
      }),
    )
    .output(InvitationStageSchema),
  getStagesInvitationStagesStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/invitation/stages/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getStagesMtls: oc
    .route({
      method: 'GET',
      path: '/stages/mtls/',
      tags: ['stages'],
      description: 'MutualTLSStage Viewset',
    })
    .input(
      type({
        'cert_attribute?': CertAttributeEnumSchema,
        'certificate_authorities?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'mode?': StageModeEnumSchema,
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'stage_uuid?': type('string.uuid'),
        'user_attribute?': UserAttributeEnumSchema,
      }),
    )
    .output(PaginatedMutualTLSStageListSchema),
  postStagesMtls: oc
    .route({
      method: 'POST',
      path: '/stages/mtls/',
      tags: ['stages'],
      description: 'MutualTLSStage Viewset',
      successStatus: 201,
    })
    .input(MutualTLSStageRequestSchema)
    .output(MutualTLSStageSchema),
  getStagesMtlsStageUuid: oc
    .route({
      method: 'GET',
      path: '/stages/mtls/{stage_uuid}/',
      tags: ['stages'],
      description: 'MutualTLSStage Viewset',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(MutualTLSStageSchema),
  putStagesMtlsStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/mtls/{stage_uuid}/',
      tags: ['stages'],
      description: 'MutualTLSStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        mode: StageModeEnumSchema,
        'certificate_authorities?': type('string.uuid[]').describe(
          'Configure certificate authorities to validate the certificate against. This option has a higher priority than the `client_certificate` option on `Brand`.',
        ),
        cert_attribute: CertAttributeEnumSchema,
        user_attribute: UserAttributeEnumSchema,
      }),
    )
    .output(MutualTLSStageSchema),
  deleteStagesMtlsStageUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/mtls/{stage_uuid}/',
      tags: ['stages'],
      description: 'MutualTLSStage Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ stage_uuid: type('string.uuid') })),
  patchStagesMtlsStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/mtls/{stage_uuid}/',
      tags: ['stages'],
      description: 'MutualTLSStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'mode?': StageModeEnumSchema,
        'certificate_authorities?': type('string.uuid[]').describe(
          'Configure certificate authorities to validate the certificate against. This option has a higher priority than the `client_certificate` option on `Brand`.',
        ),
        'cert_attribute?': CertAttributeEnumSchema,
        'user_attribute?': UserAttributeEnumSchema,
      }),
    )
    .output(MutualTLSStageSchema),
  getStagesMtlsStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/mtls/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getStagesPassword: oc
    .route({
      method: 'GET',
      path: '/stages/password/',
      tags: ['stages'],
      description: 'PasswordStage Viewset',
    })
    .input(
      type({
        'allow_show_password?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'configure_flow?': type('string.uuid'),
        'failed_attempts_before_cancel?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'failed_attempts_before_lockout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedPasswordStageListSchema),
  postStagesPassword: oc
    .route({
      method: 'POST',
      path: '/stages/password/',
      tags: ['stages'],
      description: 'PasswordStage Viewset',
      successStatus: 201,
    })
    .input(PasswordStageRequestSchema)
    .output(PasswordStageSchema),
  getStagesPasswordStageUuid: oc
    .route({
      method: 'GET',
      path: '/stages/password/{stage_uuid}/',
      tags: ['stages'],
      description: 'PasswordStage Viewset',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(PasswordStageSchema),
  putStagesPasswordStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/password/{stage_uuid}/',
      tags: ['stages'],
      description: 'PasswordStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        backends: type(BackendsEnumSchema)
          .array()
          .describe('Selection of backends to test the password against.'),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'failed_attempts_before_cancel?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          "How many attempts a user has before the flow is canceled. This only cancels the flow, it does not lock the user's password.",
        ),
        'failed_attempts_before_lockout?': type(
          'number.integer >= 0 & number.integer <= 2147483647',
        ).describe(
          "How many consecutive failed attempts lock the user's password until an administrator unlocks it. Set to 0 to never lock.",
        ),
        'last_attempt_warning_message?': type('string').describe(
          'Warning shown when the user has one password attempt remaining. Leave blank to show no warning.',
        ),
        'lockout_message?': type('string').describe(
          "Message shown when the user's password has been locked. Leave blank to show a generic authentication error.",
        ),
        'allow_show_password?': type('boolean').describe(
          "When enabled, provides a 'show password' button with the password input field.",
        ),
      }),
    )
    .output(PasswordStageSchema),
  deleteStagesPasswordStageUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/password/{stage_uuid}/',
      tags: ['stages'],
      description: 'PasswordStage Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ stage_uuid: type('string.uuid') })),
  patchStagesPasswordStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/password/{stage_uuid}/',
      tags: ['stages'],
      description: 'PasswordStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'backends?': type(BackendsEnumSchema)
          .array()
          .describe('Selection of backends to test the password against.'),
        'configure_flow?': type('string.uuid | null').describe(
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        ),
        'failed_attempts_before_cancel?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          "How many attempts a user has before the flow is canceled. This only cancels the flow, it does not lock the user's password.",
        ),
        'failed_attempts_before_lockout?': type(
          'number.integer >= 0 & number.integer <= 2147483647',
        ).describe(
          "How many consecutive failed attempts lock the user's password until an administrator unlocks it. Set to 0 to never lock.",
        ),
        'last_attempt_warning_message?': type('string').describe(
          'Warning shown when the user has one password attempt remaining. Leave blank to show no warning.',
        ),
        'lockout_message?': type('string').describe(
          "Message shown when the user's password has been locked. Leave blank to show a generic authentication error.",
        ),
        'allow_show_password?': type('boolean').describe(
          "When enabled, provides a 'show password' button with the password input field.",
        ),
      }),
    )
    .output(PasswordStageSchema),
  getStagesPasswordStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/password/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getStagesPromptPrompts: oc
    .route({
      method: 'GET',
      path: '/stages/prompt/prompts/',
      tags: ['stages'],
      description: 'Prompt Viewset',
    })
    .input(
      type({
        'field_key?': type('string'),
        'label?': type('string'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'placeholder?': type('string'),
        'search?': type('string'),
        'type?': PromptTypeEnumSchema,
      }),
    )
    .output(PaginatedPromptListSchema),
  postStagesPromptPrompts: oc
    .route({
      method: 'POST',
      path: '/stages/prompt/prompts/',
      tags: ['stages'],
      description: 'Prompt Viewset',
      successStatus: 201,
    })
    .input(PromptRequestSchema)
    .output(PromptSchema),
  getStagesPromptPromptsPromptUuid: oc
    .route({
      method: 'GET',
      path: '/stages/prompt/prompts/{prompt_uuid}/',
      tags: ['stages'],
      description: 'Prompt Viewset',
    })
    .input(type({ prompt_uuid: type('string.uuid') }))
    .output(PromptSchema),
  putStagesPromptPromptsPromptUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/prompt/prompts/{prompt_uuid}/',
      tags: ['stages'],
      description: 'Prompt Viewset',
    })
    .input(
      type({
        prompt_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        field_key: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Name of the form field, also used to store the value'),
        label: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        type: PromptTypeEnumSchema,
        'required?': type('boolean'),
        'placeholder?': type('string').describe(
          'Optionally provide a short hint that describes the expected input value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple choices.',
        ),
        'initial_value?': type('string').describe(
          'Optionally pre-fill the input with an initial value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple default choices.',
        ),
        'order?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sub_text?': type('string'),
        'placeholder_expression?': type('boolean'),
        'initial_value_expression?': type('boolean'),
      }),
    )
    .output(PromptSchema),
  deleteStagesPromptPromptsPromptUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/prompt/prompts/{prompt_uuid}/',
      tags: ['stages'],
      description: 'Prompt Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ prompt_uuid: type('string.uuid') })),
  patchStagesPromptPromptsPromptUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/prompt/prompts/{prompt_uuid}/',
      tags: ['stages'],
      description: 'Prompt Viewset',
    })
    .input(
      type({
        prompt_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'field_key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Name of the form field, also used to store the value'),
        'label?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'type?': PromptTypeEnumSchema,
        'required?': type('boolean'),
        'placeholder?': type('string').describe(
          'Optionally provide a short hint that describes the expected input value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple choices.',
        ),
        'initial_value?': type('string').describe(
          'Optionally pre-fill the input with an initial value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple default choices.',
        ),
        'order?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sub_text?': type('string'),
        'placeholder_expression?': type('boolean'),
        'initial_value_expression?': type('boolean'),
      }),
    )
    .output(PromptSchema),
  getStagesPromptPromptsPromptUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/prompt/prompts/{prompt_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ prompt_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  postStagesPromptPromptsPreview: oc
    .route({
      method: 'POST',
      path: '/stages/prompt/prompts/preview/',
      tags: ['stages'],
      description: 'Preview a prompt as a challenge, just like a flow would receive',
    })
    .input(PromptRequestSchema)
    .output(PromptChallengeSchema),
  getStagesPromptStages: oc
    .route({
      method: 'GET',
      path: '/stages/prompt/stages/',
      tags: ['stages'],
      description: 'PromptStage Viewset',
    })
    .input(
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'stage_uuid?': type('string.uuid'),
        'validation_policies?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
      }),
    )
    .output(PaginatedPromptStageListSchema),
  postStagesPromptStages: oc
    .route({
      method: 'POST',
      path: '/stages/prompt/stages/',
      tags: ['stages'],
      description: 'PromptStage Viewset',
      successStatus: 201,
    })
    .input(PromptStageRequestSchema)
    .output(PromptStageSchema),
  getStagesPromptStagesStageUuid: oc
    .route({
      method: 'GET',
      path: '/stages/prompt/stages/{stage_uuid}/',
      tags: ['stages'],
      description: 'PromptStage Viewset',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(PromptStageSchema),
  putStagesPromptStagesStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/prompt/stages/{stage_uuid}/',
      tags: ['stages'],
      description: 'PromptStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        fields: type('string.uuid[]'),
        'validation_policies?': type('string.uuid[]'),
      }),
    )
    .output(PromptStageSchema),
  deleteStagesPromptStagesStageUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/prompt/stages/{stage_uuid}/',
      tags: ['stages'],
      description: 'PromptStage Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ stage_uuid: type('string.uuid') })),
  patchStagesPromptStagesStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/prompt/stages/{stage_uuid}/',
      tags: ['stages'],
      description: 'PromptStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'fields?': type('string.uuid[]'),
        'validation_policies?': type('string.uuid[]'),
      }),
    )
    .output(PromptStageSchema),
  getStagesPromptStagesStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/prompt/stages/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getStagesRedirect: oc
    .route({
      method: 'GET',
      path: '/stages/redirect/',
      tags: ['stages'],
      description: 'RedirectStage Viewset',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
      }),
    )
    .output(PaginatedRedirectStageListSchema),
  postStagesRedirect: oc
    .route({
      method: 'POST',
      path: '/stages/redirect/',
      tags: ['stages'],
      description: 'RedirectStage Viewset',
      successStatus: 201,
    })
    .input(RedirectStageRequestSchema)
    .output(RedirectStageSchema),
  getStagesRedirectStageUuid: oc
    .route({
      method: 'GET',
      path: '/stages/redirect/{stage_uuid}/',
      tags: ['stages'],
      description: 'RedirectStage Viewset',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(RedirectStageSchema),
  putStagesRedirectStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/redirect/{stage_uuid}/',
      tags: ['stages'],
      description: 'RedirectStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'keep_context?': type('boolean'),
        mode: RedirectStageModeEnumSchema,
        'target_static?': type('string'),
        'target_flow?': type('string.uuid | null'),
      }),
    )
    .output(RedirectStageSchema),
  deleteStagesRedirectStageUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/redirect/{stage_uuid}/',
      tags: ['stages'],
      description: 'RedirectStage Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ stage_uuid: type('string.uuid') })),
  patchStagesRedirectStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/redirect/{stage_uuid}/',
      tags: ['stages'],
      description: 'RedirectStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'keep_context?': type('boolean'),
        'mode?': RedirectStageModeEnumSchema,
        'target_static?': type('string'),
        'target_flow?': type('string.uuid | null'),
      }),
    )
    .output(RedirectStageSchema),
  getStagesRedirectStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/redirect/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getStagesSource: oc
    .route({
      method: 'GET',
      path: '/stages/source/',
      tags: ['stages'],
      description: 'SourceStage Viewset',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'resume_timeout?': type('string'),
        'search?': type('string'),
        'source?': type('string.uuid'),
        'stage_uuid?': type('string.uuid'),
      }),
    )
    .output(PaginatedSourceStageListSchema),
  postStagesSource: oc
    .route({
      method: 'POST',
      path: '/stages/source/',
      tags: ['stages'],
      description: 'SourceStage Viewset',
      successStatus: 201,
    })
    .input(SourceStageRequestSchema)
    .output(SourceStageSchema),
  getStagesSourceStageUuid: oc
    .route({
      method: 'GET',
      path: '/stages/source/{stage_uuid}/',
      tags: ['stages'],
      description: 'SourceStage Viewset',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(SourceStageSchema),
  putStagesSourceStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/source/{stage_uuid}/',
      tags: ['stages'],
      description: 'SourceStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        source: type('string.uuid'),
        'resume_timeout?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Amount of time a user can take to return from the source to continue the flow (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
        'resume_on_match_failures?': type(ResumeOnMatchFailuresEnumSchema)
          .array()
          .describe('Source matching failure reasons for which the flow should resume.'),
      }),
    )
    .output(SourceStageSchema),
  deleteStagesSourceStageUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/source/{stage_uuid}/',
      tags: ['stages'],
      description: 'SourceStage Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ stage_uuid: type('string.uuid') })),
  patchStagesSourceStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/source/{stage_uuid}/',
      tags: ['stages'],
      description: 'SourceStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'source?': type('string.uuid'),
        'resume_timeout?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Amount of time a user can take to return from the source to continue the flow (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
        'resume_on_match_failures?': type(ResumeOnMatchFailuresEnumSchema)
          .array()
          .describe('Source matching failure reasons for which the flow should resume.'),
      }),
    )
    .output(SourceStageSchema),
  getStagesSourceStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/source/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getStagesUserDelete: oc
    .route({
      method: 'GET',
      path: '/stages/user_delete/',
      tags: ['stages'],
      description: 'UserDeleteStage Viewset',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'stage_uuid?': type('string.uuid'),
      }),
    )
    .output(PaginatedUserDeleteStageListSchema),
  postStagesUserDelete: oc
    .route({
      method: 'POST',
      path: '/stages/user_delete/',
      tags: ['stages'],
      description: 'UserDeleteStage Viewset',
      successStatus: 201,
    })
    .input(UserDeleteStageRequestSchema)
    .output(UserDeleteStageSchema),
  getStagesUserDeleteStageUuid: oc
    .route({
      method: 'GET',
      path: '/stages/user_delete/{stage_uuid}/',
      tags: ['stages'],
      description: 'UserDeleteStage Viewset',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(UserDeleteStageSchema),
  putStagesUserDeleteStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/user_delete/{stage_uuid}/',
      tags: ['stages'],
      description: 'UserDeleteStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserDeleteStageSchema),
  deleteStagesUserDeleteStageUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/user_delete/{stage_uuid}/',
      tags: ['stages'],
      description: 'UserDeleteStage Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ stage_uuid: type('string.uuid') })),
  patchStagesUserDeleteStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/user_delete/{stage_uuid}/',
      tags: ['stages'],
      description: 'UserDeleteStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserDeleteStageSchema),
  getStagesUserDeleteStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/user_delete/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getStagesUserLogin: oc
    .route({
      method: 'GET',
      path: '/stages/user_login/',
      tags: ['stages'],
      description: 'UserLoginStage Viewset',
    })
    .input(
      type({
        'geoip_binding?': GeoipBindingEnumSchema.describe(
          'Bind sessions created by this stage to the configured GeoIP location\n\n',
        ),
        'name?': type('string'),
        'network_binding?': NetworkBindingEnumSchema.describe(
          'Bind sessions created by this stage to the configured network\n\n',
        ),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'remember_device?': type('string'),
        'remember_me_offset?': type('string'),
        'search?': type('string'),
        'session_duration?': type('string'),
        'stage_uuid?': type('string.uuid'),
        'terminate_other_sessions?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(PaginatedUserLoginStageListSchema),
  postStagesUserLogin: oc
    .route({
      method: 'POST',
      path: '/stages/user_login/',
      tags: ['stages'],
      description: 'UserLoginStage Viewset',
      successStatus: 201,
    })
    .input(UserLoginStageRequestSchema)
    .output(UserLoginStageSchema),
  getStagesUserLoginStageUuid: oc
    .route({
      method: 'GET',
      path: '/stages/user_login/{stage_uuid}/',
      tags: ['stages'],
      description: 'UserLoginStage Viewset',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(UserLoginStageSchema),
  putStagesUserLoginStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/user_login/{stage_uuid}/',
      tags: ['stages'],
      description: 'UserLoginStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'session_duration?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
        'terminate_other_sessions?': type('boolean').describe(
          'Terminate all other sessions of the user logging in.',
        ),
        'remember_me_offset?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Offset the session will be extended by when the user picks the remember me option. Default of 0 means that the remember me option will not be shown. (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
        'network_binding?': NetworkBindingEnumSchema.describe(
          'Bind sessions created by this stage to the configured network',
        ),
        'geoip_binding?': GeoipBindingEnumSchema.describe(
          'Bind sessions created by this stage to the configured GeoIP location',
        ),
        'remember_device?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'When set to a non-zero value, authentik will save a cookie with a longer expiry,to remember the device the user is logging in from. (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
      }),
    )
    .output(UserLoginStageSchema),
  deleteStagesUserLoginStageUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/user_login/{stage_uuid}/',
      tags: ['stages'],
      description: 'UserLoginStage Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ stage_uuid: type('string.uuid') })),
  patchStagesUserLoginStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/user_login/{stage_uuid}/',
      tags: ['stages'],
      description: 'UserLoginStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'session_duration?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
        'terminate_other_sessions?': type('boolean').describe(
          'Terminate all other sessions of the user logging in.',
        ),
        'remember_me_offset?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Offset the session will be extended by when the user picks the remember me option. Default of 0 means that the remember me option will not be shown. (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
        'network_binding?': NetworkBindingEnumSchema.describe(
          'Bind sessions created by this stage to the configured network',
        ),
        'geoip_binding?': GeoipBindingEnumSchema.describe(
          'Bind sessions created by this stage to the configured GeoIP location',
        ),
        'remember_device?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'When set to a non-zero value, authentik will save a cookie with a longer expiry,to remember the device the user is logging in from. (Format: hours=-1;minutes=-2;seconds=-3)',
          ),
      }),
    )
    .output(UserLoginStageSchema),
  getStagesUserLoginStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/user_login/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getStagesUserLogout: oc
    .route({
      method: 'GET',
      path: '/stages/user_logout/',
      tags: ['stages'],
      description: 'UserLogoutStage Viewset',
    })
    .input(
      type({
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'stage_uuid?': type('string.uuid'),
      }),
    )
    .output(PaginatedUserLogoutStageListSchema),
  postStagesUserLogout: oc
    .route({
      method: 'POST',
      path: '/stages/user_logout/',
      tags: ['stages'],
      description: 'UserLogoutStage Viewset',
      successStatus: 201,
    })
    .input(UserLogoutStageRequestSchema)
    .output(UserLogoutStageSchema),
  getStagesUserLogoutStageUuid: oc
    .route({
      method: 'GET',
      path: '/stages/user_logout/{stage_uuid}/',
      tags: ['stages'],
      description: 'UserLogoutStage Viewset',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(UserLogoutStageSchema),
  putStagesUserLogoutStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/user_logout/{stage_uuid}/',
      tags: ['stages'],
      description: 'UserLogoutStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserLogoutStageSchema),
  deleteStagesUserLogoutStageUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/user_logout/{stage_uuid}/',
      tags: ['stages'],
      description: 'UserLogoutStage Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ stage_uuid: type('string.uuid') })),
  patchStagesUserLogoutStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/user_logout/{stage_uuid}/',
      tags: ['stages'],
      description: 'UserLogoutStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UserLogoutStageSchema),
  getStagesUserLogoutStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/user_logout/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getStagesUserWrite: oc
    .route({
      method: 'GET',
      path: '/stages/user_write/',
      tags: ['stages'],
      description: 'UserWriteStage Viewset',
    })
    .input(
      type({
        'create_users_as_inactive?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'create_users_group?': type('string.uuid'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'stage_uuid?': type('string.uuid'),
        'user_creation_mode?': UserCreationModeEnumSchema,
        'user_path_template?': type('string'),
        'user_type?': UserTypeEnumSchema,
      }),
    )
    .output(PaginatedUserWriteStageListSchema),
  postStagesUserWrite: oc
    .route({
      method: 'POST',
      path: '/stages/user_write/',
      tags: ['stages'],
      description: 'UserWriteStage Viewset',
      successStatus: 201,
    })
    .input(UserWriteStageRequestSchema)
    .output(UserWriteStageSchema),
  getStagesUserWriteStageUuid: oc
    .route({
      method: 'GET',
      path: '/stages/user_write/{stage_uuid}/',
      tags: ['stages'],
      description: 'UserWriteStage Viewset',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(UserWriteStageSchema),
  putStagesUserWriteStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/user_write/{stage_uuid}/',
      tags: ['stages'],
      description: 'UserWriteStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'user_creation_mode?': UserCreationModeEnumSchema,
        'create_users_as_inactive?': type('boolean').describe(
          'When set, newly created users are inactive and cannot login.',
        ),
        'create_users_group?': type('string.uuid | null').describe(
          'Optionally add newly created users to this group.',
        ),
        'user_type?': UserTypeEnumSchema,
        'user_path_template?': type('string'),
      }),
    )
    .output(UserWriteStageSchema),
  deleteStagesUserWriteStageUuid: oc
    .route({
      method: 'DELETE',
      path: '/stages/user_write/{stage_uuid}/',
      tags: ['stages'],
      description: 'UserWriteStage Viewset',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ stage_uuid: type('string.uuid') })),
  patchStagesUserWriteStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/user_write/{stage_uuid}/',
      tags: ['stages'],
      description: 'UserWriteStage Viewset',
    })
    .input(
      type({
        stage_uuid: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'user_creation_mode?': UserCreationModeEnumSchema,
        'create_users_as_inactive?': type('boolean').describe(
          'When set, newly created users are inactive and cannot login.',
        ),
        'create_users_group?': type('string.uuid | null').describe(
          'Optionally add newly created users to this group.',
        ),
        'user_type?': UserTypeEnumSchema,
        'user_path_template?': type('string'),
      }),
    )
    .output(UserWriteStageSchema),
  getStagesUserWriteStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/user_write/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(type({ stage_uuid: type('string.uuid') }))
    .output(type(UsedBySchema).array()),
  getTasksSchedules: oc
    .route({ method: 'GET', path: '/tasks/schedules/', tags: ['tasks'] })
    .input(
      type({
        'actor_name?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'paused?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'rel_obj_content_type__app_label?': type('string'),
        'rel_obj_content_type__model?': type('string'),
        'rel_obj_id?': type('string'),
        'rel_obj_id__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'search?': type('string'),
      }),
    )
    .output(PaginatedScheduleListSchema),
  getTasksSchedulesId: oc
    .route({ method: 'GET', path: '/tasks/schedules/{id}/', tags: ['tasks'] })
    .input(type({ id: type('string.uuid') }))
    .output(ScheduleSchema),
  putTasksSchedulesId: oc
    .route({ method: 'PUT', path: '/tasks/schedules/{id}/', tags: ['tasks'] })
    .input(
      type({
        id: type('string.uuid'),
        'rel_obj_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).or('null'),
        crontab: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('When to schedule tasks'),
        'paused?': type('boolean').describe('Pause this schedule'),
      }),
    )
    .output(ScheduleSchema),
  patchTasksSchedulesId: oc
    .route({ method: 'PATCH', path: '/tasks/schedules/{id}/', tags: ['tasks'] })
    .input(
      type({
        id: type('string.uuid'),
        'rel_obj_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).or('null'),
        'crontab?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('When to schedule tasks'),
        'paused?': type('boolean').describe('Pause this schedule'),
      }),
    )
    .output(ScheduleSchema),
  postTasksSchedulesIdSend: oc
    .route({
      method: 'POST',
      path: '/tasks/schedules/{id}/send/',
      tags: ['tasks'],
      description: 'Trigger this schedule now',
      successStatus: 204,
      successDescription: 'Schedule sent successfully',
    })
    .input(type({ id: type('string.uuid') })),
  getTasksTasks: oc
    .route({ method: 'GET', path: '/tasks/tasks/', tags: ['tasks'] })
    .input(
      type({
        'actor_name?': type('string'),
        'aggregated_status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TaskAggregatedStatusEnumSchema).array(),
        ),
        'message_id?': type('string.uuid'),
        'message_id__in?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string.uuid[]'),
        ),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'queue_name?': type('string'),
        'rel_obj_content_type__app_label?': type('string'),
        'rel_obj_content_type__model?': type('string'),
        'rel_obj_id?': type('string'),
        'rel_obj_id__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'search?': type('string'),
        'state?': TaskStatusEnumSchema.describe('Task status\n\n'),
      }),
    )
    .output(PaginatedTaskListSchema),
  getTasksTasksMessageId: oc
    .route({ method: 'GET', path: '/tasks/tasks/{message_id}/', tags: ['tasks'] })
    .input(type({ message_id: type('string.uuid') }))
    .output(TaskSchema),
  postTasksTasksMessageIdRetry: oc
    .route({
      method: 'POST',
      path: '/tasks/tasks/{message_id}/retry/',
      tags: ['tasks'],
      description: 'Retry task',
      successStatus: 204,
      successDescription: 'Task retried successfully',
    })
    .input(type({ message_id: type('string.uuid') })),
  getTasksTasksStatus: oc
    .route({
      method: 'GET',
      path: '/tasks/tasks/status/',
      tags: ['tasks'],
      description: 'Global status summary for all tasks',
    })
    .output(GlobalTaskStatusSchema),
  getTasksWorkers: oc
    .route({
      method: 'GET',
      path: '/tasks/workers/',
      tags: ['tasks'],
      description: 'Get currently connected worker count.',
    })
    .output(type(WorkerSchema).array()),
}

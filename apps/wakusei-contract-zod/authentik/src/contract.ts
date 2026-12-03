import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .output(z.array(AppSchema)),
  getAdminFile: oc
    .route({
      method: 'GET',
      path: '/admin/file/',
      tags: ['admin'],
      description: 'List files from storage backend.',
    })
    .input(
      z.object({
        manageable_only: z.stringbool().default(false).exactOptional(),
        search: z.string().exactOptional(),
        usage: UsageEnumSchema.default('media').exactOptional(),
      }),
    )
    .output(z.array(FileListSchema)),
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
    .input(
      z.object({
        name: z.string().exactOptional(),
        usage: UsageEnumSchema.default('media').exactOptional(),
      }),
    ),
  getAdminFileUsedBy: oc
    .route({ method: 'GET', path: '/admin/file/used_by/', tags: ['admin'] })
    .input(z.object({ name: z.string().exactOptional() }))
    .output(z.array(UsedBySchema)),
  getAdminModels: oc
    .route({
      method: 'GET',
      path: '/admin/models/',
      tags: ['admin'],
      description: 'Read-only view list all installed models',
    })
    .input(
      z.object({
        filter_has_attributes: z
          .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
          .exactOptional(),
      }),
    )
    .output(z.array(AppSchema)),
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
      z.object({
        build: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        search: z.string().exactOptional(),
        version: z.string().exactOptional(),
      }),
    )
    .output(z.array(VersionHistorySchema)),
  getAdminVersionHistoryId: oc
    .route({
      method: 'GET',
      path: '/admin/version/history/{id}/',
      tags: ['admin'],
      description: 'VersionHistory Viewset',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        parent: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        username: z
          .string()
          .regex(/^[\w.@+-]+$/)
          .min(1)
          .max(150)
          .meta({
            description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
          }),
        name: z.string().min(1).meta({ description: "User's display name." }),
        is_active: z
          .boolean()
          .meta({
            description:
              'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
          })
          .exactOptional(),
        last_login: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        email: z.email().max(254).exactOptional(),
        attributes: z.record(z.string(), z.any()).exactOptional(),
        expiring: z.boolean().exactOptional(),
        expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        username: z
          .string()
          .regex(/^[\w.@+-]+$/)
          .min(1)
          .max(150)
          .meta({
            description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
          })
          .exactOptional(),
        name: z.string().min(1).meta({ description: "User's display name." }).exactOptional(),
        is_active: z
          .boolean()
          .meta({
            description:
              'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
          })
          .exactOptional(),
        last_login: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        email: z.email().max(254).exactOptional(),
        attributes: z.record(z.string(), z.any()).exactOptional(),
        expiring: z.boolean().exactOptional(),
        expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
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
      z.object({
        user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(DeviceSchema)),
  getAuthenticatorsAdminDuo: oc
    .route({
      method: 'GET',
      path: '/authenticators/admin/duo/',
      tags: ['authenticators'],
      description: 'Viewset for Duo authenticator devices (for admins)',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' })
          .exactOptional(),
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
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' })
          .exactOptional(),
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
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ uuid: z.uuid() }))
    .output(GoogleEndpointDeviceSchema),
  putAuthenticatorsAdminEndpointUuid: oc
    .route({
      method: 'PUT',
      path: '/authenticators/admin/endpoint/{uuid}/',
      tags: ['authenticators'],
      description: 'Viewset for Endpoint authenticator devices (for admins)',
    })
    .input(
      z.object({
        uuid: z.uuid(),
        pk: z.uuid().exactOptional(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' }),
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
    .input(z.object({ uuid: z.uuid() })),
  patchAuthenticatorsAdminEndpointUuid: oc
    .route({
      method: 'PATCH',
      path: '/authenticators/admin/endpoint/{uuid}/',
      tags: ['authenticators'],
      description: 'Viewset for Endpoint authenticator devices (for admins)',
    })
    .input(
      z.object({
        uuid: z.uuid(),
        pk: z.uuid().exactOptional(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' })
          .exactOptional(),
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
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' })
          .exactOptional(),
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
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' })
          .exactOptional(),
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
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' })
          .exactOptional(),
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
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1).max(200),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1).max(200).exactOptional(),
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
    .output(z.array(DeviceSchema)),
  getAuthenticatorsDuo: oc
    .route({
      method: 'GET',
      path: '/authenticators/duo/',
      tags: ['authenticators'],
      description: 'Viewset for Duo authenticator devices',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getAuthenticatorsEmail: oc
    .route({
      method: 'GET',
      path: '/authenticators/email/',
      tags: ['authenticators'],
      description: 'Viewset for email authenticator devices',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getAuthenticatorsEndpoint: oc
    .route({
      method: 'GET',
      path: '/authenticators/endpoint/',
      tags: ['authenticators'],
      description: 'Viewset for Endpoint authenticator devices',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ uuid: z.uuid() }))
    .output(GoogleEndpointDeviceSchema),
  getAuthenticatorsEndpointUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/authenticators/endpoint/{uuid}/used_by/',
      tags: ['authenticators'],
      description: 'Get a list of all objects that use this object',
    })
    .input(z.object({ uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getAuthenticatorsStatic: oc
    .route({
      method: 'GET',
      path: '/authenticators/static/',
      tags: ['authenticators'],
      description: 'Viewset for static authenticator devices',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getAuthenticatorsTotp: oc
    .route({
      method: 'GET',
      path: '/authenticators/totp/',
      tags: ['authenticators'],
      description: 'Viewset for totp authenticator devices',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The human-readable name of this device.' })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getAuthenticatorsWebauthn: oc
    .route({
      method: 'GET',
      path: '/authenticators/webauthn/',
      tags: ['authenticators'],
      description: 'Viewset for WebAuthn authenticator devices',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1).max(200),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1).max(200).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getCoreApplicationEntitlements: oc
    .route({
      method: 'GET',
      path: '/core/application_entitlements/',
      tags: ['core'],
      description: 'ApplicationEntitlement Viewset',
    })
    .input(
      z.object({
        app: z.uuid().exactOptional(),
        for_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ pbm_uuid: z.uuid() }))
    .output(ApplicationEntitlementSchema),
  putCoreApplicationEntitlementsPbmUuid: oc
    .route({
      method: 'PUT',
      path: '/core/application_entitlements/{pbm_uuid}/',
      tags: ['core'],
      description: 'ApplicationEntitlement Viewset',
    })
    .input(
      z.object({
        pbm_uuid: z.uuid(),
        name: z.string().min(1),
        app: z.uuid(),
        attributes: z.record(z.string(), z.any()).exactOptional(),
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
    .input(z.object({ pbm_uuid: z.uuid() })),
  patchCoreApplicationEntitlementsPbmUuid: oc
    .route({
      method: 'PATCH',
      path: '/core/application_entitlements/{pbm_uuid}/',
      tags: ['core'],
      description: 'ApplicationEntitlement Viewset',
    })
    .input(
      z.object({
        pbm_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        app: z.uuid().exactOptional(),
        attributes: z.record(z.string(), z.any()).exactOptional(),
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
    .input(z.object({ pbm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getCoreApplicationEntitlementsRequestable: oc
    .route({
      method: 'GET',
      path: '/core/application_entitlements/requestable/',
      tags: ['core'],
      description: 'List application entitlements which the current user can request access to',
    })
    .input(
      z.object({
        app: z.uuid().exactOptional(),
        for_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        group: z.string().exactOptional(),
        meta_description: z.string().exactOptional(),
        meta_launch_url: z.string().exactOptional(),
        meta_publisher: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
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
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
      }),
    )
    .output(ApplicationSchema),
  putCoreApplicationsSlug: oc
    .route({
      method: 'PUT',
      path: '/core/applications/{slug}/',
      tags: ['core'],
      description: 'Application Viewset',
    })
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Application's display Name." }),
        provider: z.int().nullable().exactOptional(),
        backchannel_providers: z.array(z.int()).exactOptional(),
        open_in_new_tab: z
          .boolean()
          .meta({ description: 'Open launch URL in a new browser tab or window.' })
          .exactOptional(),
        meta_launch_url: z.url().exactOptional(),
        meta_icon: z.string().exactOptional(),
        meta_description: z.string().exactOptional(),
        meta_publisher: z.string().exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        group: z.string().exactOptional(),
        meta_hide: z
          .boolean()
          .meta({ description: "Hide this application from the user's My applications page." })
          .exactOptional(),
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
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
      }),
    ),
  patchCoreApplicationsSlug: oc
    .route({
      method: 'PATCH',
      path: '/core/applications/{slug}/',
      tags: ['core'],
      description: 'Application Viewset',
    })
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
        name: z
          .string()
          .min(1)
          .meta({ description: "Application's display Name." })
          .exactOptional(),
        provider: z.int().nullable().exactOptional(),
        backchannel_providers: z.array(z.int()).exactOptional(),
        open_in_new_tab: z
          .boolean()
          .meta({ description: 'Open launch URL in a new browser tab or window.' })
          .exactOptional(),
        meta_launch_url: z.url().exactOptional(),
        meta_icon: z.string().exactOptional(),
        meta_description: z.string().exactOptional(),
        meta_publisher: z.string().exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        group: z.string().exactOptional(),
        meta_hide: z
          .boolean()
          .meta({ description: "Hide this application from the user's My applications page." })
          .exactOptional(),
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
      z.object({
        slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
        for_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal application name, used in URLs.' }),
      }),
    )
    .output(z.array(UsedBySchema)),
  getCoreApplicationsAccessible: oc
    .route({
      method: 'GET',
      path: '/core/applications/@accessible/',
      tags: ['core'],
      description: 'List applications the user passes policies for, regardless of RBAC permissions',
    })
    .input(
      z.object({
        for_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        group: z.string().exactOptional(),
        meta_description: z.string().exactOptional(),
        meta_launch_url: z.string().exactOptional(),
        meta_publisher: z.string().exactOptional(),
        name: z.string().exactOptional(),
        only_with_launch_url: z.stringbool().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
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
      z.object({
        group: z.string().exactOptional(),
        meta_description: z.string().exactOptional(),
        meta_launch_url: z.string().exactOptional(),
        meta_publisher: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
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
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        session__last_ip: z.string().exactOptional(),
        session__last_user_agent: z.string().exactOptional(),
        user__username: z.string().exactOptional(),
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
    .input(z.object({ uuid: z.uuid() }))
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
    .input(z.object({ uuid: z.uuid() })),
  getCoreAuthenticatedSessionsUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/core/authenticated_sessions/{uuid}/used_by/',
      tags: ['core'],
      description: 'Get a list of all objects that use this object',
    })
    .input(z.object({ uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  deleteCoreAuthenticatedSessionsBulkDelete: oc
    .route({
      method: 'DELETE',
      path: '/core/authenticated_sessions/bulk_delete/',
      tags: ['core'],
      description: 'Bulk revoke all sessions for multiple users',
    })
    .input(
      z.object({
        user_pks: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        ),
      }),
    )
    .output(BulkDeleteSessionResponseSchema),
  getCoreBrands: oc
    .route({ method: 'GET', path: '/core/brands/', tags: ['core'], description: 'Brand Viewset' })
    .input(
      z.object({
        brand_uuid: z.uuid().exactOptional(),
        branding_default_flow_background: z.string().exactOptional(),
        branding_favicon: z.string().exactOptional(),
        branding_logo: z.string().exactOptional(),
        branding_title: z.string().exactOptional(),
        client_certificates: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        default: z.stringbool().exactOptional(),
        domain: z.string().exactOptional(),
        flow_authentication: z.uuid().exactOptional(),
        flow_device_code: z.uuid().exactOptional(),
        flow_invalidation: z.uuid().exactOptional(),
        flow_lockdown: z.uuid().exactOptional(),
        flow_recovery: z.uuid().exactOptional(),
        flow_request: z.uuid().exactOptional(),
        flow_unenrollment: z.uuid().exactOptional(),
        flow_user_settings: z.uuid().exactOptional(),
        flow_user_switch: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        web_certificate: z.uuid().exactOptional(),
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
    .input(z.object({ brand_uuid: z.uuid() }))
    .output(BrandSchema),
  putCoreBrandsBrandUuid: oc
    .route({
      method: 'PUT',
      path: '/core/brands/{brand_uuid}/',
      tags: ['core'],
      description: 'Brand Viewset',
    })
    .input(
      z.object({
        brand_uuid: z.uuid(),
        domain: z
          .string()
          .min(1)
          .meta({
            description:
              'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
          }),
        default: z.boolean().exactOptional(),
        branding_title: z.string().min(1).exactOptional(),
        branding_logo: z.string().min(1).exactOptional(),
        branding_favicon: z.string().min(1).exactOptional(),
        branding_custom_css: z.string().exactOptional(),
        branding_default_flow_background: z.string().min(1).exactOptional(),
        branding_map_tiles: z
          .string()
          .meta({
            description:
              'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
          })
          .exactOptional(),
        flow_authentication: z.uuid().nullable().exactOptional(),
        flow_user_switch: z.uuid().nullable().exactOptional(),
        flow_invalidation: z.uuid().nullable().exactOptional(),
        flow_recovery: z.uuid().nullable().exactOptional(),
        flow_unenrollment: z.uuid().nullable().exactOptional(),
        flow_user_settings: z.uuid().nullable().exactOptional(),
        flow_device_code: z.uuid().nullable().exactOptional(),
        flow_lockdown: z.uuid().nullable().exactOptional(),
        flow_request: z.uuid().nullable().exactOptional(),
        default_application: z
          .uuid()
          .nullable()
          .meta({
            description:
              'When set, external users will be redirected to this application after authenticating.',
          })
          .exactOptional(),
        web_certificate: z
          .uuid()
          .nullable()
          .meta({ description: 'Web Certificate used by the authentik Core webserver.' })
          .exactOptional(),
        client_certificates: z
          .array(z.uuid())
          .meta({ description: 'Certificates used for client authentication.' })
          .exactOptional(),
        attributes: z.record(z.string(), z.any()).exactOptional(),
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
    .input(z.object({ brand_uuid: z.uuid() })),
  patchCoreBrandsBrandUuid: oc
    .route({
      method: 'PATCH',
      path: '/core/brands/{brand_uuid}/',
      tags: ['core'],
      description: 'Brand Viewset',
    })
    .input(
      z.object({
        brand_uuid: z.uuid(),
        domain: z
          .string()
          .min(1)
          .meta({
            description:
              'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
          })
          .exactOptional(),
        default: z.boolean().exactOptional(),
        branding_title: z.string().min(1).exactOptional(),
        branding_logo: z.string().min(1).exactOptional(),
        branding_favicon: z.string().min(1).exactOptional(),
        branding_custom_css: z.string().exactOptional(),
        branding_default_flow_background: z.string().min(1).exactOptional(),
        branding_map_tiles: z
          .string()
          .meta({
            description:
              'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
          })
          .exactOptional(),
        flow_authentication: z.uuid().nullable().exactOptional(),
        flow_user_switch: z.uuid().nullable().exactOptional(),
        flow_invalidation: z.uuid().nullable().exactOptional(),
        flow_recovery: z.uuid().nullable().exactOptional(),
        flow_unenrollment: z.uuid().nullable().exactOptional(),
        flow_user_settings: z.uuid().nullable().exactOptional(),
        flow_device_code: z.uuid().nullable().exactOptional(),
        flow_lockdown: z.uuid().nullable().exactOptional(),
        flow_request: z.uuid().nullable().exactOptional(),
        default_application: z
          .uuid()
          .nullable()
          .meta({
            description:
              'When set, external users will be redirected to this application after authenticating.',
          })
          .exactOptional(),
        web_certificate: z
          .uuid()
          .nullable()
          .meta({ description: 'Web Certificate used by the authentik Core webserver.' })
          .exactOptional(),
        client_certificates: z
          .array(z.uuid())
          .meta({ description: 'Certificates used for client authentication.' })
          .exactOptional(),
        attributes: z.record(z.string(), z.any()).exactOptional(),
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
    .input(z.object({ brand_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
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
      z.object({
        include_children: z.stringbool().default(false).exactOptional(),
        include_inherited_roles: z.stringbool().default(false).exactOptional(),
        include_parents: z.stringbool().default(false).exactOptional(),
        include_users: z.stringbool().default(true).exactOptional(),
        is_superuser: z.stringbool().exactOptional(),
        members_by_pk: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        members_by_username: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        group_uuid: z.uuid(),
        include_children: z.stringbool().default(false).exactOptional(),
        include_inherited_roles: z.stringbool().default(false).exactOptional(),
        include_parents: z.stringbool().default(false).exactOptional(),
        include_users: z.stringbool().default(true).exactOptional(),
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
      z.object({
        group_uuid: z.uuid(),
        name: z.string().min(1),
        is_superuser: z
          .boolean()
          .meta({ description: 'Users added to this group will be superusers.' })
          .exactOptional(),
        parents: z.array(z.uuid()).exactOptional(),
        users: z.array(z.int()).exactOptional(),
        attributes: z.record(z.string(), z.any()).exactOptional(),
        roles: z.array(z.uuid()).exactOptional(),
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
    .input(z.object({ group_uuid: z.uuid() })),
  patchCoreGroupsGroupUuid: oc
    .route({
      method: 'PATCH',
      path: '/core/groups/{group_uuid}/',
      tags: ['core'],
      description: 'Group Viewset',
    })
    .input(
      z.object({
        group_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        is_superuser: z
          .boolean()
          .meta({ description: 'Users added to this group will be superusers.' })
          .exactOptional(),
        parents: z.array(z.uuid()).exactOptional(),
        users: z.array(z.int()).exactOptional(),
        attributes: z.record(z.string(), z.any()).exactOptional(),
        roles: z.array(z.uuid()).exactOptional(),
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
    .input(z.object({ group_uuid: z.uuid(), pk: z.int() })),
  postCoreGroupsGroupUuidRemoveUser: oc
    .route({
      method: 'POST',
      path: '/core/groups/{group_uuid}/remove_user/',
      tags: ['core'],
      description: 'Remove user from group',
      successStatus: 204,
      successDescription: 'User removed',
    })
    .input(z.object({ group_uuid: z.uuid(), pk: z.int() })),
  getCoreGroupsGroupUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/core/groups/{group_uuid}/used_by/',
      tags: ['core'],
      description: 'Get a list of all objects that use this object',
    })
    .input(z.object({ group_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getCoreObjectAttributes: oc
    .route({ method: 'GET', path: '/core/object_attributes/', tags: ['core'] })
    .input(
      z.object({
        enabled: z.stringbool().exactOptional(),
        object_type__app_label: z.string().exactOptional(),
        object_type__model: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedObjectAttributeListSchema),
  postCoreObjectAttributes: oc
    .route({ method: 'POST', path: '/core/object_attributes/', tags: ['core'], successStatus: 201 })
    .input(ObjectAttributeRequestSchema)
    .output(ObjectAttributeSchema),
  getCoreObjectAttributesAttributeId: oc
    .route({ method: 'GET', path: '/core/object_attributes/{attribute_id}/', tags: ['core'] })
    .input(z.object({ attribute_id: z.uuid() }))
    .output(ObjectAttributeSchema),
  putCoreObjectAttributesAttributeId: oc
    .route({ method: 'PUT', path: '/core/object_attributes/{attribute_id}/', tags: ['core'] })
    .input(
      z.object({
        attribute_id: z.uuid(),
        object_type: z.string().min(1),
        enabled: z.boolean().default(true).exactOptional(),
        key: z.string().min(1),
        label: z.string().min(1),
        regex: z.string().exactOptional(),
        type: ObjectAttributeTypeEnumSchema,
        group: z.string().exactOptional(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        is_unique: z.boolean().exactOptional(),
        is_required: z.boolean().exactOptional(),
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
    .input(z.object({ attribute_id: z.uuid() })),
  patchCoreObjectAttributesAttributeId: oc
    .route({ method: 'PATCH', path: '/core/object_attributes/{attribute_id}/', tags: ['core'] })
    .input(
      z.object({
        attribute_id: z.uuid(),
        object_type: z.string().min(1).exactOptional(),
        enabled: z.boolean().default(true).exactOptional(),
        key: z.string().min(1).exactOptional(),
        label: z.string().min(1).exactOptional(),
        regex: z.string().exactOptional(),
        type: ObjectAttributeTypeEnumSchema.exactOptional(),
        group: z.string().exactOptional(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        is_unique: z.boolean().exactOptional(),
        is_required: z.boolean().exactOptional(),
      }),
    )
    .output(ObjectAttributeSchema),
  getCoreTokens: oc
    .route({ method: 'GET', path: '/core/tokens/', tags: ['core'], description: 'Token Viewset' })
    .input(
      z.object({
        description: z.string().exactOptional(),
        expires: z.iso.datetime({ offset: true }).exactOptional(),
        expiring: z.stringbool().exactOptional(),
        identifier: z.string().exactOptional(),
        intent: IntentEnumSchema.exactOptional(),
        managed: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        user__username: z.string().exactOptional(),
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
    .input(z.object({ identifier: z.string() }))
    .output(TokenSchema),
  putCoreTokensIdentifier: oc
    .route({
      method: 'PUT',
      path: '/core/tokens/{identifier}/',
      tags: ['core'],
      description: 'Token Viewset',
    })
    .input(
      z.object({
        identifier: z.string(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        intent: IntentEnumSchema.exactOptional(),
        user: z.int().exactOptional(),
        description: z.string().exactOptional(),
        expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        expiring: z.boolean().exactOptional(),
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
    .input(z.object({ identifier: z.string() })),
  patchCoreTokensIdentifier: oc
    .route({
      method: 'PATCH',
      path: '/core/tokens/{identifier}/',
      tags: ['core'],
      description: 'Token Viewset',
    })
    .input(
      z.object({
        identifier: z.string(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        intent: IntentEnumSchema.exactOptional(),
        user: z.int().exactOptional(),
        description: z.string().exactOptional(),
        expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        expiring: z.boolean().exactOptional(),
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
    .input(z.object({ identifier: z.string(), key: z.string().min(1) })),
  getCoreTokensIdentifierUsedBy: oc
    .route({
      method: 'GET',
      path: '/core/tokens/{identifier}/used_by/',
      tags: ['core'],
      description: 'Get a list of all objects that use this object',
    })
    .input(z.object({ identifier: z.string() }))
    .output(z.array(UsedBySchema)),
  getCoreTokensIdentifierViewKey: oc
    .route({
      method: 'GET',
      path: '/core/tokens/{identifier}/view_key/',
      tags: ['core'],
      description: 'Return token key and log access',
    })
    .input(z.object({ identifier: z.string() }))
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
      z.object({
        application: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getCoreUsers: oc
    .route({ method: 'GET', path: '/core/users/', tags: ['core'], description: 'User Viewset' })
    .input(
      z.object({
        date_joined: z.iso.datetime({ offset: true }).exactOptional(),
        date_joined__gt: z.iso.datetime({ offset: true }).exactOptional(),
        date_joined__lt: z.iso.datetime({ offset: true }).exactOptional(),
        email: z.string().exactOptional(),
        groups_by_name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        groups_by_pk: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        include_groups: z.stringbool().default(true).exactOptional(),
        include_roles: z.stringbool().default(true).exactOptional(),
        is_active: z.stringbool().exactOptional(),
        is_superuser: z.stringbool().exactOptional(),
        last_login: z.iso.datetime({ offset: true }).exactOptional(),
        last_login__gt: z.iso.datetime({ offset: true }).exactOptional(),
        last_login__isnull: z.stringbool().exactOptional(),
        last_login__lt: z.iso.datetime({ offset: true }).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
        last_updated__gt: z.iso.datetime({ offset: true }).exactOptional(),
        last_updated__lt: z.iso.datetime({ offset: true }).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        path_startswith: z.string().exactOptional(),
        roles_by_name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        roles_by_pk: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(UserTypeEnumSchema),
          )
          .exactOptional(),
        username: z.string().exactOptional(),
        uuid: z.uuid().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        username: z.string().min(1).max(150),
        name: z.string().meta({ description: "User's display name." }),
        is_active: z
          .boolean()
          .meta({
            description:
              'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
          })
          .exactOptional(),
        last_login: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        groups: z.array(z.uuid()).exactOptional(),
        roles: z.array(z.uuid()).exactOptional(),
        email: z.email().max(254).exactOptional(),
        attributes: z.record(z.string(), z.any()).exactOptional(),
        path: z.string().min(1).exactOptional(),
        type: UserTypeEnumSchema.exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        username: z.string().min(1).max(150).exactOptional(),
        name: z.string().meta({ description: "User's display name." }).exactOptional(),
        is_active: z
          .boolean()
          .meta({
            description:
              'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
          })
          .exactOptional(),
        last_login: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        groups: z.array(z.uuid()).exactOptional(),
        roles: z.array(z.uuid()).exactOptional(),
        email: z.email().max(254).exactOptional(),
        attributes: z.record(z.string(), z.any()).exactOptional(),
        path: z.string().min(1).exactOptional(),
        type: UserTypeEnumSchema.exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        reason: z.string().min(1),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        token_duration: z.string().min(1).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        token_duration: z.string().min(1).exactOptional(),
        email_stage: z.uuid(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        password: z.string().min(1),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        password: z.string().min(1),
        override: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Import a valid password hash even when its parameters do not match authentik's current password hashing settings.",
          })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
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
      z.object({
        date_joined: z.iso.datetime({ offset: true }).exactOptional(),
        date_joined__gt: z.iso.datetime({ offset: true }).exactOptional(),
        date_joined__lt: z.iso.datetime({ offset: true }).exactOptional(),
        email: z.string().exactOptional(),
        groups_by_name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        groups_by_pk: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        is_active: z.stringbool().exactOptional(),
        is_superuser: z.stringbool().exactOptional(),
        last_login: z.iso.datetime({ offset: true }).exactOptional(),
        last_login__gt: z.iso.datetime({ offset: true }).exactOptional(),
        last_login__isnull: z.stringbool().exactOptional(),
        last_login__lt: z.iso.datetime({ offset: true }).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
        last_updated__gt: z.iso.datetime({ offset: true }).exactOptional(),
        last_updated__lt: z.iso.datetime({ offset: true }).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        path: z.string().exactOptional(),
        path_startswith: z.string().exactOptional(),
        roles_by_name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        roles_by_pk: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(UserTypeEnumSchema),
          )
          .exactOptional(),
        username: z.string().exactOptional(),
        uuid: z.uuid().exactOptional(),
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
    .input(z.object({ search: z.string().exactOptional() }))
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
      z.object({
        next: z.string().exactOptional(),
        action: UserSwitchActionEnumSchema.default('switch').exactOptional(),
        user_pk: z.int().exactOptional(),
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
      z.object({
        has_key: z.stringbool().exactOptional(),
        key_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(KeyTypeEnumSchema),
          )
          .meta({
            description:
              "Filter by key algorithm type (RSA, EC, DSA, etc). Can be specified multiple times (e.g. '?key_type=rsa&key_type=ec')",
          })
          .exactOptional(),
        managed: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ kp_uuid: z.uuid() }))
    .output(CertificateKeyPairSchema),
  putCryptoCertificatekeypairsKpUuid: oc
    .route({
      method: 'PUT',
      path: '/crypto/certificatekeypairs/{kp_uuid}/',
      tags: ['crypto'],
      description: 'CertificateKeyPair Viewset',
    })
    .input(
      z.object({
        kp_uuid: z.uuid(),
        name: z.string().min(1),
        certificate_data: z
          .string()
          .min(1)
          .meta({ description: 'PEM-encoded Certificate data', writeOnly: true }),
        key_data: z
          .string()
          .meta({
            description:
              'Optional Private Key. If this is set, you can use this keypair for encryption.',
            writeOnly: true,
          })
          .exactOptional(),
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
    .input(z.object({ kp_uuid: z.uuid() })),
  patchCryptoCertificatekeypairsKpUuid: oc
    .route({
      method: 'PATCH',
      path: '/crypto/certificatekeypairs/{kp_uuid}/',
      tags: ['crypto'],
      description: 'CertificateKeyPair Viewset',
    })
    .input(
      z.object({
        kp_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        certificate_data: z
          .string()
          .min(1)
          .meta({ description: 'PEM-encoded Certificate data', writeOnly: true })
          .exactOptional(),
        key_data: z
          .string()
          .meta({
            description:
              'Optional Private Key. If this is set, you can use this keypair for encryption.',
            writeOnly: true,
          })
          .exactOptional(),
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
    .input(z.object({ kp_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getCryptoCertificatekeypairsKpUuidViewCertificate: oc
    .route({
      method: 'GET',
      path: '/crypto/certificatekeypairs/{kp_uuid}/view_certificate/',
      tags: ['crypto'],
      description: 'Return certificate-key pairs certificate and log access',
    })
    .input(z.object({ kp_uuid: z.uuid(), download: z.stringbool().exactOptional() }))
    .output(CertificateDataSchema),
  getCryptoCertificatekeypairsKpUuidViewPrivateKey: oc
    .route({
      method: 'GET',
      path: '/crypto/certificatekeypairs/{kp_uuid}/view_private_key/',
      tags: ['crypto'],
      description: 'Return certificate-key pairs private key and log access',
    })
    .input(z.object({ kp_uuid: z.uuid(), download: z.stringbool().exactOptional() }))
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
      z.object({
        enabled: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ connector_uuid: z.uuid() }))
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
      z.object({
        connector_uuid: z.uuid(),
        name: z.string().min(1),
        enabled: z.boolean().exactOptional(),
        snapshot_expiry: z.string().min(1).exactOptional(),
        auth_session_duration: z.string().min(1).exactOptional(),
        auth_terminate_session_on_expiry: z.boolean().exactOptional(),
        refresh_interval: z.string().min(1).exactOptional(),
        authorization_flow: z.uuid().nullable().exactOptional(),
        nss_uid_offset: z.int().min(0).max(2147483647).exactOptional(),
        nss_gid_offset: z.int().min(0).max(2147483647).exactOptional(),
        challenge_key: z.uuid().nullable().exactOptional(),
        challenge_idle_timeout: z.string().min(1).exactOptional(),
        challenge_trigger_check_in: z.boolean().exactOptional(),
        jwt_federation_providers: z.array(z.int()).exactOptional(),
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
    .input(z.object({ connector_uuid: z.uuid() })),
  patchEndpointsAgentsConnectorsConnectorUuid: oc
    .route({
      method: 'PATCH',
      path: '/endpoints/agents/connectors/{connector_uuid}/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      z.object({
        connector_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        enabled: z.boolean().exactOptional(),
        snapshot_expiry: z.string().min(1).exactOptional(),
        auth_session_duration: z.string().min(1).exactOptional(),
        auth_terminate_session_on_expiry: z.boolean().exactOptional(),
        refresh_interval: z.string().min(1).exactOptional(),
        authorization_flow: z.uuid().nullable().exactOptional(),
        nss_uid_offset: z.int().min(0).max(2147483647).exactOptional(),
        nss_gid_offset: z.int().min(0).max(2147483647).exactOptional(),
        challenge_key: z.uuid().nullable().exactOptional(),
        challenge_idle_timeout: z.string().min(1).exactOptional(),
        challenge_trigger_check_in: z.boolean().exactOptional(),
        jwt_federation_providers: z.array(z.int()).exactOptional(),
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
      z.object({
        connector_uuid: z.uuid(),
        platform: DeviceFactsOSFamilySchema,
        enrollment_token: z.uuid(),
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
    .input(z.object({ connector_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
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
    .input(z.object({ device: z.string() }))
    .output(AgentTokenResponseSchema),
  postEndpointsAgentsConnectorsAuthIa: oc
    .route({
      method: 'POST',
      path: '/endpoints/agents/connectors/auth_ia/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(z.object({ login_hint: z.string().exactOptional() }))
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
      z.object({
        connector: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        token_uuid: z.uuid().exactOptional(),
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
    .input(z.object({ token_uuid: z.uuid() }))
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
      z.object({
        token_uuid: z.uuid(),
        device_group: z.uuid().nullable().exactOptional(),
        connector: z.uuid(),
        name: z.string().min(1),
        expiring: z.boolean().exactOptional(),
        expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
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
    .input(z.object({ token_uuid: z.uuid() })),
  patchEndpointsAgentsEnrollmentTokensTokenUuid: oc
    .route({
      method: 'PATCH',
      path: '/endpoints/agents/enrollment_tokens/{token_uuid}/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      z.object({
        token_uuid: z.uuid(),
        device_group: z.uuid().nullable().exactOptional(),
        connector: z.uuid().exactOptional(),
        name: z.string().min(1).exactOptional(),
        expiring: z.boolean().exactOptional(),
        expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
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
    .input(z.object({ token_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getEndpointsAgentsEnrollmentTokensTokenUuidViewKey: oc
    .route({
      method: 'GET',
      path: '/endpoints/agents/enrollment_tokens/{token_uuid}/view_key/',
      tags: ['endpoints'],
      description: 'Return token key and log access',
    })
    .input(z.object({ token_uuid: z.uuid() }))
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
      z.object({
        apple_enclave_key_id: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ uuid: z.uuid() }))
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
      z.object({
        uuid: z.uuid(),
        user: z.int().meta({ description: 'The user that this device belongs to.' }),
        apple_secure_enclave_key: z.string().min(1),
        apple_enclave_key_id: z.string().min(1),
        device_type: z.string().min(1),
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
    .input(z.object({ uuid: z.uuid() })),
  patchEndpointsAgentsPssoIseUuid: oc
    .route({
      method: 'PATCH',
      path: '/endpoints/agents/psso/ise/{uuid}/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      z.object({
        uuid: z.uuid(),
        user: z
          .int()
          .meta({ description: 'The user that this device belongs to.' })
          .exactOptional(),
        apple_secure_enclave_key: z.string().min(1).exactOptional(),
        apple_enclave_key_id: z.string().min(1).exactOptional(),
        device_type: z.string().min(1).exactOptional(),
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
    .input(z.object({ uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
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
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ connector_uuid: z.uuid() }))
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
    .input(z.object({ connector_uuid: z.uuid() })),
  getEndpointsConnectorsConnectorUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/endpoints/connectors/{connector_uuid}/used_by/',
      tags: ['endpoints'],
      description: 'Get a list of all objects that use this object',
    })
    .input(z.object({ connector_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getEndpointsConnectorsTypes: oc
    .route({
      method: 'GET',
      path: '/endpoints/connectors/types/',
      tags: ['endpoints'],
      description: 'Get all creatable types',
    })
    .output(z.array(TypeCreateSchema)),
  getEndpointsDeviceAccessGroups: oc
    .route({
      method: 'GET',
      path: '/endpoints/device_access_groups/',
      tags: ['endpoints'],
      description: 'DeviceAccessGroup Viewset',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ pbm_uuid: z.uuid() }))
    .output(DeviceAccessGroupSchema),
  putEndpointsDeviceAccessGroupsPbmUuid: oc
    .route({
      method: 'PUT',
      path: '/endpoints/device_access_groups/{pbm_uuid}/',
      tags: ['endpoints'],
      description: 'DeviceAccessGroup Viewset',
    })
    .input(
      z.object({
        pbm_uuid: z.uuid(),
        name: z.string().min(1),
        attributes: z.record(z.string(), z.any()).exactOptional(),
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
    .input(z.object({ pbm_uuid: z.uuid() })),
  patchEndpointsDeviceAccessGroupsPbmUuid: oc
    .route({
      method: 'PATCH',
      path: '/endpoints/device_access_groups/{pbm_uuid}/',
      tags: ['endpoints'],
      description: 'DeviceAccessGroup Viewset',
    })
    .input(
      z.object({
        pbm_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        attributes: z.record(z.string(), z.any()).exactOptional(),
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
    .input(z.object({ pbm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getEndpointsDeviceBindings: oc
    .route({
      method: 'GET',
      path: '/endpoints/device_bindings/',
      tags: ['endpoints'],
      description: 'PolicyBinding Viewset',
    })
    .input(
      z.object({
        enabled: z.stringbool().exactOptional(),
        order: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        policy: z.uuid().exactOptional(),
        policy__isnull: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
        target: z.uuid().exactOptional(),
        target_in: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ policy_binding_uuid: z.uuid() }))
    .output(DeviceUserBindingSchema),
  putEndpointsDeviceBindingsPolicyBindingUuid: oc
    .route({
      method: 'PUT',
      path: '/endpoints/device_bindings/{policy_binding_uuid}/',
      tags: ['endpoints'],
      description: 'PolicyBinding Viewset',
    })
    .input(
      z.object({
        policy_binding_uuid: z.uuid(),
        policy: z.uuid().nullable().exactOptional(),
        group: z.uuid().nullable().exactOptional(),
        user: z.int().nullable().exactOptional(),
        target: z.uuid(),
        negate: z
          .boolean()
          .meta({ description: 'Negates the outcome of the policy. Messages are unaffected.' })
          .exactOptional(),
        enabled: z.boolean().exactOptional(),
        dry_run: z
          .boolean()
          .meta({ description: 'Execute the policy but ignore its result.' })
          .exactOptional(),
        order: z.int().min(-2147483648).max(2147483647),
        timeout: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ description: 'Timeout after which Policy execution is terminated.' })
          .exactOptional(),
        failure_result: z
          .boolean()
          .meta({ description: 'Result if the Policy execution fails.' })
          .exactOptional(),
        is_primary: z.boolean().exactOptional(),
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
    .input(z.object({ policy_binding_uuid: z.uuid() })),
  patchEndpointsDeviceBindingsPolicyBindingUuid: oc
    .route({
      method: 'PATCH',
      path: '/endpoints/device_bindings/{policy_binding_uuid}/',
      tags: ['endpoints'],
      description: 'PolicyBinding Viewset',
    })
    .input(
      z.object({
        policy_binding_uuid: z.uuid(),
        policy: z.uuid().nullable().exactOptional(),
        group: z.uuid().nullable().exactOptional(),
        user: z.int().nullable().exactOptional(),
        target: z.uuid().exactOptional(),
        negate: z
          .boolean()
          .meta({ description: 'Negates the outcome of the policy. Messages are unaffected.' })
          .exactOptional(),
        enabled: z.boolean().exactOptional(),
        dry_run: z
          .boolean()
          .meta({ description: 'Execute the policy but ignore its result.' })
          .exactOptional(),
        order: z.int().min(-2147483648).max(2147483647).exactOptional(),
        timeout: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ description: 'Timeout after which Policy execution is terminated.' })
          .exactOptional(),
        failure_result: z
          .boolean()
          .meta({ description: 'Result if the Policy execution fails.' })
          .exactOptional(),
        is_primary: z.boolean().exactOptional(),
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
    .input(z.object({ policy_binding_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getEndpointsDevices: oc
    .route({
      method: 'GET',
      path: '/endpoints/devices/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      z.object({
        identifier: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ device_uuid: z.uuid() }))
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
      z.object({
        device_uuid: z.uuid(),
        name: z.string().min(1),
        access_group: z.uuid().nullable().exactOptional(),
        access_group_obj: DeviceAccessGroupRequestSchema.exactOptional(),
        expiring: z.boolean().exactOptional(),
        expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        attributes: z.record(z.string(), z.any()).exactOptional(),
        rac: RACConnectionOverrideRequestSchema.nullable(),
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
    .input(z.object({ device_uuid: z.uuid() })),
  patchEndpointsDevicesDeviceUuid: oc
    .route({
      method: 'PATCH',
      path: '/endpoints/devices/{device_uuid}/',
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      z.object({
        device_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        access_group: z.uuid().nullable().exactOptional(),
        access_group_obj: DeviceAccessGroupRequestSchema.exactOptional(),
        expiring: z.boolean().exactOptional(),
        expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        attributes: z.record(z.string(), z.any()).exactOptional(),
        rac: RACConnectionOverrideRequestSchema.nullable().exactOptional(),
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
    .input(z.object({ device_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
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
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ connector_uuid: z.uuid() }))
    .output(FleetConnectorSchema),
  putEndpointsFleetConnectorsConnectorUuid: oc
    .route({
      method: 'PUT',
      path: '/endpoints/fleet/connectors/{connector_uuid}/',
      tags: ['endpoints'],
      description: 'FleetConnector Viewset',
    })
    .input(
      z.object({
        connector_uuid: z.uuid(),
        name: z.string().min(1),
        enabled: z.boolean().exactOptional(),
        url: z.url().min(1).max(200),
        token: z.string().min(1).meta({ writeOnly: true }),
        headers_mapping: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
          })
          .exactOptional(),
        map_users: z.boolean().exactOptional(),
        map_teams_access_group: z.boolean().exactOptional(),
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
    .input(z.object({ connector_uuid: z.uuid() })),
  patchEndpointsFleetConnectorsConnectorUuid: oc
    .route({
      method: 'PATCH',
      path: '/endpoints/fleet/connectors/{connector_uuid}/',
      tags: ['endpoints'],
      description: 'FleetConnector Viewset',
    })
    .input(
      z.object({
        connector_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        enabled: z.boolean().exactOptional(),
        url: z.url().min(1).max(200).exactOptional(),
        token: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
        headers_mapping: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
          })
          .exactOptional(),
        map_users: z.boolean().exactOptional(),
        map_teams_access_group: z.boolean().exactOptional(),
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
    .input(z.object({ connector_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getEndpointsGoogleChromeConnectors: oc
    .route({
      method: 'GET',
      path: '/endpoints/google_chrome/connectors/',
      tags: ['endpoints'],
      description: 'GoogleChromeConnector Viewset',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ connector_uuid: z.uuid() }))
    .output(GoogleChromeConnectorSchema),
  putEndpointsGoogleChromeConnectorsConnectorUuid: oc
    .route({
      method: 'PUT',
      path: '/endpoints/google_chrome/connectors/{connector_uuid}/',
      tags: ['endpoints'],
      description: 'GoogleChromeConnector Viewset',
    })
    .input(
      z.object({
        connector_uuid: z.uuid(),
        name: z.string().min(1),
        enabled: z.boolean().exactOptional(),
        credentials: z.record(z.string(), z.any()),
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
    .input(z.object({ connector_uuid: z.uuid() })),
  patchEndpointsGoogleChromeConnectorsConnectorUuid: oc
    .route({
      method: 'PATCH',
      path: '/endpoints/google_chrome/connectors/{connector_uuid}/',
      tags: ['endpoints'],
      description: 'GoogleChromeConnector Viewset',
    })
    .input(
      z.object({
        connector_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        enabled: z.boolean().exactOptional(),
        credentials: z.record(z.string(), z.any()).exactOptional(),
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
    .input(z.object({ connector_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getEndpointsMicrosoftIntuneConnectors: oc
    .route({
      method: 'GET',
      path: '/endpoints/microsoft_intune/connectors/',
      tags: ['endpoints'],
      description: 'MicrosoftIntuneConnector Viewset',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ connector_uuid: z.uuid() }))
    .output(MicrosoftIntuneConnectorSchema),
  putEndpointsMicrosoftIntuneConnectorsConnectorUuid: oc
    .route({
      method: 'PUT',
      path: '/endpoints/microsoft_intune/connectors/{connector_uuid}/',
      tags: ['endpoints'],
      description: 'MicrosoftIntuneConnector Viewset',
    })
    .input(
      z.object({
        connector_uuid: z.uuid(),
        name: z.string().min(1),
        enabled: z.boolean().exactOptional(),
        client_id: z.string().min(1),
        client_secret: z.string().min(1).meta({ writeOnly: true }),
        tenant_id: z.string().min(1),
        certificate_authorities: z
          .array(z.uuid())
          .meta({
            description:
              'Certificate authorities which issue device certificates via Intune (Cloud PKI, SCEP or PKCS profiles), used by the endpoint stage to validate certificates. This option has a higher priority than the `client_certificate` option on `Brand`.',
          })
          .exactOptional(),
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
    .input(z.object({ connector_uuid: z.uuid() })),
  patchEndpointsMicrosoftIntuneConnectorsConnectorUuid: oc
    .route({
      method: 'PATCH',
      path: '/endpoints/microsoft_intune/connectors/{connector_uuid}/',
      tags: ['endpoints'],
      description: 'MicrosoftIntuneConnector Viewset',
    })
    .input(
      z.object({
        connector_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        enabled: z.boolean().exactOptional(),
        client_id: z.string().min(1).exactOptional(),
        client_secret: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
        tenant_id: z.string().min(1).exactOptional(),
        certificate_authorities: z
          .array(z.uuid())
          .meta({
            description:
              'Certificate authorities which issue device certificates via Intune (Cloud PKI, SCEP or PKCS profiles), used by the endpoint stage to validate certificates. This option has a higher priority than the `client_certificate` option on `Brand`.',
          })
          .exactOptional(),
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
    .input(z.object({ connector_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getEnterpriseLicense: oc
    .route({
      method: 'GET',
      path: '/enterprise/license/',
      tags: ['enterprise'],
      description: 'License Viewset',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ license_uuid: z.uuid() }))
    .output(LicenseSchema),
  putEnterpriseLicenseLicenseUuid: oc
    .route({
      method: 'PUT',
      path: '/enterprise/license/{license_uuid}/',
      tags: ['enterprise'],
      description: 'License Viewset',
    })
    .input(z.object({ license_uuid: z.uuid(), key: z.string().min(1) }))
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
    .input(z.object({ license_uuid: z.uuid() })),
  patchEnterpriseLicenseLicenseUuid: oc
    .route({
      method: 'PATCH',
      path: '/enterprise/license/{license_uuid}/',
      tags: ['enterprise'],
      description: 'License Viewset',
    })
    .input(z.object({ license_uuid: z.uuid(), key: z.string().min(1).exactOptional() }))
    .output(LicenseSchema),
  getEnterpriseLicenseLicenseUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/enterprise/license/{license_uuid}/used_by/',
      tags: ['enterprise'],
      description: 'Get a list of all objects that use this object',
    })
    .input(z.object({ license_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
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
    .input(z.object({ cached: z.stringbool().default(true).exactOptional() }))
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
      z.object({
        count_steps: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().min(1)).max(20),
          )
          .exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        action: z.string().exactOptional(),
        actions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EventActionsSchema),
          )
          .exactOptional(),
        brand_name: z.string().exactOptional(),
        client_ip: z.string().exactOptional(),
        context_authorized_app: z.string().exactOptional(),
        context_device: z.string().exactOptional(),
        context_model_app: z.string().exactOptional(),
        context_model_name: z.string().exactOptional(),
        context_model_pk: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        username: z.string().exactOptional(),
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
    .input(z.object({ event_uuid: z.uuid() }))
    .output(EventSchema),
  putEventsEventsEventUuid: oc
    .route({
      method: 'PUT',
      path: '/events/events/{event_uuid}/',
      tags: ['events'],
      description: 'Event Read-Only Viewset',
    })
    .input(
      z.object({
        event_uuid: z.uuid(),
        user: z.record(z.string(), z.any()).exactOptional(),
        action: EventActionsSchema,
        app: z.string().min(1),
        context: z.record(z.string(), z.any()).exactOptional(),
        client_ip: z.string().min(1).nullable().exactOptional(),
        expires: z.iso.datetime({ offset: true }).exactOptional(),
        brand: z.record(z.string(), z.any()).exactOptional(),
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
    .input(z.object({ event_uuid: z.uuid() })),
  patchEventsEventsEventUuid: oc
    .route({
      method: 'PATCH',
      path: '/events/events/{event_uuid}/',
      tags: ['events'],
      description: 'Event Read-Only Viewset',
    })
    .input(
      z.object({
        event_uuid: z.uuid(),
        user: z.record(z.string(), z.any()).exactOptional(),
        action: EventActionsSchema.exactOptional(),
        app: z.string().min(1).exactOptional(),
        context: z.record(z.string(), z.any()).exactOptional(),
        client_ip: z.string().min(1).nullable().exactOptional(),
        expires: z.iso.datetime({ offset: true }).exactOptional(),
        brand: z.record(z.string(), z.any()).exactOptional(),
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
    .output(z.array(TypeCreateSchema)),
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
      z.object({
        action: z.string().exactOptional(),
        actions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EventActionsSchema),
          )
          .exactOptional(),
        brand_name: z.string().exactOptional(),
        client_ip: z.string().exactOptional(),
        context_authorized_app: z.string().exactOptional(),
        context_device: z.string().exactOptional(),
        context_model_app: z.string().exactOptional(),
        context_model_name: z.string().exactOptional(),
        context_model_pk: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        search: z.string().exactOptional(),
        username: z.string().exactOptional(),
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
      z.object({
        action: z.string().exactOptional(),
        actions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EventActionsSchema),
          )
          .exactOptional(),
        brand_name: z.string().exactOptional(),
        client_ip: z.string().exactOptional(),
        context_authorized_app: z.string().exactOptional(),
        context_device: z.string().exactOptional(),
        context_model_app: z.string().exactOptional(),
        context_model_name: z.string().exactOptional(),
        context_model_pk: z.string().exactOptional(),
        count_steps: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().min(1)),
        ),
        ordering: z.string().exactOptional(),
        search: z.string().exactOptional(),
        username: z.string().exactOptional(),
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
      z.object({
        action: z.string().exactOptional(),
        actions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EventActionsSchema),
          )
          .exactOptional(),
        brand_name: z.string().exactOptional(),
        client_ip: z.string().exactOptional(),
        context_authorized_app: z.string().exactOptional(),
        context_device: z.string().exactOptional(),
        context_model_app: z.string().exactOptional(),
        context_model_name: z.string().exactOptional(),
        context_model_pk: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        search: z.string().exactOptional(),
        top_n: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(15)
          .exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .output(z.array(EventTopPerUserSchema)),
  getEventsEventsVolume: oc
    .route({
      method: 'GET',
      path: '/events/events/volume/',
      tags: ['events'],
      description: 'Get event volume for specified filters and timeframe',
    })
    .input(
      z.object({
        action: z.string().exactOptional(),
        actions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EventActionsSchema),
          )
          .exactOptional(),
        brand_name: z.string().exactOptional(),
        client_ip: z.string().exactOptional(),
        context_authorized_app: z.string().exactOptional(),
        context_device: z.string().exactOptional(),
        context_model_app: z.string().exactOptional(),
        context_model_name: z.string().exactOptional(),
        context_model_pk: z.string().exactOptional(),
        history_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(7)
          .exactOptional(),
        ordering: z.string().exactOptional(),
        search: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .output(z.array(EventVolumeSchema)),
  getEventsNotifications: oc
    .route({
      method: 'GET',
      path: '/events/notifications/',
      tags: ['events'],
      description: 'Notification Viewset',
    })
    .input(
      z.object({
        body: z.string().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        event: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        seen: z.stringbool().exactOptional(),
        severity: SeverityEnumSchema.exactOptional(),
        user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ uuid: z.uuid() }))
    .output(NotificationSchema),
  putEventsNotificationsUuid: oc
    .route({
      method: 'PUT',
      path: '/events/notifications/{uuid}/',
      tags: ['events'],
      description: 'Notification Viewset',
    })
    .input(
      z.object({
        uuid: z.uuid(),
        hyperlink: z.string().max(4096).nullable().exactOptional(),
        hyperlink_label: z.string().nullable().exactOptional(),
        event: EventRequestSchema.exactOptional(),
        seen: z.boolean().exactOptional(),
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
    .input(z.object({ uuid: z.uuid() })),
  patchEventsNotificationsUuid: oc
    .route({
      method: 'PATCH',
      path: '/events/notifications/{uuid}/',
      tags: ['events'],
      description: 'Notification Viewset',
    })
    .input(
      z.object({
        uuid: z.uuid(),
        hyperlink: z.string().max(4096).nullable().exactOptional(),
        hyperlink_label: z.string().nullable().exactOptional(),
        event: EventRequestSchema.exactOptional(),
        seen: z.boolean().exactOptional(),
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
    .input(z.object({ uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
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
      z.object({
        destination_group__name: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        severity: SeverityEnumSchema.meta({
          description: 'Controls which severity level the created notifications will have.\n\n',
        }).exactOptional(),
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
    .input(z.object({ pbm_uuid: z.uuid() }))
    .output(NotificationRuleSchema),
  putEventsRulesPbmUuid: oc
    .route({
      method: 'PUT',
      path: '/events/rules/{pbm_uuid}/',
      tags: ['events'],
      description: 'NotificationRule Viewset',
    })
    .input(
      z.object({
        pbm_uuid: z.uuid(),
        name: z.string().min(1),
        transports: z
          .array(z.uuid())
          .meta({
            description:
              'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
          })
          .exactOptional(),
        severity: SeverityEnumSchema.meta({
          description: 'Controls which severity level the created notifications will have.',
        }).exactOptional(),
        destination_group: z
          .uuid()
          .nullable()
          .meta({
            description:
              "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
          })
          .exactOptional(),
        destination_event_user: z
          .boolean()
          .meta({
            description:
              'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
          })
          .exactOptional(),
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
    .input(z.object({ pbm_uuid: z.uuid() })),
  patchEventsRulesPbmUuid: oc
    .route({
      method: 'PATCH',
      path: '/events/rules/{pbm_uuid}/',
      tags: ['events'],
      description: 'NotificationRule Viewset',
    })
    .input(
      z.object({
        pbm_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        transports: z
          .array(z.uuid())
          .meta({
            description:
              'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
          })
          .exactOptional(),
        severity: SeverityEnumSchema.meta({
          description: 'Controls which severity level the created notifications will have.',
        }).exactOptional(),
        destination_group: z
          .uuid()
          .nullable()
          .meta({
            description:
              "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
          })
          .exactOptional(),
        destination_event_user: z
          .boolean()
          .meta({
            description:
              'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
          })
          .exactOptional(),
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
    .input(z.object({ pbm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getEventsTransports: oc
    .route({
      method: 'GET',
      path: '/events/transports/',
      tags: ['events'],
      description: 'NotificationTransport Viewset',
    })
    .input(
      z.object({
        mode: TransportModeEnumSchema.exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        send_once: z.stringbool().exactOptional(),
        webhook_url: z.string().exactOptional(),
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
    .input(z.object({ uuid: z.uuid() }))
    .output(NotificationTransportSchema),
  putEventsTransportsUuid: oc
    .route({
      method: 'PUT',
      path: '/events/transports/{uuid}/',
      tags: ['events'],
      description: 'NotificationTransport Viewset',
    })
    .input(
      z.object({
        uuid: z.uuid(),
        name: z.string().min(1),
        mode: TransportModeEnumSchema.exactOptional(),
        webhook_url: z.url().exactOptional(),
        webhook_ca: z
          .uuid()
          .nullable()
          .meta({
            description:
              'When set, the selected certificate is used to validate the certificate of the webhook server.',
          })
          .exactOptional(),
        webhook_mapping_body: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Customize the body of the request. Mapping should return data that is JSON-serializable.',
          })
          .exactOptional(),
        webhook_mapping_headers: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
          })
          .exactOptional(),
        email_subject_prefix: z.string().exactOptional(),
        email_template: z.string().min(1).exactOptional(),
        send_once: z
          .boolean()
          .meta({
            description:
              'Only send notification once, for example when sending a webhook into a chat channel.',
          })
          .exactOptional(),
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
    .input(z.object({ uuid: z.uuid() })),
  patchEventsTransportsUuid: oc
    .route({
      method: 'PATCH',
      path: '/events/transports/{uuid}/',
      tags: ['events'],
      description: 'NotificationTransport Viewset',
    })
    .input(
      z.object({
        uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        mode: TransportModeEnumSchema.exactOptional(),
        webhook_url: z.url().exactOptional(),
        webhook_ca: z
          .uuid()
          .nullable()
          .meta({
            description:
              'When set, the selected certificate is used to validate the certificate of the webhook server.',
          })
          .exactOptional(),
        webhook_mapping_body: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Customize the body of the request. Mapping should return data that is JSON-serializable.',
          })
          .exactOptional(),
        webhook_mapping_headers: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
          })
          .exactOptional(),
        email_subject_prefix: z.string().exactOptional(),
        email_template: z.string().min(1).exactOptional(),
        send_once: z
          .boolean()
          .meta({
            description:
              'Only send notification once, for example when sending a webhook into a chat channel.',
          })
          .exactOptional(),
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
    .input(z.object({ uuid: z.uuid() }))
    .output(NotificationTransportTestSchema),
  getEventsTransportsUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/events/transports/{uuid}/used_by/',
      tags: ['events'],
      description: 'Get a list of all objects that use this object',
    })
    .input(z.object({ uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getFlowsBindings: oc
    .route({
      method: 'GET',
      path: '/flows/bindings/',
      tags: ['flows'],
      description: 'FlowStageBinding Viewset',
    })
    .input(
      z.object({
        evaluate_on_plan: z.stringbool().exactOptional(),
        fsb_uuid: z.uuid().exactOptional(),
        invalid_response_action: InvalidResponseActionEnumSchema.meta({
          description:
            'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.\n\n',
        }).exactOptional(),
        order: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        policies: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        re_evaluate_policies: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
        stage: z.uuid().exactOptional(),
        target: z.uuid().exactOptional(),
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
    .input(z.object({ fsb_uuid: z.uuid() }))
    .output(FlowStageBindingSchema),
  putFlowsBindingsFsbUuid: oc
    .route({
      method: 'PUT',
      path: '/flows/bindings/{fsb_uuid}/',
      tags: ['flows'],
      description: 'FlowStageBinding Viewset',
    })
    .input(
      z.object({
        fsb_uuid: z.uuid(),
        target: z.uuid(),
        stage: z.uuid(),
        evaluate_on_plan: z
          .boolean()
          .meta({ description: 'Evaluate policies during the Flow planning process.' })
          .exactOptional(),
        re_evaluate_policies: z
          .boolean()
          .meta({ description: 'Evaluate policies when the Stage is presented to the user.' })
          .exactOptional(),
        order: z.int().min(-2147483648).max(2147483647),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        invalid_response_action: InvalidResponseActionEnumSchema.meta({
          description:
            'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.',
        }).exactOptional(),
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
    .input(z.object({ fsb_uuid: z.uuid() })),
  patchFlowsBindingsFsbUuid: oc
    .route({
      method: 'PATCH',
      path: '/flows/bindings/{fsb_uuid}/',
      tags: ['flows'],
      description: 'FlowStageBinding Viewset',
    })
    .input(
      z.object({
        fsb_uuid: z.uuid(),
        target: z.uuid().exactOptional(),
        stage: z.uuid().exactOptional(),
        evaluate_on_plan: z
          .boolean()
          .meta({ description: 'Evaluate policies during the Flow planning process.' })
          .exactOptional(),
        re_evaluate_policies: z
          .boolean()
          .meta({ description: 'Evaluate policies when the Stage is presented to the user.' })
          .exactOptional(),
        order: z.int().min(-2147483648).max(2147483647).exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        invalid_response_action: InvalidResponseActionEnumSchema.meta({
          description:
            'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.',
        }).exactOptional(),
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
    .input(z.object({ fsb_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getFlowsExecutorFlowSlug: oc
    .route({
      method: 'GET',
      path: '/flows/executor/{flow_slug}/',
      tags: ['flows'],
      description: 'Get the next pending challenge from the currently active flow.',
    })
    .input(z.object({ flow_slug: z.string(), query: z.string() }))
    .output(ChallengeTypesSchema),
  postFlowsExecutorFlowSlug: oc
    .route({
      method: 'POST',
      path: '/flows/executor/{flow_slug}/',
      tags: ['flows'],
      description: 'Solve the previously retrieved challenge and advanced to the next stage.',
    })
    .input(z.object({ flow_slug: z.string(), query: z.string() }))
    .output(ChallengeTypesSchema),
  getFlowsInspectorFlowSlug: oc
    .route({
      method: 'GET',
      path: '/flows/inspector/{flow_slug}/',
      tags: ['flows'],
      description: 'Get current flow state and record it',
    })
    .input(z.object({ flow_slug: z.string() }))
    .output(FlowInspectionSchema),
  getFlowsInstances: oc
    .route({
      method: 'GET',
      path: '/flows/instances/',
      tags: ['flows'],
      description: 'Flow Viewset',
    })
    .input(
      z.object({
        denied_action: DeniedActionEnumSchema.meta({
          description: 'Configure what should happen when a flow denies access to a user.\n\n',
        }).exactOptional(),
        designation: FlowDesignationEnumSchema.meta({
          description:
            'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.\n\n',
        }).exactOptional(),
        flow_uuid: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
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
    .input(z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) }))
    .output(FlowSchema),
  putFlowsInstancesSlug: oc
    .route({
      method: 'PUT',
      path: '/flows/instances/{slug}/',
      tags: ['flows'],
      description: 'Flow Viewset',
    })
    .input(
      z.object({
        slug: z.string().meta({ description: 'Visible in the URL.' }),
        name: z.string().min(1),
        title: z.string().min(1).meta({ description: 'Shown as the Title in Flow pages.' }),
        designation: FlowDesignationEnumSchema.meta({
          description:
            'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
        }),
        background: z
          .string()
          .meta({ description: 'Background shown during execution' })
          .exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        compatibility_mode: z
          .boolean()
          .meta({
            description:
              'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
          })
          .exactOptional(),
        layout: FlowLayoutEnumSchema.exactOptional(),
        denied_action: DeniedActionEnumSchema.meta({
          description: 'Configure what should happen when a flow denies access to a user.',
        }).exactOptional(),
        authentication: AuthenticationEnumSchema.meta({
          description: 'Required level of authentication and authorization to access a flow.',
        }).exactOptional(),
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
    .input(z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) })),
  patchFlowsInstancesSlug: oc
    .route({
      method: 'PATCH',
      path: '/flows/instances/{slug}/',
      tags: ['flows'],
      description: 'Flow Viewset',
    })
    .input(
      z.object({
        slug: z.string().meta({ description: 'Visible in the URL.' }),
        name: z.string().min(1).exactOptional(),
        title: z
          .string()
          .min(1)
          .meta({ description: 'Shown as the Title in Flow pages.' })
          .exactOptional(),
        designation: FlowDesignationEnumSchema.meta({
          description:
            'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
        }).exactOptional(),
        background: z
          .string()
          .meta({ description: 'Background shown during execution' })
          .exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        compatibility_mode: z
          .boolean()
          .meta({
            description:
              'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
          })
          .exactOptional(),
        layout: FlowLayoutEnumSchema.exactOptional(),
        denied_action: DeniedActionEnumSchema.meta({
          description: 'Configure what should happen when a flow denies access to a user.',
        }).exactOptional(),
        authentication: AuthenticationEnumSchema.meta({
          description: 'Required level of authentication and authorization to access a flow.',
        }).exactOptional(),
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
    .input(z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) }))
    .output(FlowDiagramSchema),
  getFlowsInstancesSlugExecute: oc
    .route({
      method: 'GET',
      path: '/flows/instances/{slug}/execute/',
      tags: ['flows'],
      description: 'Execute flow for current user',
    })
    .input(z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) }))
    .output(LinkSchema),
  getFlowsInstancesSlugExport: oc
    .route({
      method: 'GET',
      path: '/flows/instances/{slug}/export/',
      tags: ['flows'],
      description: 'Export flow to .yaml file',
    })
    .input(z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) }))
    .output(z.file()),
  getFlowsInstancesSlugUsedBy: oc
    .route({
      method: 'GET',
      path: '/flows/instances/{slug}/used_by/',
      tags: ['flows'],
      description: 'Get a list of all objects that use this object',
    })
    .input(z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) }))
    .output(z.array(UsedBySchema)),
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
      z.object({
        content_type: z.string().regex(/^[^\/]+$/),
        object_id: z.string().regex(/^[^\/]+$/),
        ordering: z.string().exactOptional(),
        search: z.string().exactOptional(),
        user_is_reviewer: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(LifecycleIterationSchema)),
  getLifecycleIterationsOpen: oc
    .route({
      method: 'GET',
      path: '/lifecycle/iterations/open/',
      tags: ['lifecycle'],
      description:
        'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
    })
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        user_is_reviewer: z.stringbool().exactOptional(),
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
      z.object({
        content_type__model: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedLifecycleRuleListSchema),
  postLifecycleRules: oc
    .route({ method: 'POST', path: '/lifecycle/rules/', tags: ['lifecycle'], successStatus: 201 })
    .input(LifecycleRuleRequestSchema)
    .output(LifecycleRuleSchema),
  getLifecycleRulesId: oc
    .route({ method: 'GET', path: '/lifecycle/rules/{id}/', tags: ['lifecycle'] })
    .input(z.object({ id: z.uuid() }))
    .output(LifecycleRuleSchema),
  putLifecycleRulesId: oc
    .route({ method: 'PUT', path: '/lifecycle/rules/{id}/', tags: ['lifecycle'] })
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().min(1),
        content_type: ContentTypeEnumSchema,
        object_id: z.string().min(1).nullable().exactOptional(),
        interval: z.string().min(1).exactOptional(),
        grace_period: z.string().min(1).exactOptional(),
        reviewer_groups: z.array(z.uuid()).exactOptional(),
        min_reviewers: z.int().min(0).max(32767).exactOptional(),
        min_reviewers_is_per_group: z.boolean().exactOptional(),
        reviewers: z.array(z.uuid()),
        notification_transports: z
          .array(z.uuid())
          .meta({
            description:
              'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
          })
          .exactOptional(),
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
    .input(z.object({ id: z.uuid() })),
  patchLifecycleRulesId: oc
    .route({ method: 'PATCH', path: '/lifecycle/rules/{id}/', tags: ['lifecycle'] })
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().min(1).exactOptional(),
        content_type: ContentTypeEnumSchema.exactOptional(),
        object_id: z.string().min(1).nullable().exactOptional(),
        interval: z.string().min(1).exactOptional(),
        grace_period: z.string().min(1).exactOptional(),
        reviewer_groups: z.array(z.uuid()).exactOptional(),
        min_reviewers: z.int().min(0).max(32767).exactOptional(),
        min_reviewers_is_per_group: z.boolean().exactOptional(),
        reviewers: z.array(z.uuid()).exactOptional(),
        notification_transports: z
          .array(z.uuid())
          .meta({
            description:
              'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
          })
          .exactOptional(),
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
      z.object({
        action: OffboardingActionEnumSchema.exactOptional(),
        enabled: z.stringbool().exactOptional(),
        group: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ id: z.uuid() }))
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
      z.object({
        id: z.uuid(),
        pk: z.uuid().exactOptional(),
        name: z.string().min(1),
        enabled: z.boolean().exactOptional(),
        activity_basis: ActivityBasisEnumSchema.meta({
          description: 'Measure inactivity from the last login or successful user activity.',
        }).exactOptional(),
        group: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
          })
          .exactOptional(),
        user_types: z
          .array(UserTypeEnumSchema)
          .meta({
            description:
              'Only expire users of these types. Service accounts are excluded by default.',
          })
          .exactOptional(),
        inactivity_duration: z
          .string()
          .min(1)
          .meta({ description: 'How long a user may be inactive before they are expired.' })
          .exactOptional(),
        action: OffboardingActionEnumSchema.exactOptional(),
        revoke_sessions: z.boolean().exactOptional(),
        revoke_tokens: z.boolean().exactOptional(),
        warn_before: z
          .string()
          .nullable()
          .meta({
            description:
              'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
          })
          .exactOptional(),
        notification_transports: z
          .array(z.uuid())
          .meta({
            description:
              'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
          })
          .exactOptional(),
        exclude_superusers: z
          .boolean()
          .meta({ description: 'Never expire members of a superuser group.' })
          .exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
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
    .input(z.object({ id: z.uuid() })),
  patchLifecycleUserExpirationRulesId: oc
    .route({
      method: 'PATCH',
      path: '/lifecycle/user_expiration_rules/{id}/',
      tags: ['lifecycle'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      z.object({
        id: z.uuid(),
        pk: z.uuid().exactOptional(),
        name: z.string().min(1).exactOptional(),
        enabled: z.boolean().exactOptional(),
        activity_basis: ActivityBasisEnumSchema.meta({
          description: 'Measure inactivity from the last login or successful user activity.',
        }).exactOptional(),
        group: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
          })
          .exactOptional(),
        user_types: z
          .array(UserTypeEnumSchema)
          .meta({
            description:
              'Only expire users of these types. Service accounts are excluded by default.',
          })
          .exactOptional(),
        inactivity_duration: z
          .string()
          .min(1)
          .meta({ description: 'How long a user may be inactive before they are expired.' })
          .exactOptional(),
        action: OffboardingActionEnumSchema.exactOptional(),
        revoke_sessions: z.boolean().exactOptional(),
        revoke_tokens: z.boolean().exactOptional(),
        warn_before: z
          .string()
          .nullable()
          .meta({
            description:
              'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
          })
          .exactOptional(),
        notification_transports: z
          .array(z.uuid())
          .meta({
            description:
              'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
          })
          .exactOptional(),
        exclude_superusers: z
          .boolean()
          .meta({ description: 'Never expire members of a superuser group.' })
          .exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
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
    .input(z.object({ id: z.uuid() }))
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
      z.object({
        id: z.uuid(),
        pk: z.uuid().exactOptional(),
        name: z.string().min(1),
        enabled: z.boolean().exactOptional(),
        activity_basis: ActivityBasisEnumSchema.meta({
          description: 'Measure inactivity from the last login or successful user activity.',
        }).exactOptional(),
        group: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
          })
          .exactOptional(),
        user_types: z
          .array(UserTypeEnumSchema)
          .meta({
            description:
              'Only expire users of these types. Service accounts are excluded by default.',
          })
          .exactOptional(),
        inactivity_duration: z
          .string()
          .min(1)
          .meta({ description: 'How long a user may be inactive before they are expired.' })
          .exactOptional(),
        action: OffboardingActionEnumSchema.exactOptional(),
        revoke_sessions: z.boolean().exactOptional(),
        revoke_tokens: z.boolean().exactOptional(),
        warn_before: z
          .string()
          .nullable()
          .meta({
            description:
              'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
          })
          .exactOptional(),
        notification_transports: z
          .array(z.uuid())
          .meta({
            description:
              'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
          })
          .exactOptional(),
        exclude_superusers: z
          .boolean()
          .meta({ description: 'Never expire members of a superuser group.' })
          .exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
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
    .input(z.object({ id: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getLifecycleUserOffboarding: oc
    .route({ method: 'GET', path: '/lifecycle/user_offboarding/', tags: ['lifecycle'] })
    .input(
      z.object({
        action: OffboardingActionEnumSchema.exactOptional(),
        generated: z.stringbool().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rule: z.uuid().exactOptional(),
        rule__isnull: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
        status: OffboardingStatusEnumSchema.exactOptional(),
        user__uuid: z.uuid().exactOptional(),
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
    .input(z.object({ id: z.uuid() }))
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
    .input(z.object({ id: z.uuid() })),
  getManagedBlueprints: oc
    .route({
      method: 'GET',
      path: '/managed/blueprints/',
      tags: ['managed'],
      description: 'Blueprint instances',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ instance_uuid: z.uuid() }))
    .output(BlueprintInstanceSchema),
  putManagedBlueprintsInstanceUuid: oc
    .route({
      method: 'PUT',
      path: '/managed/blueprints/{instance_uuid}/',
      tags: ['managed'],
      description: 'Blueprint instances',
    })
    .input(
      z.object({
        instance_uuid: z.uuid(),
        name: z.string().min(1),
        path: z.string().default('').exactOptional(),
        context: z.record(z.string(), z.any()).exactOptional(),
        enabled: z.boolean().exactOptional(),
        content: z.string().exactOptional(),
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
    .input(z.object({ instance_uuid: z.uuid() })),
  patchManagedBlueprintsInstanceUuid: oc
    .route({
      method: 'PATCH',
      path: '/managed/blueprints/{instance_uuid}/',
      tags: ['managed'],
      description: 'Blueprint instances',
    })
    .input(
      z.object({
        instance_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        path: z.string().default('').exactOptional(),
        context: z.record(z.string(), z.any()).exactOptional(),
        enabled: z.boolean().exactOptional(),
        content: z.string().exactOptional(),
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
    .input(z.object({ instance_uuid: z.uuid() }))
    .output(BlueprintInstanceSchema),
  getManagedBlueprintsInstanceUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/managed/blueprints/{instance_uuid}/used_by/',
      tags: ['managed'],
      description: 'Get a list of all objects that use this object',
    })
    .input(z.object({ instance_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getManagedBlueprintsAvailable: oc
    .route({
      method: 'GET',
      path: '/managed/blueprints/available/',
      tags: ['managed'],
      description: 'Get blueprints',
    })
    .output(z.array(BlueprintFileSchema)),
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
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getOauth2AuthorizationCodes: oc
    .route({
      method: 'GET',
      path: '/oauth2/authorization_codes/',
      tags: ['oauth2'],
      description: 'AuthorizationCode Viewset',
    })
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getOauth2RefreshTokens: oc
    .route({
      method: 'GET',
      path: '/oauth2/refresh_tokens/',
      tags: ['oauth2'],
      description: 'RefreshToken Viewset',
    })
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getOutpostsInstances: oc
    .route({
      method: 'GET',
      path: '/outposts/instances/',
      tags: ['outposts'],
      description: 'Outpost Viewset',
    })
    .input(
      z.object({
        managed__icontains: z.string().exactOptional(),
        managed__iexact: z.string().exactOptional(),
        name__icontains: z.string().exactOptional(),
        name__iexact: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        providers__isnull: z.stringbool().exactOptional(),
        providers_by_pk: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        service_connection__name__icontains: z.string().exactOptional(),
        service_connection__name__iexact: z.string().exactOptional(),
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
    .input(z.object({ uuid: z.uuid() }))
    .output(OutpostSchema),
  putOutpostsInstancesUuid: oc
    .route({
      method: 'PUT',
      path: '/outposts/instances/{uuid}/',
      tags: ['outposts'],
      description: 'Outpost Viewset',
    })
    .input(
      z.object({
        uuid: z.uuid(),
        name: z.string().min(1),
        type: OutpostTypeEnumSchema,
        providers: z.array(z.int()),
        service_connection: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
          })
          .exactOptional(),
        config: z.record(z.string(), z.any()),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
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
    .input(z.object({ uuid: z.uuid() })),
  patchOutpostsInstancesUuid: oc
    .route({
      method: 'PATCH',
      path: '/outposts/instances/{uuid}/',
      tags: ['outposts'],
      description: 'Outpost Viewset',
    })
    .input(
      z.object({
        uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        type: OutpostTypeEnumSchema.exactOptional(),
        providers: z.array(z.int()).exactOptional(),
        service_connection: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
          })
          .exactOptional(),
        config: z.record(z.string(), z.any()).exactOptional(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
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
      z.object({
        uuid: z.uuid(),
        managed__icontains: z.string().exactOptional(),
        managed__iexact: z.string().exactOptional(),
        name__icontains: z.string().exactOptional(),
        name__iexact: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        providers__isnull: z.stringbool().exactOptional(),
        providers_by_pk: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        service_connection__name__icontains: z.string().exactOptional(),
        service_connection__name__iexact: z.string().exactOptional(),
      }),
    )
    .output(z.array(OutpostHealthSchema)),
  postOutpostsInstancesUuidRebuildPermissions: oc
    .route({
      method: 'POST',
      path: '/outposts/instances/{uuid}/rebuild_permissions/',
      tags: ['outposts'],
      description: "Delete and recreate all permissions of the outpost's service account",
      successStatus: 204,
      successDescription: 'Permissions rebuilt',
    })
    .input(z.object({ uuid: z.uuid() })),
  getOutpostsInstancesUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/outposts/instances/{uuid}/used_by/',
      tags: ['outposts'],
      description: 'Get a list of all objects that use this object',
    })
    .input(z.object({ uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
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
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        app_slug: z.string().exactOptional(),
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
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        app_slug: z.string().exactOptional(),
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
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ uuid: z.uuid() }))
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
    .input(z.object({ uuid: z.uuid() })),
  getOutpostsServiceConnectionsAllUuidState: oc
    .route({
      method: 'GET',
      path: '/outposts/service_connections/all/{uuid}/state/',
      tags: ['outposts'],
      description: "Get the service connection's state",
    })
    .input(z.object({ uuid: z.uuid() }))
    .output(ServiceConnectionStateSchema),
  getOutpostsServiceConnectionsAllUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/outposts/service_connections/all/{uuid}/used_by/',
      tags: ['outposts'],
      description: 'Get a list of all objects that use this object',
    })
    .input(z.object({ uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getOutpostsServiceConnectionsAllTypes: oc
    .route({
      method: 'GET',
      path: '/outposts/service_connections/all/types/',
      tags: ['outposts'],
      description: 'Get all creatable types',
    })
    .output(z.array(TypeCreateSchema)),
  getOutpostsServiceConnectionsDocker: oc
    .route({
      method: 'GET',
      path: '/outposts/service_connections/docker/',
      tags: ['outposts'],
      description: 'DockerServiceConnection Viewset',
    })
    .input(
      z.object({
        local: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        tls_authentication: z.uuid().exactOptional(),
        tls_verification: z.uuid().exactOptional(),
        url: z.string().exactOptional(),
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
    .input(z.object({ uuid: z.uuid() }))
    .output(DockerServiceConnectionSchema),
  putOutpostsServiceConnectionsDockerUuid: oc
    .route({
      method: 'PUT',
      path: '/outposts/service_connections/docker/{uuid}/',
      tags: ['outposts'],
      description: 'DockerServiceConnection Viewset',
    })
    .input(
      z.object({
        uuid: z.uuid(),
        name: z.string().min(1),
        local: z
          .boolean()
          .meta({
            description:
              'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
          })
          .exactOptional(),
        url: z
          .string()
          .min(1)
          .meta({
            description:
              "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
          }),
        tls_verification: z
          .uuid()
          .nullable()
          .meta({
            description:
              "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
          })
          .exactOptional(),
        tls_authentication: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Certificate/Key used for authentication. Can be left empty for no authentication.',
          })
          .exactOptional(),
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
    .input(z.object({ uuid: z.uuid() })),
  patchOutpostsServiceConnectionsDockerUuid: oc
    .route({
      method: 'PATCH',
      path: '/outposts/service_connections/docker/{uuid}/',
      tags: ['outposts'],
      description: 'DockerServiceConnection Viewset',
    })
    .input(
      z.object({
        uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        local: z
          .boolean()
          .meta({
            description:
              'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
          })
          .exactOptional(),
        url: z
          .string()
          .min(1)
          .meta({
            description:
              "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
          })
          .exactOptional(),
        tls_verification: z
          .uuid()
          .nullable()
          .meta({
            description:
              "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
          })
          .exactOptional(),
        tls_authentication: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Certificate/Key used for authentication. Can be left empty for no authentication.',
          })
          .exactOptional(),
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
    .input(z.object({ uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getOutpostsServiceConnectionsKubernetes: oc
    .route({
      method: 'GET',
      path: '/outposts/service_connections/kubernetes/',
      tags: ['outposts'],
      description: 'KubernetesServiceConnection Viewset',
    })
    .input(
      z.object({
        local: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ uuid: z.uuid() }))
    .output(KubernetesServiceConnectionSchema),
  putOutpostsServiceConnectionsKubernetesUuid: oc
    .route({
      method: 'PUT',
      path: '/outposts/service_connections/kubernetes/{uuid}/',
      tags: ['outposts'],
      description: 'KubernetesServiceConnection Viewset',
    })
    .input(
      z.object({
        uuid: z.uuid(),
        name: z.string().min(1),
        local: z
          .boolean()
          .meta({
            description:
              'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
          })
          .exactOptional(),
        kubeconfig: z
          .record(z.string(), z.any())
          .meta({
            description:
              'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
          })
          .exactOptional(),
        verify_ssl: z
          .boolean()
          .meta({ description: 'Verify SSL Certificates of the Kubernetes API endpoint' })
          .exactOptional(),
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
    .input(z.object({ uuid: z.uuid() })),
  patchOutpostsServiceConnectionsKubernetesUuid: oc
    .route({
      method: 'PATCH',
      path: '/outposts/service_connections/kubernetes/{uuid}/',
      tags: ['outposts'],
      description: 'KubernetesServiceConnection Viewset',
    })
    .input(
      z.object({
        uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        local: z
          .boolean()
          .meta({
            description:
              'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
          })
          .exactOptional(),
        kubeconfig: z
          .record(z.string(), z.any())
          .meta({
            description:
              'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
          })
          .exactOptional(),
        verify_ssl: z
          .boolean()
          .meta({ description: 'Verify SSL Certificates of the Kubernetes API endpoint' })
          .exactOptional(),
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
    .input(z.object({ uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getPoliciesAll: oc
    .route({
      method: 'GET',
      path: '/policies/all/',
      tags: ['policies'],
      description: 'Policy Viewset',
    })
    .input(
      z.object({
        bindings__isnull: z.stringbool().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        promptstage__isnull: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ policy_uuid: z.uuid() }))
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
    .input(z.object({ policy_uuid: z.uuid() })),
  postPoliciesAllPolicyUuidTest: oc
    .route({
      method: 'POST',
      path: '/policies/all/{policy_uuid}/test/',
      tags: ['policies'],
      description: 'Test policy',
    })
    .input(
      z.object({
        policy_uuid: z.uuid(),
        user: z.int(),
        context: z.record(z.string(), z.any()).exactOptional(),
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
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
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
    .output(z.array(TypeCreateSchema)),
  getPoliciesBindings: oc
    .route({
      method: 'GET',
      path: '/policies/bindings/',
      tags: ['policies'],
      description: 'PolicyBinding Viewset',
    })
    .input(
      z.object({
        enabled: z.stringbool().exactOptional(),
        order: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        policy: z.uuid().exactOptional(),
        policy__isnull: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
        target: z.uuid().exactOptional(),
        target_in: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ policy_binding_uuid: z.uuid() }))
    .output(PolicyBindingSchema),
  putPoliciesBindingsPolicyBindingUuid: oc
    .route({
      method: 'PUT',
      path: '/policies/bindings/{policy_binding_uuid}/',
      tags: ['policies'],
      description: 'PolicyBinding Viewset',
    })
    .input(
      z.object({
        policy_binding_uuid: z.uuid(),
        policy: z.uuid().nullable().exactOptional(),
        group: z.uuid().nullable().exactOptional(),
        user: z.int().nullable().exactOptional(),
        target: z.uuid(),
        negate: z
          .boolean()
          .meta({ description: 'Negates the outcome of the policy. Messages are unaffected.' })
          .exactOptional(),
        enabled: z.boolean().exactOptional(),
        dry_run: z
          .boolean()
          .meta({ description: 'Execute the policy but ignore its result.' })
          .exactOptional(),
        order: z.int().min(-2147483648).max(2147483647),
        timeout: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ description: 'Timeout after which Policy execution is terminated.' })
          .exactOptional(),
        failure_result: z
          .boolean()
          .meta({ description: 'Result if the Policy execution fails.' })
          .exactOptional(),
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
    .input(z.object({ policy_binding_uuid: z.uuid() })),
  patchPoliciesBindingsPolicyBindingUuid: oc
    .route({
      method: 'PATCH',
      path: '/policies/bindings/{policy_binding_uuid}/',
      tags: ['policies'],
      description: 'PolicyBinding Viewset',
    })
    .input(
      z.object({
        policy_binding_uuid: z.uuid(),
        policy: z.uuid().nullable().exactOptional(),
        group: z.uuid().nullable().exactOptional(),
        user: z.int().nullable().exactOptional(),
        target: z.uuid().exactOptional(),
        negate: z
          .boolean()
          .meta({ description: 'Negates the outcome of the policy. Messages are unaffected.' })
          .exactOptional(),
        enabled: z.boolean().exactOptional(),
        dry_run: z
          .boolean()
          .meta({ description: 'Execute the policy but ignore its result.' })
          .exactOptional(),
        order: z.int().min(-2147483648).max(2147483647).exactOptional(),
        timeout: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ description: 'Timeout after which Policy execution is terminated.' })
          .exactOptional(),
        failure_result: z
          .boolean()
          .meta({ description: 'Result if the Policy execution fails.' })
          .exactOptional(),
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
    .input(z.object({ policy_binding_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getPoliciesDummy: oc
    .route({
      method: 'GET',
      path: '/policies/dummy/',
      tags: ['policies'],
      description: 'Dummy Viewset',
    })
    .input(
      z.object({
        created: z.iso.datetime({ offset: true }).exactOptional(),
        execution_logging: z.stringbool().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        policy_uuid: z.uuid().exactOptional(),
        result: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
        wait_max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        wait_min: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(DummyPolicySchema),
  putPoliciesDummyPolicyUuid: oc
    .route({
      method: 'PUT',
      path: '/policies/dummy/{policy_uuid}/',
      tags: ['policies'],
      description: 'Dummy Viewset',
    })
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        result: z.boolean().exactOptional(),
        wait_min: z.int().min(-2147483648).max(2147483647).exactOptional(),
        wait_max: z.int().min(-2147483648).max(2147483647).exactOptional(),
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
    .input(z.object({ policy_uuid: z.uuid() })),
  patchPoliciesDummyPolicyUuid: oc
    .route({
      method: 'PATCH',
      path: '/policies/dummy/{policy_uuid}/',
      tags: ['policies'],
      description: 'Dummy Viewset',
    })
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        result: z.boolean().exactOptional(),
        wait_min: z.int().min(-2147483648).max(2147483647).exactOptional(),
        wait_max: z.int().min(-2147483648).max(2147483647).exactOptional(),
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
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getPoliciesEventMatcher: oc
    .route({
      method: 'GET',
      path: '/policies/event_matcher/',
      tags: ['policies'],
      description: 'Event Matcher Policy Viewset',
    })
    .input(
      z.object({
        action: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            EventActionsSchema.nullable().meta({
              description:
                'Match created events with this action type. When left empty, all action types will be matched.\n\n',
            }),
          )
          .exactOptional(),
        app: z.string().exactOptional(),
        client_ip: z.string().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        execution_logging: z.stringbool().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
        model: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        policy_uuid: z.uuid().exactOptional(),
        query: z.string().exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(EventMatcherPolicySchema),
  putPoliciesEventMatcherPolicyUuid: oc
    .route({
      method: 'PUT',
      path: '/policies/event_matcher/{policy_uuid}/',
      tags: ['policies'],
      description: 'Event Matcher Policy Viewset',
    })
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        action: EventActionsSchema.nullable()
          .meta({
            description:
              'Match created events with this action type. When left empty, all action types will be matched.',
          })
          .exactOptional(),
        client_ip: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
          })
          .exactOptional(),
        app: AppEnumSchema.nullable()
          .meta({
            description:
              'Match events created by selected application. When left empty, all applications are matched.',
          })
          .exactOptional(),
        model: ModelEnumSchema.nullable()
          .meta({
            description:
              "Match events created by selected model. When left empty, all models are matched. When an app is selected, all the application's models are matched.",
          })
          .exactOptional(),
        query: z.string().min(1).nullable().exactOptional(),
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
    .input(z.object({ policy_uuid: z.uuid() })),
  patchPoliciesEventMatcherPolicyUuid: oc
    .route({
      method: 'PATCH',
      path: '/policies/event_matcher/{policy_uuid}/',
      tags: ['policies'],
      description: 'Event Matcher Policy Viewset',
    })
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        action: EventActionsSchema.nullable()
          .meta({
            description:
              'Match created events with this action type. When left empty, all action types will be matched.',
          })
          .exactOptional(),
        client_ip: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
          })
          .exactOptional(),
        app: AppEnumSchema.nullable()
          .meta({
            description:
              'Match events created by selected application. When left empty, all applications are matched.',
          })
          .exactOptional(),
        model: ModelEnumSchema.nullable()
          .meta({
            description:
              "Match events created by selected model. When left empty, all models are matched. When an app is selected, all the application's models are matched.",
          })
          .exactOptional(),
        query: z.string().min(1).nullable().exactOptional(),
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
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getPoliciesExpression: oc
    .route({
      method: 'GET',
      path: '/policies/expression/',
      tags: ['policies'],
      description: 'Source Viewset',
    })
    .input(
      z.object({
        created: z.iso.datetime({ offset: true }).exactOptional(),
        execution_logging: z.stringbool().exactOptional(),
        expression: z.string().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        policy_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(ExpressionPolicySchema),
  putPoliciesExpressionPolicyUuid: oc
    .route({
      method: 'PUT',
      path: '/policies/expression/{policy_uuid}/',
      tags: ['policies'],
      description: 'Source Viewset',
    })
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        expression: z.string().min(1),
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
    .input(z.object({ policy_uuid: z.uuid() })),
  patchPoliciesExpressionPolicyUuid: oc
    .route({
      method: 'PATCH',
      path: '/policies/expression/{policy_uuid}/',
      tags: ['policies'],
      description: 'Source Viewset',
    })
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        expression: z.string().min(1).exactOptional(),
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
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getPoliciesGeoip: oc
    .route({
      method: 'GET',
      path: '/policies/geoip/',
      tags: ['policies'],
      description: 'GeoIP Viewset',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(GeoIPPolicySchema),
  putPoliciesGeoipPolicyUuid: oc
    .route({
      method: 'PUT',
      path: '/policies/geoip/{policy_uuid}/',
      tags: ['policies'],
      description: 'GeoIP Viewset',
    })
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        asns: z.array(z.int().min(-2147483648).max(2147483647)).exactOptional(),
        countries: z.array(CountryCodeEnumSchema).max(249),
        check_history_distance: z.boolean().exactOptional(),
        history_max_distance_km: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(9223372036854775808n))
          .exactOptional(),
        distance_tolerance_km: z.int().min(0).max(2147483647).exactOptional(),
        history_login_count: z.int().min(0).max(2147483647).exactOptional(),
        check_impossible_travel: z.boolean().exactOptional(),
        impossible_tolerance_km: z.int().min(0).max(2147483647).exactOptional(),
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
    .input(z.object({ policy_uuid: z.uuid() })),
  patchPoliciesGeoipPolicyUuid: oc
    .route({
      method: 'PATCH',
      path: '/policies/geoip/{policy_uuid}/',
      tags: ['policies'],
      description: 'GeoIP Viewset',
    })
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        asns: z.array(z.int().min(-2147483648).max(2147483647)).exactOptional(),
        countries: z.array(CountryCodeEnumSchema).max(249).exactOptional(),
        check_history_distance: z.boolean().exactOptional(),
        history_max_distance_km: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(9223372036854775808n))
          .exactOptional(),
        distance_tolerance_km: z.int().min(0).max(2147483647).exactOptional(),
        history_login_count: z.int().min(0).max(2147483647).exactOptional(),
        check_impossible_travel: z.boolean().exactOptional(),
        impossible_tolerance_km: z.int().min(0).max(2147483647).exactOptional(),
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
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getPoliciesGeoipIso3166: oc
    .route({
      method: 'GET',
      path: '/policies/geoip_iso3166/',
      tags: ['policies'],
      description: 'Get all countries in ISO-3166-1',
    })
    .output(z.array(DetailedCountrySchema)),
  getPoliciesPassword: oc
    .route({
      method: 'GET',
      path: '/policies/password/',
      tags: ['policies'],
      description: 'Password Policy Viewset',
    })
    .input(
      z.object({
        amount_digits: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        amount_lowercase: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        amount_symbols: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        amount_uppercase: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        check_have_i_been_pwned: z.stringbool().exactOptional(),
        check_static_rules: z.stringbool().exactOptional(),
        check_zxcvbn: z.stringbool().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        error_message: z.string().exactOptional(),
        execution_logging: z.stringbool().exactOptional(),
        hibp_allowed_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
        length_min: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        password_field: z.string().exactOptional(),
        policy_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
        symbol_charset: z.string().exactOptional(),
        zxcvbn_score_threshold: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(PasswordPolicySchema),
  putPoliciesPasswordPolicyUuid: oc
    .route({
      method: 'PUT',
      path: '/policies/password/{policy_uuid}/',
      tags: ['policies'],
      description: 'Password Policy Viewset',
    })
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        password_field: z
          .string()
          .min(1)
          .meta({
            description: 'Field key to check, field keys defined in Prompt stages are available.',
          })
          .exactOptional(),
        amount_digits: z.int().min(0).max(2147483647).exactOptional(),
        amount_uppercase: z.int().min(0).max(2147483647).exactOptional(),
        amount_lowercase: z.int().min(0).max(2147483647).exactOptional(),
        amount_symbols: z.int().min(0).max(2147483647).exactOptional(),
        length_min: z.int().min(0).max(2147483647).exactOptional(),
        symbol_charset: z.string().min(1).exactOptional(),
        error_message: z.string().exactOptional(),
        check_static_rules: z.boolean().exactOptional(),
        check_have_i_been_pwned: z.boolean().exactOptional(),
        check_zxcvbn: z.boolean().exactOptional(),
        hibp_allowed_count: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({
            description: 'How many times the password hash is allowed to be on haveibeenpwned',
          })
          .exactOptional(),
        zxcvbn_score_threshold: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({
            description:
              'If the zxcvbn score is equal or less than this value, the policy will fail.',
          })
          .exactOptional(),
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
    .input(z.object({ policy_uuid: z.uuid() })),
  patchPoliciesPasswordPolicyUuid: oc
    .route({
      method: 'PATCH',
      path: '/policies/password/{policy_uuid}/',
      tags: ['policies'],
      description: 'Password Policy Viewset',
    })
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        password_field: z
          .string()
          .min(1)
          .meta({
            description: 'Field key to check, field keys defined in Prompt stages are available.',
          })
          .exactOptional(),
        amount_digits: z.int().min(0).max(2147483647).exactOptional(),
        amount_uppercase: z.int().min(0).max(2147483647).exactOptional(),
        amount_lowercase: z.int().min(0).max(2147483647).exactOptional(),
        amount_symbols: z.int().min(0).max(2147483647).exactOptional(),
        length_min: z.int().min(0).max(2147483647).exactOptional(),
        symbol_charset: z.string().min(1).exactOptional(),
        error_message: z.string().exactOptional(),
        check_static_rules: z.boolean().exactOptional(),
        check_have_i_been_pwned: z.boolean().exactOptional(),
        check_zxcvbn: z.boolean().exactOptional(),
        hibp_allowed_count: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({
            description: 'How many times the password hash is allowed to be on haveibeenpwned',
          })
          .exactOptional(),
        zxcvbn_score_threshold: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({
            description:
              'If the zxcvbn score is equal or less than this value, the policy will fail.',
          })
          .exactOptional(),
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
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getPoliciesPasswordExpiry: oc
    .route({
      method: 'GET',
      path: '/policies/password_expiry/',
      tags: ['policies'],
      description: 'Password Expiry Viewset',
    })
    .input(
      z.object({
        created: z.iso.datetime({ offset: true }).exactOptional(),
        days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        deny_only: z.stringbool().exactOptional(),
        execution_logging: z.stringbool().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        policy_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(PasswordExpiryPolicySchema),
  putPoliciesPasswordExpiryPolicyUuid: oc
    .route({
      method: 'PUT',
      path: '/policies/password_expiry/{policy_uuid}/',
      tags: ['policies'],
      description: 'Password Expiry Viewset',
    })
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        days: z.int().min(-2147483648).max(2147483647),
        deny_only: z.boolean().exactOptional(),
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
    .input(z.object({ policy_uuid: z.uuid() })),
  patchPoliciesPasswordExpiryPolicyUuid: oc
    .route({
      method: 'PATCH',
      path: '/policies/password_expiry/{policy_uuid}/',
      tags: ['policies'],
      description: 'Password Expiry Viewset',
    })
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        days: z.int().min(-2147483648).max(2147483647).exactOptional(),
        deny_only: z.boolean().exactOptional(),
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
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getPoliciesReputation: oc
    .route({
      method: 'GET',
      path: '/policies/reputation/',
      tags: ['policies'],
      description: 'Reputation Policy Viewset',
    })
    .input(
      z.object({
        check_ip: z.stringbool().exactOptional(),
        check_username: z.stringbool().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        execution_logging: z.stringbool().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        policy_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
        threshold: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(ReputationPolicySchema),
  putPoliciesReputationPolicyUuid: oc
    .route({
      method: 'PUT',
      path: '/policies/reputation/{policy_uuid}/',
      tags: ['policies'],
      description: 'Reputation Policy Viewset',
    })
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        check_ip: z.boolean().exactOptional(),
        check_username: z.boolean().exactOptional(),
        threshold: z.int().min(-2147483648).max(2147483647).exactOptional(),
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
    .input(z.object({ policy_uuid: z.uuid() })),
  patchPoliciesReputationPolicyUuid: oc
    .route({
      method: 'PATCH',
      path: '/policies/reputation/{policy_uuid}/',
      tags: ['policies'],
      description: 'Reputation Policy Viewset',
    })
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        check_ip: z.boolean().exactOptional(),
        check_username: z.boolean().exactOptional(),
        threshold: z.int().min(-2147483648).max(2147483647).exactOptional(),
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
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getPoliciesReputationScores: oc
    .route({
      method: 'GET',
      path: '/policies/reputation/scores/',
      tags: ['policies'],
      description: 'Reputation Viewset',
    })
    .input(
      z.object({
        identifier: z.string().exactOptional(),
        identifier_in: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        ip: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ reputation_uuid: z.uuid() }))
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
    .input(z.object({ reputation_uuid: z.uuid() })),
  getPoliciesReputationScoresReputationUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/policies/reputation/scores/{reputation_uuid}/used_by/',
      tags: ['policies'],
      description: 'Get a list of all objects that use this object',
    })
    .input(z.object({ reputation_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getPoliciesUniquePassword: oc
    .route({
      method: 'GET',
      path: '/policies/unique_password/',
      tags: ['policies'],
      description: 'Password Uniqueness Policy Viewset',
    })
    .input(
      z.object({
        created: z.iso.datetime({ offset: true }).exactOptional(),
        execution_logging: z.stringbool().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
        name: z.string().exactOptional(),
        num_historical_passwords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        password_field: z.string().exactOptional(),
        policy_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(UniquePasswordPolicySchema),
  putPoliciesUniquePasswordPolicyUuid: oc
    .route({
      method: 'PUT',
      path: '/policies/unique_password/{policy_uuid}/',
      tags: ['policies'],
      description: 'Password Uniqueness Policy Viewset',
    })
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        password_field: z
          .string()
          .min(1)
          .meta({
            description: 'Field key to check, field keys defined in Prompt stages are available.',
          })
          .exactOptional(),
        num_historical_passwords: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ description: 'Number of passwords to check against.' })
          .exactOptional(),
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
    .input(z.object({ policy_uuid: z.uuid() })),
  patchPoliciesUniquePasswordPolicyUuid: oc
    .route({
      method: 'PATCH',
      path: '/policies/unique_password/{policy_uuid}/',
      tags: ['policies'],
      description: 'Password Uniqueness Policy Viewset',
    })
    .input(
      z.object({
        policy_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        execution_logging: z
          .boolean()
          .meta({
            description:
              'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
          })
          .exactOptional(),
        password_field: z
          .string()
          .min(1)
          .meta({
            description: 'Field key to check, field keys defined in Prompt stages are available.',
          })
          .exactOptional(),
        num_historical_passwords: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ description: 'Number of passwords to check against.' })
          .exactOptional(),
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
    .input(z.object({ policy_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getPropertymappingsAll: oc
    .route({
      method: 'GET',
      path: '/propertymappings/all/',
      tags: ['propertymappings'],
      description: 'PropertyMapping Viewset',
    })
    .input(
      z.object({
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        managed__isnull: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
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
    .input(z.object({ pm_uuid: z.uuid() })),
  postPropertymappingsAllPmUuidTest: oc
    .route({
      method: 'POST',
      path: '/propertymappings/all/{pm_uuid}/test/',
      tags: ['propertymappings'],
      description: 'Test Property Mapping',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        format_result: z.stringbool().exactOptional(),
        user: z.int().nullable().exactOptional(),
        context: z.record(z.string(), z.any()).exactOptional(),
        group: z.uuid().nullable().exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getPropertymappingsAllTypes: oc
    .route({
      method: 'GET',
      path: '/propertymappings/all/types/',
      tags: ['propertymappings'],
      description: 'Get all creatable types',
    })
    .output(z.array(TypeCreateSchema)),
  getPropertymappingsNotification: oc
    .route({
      method: 'GET',
      path: '/propertymappings/notification/',
      tags: ['propertymappings'],
      description: 'NotificationWebhookMapping Viewset',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(NotificationWebhookMappingSchema),
  putPropertymappingsNotificationPmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/notification/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'NotificationWebhookMapping Viewset',
    })
    .input(z.object({ pm_uuid: z.uuid(), name: z.string().min(1), expression: z.string().min(1) }))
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
    .input(z.object({ pm_uuid: z.uuid() })),
  patchPropertymappingsNotificationPmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/notification/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'NotificationWebhookMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getPropertymappingsProviderGoogleWorkspace: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/google_workspace/',
      tags: ['propertymappings'],
      description: 'GoogleWorkspaceProviderMapping Viewset',
    })
    .input(
      z.object({
        expression: z.string().exactOptional(),
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pm_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(GoogleWorkspaceProviderMappingSchema),
  putPropertymappingsProviderGoogleWorkspacePmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/provider/google_workspace/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'GoogleWorkspaceProviderMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().min(1),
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
    .input(z.object({ pm_uuid: z.uuid() })),
  patchPropertymappingsProviderGoogleWorkspacePmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/provider/google_workspace/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'GoogleWorkspaceProviderMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getPropertymappingsProviderMicrosoftEntra: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/microsoft_entra/',
      tags: ['propertymappings'],
      description: 'MicrosoftEntraProviderMapping Viewset',
    })
    .input(
      z.object({
        expression: z.string().exactOptional(),
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pm_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(MicrosoftEntraProviderMappingSchema),
  putPropertymappingsProviderMicrosoftEntraPmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/provider/microsoft_entra/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'MicrosoftEntraProviderMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().min(1),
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
    .input(z.object({ pm_uuid: z.uuid() })),
  patchPropertymappingsProviderMicrosoftEntraPmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/provider/microsoft_entra/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'MicrosoftEntraProviderMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getPropertymappingsProviderRac: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/rac/',
      tags: ['propertymappings'],
      description: 'RACPropertyMapping Viewset',
    })
    .input(
      z.object({
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(RACPropertyMappingSchema),
  putPropertymappingsProviderRacPmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/provider/rac/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'RACPropertyMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().exactOptional(),
        static_settings: z.record(z.string(), z.any()),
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
    .input(z.object({ pm_uuid: z.uuid() })),
  patchPropertymappingsProviderRacPmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/provider/rac/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'RACPropertyMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().exactOptional(),
        static_settings: z.record(z.string(), z.any()).exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getPropertymappingsProviderRadius: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/radius/',
      tags: ['propertymappings'],
      description: 'RadiusProviderPropertyMapping Viewset',
    })
    .input(
      z.object({
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        managed__isnull: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(RadiusProviderPropertyMappingSchema),
  putPropertymappingsProviderRadiusPmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/provider/radius/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'RadiusProviderPropertyMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().min(1),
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
    .input(z.object({ pm_uuid: z.uuid() })),
  patchPropertymappingsProviderRadiusPmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/provider/radius/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'RadiusProviderPropertyMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getPropertymappingsProviderSaml: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/saml/',
      tags: ['propertymappings'],
      description: 'SAMLPropertyMapping Viewset',
    })
    .input(
      z.object({
        friendly_name: z.string().exactOptional(),
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        managed__isnull: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        saml_name: z.string().exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(SAMLPropertyMappingSchema),
  putPropertymappingsProviderSamlPmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/provider/saml/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'SAMLPropertyMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().min(1),
        saml_name: z.string().min(1),
        friendly_name: z.string().nullable().exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() })),
  patchPropertymappingsProviderSamlPmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/provider/saml/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'SAMLPropertyMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
        saml_name: z.string().min(1).exactOptional(),
        friendly_name: z.string().nullable().exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getPropertymappingsProviderScim: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/scim/',
      tags: ['propertymappings'],
      description: 'SCIMMapping Viewset',
    })
    .input(
      z.object({
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        managed__isnull: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(SCIMMappingSchema),
  putPropertymappingsProviderScimPmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/provider/scim/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'SCIMMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().min(1),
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
    .input(z.object({ pm_uuid: z.uuid() })),
  patchPropertymappingsProviderScimPmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/provider/scim/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'SCIMMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getPropertymappingsProviderScope: oc
    .route({
      method: 'GET',
      path: '/propertymappings/provider/scope/',
      tags: ['propertymappings'],
      description: 'ScopeMapping Viewset',
    })
    .input(
      z.object({
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        managed__isnull: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        scope_name: z.string().exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(ScopeMappingSchema),
  putPropertymappingsProviderScopePmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/provider/scope/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'ScopeMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().min(1),
        scope_name: z.string().min(1).meta({ description: 'Scope name requested by the client' }),
        description: z
          .string()
          .meta({
            description:
              "Description shown to the user when consenting. If left empty, the user won't be informed.",
          })
          .exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() })),
  patchPropertymappingsProviderScopePmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/provider/scope/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'ScopeMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
        scope_name: z
          .string()
          .min(1)
          .meta({ description: 'Scope name requested by the client' })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              "Description shown to the user when consenting. If left empty, the user won't be informed.",
          })
          .exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getPropertymappingsSourceKerberos: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/kerberos/',
      tags: ['propertymappings'],
      description: 'KerberosSource PropertyMapping Viewset',
    })
    .input(
      z.object({
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        managed__isnull: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(KerberosSourcePropertyMappingSchema),
  putPropertymappingsSourceKerberosPmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/source/kerberos/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'KerberosSource PropertyMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().min(1),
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
    .input(z.object({ pm_uuid: z.uuid() })),
  patchPropertymappingsSourceKerberosPmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/source/kerberos/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'KerberosSource PropertyMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getPropertymappingsSourceLdap: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/ldap/',
      tags: ['propertymappings'],
      description: 'LDAP PropertyMapping Viewset',
    })
    .input(
      z.object({
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        managed__isnull: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(LDAPSourcePropertyMappingSchema),
  putPropertymappingsSourceLdapPmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/source/ldap/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'LDAP PropertyMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().min(1),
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
    .input(z.object({ pm_uuid: z.uuid() })),
  patchPropertymappingsSourceLdapPmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/source/ldap/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'LDAP PropertyMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getPropertymappingsSourceOauth: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/oauth/',
      tags: ['propertymappings'],
      description: 'OAuthSourcePropertyMapping Viewset',
    })
    .input(
      z.object({
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        managed__isnull: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(OAuthSourcePropertyMappingSchema),
  putPropertymappingsSourceOauthPmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/source/oauth/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'OAuthSourcePropertyMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().min(1),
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
    .input(z.object({ pm_uuid: z.uuid() })),
  patchPropertymappingsSourceOauthPmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/source/oauth/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'OAuthSourcePropertyMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getPropertymappingsSourcePlex: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/plex/',
      tags: ['propertymappings'],
      description: 'PlexSourcePropertyMapping Viewset',
    })
    .input(
      z.object({
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        managed__isnull: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(PlexSourcePropertyMappingSchema),
  putPropertymappingsSourcePlexPmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/source/plex/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'PlexSourcePropertyMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().min(1),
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
    .input(z.object({ pm_uuid: z.uuid() })),
  patchPropertymappingsSourcePlexPmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/source/plex/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'PlexSourcePropertyMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getPropertymappingsSourceSaml: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/saml/',
      tags: ['propertymappings'],
      description: 'SAMLSourcePropertyMapping Viewset',
    })
    .input(
      z.object({
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        managed__isnull: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(SAMLSourcePropertyMappingSchema),
  putPropertymappingsSourceSamlPmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/source/saml/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'SAMLSourcePropertyMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().min(1),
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
    .input(z.object({ pm_uuid: z.uuid() })),
  patchPropertymappingsSourceSamlPmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/source/saml/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'SAMLSourcePropertyMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getPropertymappingsSourceScim: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/scim/',
      tags: ['propertymappings'],
      description: 'SCIMSourcePropertyMapping Viewset',
    })
    .input(
      z.object({
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        managed__isnull: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(SCIMSourcePropertyMappingSchema),
  putPropertymappingsSourceScimPmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/source/scim/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'SCIMSourcePropertyMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().min(1),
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
    .input(z.object({ pm_uuid: z.uuid() })),
  patchPropertymappingsSourceScimPmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/source/scim/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'SCIMSourcePropertyMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getPropertymappingsSourceTelegram: oc
    .route({
      method: 'GET',
      path: '/propertymappings/source/telegram/',
      tags: ['propertymappings'],
      description: 'TelegramSourcePropertyMapping Viewset',
    })
    .input(
      z.object({
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        managed__isnull: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(TelegramSourcePropertyMappingSchema),
  putPropertymappingsSourceTelegramPmUuid: oc
    .route({
      method: 'PUT',
      path: '/propertymappings/source/telegram/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'TelegramSourcePropertyMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1),
        expression: z.string().min(1),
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
    .input(z.object({ pm_uuid: z.uuid() })),
  patchPropertymappingsSourceTelegramPmUuid: oc
    .route({
      method: 'PATCH',
      path: '/propertymappings/source/telegram/{pm_uuid}/',
      tags: ['propertymappings'],
      description: 'TelegramSourcePropertyMapping Viewset',
    })
    .input(
      z.object({
        pm_uuid: z.uuid(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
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
    .input(z.object({ pm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getProvidersAll: oc
    .route({
      method: 'GET',
      path: '/providers/all/',
      tags: ['providers'],
      description: 'Provider Viewset',
    })
    .input(
      z.object({
        application__isnull: z.stringbool().exactOptional(),
        backchannel: z.stringbool().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getProvidersAllTypes: oc
    .route({
      method: 'GET',
      path: '/providers/all/types/',
      tags: ['providers'],
      description: 'Get all creatable types',
    })
    .output(z.array(TypeCreateSchema)),
  getProvidersGoogleWorkspace: oc
    .route({
      method: 'GET',
      path: '/providers/google_workspace/',
      tags: ['providers'],
      description: 'GoogleWorkspaceProvider Viewset',
    })
    .input(
      z.object({
        delegated_subject: z.string().exactOptional(),
        exclude_users_service_account: z.stringbool().exactOptional(),
        group_filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1),
        property_mappings: z.array(z.uuid()).exactOptional(),
        property_mappings_group: z
          .array(z.uuid())
          .meta({ description: 'Property mappings used for group creation/updating.' })
          .exactOptional(),
        delegated_subject: z.email().min(1).max(254),
        credentials: z.record(z.string(), z.any()),
        scopes: z.string().min(1).exactOptional(),
        exclude_users_service_account: z.boolean().exactOptional(),
        group_filters: z
          .array(z.uuid())
          .meta({ description: 'Group filters used to define sync-scope for groups.' })
          .exactOptional(),
        user_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
        group_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
        default_group_email_domain: z.string().min(1),
        sync_page_size: z
          .int()
          .min(1)
          .max(2147483647)
          .meta({ description: 'Controls the number of objects synced in a single task' })
          .exactOptional(),
        sync_page_timeout: z
          .string()
          .min(1)
          .meta({ description: 'Timeout for synchronization of a single page' })
          .exactOptional(),
        dry_run: z
          .boolean()
          .meta({
            description:
              'When enabled, provider will not modify or create objects in the remote system.',
          })
          .exactOptional(),
        discovery_enabled: z
          .boolean()
          .meta({
            description:
              'When enabled, authentik will attempt to discover existing resources in the remote system.',
          })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1).exactOptional(),
        property_mappings: z.array(z.uuid()).exactOptional(),
        property_mappings_group: z
          .array(z.uuid())
          .meta({ description: 'Property mappings used for group creation/updating.' })
          .exactOptional(),
        delegated_subject: z.email().min(1).max(254).exactOptional(),
        credentials: z.record(z.string(), z.any()).exactOptional(),
        scopes: z.string().min(1).exactOptional(),
        exclude_users_service_account: z.boolean().exactOptional(),
        group_filters: z
          .array(z.uuid())
          .meta({ description: 'Group filters used to define sync-scope for groups.' })
          .exactOptional(),
        user_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
        group_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
        default_group_email_domain: z.string().min(1).exactOptional(),
        sync_page_size: z
          .int()
          .min(1)
          .max(2147483647)
          .meta({ description: 'Controls the number of objects synced in a single task' })
          .exactOptional(),
        sync_page_timeout: z
          .string()
          .min(1)
          .meta({ description: 'Timeout for synchronization of a single page' })
          .exactOptional(),
        dry_run: z
          .boolean()
          .meta({
            description:
              'When enabled, provider will not modify or create objects in the remote system.',
          })
          .exactOptional(),
        discovery_enabled: z
          .boolean()
          .meta({
            description:
              'When enabled, authentik will attempt to discover existing resources in the remote system.',
          })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        sync_object_model: SyncObjectModelEnumSchema,
        sync_object_id: z.string().min(1),
        override_dry_run: z.boolean().default(false).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getProvidersGoogleWorkspaceGroups: oc
    .route({
      method: 'GET',
      path: '/providers/google_workspace_groups/',
      tags: ['providers'],
      description: 'GoogleWorkspaceProviderGroup Viewset',
    })
    .input(
      z.object({
        group__group_uuid: z.uuid().exactOptional(),
        group__name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider__id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ id: z.uuid() }))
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
    .input(z.object({ id: z.uuid() })),
  getProvidersGoogleWorkspaceGroupsIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/providers/google_workspace_groups/{id}/used_by/',
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getProvidersGoogleWorkspaceUsers: oc
    .route({
      method: 'GET',
      path: '/providers/google_workspace_users/',
      tags: ['providers'],
      description: 'GoogleWorkspaceProviderUser Viewset',
    })
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider__id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        user__id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        user__username: z.string().exactOptional(),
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
    .input(z.object({ id: z.uuid() }))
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
    .input(z.object({ id: z.uuid() })),
  getProvidersGoogleWorkspaceUsersIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/providers/google_workspace_users/{id}/used_by/',
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getProvidersLdap: oc
    .route({
      method: 'GET',
      path: '/providers/ldap/',
      tags: ['providers'],
      description: 'LDAPProvider Viewset',
    })
    .input(
      z.object({
        application__isnull: z.stringbool().exactOptional(),
        authorization_flow__slug__iexact: z.string().exactOptional(),
        base_dn__iexact: z.string().exactOptional(),
        certificate__kp_uuid__iexact: z.uuid().exactOptional(),
        certificate__name__iexact: z.string().exactOptional(),
        gid_start_number__iexact: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        name__iexact: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        tls_server_name__iexact: z.string().exactOptional(),
        uid_start_number__iexact: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' }),
        invalidation_flow: z
          .uuid()
          .meta({ description: 'Flow used ending the session from a provider.' }),
        property_mappings: z.array(z.uuid()).exactOptional(),
        base_dn: z
          .string()
          .min(1)
          .meta({ description: 'DN under which objects are accessible.' })
          .exactOptional(),
        certificate: z.uuid().nullable().exactOptional(),
        tls_server_name: z.string().exactOptional(),
        uid_start_number: z
          .int()
          .min(-2147483648)
          .max(2147483647)
          .meta({
            description:
              "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
          })
          .exactOptional(),
        gid_start_number: z
          .int()
          .min(-2147483648)
          .max(2147483647)
          .meta({
            description:
              "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
          })
          .exactOptional(),
        search_mode: LDAPAPIAccessModeSchema.exactOptional(),
        bind_mode: LDAPAPIAccessModeSchema.exactOptional(),
        mfa_support: z
          .boolean()
          .meta({
            description:
              'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
          })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1).exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' })
          .exactOptional(),
        invalidation_flow: z
          .uuid()
          .meta({ description: 'Flow used ending the session from a provider.' })
          .exactOptional(),
        property_mappings: z.array(z.uuid()).exactOptional(),
        base_dn: z
          .string()
          .min(1)
          .meta({ description: 'DN under which objects are accessible.' })
          .exactOptional(),
        certificate: z.uuid().nullable().exactOptional(),
        tls_server_name: z.string().exactOptional(),
        uid_start_number: z
          .int()
          .min(-2147483648)
          .max(2147483647)
          .meta({
            description:
              "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
          })
          .exactOptional(),
        gid_start_number: z
          .int()
          .min(-2147483648)
          .max(2147483647)
          .meta({
            description:
              "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
          })
          .exactOptional(),
        search_mode: LDAPAPIAccessModeSchema.exactOptional(),
        bind_mode: LDAPAPIAccessModeSchema.exactOptional(),
        mfa_support: z
          .boolean()
          .meta({
            description:
              'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
          })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getProvidersMicrosoftEntra: oc
    .route({
      method: 'GET',
      path: '/providers/microsoft_entra/',
      tags: ['providers'],
      description: 'MicrosoftEntraProvider Viewset',
    })
    .input(
      z.object({
        exclude_users_service_account: z.stringbool().exactOptional(),
        group_filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1),
        property_mappings: z.array(z.uuid()).exactOptional(),
        property_mappings_group: z
          .array(z.uuid())
          .meta({ description: 'Property mappings used for group creation/updating.' })
          .exactOptional(),
        client_id: z.string().min(1),
        client_secret: z.string().min(1).meta({ writeOnly: true }),
        tenant_id: z.string().min(1),
        exclude_users_service_account: z.boolean().exactOptional(),
        group_filters: z
          .array(z.uuid())
          .meta({ description: 'Group filters used to define sync-scope for groups.' })
          .exactOptional(),
        user_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
        group_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
        sync_page_size: z
          .int()
          .min(1)
          .max(2147483647)
          .meta({ description: 'Controls the number of objects synced in a single task' })
          .exactOptional(),
        discovery_enabled: z
          .boolean()
          .meta({
            description:
              'When enabled, authentik will attempt to discover existing resources in the remote system.',
          })
          .exactOptional(),
        sync_page_timeout: z
          .string()
          .min(1)
          .meta({ description: 'Timeout for synchronization of a single page' })
          .exactOptional(),
        dry_run: z
          .boolean()
          .meta({
            description:
              'When enabled, provider will not modify or create objects in the remote system.',
          })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1).exactOptional(),
        property_mappings: z.array(z.uuid()).exactOptional(),
        property_mappings_group: z
          .array(z.uuid())
          .meta({ description: 'Property mappings used for group creation/updating.' })
          .exactOptional(),
        client_id: z.string().min(1).exactOptional(),
        client_secret: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
        tenant_id: z.string().min(1).exactOptional(),
        exclude_users_service_account: z.boolean().exactOptional(),
        group_filters: z
          .array(z.uuid())
          .meta({ description: 'Group filters used to define sync-scope for groups.' })
          .exactOptional(),
        user_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
        group_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
        sync_page_size: z
          .int()
          .min(1)
          .max(2147483647)
          .meta({ description: 'Controls the number of objects synced in a single task' })
          .exactOptional(),
        discovery_enabled: z
          .boolean()
          .meta({
            description:
              'When enabled, authentik will attempt to discover existing resources in the remote system.',
          })
          .exactOptional(),
        sync_page_timeout: z
          .string()
          .min(1)
          .meta({ description: 'Timeout for synchronization of a single page' })
          .exactOptional(),
        dry_run: z
          .boolean()
          .meta({
            description:
              'When enabled, provider will not modify or create objects in the remote system.',
          })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        sync_object_model: SyncObjectModelEnumSchema,
        sync_object_id: z.string().min(1),
        override_dry_run: z.boolean().default(false).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getProvidersMicrosoftEntraGroups: oc
    .route({
      method: 'GET',
      path: '/providers/microsoft_entra_groups/',
      tags: ['providers'],
      description: 'MicrosoftEntraProviderGroup Viewset',
    })
    .input(
      z.object({
        group__group_uuid: z.uuid().exactOptional(),
        group__name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider__id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ id: z.uuid() }))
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
    .input(z.object({ id: z.uuid() })),
  getProvidersMicrosoftEntraGroupsIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/providers/microsoft_entra_groups/{id}/used_by/',
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getProvidersMicrosoftEntraUsers: oc
    .route({
      method: 'GET',
      path: '/providers/microsoft_entra_users/',
      tags: ['providers'],
      description: 'MicrosoftEntraProviderUser Viewset',
    })
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider__id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        user__id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        user__username: z.string().exactOptional(),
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
    .input(z.object({ id: z.uuid() }))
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
    .input(z.object({ id: z.uuid() })),
  getProvidersMicrosoftEntraUsersIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/providers/microsoft_entra_users/{id}/used_by/',
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getProvidersOauth2: oc
    .route({
      method: 'GET',
      path: '/providers/oauth2/',
      tags: ['providers'],
      description: 'OAuth2Provider Viewset',
    })
    .input(
      z.object({
        access_code_validity: z.string().exactOptional(),
        access_token_validity: z.string().exactOptional(),
        application: z.uuid().exactOptional(),
        authorization_flow: z.uuid().exactOptional(),
        client_id: z.string().exactOptional(),
        client_type: ClientTypeEnumSchema.meta({
          description:
            'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable\n\n',
        }).exactOptional(),
        include_claims_in_id_token: z.stringbool().exactOptional(),
        issuer_mode: IssuerModeEnumSchema.meta({
          description: 'Configure how the issuer field of the ID Token should be filled.\n\n',
        }).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        property_mappings: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        refresh_token_validity: z.string().exactOptional(),
        search: z.string().exactOptional(),
        signing_key: z.uuid().exactOptional(),
        sub_mode: SubModeEnumSchema.meta({
          description:
            'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.\n\n',
        }).exactOptional(),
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
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ pbm_uuid: z.uuid() }))
    .output(OAuth2DynamicClientRegistrationSchema),
  putProvidersOauth2DcrPbmUuid: oc
    .route({
      method: 'PUT',
      path: '/providers/oauth2-dcr/{pbm_uuid}/',
      tags: ['providers'],
      description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
    })
    .input(
      z.object({
        pbm_uuid: z.uuid(),
        provider: z.int(),
        default_application_group: z
          .string()
          .meta({ description: 'Group to assign to automatically created applications.' })
          .exactOptional(),
        override_authorization_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Authorization flow applied to dynamically registered clients.' })
          .exactOptional(),
        override_invalidation_flow: z.uuid().nullable().exactOptional(),
        override_property_mappings: z
          .array(z.uuid())
          .meta({ description: 'Scope mappings applied to dynamically registered clients.' })
          .exactOptional(),
        access_token_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        refresh_token_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        allowed_grant_types: z
          .array(GrantTypeEnumSchema)
          .meta({ description: 'If empty, all grant types are allowed.' })
          .exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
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
    .input(z.object({ pbm_uuid: z.uuid() })),
  patchProvidersOauth2DcrPbmUuid: oc
    .route({
      method: 'PATCH',
      path: '/providers/oauth2-dcr/{pbm_uuid}/',
      tags: ['providers'],
      description: 'OAuth2 Dynamic Client Registration configuration ViewSet',
    })
    .input(
      z.object({
        pbm_uuid: z.uuid(),
        provider: z.int().exactOptional(),
        default_application_group: z
          .string()
          .meta({ description: 'Group to assign to automatically created applications.' })
          .exactOptional(),
        override_authorization_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Authorization flow applied to dynamically registered clients.' })
          .exactOptional(),
        override_invalidation_flow: z.uuid().nullable().exactOptional(),
        override_property_mappings: z
          .array(z.uuid())
          .meta({ description: 'Scope mappings applied to dynamically registered clients.' })
          .exactOptional(),
        access_token_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        refresh_token_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        allowed_grant_types: z
          .array(GrantTypeEnumSchema)
          .meta({ description: 'If empty, all grant types are allowed.' })
          .exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' }),
        invalidation_flow: z
          .uuid()
          .meta({ description: 'Flow used ending the session from a provider.' }),
        property_mappings: z.array(z.uuid()).exactOptional(),
        client_type: ClientTypeEnumSchema.meta({
          description:
            'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable',
        }).exactOptional(),
        grant_types: z.array(GrantTypeEnumSchema).exactOptional(),
        client_id: z.string().min(1).max(255).exactOptional(),
        client_secret: z.string().max(255).exactOptional(),
        access_code_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        access_token_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        refresh_token_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        refresh_token_threshold: z
          .string()
          .min(1)
          .meta({
            description:
              'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        include_claims_in_id_token: z
          .boolean()
          .meta({
            description:
              "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
          })
          .exactOptional(),
        signing_key: z
          .uuid()
          .nullable()
          .meta({ description: 'Key used to sign the tokens.' })
          .exactOptional(),
        encryption_key: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
          })
          .exactOptional(),
        redirect_uris: z.array(RedirectURIRequestSchema),
        logout_uri: z.url().exactOptional(),
        logout_method: OAuth2ProviderLogoutMethodEnumSchema.meta({
          description:
            'Backchannel logs out with server to server calls. Frontchannel uses iframes in your browser',
        }).exactOptional(),
        sub_mode: SubModeEnumSchema.meta({
          description:
            'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.',
        }).exactOptional(),
        issuer_mode: IssuerModeEnumSchema.meta({
          description: 'Configure how the issuer field of the ID Token should be filled.',
        }).exactOptional(),
        jwt_federation_sources: z.array(z.uuid()).exactOptional(),
        jwt_federation_providers: z.array(z.int()).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1).exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' })
          .exactOptional(),
        invalidation_flow: z
          .uuid()
          .meta({ description: 'Flow used ending the session from a provider.' })
          .exactOptional(),
        property_mappings: z.array(z.uuid()).exactOptional(),
        client_type: ClientTypeEnumSchema.meta({
          description:
            'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable',
        }).exactOptional(),
        grant_types: z.array(GrantTypeEnumSchema).exactOptional(),
        client_id: z.string().min(1).max(255).exactOptional(),
        client_secret: z.string().max(255).exactOptional(),
        access_code_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        access_token_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        refresh_token_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        refresh_token_threshold: z
          .string()
          .min(1)
          .meta({
            description:
              'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        include_claims_in_id_token: z
          .boolean()
          .meta({
            description:
              "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
          })
          .exactOptional(),
        signing_key: z
          .uuid()
          .nullable()
          .meta({ description: 'Key used to sign the tokens.' })
          .exactOptional(),
        encryption_key: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
          })
          .exactOptional(),
        redirect_uris: z.array(RedirectURIRequestSchema).exactOptional(),
        logout_uri: z.url().exactOptional(),
        logout_method: OAuth2ProviderLogoutMethodEnumSchema.meta({
          description:
            'Backchannel logs out with server to server calls. Frontchannel uses iframes in your browser',
        }).exactOptional(),
        sub_mode: SubModeEnumSchema.meta({
          description:
            'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.',
        }).exactOptional(),
        issuer_mode: IssuerModeEnumSchema.meta({
          description: 'Configure how the issuer field of the ID Token should be filled.',
        }).exactOptional(),
        jwt_federation_sources: z.array(z.uuid()).exactOptional(),
        jwt_federation_providers: z.array(z.int()).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        for_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getProvidersProxy: oc
    .route({
      method: 'GET',
      path: '/providers/proxy/',
      tags: ['providers'],
      description: 'ProxyProvider Viewset',
    })
    .input(
      z.object({
        application__isnull: z.stringbool().exactOptional(),
        authorization_flow__slug__iexact: z.string().exactOptional(),
        basic_auth_enabled__iexact: z.stringbool().exactOptional(),
        basic_auth_password_attribute__iexact: z.string().exactOptional(),
        basic_auth_user_attribute__iexact: z.string().exactOptional(),
        certificate__kp_uuid__iexact: z.uuid().exactOptional(),
        certificate__name__iexact: z.string().exactOptional(),
        cookie_domain__iexact: z.string().exactOptional(),
        external_host__iexact: z.string().exactOptional(),
        internal_host__iexact: z.string().exactOptional(),
        internal_host_ssl_validation__iexact: z.stringbool().exactOptional(),
        mode__iexact: z.string().exactOptional(),
        name__iexact: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        property_mappings__iexact: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        skip_path_regex__iexact: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' }),
        invalidation_flow: z
          .uuid()
          .meta({ description: 'Flow used ending the session from a provider.' }),
        property_mappings: z.array(z.uuid()).exactOptional(),
        internal_host: z.url().exactOptional(),
        external_host: z.url().min(1),
        internal_host_ssl_validation: z
          .boolean()
          .meta({ description: 'Validate SSL Certificates of upstream servers' })
          .exactOptional(),
        certificate: z.uuid().nullable().exactOptional(),
        skip_path_regex: z
          .string()
          .meta({
            description:
              'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
          })
          .exactOptional(),
        basic_auth_enabled: z
          .boolean()
          .meta({
            description:
              'Set a custom HTTP-Basic Authentication header based on values from authentik.',
          })
          .exactOptional(),
        basic_auth_password_attribute: z
          .string()
          .meta({
            description:
              'User/Group Attribute used for the password part of the HTTP-Basic Header.',
          })
          .exactOptional(),
        basic_auth_user_attribute: z
          .string()
          .meta({
            description:
              "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
          })
          .exactOptional(),
        mode: ProxyModeSchema.meta({
          description:
            'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
        }).exactOptional(),
        intercept_header_auth: z
          .boolean()
          .meta({
            description:
              'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
          })
          .exactOptional(),
        cookie_domain: z.string().exactOptional(),
        jwt_federation_sources: z.array(z.uuid()).exactOptional(),
        jwt_federation_providers: z.array(z.int()).exactOptional(),
        access_token_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        refresh_token_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1).exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' })
          .exactOptional(),
        invalidation_flow: z
          .uuid()
          .meta({ description: 'Flow used ending the session from a provider.' })
          .exactOptional(),
        property_mappings: z.array(z.uuid()).exactOptional(),
        internal_host: z.url().exactOptional(),
        external_host: z.url().min(1).exactOptional(),
        internal_host_ssl_validation: z
          .boolean()
          .meta({ description: 'Validate SSL Certificates of upstream servers' })
          .exactOptional(),
        certificate: z.uuid().nullable().exactOptional(),
        skip_path_regex: z
          .string()
          .meta({
            description:
              'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
          })
          .exactOptional(),
        basic_auth_enabled: z
          .boolean()
          .meta({
            description:
              'Set a custom HTTP-Basic Authentication header based on values from authentik.',
          })
          .exactOptional(),
        basic_auth_password_attribute: z
          .string()
          .meta({
            description:
              'User/Group Attribute used for the password part of the HTTP-Basic Header.',
          })
          .exactOptional(),
        basic_auth_user_attribute: z
          .string()
          .meta({
            description:
              "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
          })
          .exactOptional(),
        mode: ProxyModeSchema.meta({
          description:
            'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
        }).exactOptional(),
        intercept_header_auth: z
          .boolean()
          .meta({
            description:
              'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
          })
          .exactOptional(),
        cookie_domain: z.string().exactOptional(),
        jwt_federation_sources: z.array(z.uuid()).exactOptional(),
        jwt_federation_providers: z.array(z.int()).exactOptional(),
        access_token_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        refresh_token_validity: z
          .string()
          .min(1)
          .meta({
            description:
              'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getProvidersRac: oc
    .route({
      method: 'GET',
      path: '/providers/rac/',
      tags: ['providers'],
      description: 'RACProvider Viewset',
    })
    .input(
      z.object({
        application__isnull: z.stringbool().exactOptional(),
        name__iexact: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' }),
        property_mappings: z.array(z.uuid()).exactOptional(),
        settings: z.record(z.string(), z.any()).exactOptional(),
        access_group: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
          })
          .exactOptional(),
        maximum_connections: z
          .int()
          .min(-2147483648)
          .max(2147483647)
          .meta({
            description:
              'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
          })
          .exactOptional(),
        auth_mode: RACProviderAuthModeEnumSchema.exactOptional(),
        connection_expiry: z
          .string()
          .min(1)
          .meta({
            description:
              'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
          })
          .exactOptional(),
        delete_token_on_disconnect: z
          .boolean()
          .meta({
            description: 'When set to true, connection tokens will be deleted upon disconnect.',
          })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1).exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' })
          .exactOptional(),
        property_mappings: z.array(z.uuid()).exactOptional(),
        settings: z.record(z.string(), z.any()).exactOptional(),
        access_group: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
          })
          .exactOptional(),
        maximum_connections: z
          .int()
          .min(-2147483648)
          .max(2147483647)
          .meta({
            description:
              'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
          })
          .exactOptional(),
        auth_mode: RACProviderAuthModeEnumSchema.exactOptional(),
        connection_expiry: z
          .string()
          .min(1)
          .meta({
            description:
              'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
          })
          .exactOptional(),
        delete_token_on_disconnect: z
          .boolean()
          .meta({
            description: 'When set to true, connection tokens will be deleted upon disconnect.',
          })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getProvidersRadius: oc
    .route({
      method: 'GET',
      path: '/providers/radius/',
      tags: ['providers'],
      description: 'RadiusProvider Viewset',
    })
    .input(
      z.object({
        application__isnull: z.stringbool().exactOptional(),
        authorization_flow__slug__iexact: z.string().exactOptional(),
        client_networks__iexact: z.string().exactOptional(),
        name__iexact: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' }),
        invalidation_flow: z
          .uuid()
          .meta({ description: 'Flow used ending the session from a provider.' }),
        property_mappings: z.array(z.uuid()).exactOptional(),
        client_networks: z
          .string()
          .min(1)
          .meta({
            description:
              'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
          })
          .exactOptional(),
        shared_secret: z
          .string()
          .min(1)
          .meta({ description: 'Shared secret between clients and server to hash packets.' })
          .exactOptional(),
        mfa_support: z
          .boolean()
          .meta({
            description:
              'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
          })
          .exactOptional(),
        certificate: z.uuid().nullable().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1).exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' })
          .exactOptional(),
        invalidation_flow: z
          .uuid()
          .meta({ description: 'Flow used ending the session from a provider.' })
          .exactOptional(),
        property_mappings: z.array(z.uuid()).exactOptional(),
        client_networks: z
          .string()
          .min(1)
          .meta({
            description:
              'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
          })
          .exactOptional(),
        shared_secret: z
          .string()
          .min(1)
          .meta({ description: 'Shared secret between clients and server to hash packets.' })
          .exactOptional(),
        mfa_support: z
          .boolean()
          .meta({
            description:
              'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
          })
          .exactOptional(),
        certificate: z.uuid().nullable().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getProvidersSaml: oc
    .route({
      method: 'GET',
      path: '/providers/saml/',
      tags: ['providers'],
      description: 'SAMLProvider Viewset',
    })
    .input(
      z.object({
        acs_url: z.string().exactOptional(),
        assertion_valid_not_before: z.string().exactOptional(),
        assertion_valid_not_on_or_after: z.string().exactOptional(),
        audience: z.string().exactOptional(),
        authentication_flow: z.uuid().exactOptional(),
        authn_context_class_ref_mapping: z.uuid().exactOptional(),
        authorization_flow: z.uuid().exactOptional(),
        backchannel_application: z.uuid().exactOptional(),
        default_name_id_policy: SAMLNameIDPolicyEnumSchema.exactOptional(),
        default_relay_state: z.string().exactOptional(),
        digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
        encryption_algorithm: EncryptionAlgorithmEnumSchema.meta({
          description: 'Block cipher used to encrypt the assertion.\n\n',
        }).exactOptional(),
        encryption_kp: z.uuid().exactOptional(),
        ignore_force_authn: z.stringbool().exactOptional(),
        invalidation_flow: z.uuid().exactOptional(),
        is_backchannel: z.stringbool().exactOptional(),
        issuer_override: z.string().exactOptional(),
        jwt_federation_providers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        logout_method: SAMLLogoutMethodsSchema.meta({
          description:
            'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).\n\n',
        }).exactOptional(),
        name: z.string().exactOptional(),
        name_id_mapping: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        property_mappings: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        session_valid_not_on_or_after: z.string().exactOptional(),
        sign_assertion: z.stringbool().exactOptional(),
        sign_logout_request: z.stringbool().exactOptional(),
        sign_logout_response: z.stringbool().exactOptional(),
        sign_response: z.stringbool().exactOptional(),
        signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
        signing_kp: z.uuid().exactOptional(),
        sls_binding: SAMLBindingsEnumSchema.meta({
          description:
            'This determines how authentik sends the logout response back to the Service Provider.\n\n',
        }).exactOptional(),
        sls_url: z.string().exactOptional(),
        sp_binding: SAMLBindingsEnumSchema.meta({
          description:
            'This determines how authentik sends the response back to the Service Provider.\n\n',
        }).exactOptional(),
        verification_kp: z.uuid().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' }),
        invalidation_flow: z
          .uuid()
          .meta({ description: 'Flow used ending the session from a provider.' }),
        property_mappings: z.array(z.uuid()).exactOptional(),
        acs_url: z.url().min(1),
        sls_url: z
          .url()
          .meta({
            description: 'Single Logout Service URL where the logout response should be sent.',
          })
          .exactOptional(),
        audience: z
          .string()
          .meta({
            description:
              'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
          })
          .exactOptional(),
        issuer_override: z
          .string()
          .meta({
            description:
              'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
          })
          .exactOptional(),
        assertion_valid_not_before: z
          .string()
          .min(1)
          .meta({
            description:
              'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
          })
          .exactOptional(),
        assertion_valid_not_on_or_after: z
          .string()
          .min(1)
          .meta({
            description:
              'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        session_valid_not_on_or_after: z
          .string()
          .min(1)
          .meta({
            description:
              'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        name_id_mapping: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
          })
          .exactOptional(),
        authn_context_class_ref_mapping: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
          })
          .exactOptional(),
        digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
        signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
        signing_kp: z
          .uuid()
          .nullable()
          .meta({
            description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
          })
          .exactOptional(),
        verification_kp: z
          .uuid()
          .nullable()
          .meta({
            description:
              "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
          })
          .exactOptional(),
        encryption_kp: z
          .uuid()
          .nullable()
          .meta({
            description:
              'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
          })
          .exactOptional(),
        encryption_algorithm: EncryptionAlgorithmEnumSchema.meta({
          description: 'Block cipher used to encrypt the assertion.',
        }).exactOptional(),
        sign_assertion: z.boolean().exactOptional(),
        sign_response: z.boolean().exactOptional(),
        sign_logout_request: z.boolean().exactOptional(),
        sign_logout_response: z.boolean().exactOptional(),
        ignore_force_authn: z
          .boolean()
          .meta({
            description:
              'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
          })
          .exactOptional(),
        sp_binding: SAMLBindingsEnumSchema.meta({
          description:
            'This determines how authentik sends the response back to the Service Provider.',
        }).exactOptional(),
        sls_binding: SAMLBindingsEnumSchema.meta({
          description:
            'This determines how authentik sends the logout response back to the Service Provider.',
        }).exactOptional(),
        logout_method: SAMLLogoutMethodsSchema.meta({
          description:
            'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).',
        }).exactOptional(),
        default_relay_state: z
          .string()
          .meta({ description: 'Default relay_state value for IDP-initiated logins' })
          .exactOptional(),
        default_name_id_policy: SAMLNameIDPolicyEnumSchema.exactOptional(),
        jwt_federation_providers: z
          .array(z.int())
          .meta({
            description:
              'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
          })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1).exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' })
          .exactOptional(),
        invalidation_flow: z
          .uuid()
          .meta({ description: 'Flow used ending the session from a provider.' })
          .exactOptional(),
        property_mappings: z.array(z.uuid()).exactOptional(),
        acs_url: z.url().min(1).exactOptional(),
        sls_url: z
          .url()
          .meta({
            description: 'Single Logout Service URL where the logout response should be sent.',
          })
          .exactOptional(),
        audience: z
          .string()
          .meta({
            description:
              'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
          })
          .exactOptional(),
        issuer_override: z
          .string()
          .meta({
            description:
              'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
          })
          .exactOptional(),
        assertion_valid_not_before: z
          .string()
          .min(1)
          .meta({
            description:
              'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
          })
          .exactOptional(),
        assertion_valid_not_on_or_after: z
          .string()
          .min(1)
          .meta({
            description:
              'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        session_valid_not_on_or_after: z
          .string()
          .min(1)
          .meta({
            description:
              'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        name_id_mapping: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
          })
          .exactOptional(),
        authn_context_class_ref_mapping: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
          })
          .exactOptional(),
        digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
        signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
        signing_kp: z
          .uuid()
          .nullable()
          .meta({
            description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
          })
          .exactOptional(),
        verification_kp: z
          .uuid()
          .nullable()
          .meta({
            description:
              "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
          })
          .exactOptional(),
        encryption_kp: z
          .uuid()
          .nullable()
          .meta({
            description:
              'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
          })
          .exactOptional(),
        encryption_algorithm: EncryptionAlgorithmEnumSchema.meta({
          description: 'Block cipher used to encrypt the assertion.',
        }).exactOptional(),
        sign_assertion: z.boolean().exactOptional(),
        sign_response: z.boolean().exactOptional(),
        sign_logout_request: z.boolean().exactOptional(),
        sign_logout_response: z.boolean().exactOptional(),
        ignore_force_authn: z
          .boolean()
          .meta({
            description:
              'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
          })
          .exactOptional(),
        sp_binding: SAMLBindingsEnumSchema.meta({
          description:
            'This determines how authentik sends the response back to the Service Provider.',
        }).exactOptional(),
        sls_binding: SAMLBindingsEnumSchema.meta({
          description:
            'This determines how authentik sends the logout response back to the Service Provider.',
        }).exactOptional(),
        logout_method: SAMLLogoutMethodsSchema.meta({
          description:
            'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).',
        }).exactOptional(),
        default_relay_state: z
          .string()
          .meta({ description: 'Default relay_state value for IDP-initiated logins' })
          .exactOptional(),
        default_name_id_policy: SAMLNameIDPolicyEnumSchema.exactOptional(),
        jwt_federation_providers: z
          .array(z.int())
          .meta({
            description:
              'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
          })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        download: z.stringbool().exactOptional(),
        force_binding: ForceBindingEnumSchema.meta({
          description: 'Optionally force the metadata to only include one binding.',
        }).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        for_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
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
      z.object({
        exclude_users_service_account: z.stringbool().exactOptional(),
        group_filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        url: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1),
        property_mappings: z.array(z.uuid()).exactOptional(),
        property_mappings_group: z
          .array(z.uuid())
          .meta({ description: 'Property mappings used for group creation/updating.' })
          .exactOptional(),
        url: z
          .string()
          .min(1)
          .meta({ description: 'Base URL to SCIM requests, usually ends in /v2' }),
        verify_certificates: z.boolean().exactOptional(),
        token: z
          .string()
          .meta({ description: 'Authentication token', writeOnly: true })
          .exactOptional(),
        auth_mode: SCIMAuthenticationModeEnumSchema.exactOptional(),
        auth_basic_user: z
          .string()
          .meta({ description: 'Username used for Basic authentication' })
          .exactOptional(),
        auth_basic_password: z
          .string()
          .meta({ description: 'Password used for Basic authentication', writeOnly: true })
          .exactOptional(),
        auth_oauth: z
          .uuid()
          .nullable()
          .meta({ description: 'OAuth Source used for authentication' })
          .exactOptional(),
        auth_oauth_params: z
          .record(z.string(), z.any())
          .meta({ description: 'Additional OAuth parameters, such as grant_type' })
          .exactOptional(),
        compatibility_mode: CompatibilityModeEnumSchema.meta({
          description: 'Alter authentik behavior for vendor-specific SCIM implementations.',
        }).exactOptional(),
        service_provider_config_cache_timeout: z
          .string()
          .min(1)
          .meta({
            description:
              'Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.',
          })
          .exactOptional(),
        exclude_users_service_account: z.boolean().exactOptional(),
        sync_page_size: z
          .int()
          .min(1)
          .max(2147483647)
          .meta({ description: 'Controls the number of objects synced in a single task' })
          .exactOptional(),
        sync_page_timeout: z
          .string()
          .min(1)
          .meta({ description: 'Timeout for synchronization of a single page' })
          .exactOptional(),
        discovery_enabled: z
          .boolean()
          .meta({
            description:
              'When enabled, authentik will attempt to discover existing resources in the remote system.',
          })
          .exactOptional(),
        group_filters: z
          .array(z.uuid())
          .meta({ description: 'Group filters used to define sync-scope for groups.' })
          .exactOptional(),
        dry_run: z
          .boolean()
          .meta({
            description:
              'When enabled, provider will not modify or create objects in the remote system.',
          })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1).exactOptional(),
        property_mappings: z.array(z.uuid()).exactOptional(),
        property_mappings_group: z
          .array(z.uuid())
          .meta({ description: 'Property mappings used for group creation/updating.' })
          .exactOptional(),
        url: z
          .string()
          .min(1)
          .meta({ description: 'Base URL to SCIM requests, usually ends in /v2' })
          .exactOptional(),
        verify_certificates: z.boolean().exactOptional(),
        token: z
          .string()
          .meta({ description: 'Authentication token', writeOnly: true })
          .exactOptional(),
        auth_mode: SCIMAuthenticationModeEnumSchema.exactOptional(),
        auth_basic_user: z
          .string()
          .meta({ description: 'Username used for Basic authentication' })
          .exactOptional(),
        auth_basic_password: z
          .string()
          .meta({ description: 'Password used for Basic authentication', writeOnly: true })
          .exactOptional(),
        auth_oauth: z
          .uuid()
          .nullable()
          .meta({ description: 'OAuth Source used for authentication' })
          .exactOptional(),
        auth_oauth_params: z
          .record(z.string(), z.any())
          .meta({ description: 'Additional OAuth parameters, such as grant_type' })
          .exactOptional(),
        compatibility_mode: CompatibilityModeEnumSchema.meta({
          description: 'Alter authentik behavior for vendor-specific SCIM implementations.',
        }).exactOptional(),
        service_provider_config_cache_timeout: z
          .string()
          .min(1)
          .meta({
            description:
              'Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.',
          })
          .exactOptional(),
        exclude_users_service_account: z.boolean().exactOptional(),
        sync_page_size: z
          .int()
          .min(1)
          .max(2147483647)
          .meta({ description: 'Controls the number of objects synced in a single task' })
          .exactOptional(),
        sync_page_timeout: z
          .string()
          .min(1)
          .meta({ description: 'Timeout for synchronization of a single page' })
          .exactOptional(),
        discovery_enabled: z
          .boolean()
          .meta({
            description:
              'When enabled, authentik will attempt to discover existing resources in the remote system.',
          })
          .exactOptional(),
        group_filters: z
          .array(z.uuid())
          .meta({ description: 'Group filters used to define sync-scope for groups.' })
          .exactOptional(),
        dry_run: z
          .boolean()
          .meta({
            description:
              'When enabled, provider will not modify or create objects in the remote system.',
          })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        sync_object_model: SyncObjectModelEnumSchema,
        sync_object_id: z.string().min(1),
        override_dry_run: z.boolean().default(false).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getProvidersScimGroups: oc
    .route({
      method: 'GET',
      path: '/providers/scim_groups/',
      tags: ['providers'],
      description: 'SCIMProviderGroup Viewset',
    })
    .input(
      z.object({
        group__group_uuid: z.uuid().exactOptional(),
        group__name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider__id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ id: z.uuid() }))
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
    .input(z.object({ id: z.uuid() })),
  getProvidersScimGroupsIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/providers/scim_groups/{id}/used_by/',
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getProvidersScimUsers: oc
    .route({
      method: 'GET',
      path: '/providers/scim_users/',
      tags: ['providers'],
      description: 'SCIMProviderUser Viewset',
    })
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider__id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        user__id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        user__username: z.string().exactOptional(),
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
    .input(z.object({ id: z.uuid() }))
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
    .input(z.object({ id: z.uuid() })),
  getProvidersScimUsersIdUsedBy: oc
    .route({
      method: 'GET',
      path: '/providers/scim_users/{id}/used_by/',
      tags: ['providers'],
      description: 'Get a list of all objects that use this object',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getProvidersSsf: oc
    .route({
      method: 'GET',
      path: '/providers/ssf/',
      tags: ['providers'],
      description: 'SSFProvider Viewset',
    })
    .input(
      z.object({
        application__isnull: z.stringbool().exactOptional(),
        name__iexact: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1),
        signing_key: z.uuid().meta({ description: 'Key used to sign the SSF Events.' }),
        oidc_auth_providers: z.array(z.int()).exactOptional(),
        event_retention: z.string().min(1).exactOptional(),
        push_verify_certificates: z.boolean().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1).exactOptional(),
        signing_key: z
          .uuid()
          .meta({ description: 'Key used to sign the SSF Events.' })
          .exactOptional(),
        oidc_auth_providers: z.array(z.int()).exactOptional(),
        event_retention: z.string().min(1).exactOptional(),
        push_verify_certificates: z.boolean().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getProvidersWsfed: oc
    .route({
      method: 'GET',
      path: '/providers/wsfed/',
      tags: ['providers'],
      description: 'WSFederationProvider Viewset',
    })
    .input(
      z.object({
        acs_url: z.string().exactOptional(),
        assertion_valid_not_before: z.string().exactOptional(),
        assertion_valid_not_on_or_after: z.string().exactOptional(),
        audience: z.string().exactOptional(),
        authentication_flow: z.uuid().exactOptional(),
        authn_context_class_ref_mapping: z.uuid().exactOptional(),
        authorization_flow: z.uuid().exactOptional(),
        backchannel_application: z.uuid().exactOptional(),
        default_name_id_policy: SAMLNameIDPolicyEnumSchema.exactOptional(),
        default_relay_state: z.string().exactOptional(),
        digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
        encryption_algorithm: EncryptionAlgorithmEnumSchema.meta({
          description: 'Block cipher used to encrypt the assertion.\n\n',
        }).exactOptional(),
        encryption_kp: z.uuid().exactOptional(),
        ignore_force_authn: z.stringbool().exactOptional(),
        invalidation_flow: z.uuid().exactOptional(),
        is_backchannel: z.stringbool().exactOptional(),
        issuer_override: z.string().exactOptional(),
        jwt_federation_providers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        logout_method: SAMLLogoutMethodsSchema.meta({
          description:
            'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).\n\n',
        }).exactOptional(),
        name: z.string().exactOptional(),
        name_id_mapping: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        property_mappings: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        saml_version: WSFedSAMLVersionEnumSchema.meta({
          description:
            'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.\n\n',
        }).exactOptional(),
        search: z.string().exactOptional(),
        session_valid_not_on_or_after: z.string().exactOptional(),
        sign_assertion: z.stringbool().exactOptional(),
        sign_logout_request: z.stringbool().exactOptional(),
        sign_logout_response: z.stringbool().exactOptional(),
        sign_response: z.stringbool().exactOptional(),
        signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
        signing_kp: z.uuid().exactOptional(),
        sls_binding: SAMLBindingsEnumSchema.meta({
          description:
            'This determines how authentik sends the logout response back to the Service Provider.\n\n',
        }).exactOptional(),
        sls_url: z.string().exactOptional(),
        sp_binding: SAMLBindingsEnumSchema.meta({
          description:
            'This determines how authentik sends the response back to the Service Provider.\n\n',
        }).exactOptional(),
        verification_kp: z.uuid().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' }),
        invalidation_flow: z
          .uuid()
          .meta({ description: 'Flow used ending the session from a provider.' }),
        property_mappings: z.array(z.uuid()).exactOptional(),
        reply_url: z.url().min(1),
        wtrealm: z.string().min(1),
        assertion_valid_not_before: z
          .string()
          .min(1)
          .meta({
            description:
              'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
          })
          .exactOptional(),
        assertion_valid_not_on_or_after: z
          .string()
          .min(1)
          .meta({
            description:
              'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        session_valid_not_on_or_after: z
          .string()
          .min(1)
          .meta({
            description:
              'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        name_id_mapping: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
          })
          .exactOptional(),
        authn_context_class_ref_mapping: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
          })
          .exactOptional(),
        saml_version: WSFedSAMLVersionEnumSchema.meta({
          description:
            'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.',
        }).exactOptional(),
        digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
        signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
        signing_kp: z
          .uuid()
          .nullable()
          .meta({
            description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
          })
          .exactOptional(),
        encryption_kp: z
          .uuid()
          .nullable()
          .meta({
            description:
              'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
          })
          .exactOptional(),
        encryption_algorithm: EncryptionAlgorithmEnumSchema.meta({
          description: 'Block cipher used to encrypt the assertion.',
        }).exactOptional(),
        sign_assertion: z.boolean().exactOptional(),
        sign_logout_request: z.boolean().exactOptional(),
        default_name_id_policy: SAMLNameIDPolicyEnumSchema.exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1).exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
          })
          .exactOptional(),
        authorization_flow: z
          .uuid()
          .meta({ description: 'Flow used when authorizing this provider.' })
          .exactOptional(),
        invalidation_flow: z
          .uuid()
          .meta({ description: 'Flow used ending the session from a provider.' })
          .exactOptional(),
        property_mappings: z.array(z.uuid()).exactOptional(),
        reply_url: z.url().min(1).exactOptional(),
        wtrealm: z.string().min(1).exactOptional(),
        assertion_valid_not_before: z
          .string()
          .min(1)
          .meta({
            description:
              'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
          })
          .exactOptional(),
        assertion_valid_not_on_or_after: z
          .string()
          .min(1)
          .meta({
            description:
              'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        session_valid_not_on_or_after: z
          .string()
          .min(1)
          .meta({
            description:
              'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
        name_id_mapping: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
          })
          .exactOptional(),
        authn_context_class_ref_mapping: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
          })
          .exactOptional(),
        saml_version: WSFedSAMLVersionEnumSchema.meta({
          description:
            'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.',
        }).exactOptional(),
        digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
        signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
        signing_kp: z
          .uuid()
          .nullable()
          .meta({
            description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
          })
          .exactOptional(),
        encryption_kp: z
          .uuid()
          .nullable()
          .meta({
            description:
              'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
          })
          .exactOptional(),
        encryption_algorithm: EncryptionAlgorithmEnumSchema.meta({
          description: 'Block cipher used to encrypt the assertion.',
        }).exactOptional(),
        sign_assertion: z.boolean().exactOptional(),
        sign_logout_request: z.boolean().exactOptional(),
        default_name_id_policy: SAMLNameIDPolicyEnumSchema.exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        download: z.stringbool().exactOptional(),
        force_binding: ForceBindingEnumSchema.meta({
          description: 'Optionally force the metadata to only include one binding.',
        }).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        for_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getRacConnectionTokens: oc
    .route({
      method: 'GET',
      path: '/rac/connection_tokens/',
      tags: ['rac'],
      description: 'ConnectionToken Viewset',
    })
    .input(
      z.object({
        device: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        session__user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ connection_token_uuid: z.uuid() }))
    .output(ConnectionTokenSchema),
  putRacConnectionTokensConnectionTokenUuid: oc
    .route({
      method: 'PUT',
      path: '/rac/connection_tokens/{connection_token_uuid}/',
      tags: ['rac'],
      description: 'ConnectionToken Viewset',
    })
    .input(
      z.object({
        connection_token_uuid: z.uuid(),
        pk: z.uuid().exactOptional(),
        provider: z.int(),
        device: z.uuid(),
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
    .input(z.object({ connection_token_uuid: z.uuid() })),
  patchRacConnectionTokensConnectionTokenUuid: oc
    .route({
      method: 'PATCH',
      path: '/rac/connection_tokens/{connection_token_uuid}/',
      tags: ['rac'],
      description: 'ConnectionToken Viewset',
    })
    .input(
      z.object({
        connection_token_uuid: z.uuid(),
        pk: z.uuid().exactOptional(),
        provider: z.int().exactOptional(),
        device: z.uuid().exactOptional(),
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
    .input(z.object({ connection_token_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getRacDevices: oc
    .route({
      method: 'GET',
      path: '/rac/devices/',
      tags: ['rac'],
      description: 'List devices accessible through a RAC provider',
    })
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        search: z.string().exactOptional(),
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
      z.object({
        codename: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        codename: z.string().min(1).max(100),
        name: z.string().min(1).max(255),
        model: z.string().min(1),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        codename: z.string().min(1).max(100).exactOptional(),
        name: z.string().min(1).max(255).exactOptional(),
        model: z.string().min(1).exactOptional(),
      }),
    )
    .output(CustomPermissionSchema),
  getRbacEndpoints: oc
    .route({ method: 'GET', path: '/rbac/endpoints/', tags: ['rbac'] })
    .output(z.array(EndpointSchema)),
  getRbacInitialPermissions: oc
    .route({
      method: 'GET',
      path: '/rbac/initial_permissions/',
      tags: ['rbac'],
      description: 'InitialPermissions viewset',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1).max(150),
        role: z.uuid(),
        permissions: z.array(z.int()).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z.string().min(1).max(150).exactOptional(),
        role: z.uuid().exactOptional(),
        permissions: z.array(z.int()).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getRbacPermissionChecks: oc
    .route({
      method: 'GET',
      path: '/rbac/permission_checks/',
      tags: ['rbac'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ check_uuid: z.uuid() }))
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
      z.object({
        check_uuid: z.uuid(),
        name: z.string().min(1),
        expression: z.string().min(1),
        endpoints: z.array(z.string().min(1)),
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
    .input(z.object({ check_uuid: z.uuid() })),
  patchRbacPermissionChecksCheckUuid: oc
    .route({
      method: 'PATCH',
      path: '/rbac/permission_checks/{check_uuid}/',
      tags: ['rbac'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      z.object({
        check_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        expression: z.string().min(1).exactOptional(),
        endpoints: z.array(z.string().min(1)).exactOptional(),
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
    .input(z.object({ check_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getRbacPermissions: oc
    .route({
      method: 'GET',
      path: '/rbac/permissions/',
      tags: ['rbac'],
      description: 'Read-only list of all permissions, filterable by model and app',
    })
    .input(
      z.object({
        codename: z.string().exactOptional(),
        content_type__app_label: z.string().exactOptional(),
        content_type__model: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        role: z.string().exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        model: z.string(),
        object_pk: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        uuid: z.uuid(),
        permissions: z.array(z.string().min(1)),
        model: ModelEnumSchema.exactOptional(),
        object_pk: z.string().min(1).exactOptional(),
      }),
    )
    .output(z.array(PermissionAssignResultSchema)),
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
      z.object({
        uuid: z.uuid(),
        permissions: z.array(z.string().min(1)).exactOptional(),
        model: ModelEnumSchema.exactOptional(),
        object_pk: z.string().min(1).exactOptional(),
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
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        uuid: z.uuid().exactOptional(),
      }),
    )
    .output(PaginatedExtraRoleObjectPermissionListSchema),
  getRbacRoles: oc
    .route({ method: 'GET', path: '/rbac/roles/', tags: ['rbac'], description: 'Role viewset' })
    .input(
      z.object({
        groups: z.uuid().exactOptional(),
        inherited: z.stringbool().exactOptional(),
        managed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        managed__isnull: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        users: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ uuid: z.uuid() }))
    .output(RoleSchema),
  putRbacRolesUuid: oc
    .route({
      method: 'PUT',
      path: '/rbac/roles/{uuid}/',
      tags: ['rbac'],
      description: 'Role viewset',
    })
    .input(z.object({ uuid: z.uuid(), name: z.string().min(1) }))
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
    .input(z.object({ uuid: z.uuid() })),
  patchRbacRolesUuid: oc
    .route({
      method: 'PATCH',
      path: '/rbac/roles/{uuid}/',
      tags: ['rbac'],
      description: 'Role viewset',
    })
    .input(z.object({ uuid: z.uuid(), name: z.string().min(1).exactOptional() }))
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
    .input(z.object({ uuid: z.uuid(), pk: z.int() })),
  postRbacRolesUuidRemoveUser: oc
    .route({
      method: 'POST',
      path: '/rbac/roles/{uuid}/remove_user/',
      tags: ['rbac'],
      description: 'Remove user from role',
      successStatus: 204,
      successDescription: 'User removed',
    })
    .input(z.object({ uuid: z.uuid(), pk: z.int() })),
  getRbacRolesUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/rbac/roles/{uuid}/used_by/',
      tags: ['rbac'],
      description: 'Get a list of all objects that use this object',
    })
    .input(z.object({ uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getReportsExports: oc
    .route({ method: 'GET', path: '/reports/exports/', tags: ['reports'] })
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedDataExportListSchema),
  getReportsExportsId: oc
    .route({ method: 'GET', path: '/reports/exports/{id}/', tags: ['reports'] })
    .input(z.object({ id: z.uuid() }))
    .output(DataExportSchema),
  deleteReportsExportsId: oc
    .route({
      method: 'DELETE',
      path: '/reports/exports/{id}/',
      tags: ['reports'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(z.object({ id: z.uuid() })),
  getRequestsGrantRequests: oc
    .route({ method: 'GET', path: '/requests/grant-requests/', tags: ['requests'] })
    .input(
      z.object({
        agent_owner: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        created_by: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        status: RequestStatusSchema.exactOptional(),
      }),
    )
    .output(PaginatedGrantRequestListSchema),
  postRequestsGrantRequests: oc
    .route({ method: 'POST', path: '/requests/grant-requests/', tags: ['requests'] })
    .input(GrantRequestCreateRequestSchema)
    .output(LinkSchema),
  getRequestsGrantRequestsUuid: oc
    .route({ method: 'GET', path: '/requests/grant-requests/{uuid}/', tags: ['requests'] })
    .input(z.object({ uuid: z.uuid() }))
    .output(GrantRequestSchema),
  deleteRequestsGrantRequestsUuid: oc
    .route({
      method: 'DELETE',
      path: '/requests/grant-requests/{uuid}/',
      tags: ['requests'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(z.object({ uuid: z.uuid() })),
  patchRequestsGrantRequestsUuidFulfill: oc
    .route({
      method: 'PATCH',
      path: '/requests/grant-requests/{uuid}/fulfill/',
      tags: ['requests'],
      successStatus: 204,
      successDescription: 'Request fulfilled',
    })
    .input(
      z.object({
        uuid: z.uuid(),
        data: z.record(z.string(), z.any()).exactOptional(),
        status: RequestStatusSchema.exactOptional(),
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
    .input(z.object({ uuid: z.uuid() })),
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
      z.object({
        agent_owner: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        created_by: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        status: RequestStatusSchema.exactOptional(),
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
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rule: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
        target: z.uuid().exactOptional(),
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
    .input(z.object({ uuid: z.uuid() }))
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
      z.object({
        uuid: z.uuid(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        rule: z.uuid(),
        target: z.uuid(),
        expiry_pending: z
          .string()
          .min(1)
          .meta({
            description:
              'How long a request against this binding stays pending before it automatically lapses if not approved or denied.',
          })
          .exactOptional(),
        expiry_granted_max: z
          .string()
          .min(1)
          .meta({
            description: 'The maximum duration a grant approved against this binding can last.',
          })
          .exactOptional(),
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
    .input(z.object({ uuid: z.uuid() })),
  patchRequestsRuleBindingsUuid: oc
    .route({
      method: 'PATCH',
      path: '/requests/rule-bindings/{uuid}/',
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      z.object({
        uuid: z.uuid(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        rule: z.uuid().exactOptional(),
        target: z.uuid().exactOptional(),
        expiry_pending: z
          .string()
          .min(1)
          .meta({
            description:
              'How long a request against this binding stays pending before it automatically lapses if not approved or denied.',
          })
          .exactOptional(),
        expiry_granted_max: z
          .string()
          .min(1)
          .meta({
            description: 'The maximum duration a grant approved against this binding can last.',
          })
          .exactOptional(),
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
    .input(z.object({ uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getRequestsRuleChildBindings: oc
    .route({
      method: 'GET',
      path: '/requests/rule-child-bindings/',
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      z.object({
        binding: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        target: z.uuid().exactOptional(),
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
    .input(z.object({ uuid: z.uuid() }))
    .output(RequestRuleChildBindingSchema),
  putRequestsRuleChildBindingsUuid: oc
    .route({
      method: 'PUT',
      path: '/requests/rule-child-bindings/{uuid}/',
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(z.object({ uuid: z.uuid(), binding: z.uuid(), target: z.uuid() }))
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
    .input(z.object({ uuid: z.uuid() })),
  patchRequestsRuleChildBindingsUuid: oc
    .route({
      method: 'PATCH',
      path: '/requests/rule-child-bindings/{uuid}/',
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      z.object({
        uuid: z.uuid(),
        binding: z.uuid().exactOptional(),
        target: z.uuid().exactOptional(),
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
    .input(z.object({ uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getRequestsRules: oc
    .route({
      method: 'GET',
      path: '/requests/rules/',
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        request_flow__slug: z.string().exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ uuid: z.uuid() }))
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
      z.object({
        uuid: z.uuid(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        name: z.string().min(1),
        notification_transports: z.array(z.uuid()).exactOptional(),
        notification_mode: NotificationModeEnumSchema.exactOptional(),
        min_reviewers: z.int().min(0).max(32767).exactOptional(),
        min_reviewers_is_per_group: z.boolean().exactOptional(),
        request_flow: z.uuid().nullable().exactOptional(),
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
    .input(z.object({ uuid: z.uuid() })),
  patchRequestsRulesUuid: oc
    .route({
      method: 'PATCH',
      path: '/requests/rules/{uuid}/',
      tags: ['requests'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      z.object({
        uuid: z.uuid(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        name: z.string().min(1).exactOptional(),
        notification_transports: z.array(z.uuid()).exactOptional(),
        notification_mode: NotificationModeEnumSchema.exactOptional(),
        min_reviewers: z.int().min(0).max(32767).exactOptional(),
        min_reviewers_is_per_group: z.boolean().exactOptional(),
        request_flow: z.uuid().nullable().exactOptional(),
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
    .input(z.object({ uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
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
    .input(
      z.object({ format: FormatEnumSchema.exactOptional(), lang: LangEnumSchema.exactOptional() }),
    )
    .output(z.record(z.string(), z.any())),
  getSourcesAll: oc
    .route({
      method: 'GET',
      path: '/sources/all/',
      tags: ['sources'],
      description: 'Source Viewset',
    })
    .input(
      z.object({
        managed: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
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
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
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
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
  getSourcesAllSlugUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/all/{slug}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(z.array(UsedBySchema)),
  getSourcesAllTypes: oc
    .route({
      method: 'GET',
      path: '/sources/all/types/',
      tags: ['sources'],
      description: 'Get all creatable types',
    })
    .output(z.array(TypeCreateSchema)),
  getSourcesAllUserSettings: oc
    .route({
      method: 'GET',
      path: '/sources/all/user_settings/',
      tags: ['sources'],
      description: 'Get all sources the user can configure',
    })
    .output(z.array(UserSettingSchema)),
  getSourcesGroupConnectionsAll: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/all/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      z.object({
        group: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid(),
        identifier: z.string().min(1),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getSourcesGroupConnectionsKerberos: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/kerberos/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      z.object({
        group: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid(),
        identifier: z.string().min(1),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getSourcesGroupConnectionsLdap: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/ldap/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      z.object({
        group: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid(),
        identifier: z.string().min(1),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getSourcesGroupConnectionsOauth: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/oauth/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      z.object({
        group: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid(),
        identifier: z.string().min(1),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getSourcesGroupConnectionsPlex: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/plex/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      z.object({
        group: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid(),
        identifier: z.string().min(1),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getSourcesGroupConnectionsSaml: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/saml/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      z.object({
        group: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid(),
        identifier: z.string().min(1),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getSourcesGroupConnectionsTelegram: oc
    .route({
      method: 'GET',
      path: '/sources/group_connections/telegram/',
      tags: ['sources'],
      description: 'Group-source connection Viewset',
    })
    .input(
      z.object({
        group: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid(),
        identifier: z.string().min(1),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getSourcesKerberos: oc
    .route({
      method: 'GET',
      path: '/sources/kerberos/',
      tags: ['sources'],
      description: 'Kerberos Source Viewset',
    })
    .input(
      z.object({
        enabled: z.stringbool().exactOptional(),
        kadmin_type: KadminTypeEnumSchema.meta({
          description: 'KAdmin server type\n\n',
        }).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        password_login_update_internal_password: z.stringbool().exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        realm: z.string().exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        spnego_server_name: z.string().exactOptional(),
        sync_principal: z.string().exactOptional(),
        sync_users: z.stringbool().exactOptional(),
        sync_users_password: z.stringbool().exactOptional(),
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
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(KerberosSourceSchema),
  putSourcesKerberosSlug: oc
    .route({
      method: 'PUT',
      path: '/sources/kerberos/{slug}/',
      tags: ['sources'],
      description: 'Kerberos Source Viewset',
    })
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }),
        enabled: z.boolean().exactOptional(),
        promoted: z
          .boolean()
          .meta({
            description:
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          })
          .exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when authenticating existing users.' })
          .exactOptional(),
        enrollment_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when enrolling new users.' })
          .exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
        }).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
        icon: z.string().exactOptional(),
        group_matching_mode: GroupMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing group should be used or a new group created.',
        }).exactOptional(),
        realm: z.string().min(1).meta({ description: 'Kerberos realm' }),
        krb5_conf: z
          .string()
          .meta({ description: 'Custom krb5.conf to use. Uses the system one by default' })
          .exactOptional(),
        kadmin_type: KadminTypeEnumSchema.meta({
          description: 'KAdmin server type',
        }).exactOptional(),
        sync_users: z
          .boolean()
          .meta({ description: 'Sync users from Kerberos into authentik' })
          .exactOptional(),
        sync_users_password: z
          .boolean()
          .meta({ description: 'When a user changes their password, sync it back to Kerberos' })
          .exactOptional(),
        sync_principal: z
          .string()
          .meta({ description: 'Principal to authenticate to kadmin for sync.' })
          .exactOptional(),
        sync_password: z
          .string()
          .meta({ description: 'Password to authenticate to kadmin for sync', writeOnly: true })
          .exactOptional(),
        sync_keytab: z
          .string()
          .meta({
            description:
              'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
            writeOnly: true,
          })
          .exactOptional(),
        sync_ccache: z
          .string()
          .meta({
            description:
              'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
            writeOnly: true,
          })
          .exactOptional(),
        spnego_server_name: z
          .string()
          .meta({
            description:
              'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
          })
          .exactOptional(),
        spnego_keytab: z
          .string()
          .meta({
            description: 'SPNEGO keytab base64-encoded or path to keytab in the form FILE:path',
            writeOnly: true,
          })
          .exactOptional(),
        spnego_ccache: z
          .string()
          .meta({
            description: 'Credential cache to use for SPNEGO in form type:residual',
            writeOnly: true,
          })
          .exactOptional(),
        password_login_update_internal_password: z
          .boolean()
          .meta({
            description:
              'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
          })
          .exactOptional(),
        sync_outgoing_trigger_mode: SyncOutgoingTriggerModeEnumSchema.meta({
          description: 'When to trigger sync for outgoing providers',
        }).exactOptional(),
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
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
  patchSourcesKerberosSlug: oc
    .route({
      method: 'PATCH',
      path: '/sources/kerberos/{slug}/',
      tags: ['sources'],
      description: 'Kerberos Source Viewset',
    })
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        promoted: z
          .boolean()
          .meta({
            description:
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          })
          .exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when authenticating existing users.' })
          .exactOptional(),
        enrollment_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when enrolling new users.' })
          .exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
        }).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
        icon: z.string().exactOptional(),
        group_matching_mode: GroupMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing group should be used or a new group created.',
        }).exactOptional(),
        realm: z.string().min(1).meta({ description: 'Kerberos realm' }).exactOptional(),
        krb5_conf: z
          .string()
          .meta({ description: 'Custom krb5.conf to use. Uses the system one by default' })
          .exactOptional(),
        kadmin_type: KadminTypeEnumSchema.meta({
          description: 'KAdmin server type',
        }).exactOptional(),
        sync_users: z
          .boolean()
          .meta({ description: 'Sync users from Kerberos into authentik' })
          .exactOptional(),
        sync_users_password: z
          .boolean()
          .meta({ description: 'When a user changes their password, sync it back to Kerberos' })
          .exactOptional(),
        sync_principal: z
          .string()
          .meta({ description: 'Principal to authenticate to kadmin for sync.' })
          .exactOptional(),
        sync_password: z
          .string()
          .meta({ description: 'Password to authenticate to kadmin for sync', writeOnly: true })
          .exactOptional(),
        sync_keytab: z
          .string()
          .meta({
            description:
              'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
            writeOnly: true,
          })
          .exactOptional(),
        sync_ccache: z
          .string()
          .meta({
            description:
              'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
            writeOnly: true,
          })
          .exactOptional(),
        spnego_server_name: z
          .string()
          .meta({
            description:
              'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
          })
          .exactOptional(),
        spnego_keytab: z
          .string()
          .meta({
            description: 'SPNEGO keytab base64-encoded or path to keytab in the form FILE:path',
            writeOnly: true,
          })
          .exactOptional(),
        spnego_ccache: z
          .string()
          .meta({
            description: 'Credential cache to use for SPNEGO in form type:residual',
            writeOnly: true,
          })
          .exactOptional(),
        password_login_update_internal_password: z
          .boolean()
          .meta({
            description:
              'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
          })
          .exactOptional(),
        sync_outgoing_trigger_mode: SyncOutgoingTriggerModeEnumSchema.meta({
          description: 'When to trigger sync for outgoing providers',
        }).exactOptional(),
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
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(SyncStatusSchema),
  getSourcesKerberosSlugUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/kerberos/{slug}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(z.array(UsedBySchema)),
  getSourcesLdap: oc
    .route({
      method: 'GET',
      path: '/sources/ldap/',
      tags: ['sources'],
      description: 'LDAP Source Viewset',
    })
    .input(
      z.object({
        additional_group_dn: z.string().exactOptional(),
        additional_user_dn: z.string().exactOptional(),
        base_dn: z.string().exactOptional(),
        bind_cn: z.string().exactOptional(),
        client_certificate: z.uuid().exactOptional(),
        delete_not_found_objects: z.stringbool().exactOptional(),
        enabled: z.stringbool().exactOptional(),
        group_membership_field: z.string().exactOptional(),
        group_object_filter: z.string().exactOptional(),
        group_property_mappings: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        lookup_groups_from_user: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        object_uniqueness_field: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        password_login_update_internal_password: z.stringbool().exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        peer_certificate: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
        server_uri: z.string().exactOptional(),
        service_bind_method: ServiceBindMethodEnumSchema.meta({
          description: 'Authentication method used for LDAP synchronization and writeback.\n\n',
        }).exactOptional(),
        slug: z.string().exactOptional(),
        sni: z.stringbool().exactOptional(),
        start_tls: z.stringbool().exactOptional(),
        sync_group_hierarchy: z.stringbool().exactOptional(),
        sync_groups: z.stringbool().exactOptional(),
        sync_parent_group: z.uuid().exactOptional(),
        sync_users: z.stringbool().exactOptional(),
        sync_users_password: z.stringbool().exactOptional(),
        user_membership_attribute: z.string().exactOptional(),
        user_object_filter: z.string().exactOptional(),
        user_property_mappings: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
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
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(LDAPSourceSchema),
  putSourcesLdapSlug: oc
    .route({
      method: 'PUT',
      path: '/sources/ldap/{slug}/',
      tags: ['sources'],
      description: 'LDAP Source Viewset',
    })
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }),
        enabled: z.boolean().exactOptional(),
        promoted: z
          .boolean()
          .meta({
            description:
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          })
          .exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when authenticating existing users.' })
          .exactOptional(),
        enrollment_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when enrolling new users.' })
          .exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
        }).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
        icon: z.string().exactOptional(),
        server_uri: z.url().min(1),
        peer_certificate: z
          .uuid()
          .nullable()
          .meta({
            description:
              "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
          })
          .exactOptional(),
        client_certificate: z
          .uuid()
          .nullable()
          .meta({
            description:
              "Client certificate to authenticate against the LDAP Server's Certificate.",
          })
          .exactOptional(),
        bind_cn: z.string().exactOptional(),
        bind_password: z.string().meta({ writeOnly: true }).exactOptional(),
        service_bind_method: ServiceBindMethodEnumSchema.meta({
          description: 'Authentication method used for LDAP synchronization and writeback.',
        }).exactOptional(),
        start_tls: z.boolean().exactOptional(),
        sni: z.boolean().exactOptional(),
        base_dn: z.string().min(1),
        additional_user_dn: z
          .string()
          .meta({ description: 'Prepended to Base DN for User-queries.' })
          .exactOptional(),
        additional_group_dn: z
          .string()
          .meta({ description: 'Prepended to Base DN for Group-queries.' })
          .exactOptional(),
        user_object_filter: z
          .string()
          .min(1)
          .meta({ description: 'Consider Objects matching this filter to be Users.' })
          .exactOptional(),
        group_object_filter: z
          .string()
          .min(1)
          .meta({ description: 'Consider Objects matching this filter to be Groups.' })
          .exactOptional(),
        group_membership_field: z
          .string()
          .min(1)
          .meta({ description: 'Field which contains members of a group.' })
          .exactOptional(),
        user_membership_attribute: z
          .string()
          .min(1)
          .meta({ description: 'Attribute which matches the value of `group_membership_field`.' })
          .exactOptional(),
        object_uniqueness_field: z
          .string()
          .min(1)
          .meta({ description: 'Field which contains a unique Identifier.' })
          .exactOptional(),
        password_login_update_internal_password: z
          .boolean()
          .meta({ description: 'Update internal authentik password when login succeeds with LDAP' })
          .exactOptional(),
        sync_users: z.boolean().exactOptional(),
        sync_users_password: z
          .boolean()
          .meta({
            description:
              'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
          })
          .exactOptional(),
        sync_groups: z.boolean().exactOptional(),
        sync_parent_group: z.uuid().nullable().exactOptional(),
        lookup_groups_from_user: z
          .boolean()
          .meta({
            description:
              'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
          })
          .exactOptional(),
        delete_not_found_objects: z
          .boolean()
          .meta({
            description:
              'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
          })
          .exactOptional(),
        sync_outgoing_trigger_mode: SyncOutgoingTriggerModeEnumSchema.meta({
          description: 'When to trigger sync for outgoing providers',
        }).exactOptional(),
        sync_group_hierarchy: z
          .boolean()
          .meta({ description: 'Sync group parentage/hierarchy from LDAP directories.' })
          .exactOptional(),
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
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
  patchSourcesLdapSlug: oc
    .route({
      method: 'PATCH',
      path: '/sources/ldap/{slug}/',
      tags: ['sources'],
      description: 'LDAP Source Viewset',
    })
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        promoted: z
          .boolean()
          .meta({
            description:
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          })
          .exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when authenticating existing users.' })
          .exactOptional(),
        enrollment_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when enrolling new users.' })
          .exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
        }).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
        icon: z.string().exactOptional(),
        server_uri: z.url().min(1).exactOptional(),
        peer_certificate: z
          .uuid()
          .nullable()
          .meta({
            description:
              "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
          })
          .exactOptional(),
        client_certificate: z
          .uuid()
          .nullable()
          .meta({
            description:
              "Client certificate to authenticate against the LDAP Server's Certificate.",
          })
          .exactOptional(),
        bind_cn: z.string().exactOptional(),
        bind_password: z.string().meta({ writeOnly: true }).exactOptional(),
        service_bind_method: ServiceBindMethodEnumSchema.meta({
          description: 'Authentication method used for LDAP synchronization and writeback.',
        }).exactOptional(),
        start_tls: z.boolean().exactOptional(),
        sni: z.boolean().exactOptional(),
        base_dn: z.string().min(1).exactOptional(),
        additional_user_dn: z
          .string()
          .meta({ description: 'Prepended to Base DN for User-queries.' })
          .exactOptional(),
        additional_group_dn: z
          .string()
          .meta({ description: 'Prepended to Base DN for Group-queries.' })
          .exactOptional(),
        user_object_filter: z
          .string()
          .min(1)
          .meta({ description: 'Consider Objects matching this filter to be Users.' })
          .exactOptional(),
        group_object_filter: z
          .string()
          .min(1)
          .meta({ description: 'Consider Objects matching this filter to be Groups.' })
          .exactOptional(),
        group_membership_field: z
          .string()
          .min(1)
          .meta({ description: 'Field which contains members of a group.' })
          .exactOptional(),
        user_membership_attribute: z
          .string()
          .min(1)
          .meta({ description: 'Attribute which matches the value of `group_membership_field`.' })
          .exactOptional(),
        object_uniqueness_field: z
          .string()
          .min(1)
          .meta({ description: 'Field which contains a unique Identifier.' })
          .exactOptional(),
        password_login_update_internal_password: z
          .boolean()
          .meta({ description: 'Update internal authentik password when login succeeds with LDAP' })
          .exactOptional(),
        sync_users: z.boolean().exactOptional(),
        sync_users_password: z
          .boolean()
          .meta({
            description:
              'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
          })
          .exactOptional(),
        sync_groups: z.boolean().exactOptional(),
        sync_parent_group: z.uuid().nullable().exactOptional(),
        lookup_groups_from_user: z
          .boolean()
          .meta({
            description:
              'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
          })
          .exactOptional(),
        delete_not_found_objects: z
          .boolean()
          .meta({
            description:
              'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
          })
          .exactOptional(),
        sync_outgoing_trigger_mode: SyncOutgoingTriggerModeEnumSchema.meta({
          description: 'When to trigger sync for outgoing providers',
        }).exactOptional(),
        sync_group_hierarchy: z
          .boolean()
          .meta({ description: 'Sync group parentage/hierarchy from LDAP directories.' })
          .exactOptional(),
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
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(LDAPDebugSchema),
  getSourcesLdapSlugSyncStatus: oc
    .route({
      method: 'GET',
      path: '/sources/ldap/{slug}/sync/status/',
      tags: ['sources'],
      description: "Get provider's sync status",
    })
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(SyncStatusSchema),
  getSourcesLdapSlugUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/ldap/{slug}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(z.array(UsedBySchema)),
  getSourcesOauth: oc
    .route({
      method: 'GET',
      path: '/sources/oauth/',
      tags: ['sources'],
      description: 'Source Viewset',
    })
    .input(
      z.object({
        access_token_url: z.string().exactOptional(),
        additional_scopes: z.string().exactOptional(),
        authentication_flow: z.uuid().exactOptional(),
        authorization_url: z.string().exactOptional(),
        consumer_key: z.string().exactOptional(),
        enabled: z.stringbool().exactOptional(),
        enrollment_flow: z.uuid().exactOptional(),
        group_matching_mode: GroupMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing group should be used or a new group created.\n\n',
        }).exactOptional(),
        has_jwks: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        profile_url: z.string().exactOptional(),
        provider_type: z.string().exactOptional(),
        request_token_url: z.string().exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
        }).exactOptional(),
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
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(OAuthSourceSchema),
  putSourcesOauthSlug: oc
    .route({
      method: 'PUT',
      path: '/sources/oauth/{slug}/',
      tags: ['sources'],
      description: 'Source Viewset',
    })
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }),
        enabled: z.boolean().exactOptional(),
        promoted: z
          .boolean()
          .meta({
            description:
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          })
          .exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when authenticating existing users.' })
          .exactOptional(),
        enrollment_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when enrolling new users.' })
          .exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
        }).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
        icon: z.string().exactOptional(),
        group_matching_mode: GroupMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing group should be used or a new group created.',
        }).exactOptional(),
        provider_type: ProviderTypeEnumSchema,
        request_token_url: z
          .string()
          .nullable()
          .meta({
            description:
              'URL used to request the initial token. This URL is only required for OAuth 1.',
          })
          .exactOptional(),
        authorization_url: z
          .string()
          .nullable()
          .meta({ description: 'URL the user is redirect to to conest the flow.' })
          .exactOptional(),
        access_token_url: z
          .string()
          .nullable()
          .meta({ description: 'URL used by authentik to retrieve tokens.' })
          .exactOptional(),
        profile_url: z
          .string()
          .nullable()
          .meta({ description: 'URL used by authentik to get user information.' })
          .exactOptional(),
        pkce: PKCEMethodEnumSchema.exactOptional(),
        consumer_key: z.string().min(1),
        consumer_secret: z.string().meta({ writeOnly: true }).exactOptional(),
        additional_scopes: z.string().exactOptional(),
        oidc_well_known_url: z.string().exactOptional(),
        oidc_jwks_url: z.string().exactOptional(),
        oidc_jwks: z.record(z.string(), z.any()).exactOptional(),
        authorization_code_auth_method: AuthorizationCodeAuthMethodEnumSchema.meta({
          description:
            'How to perform authentication during an authorization_code token request flow',
        }).exactOptional(),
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
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
  patchSourcesOauthSlug: oc
    .route({
      method: 'PATCH',
      path: '/sources/oauth/{slug}/',
      tags: ['sources'],
      description: 'Source Viewset',
    })
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        promoted: z
          .boolean()
          .meta({
            description:
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          })
          .exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when authenticating existing users.' })
          .exactOptional(),
        enrollment_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when enrolling new users.' })
          .exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
        }).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
        icon: z.string().exactOptional(),
        group_matching_mode: GroupMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing group should be used or a new group created.',
        }).exactOptional(),
        provider_type: ProviderTypeEnumSchema.exactOptional(),
        request_token_url: z
          .string()
          .nullable()
          .meta({
            description:
              'URL used to request the initial token. This URL is only required for OAuth 1.',
          })
          .exactOptional(),
        authorization_url: z
          .string()
          .nullable()
          .meta({ description: 'URL the user is redirect to to conest the flow.' })
          .exactOptional(),
        access_token_url: z
          .string()
          .nullable()
          .meta({ description: 'URL used by authentik to retrieve tokens.' })
          .exactOptional(),
        profile_url: z
          .string()
          .nullable()
          .meta({ description: 'URL used by authentik to get user information.' })
          .exactOptional(),
        pkce: PKCEMethodEnumSchema.exactOptional(),
        consumer_key: z.string().min(1).exactOptional(),
        consumer_secret: z.string().meta({ writeOnly: true }).exactOptional(),
        additional_scopes: z.string().exactOptional(),
        oidc_well_known_url: z.string().exactOptional(),
        oidc_jwks_url: z.string().exactOptional(),
        oidc_jwks: z.record(z.string(), z.any()).exactOptional(),
        authorization_code_auth_method: AuthorizationCodeAuthMethodEnumSchema.meta({
          description:
            'How to perform authentication during an authorization_code token request flow',
        }).exactOptional(),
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
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(z.array(UsedBySchema)),
  getSourcesOauthSourceTypes: oc
    .route({
      method: 'GET',
      path: '/sources/oauth/source_types/',
      tags: ['sources'],
      description:
        "Get all creatable source types. If ?name is set, only returns the type for <name>.\nIf <name> isn't found, returns the default type.",
    })
    .input(z.object({ name: z.string().exactOptional() }))
    .output(z.array(SourceTypeSchema)),
  getSourcesPlex: oc
    .route({
      method: 'GET',
      path: '/sources/plex/',
      tags: ['sources'],
      description: 'Plex source Viewset',
    })
    .input(
      z.object({
        allow_friends: z.stringbool().exactOptional(),
        authentication_flow: z.uuid().exactOptional(),
        client_id: z.string().exactOptional(),
        enabled: z.stringbool().exactOptional(),
        enrollment_flow: z.uuid().exactOptional(),
        group_matching_mode: GroupMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing group should be used or a new group created.\n\n',
        }).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
        }).exactOptional(),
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
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(PlexSourceSchema),
  putSourcesPlexSlug: oc
    .route({
      method: 'PUT',
      path: '/sources/plex/{slug}/',
      tags: ['sources'],
      description: 'Plex source Viewset',
    })
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }),
        enabled: z.boolean().exactOptional(),
        promoted: z
          .boolean()
          .meta({
            description:
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          })
          .exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when authenticating existing users.' })
          .exactOptional(),
        enrollment_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when enrolling new users.' })
          .exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
        }).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
        icon: z.string().exactOptional(),
        group_matching_mode: GroupMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing group should be used or a new group created.',
        }).exactOptional(),
        client_id: z
          .string()
          .min(1)
          .meta({ description: 'Client identifier used to talk to Plex.' })
          .exactOptional(),
        allowed_servers: z
          .array(z.string().min(1))
          .meta({
            description:
              'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
          })
          .exactOptional(),
        allow_friends: z
          .boolean()
          .meta({ description: "Allow friends to authenticate, even if you don't share a server." })
          .exactOptional(),
        plex_token: z.string().min(1).meta({ description: 'Plex token used to check friends' }),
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
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
  patchSourcesPlexSlug: oc
    .route({
      method: 'PATCH',
      path: '/sources/plex/{slug}/',
      tags: ['sources'],
      description: 'Plex source Viewset',
    })
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        promoted: z
          .boolean()
          .meta({
            description:
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          })
          .exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when authenticating existing users.' })
          .exactOptional(),
        enrollment_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when enrolling new users.' })
          .exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
        }).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
        icon: z.string().exactOptional(),
        group_matching_mode: GroupMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing group should be used or a new group created.',
        }).exactOptional(),
        client_id: z
          .string()
          .min(1)
          .meta({ description: 'Client identifier used to talk to Plex.' })
          .exactOptional(),
        allowed_servers: z
          .array(z.string().min(1))
          .meta({
            description:
              'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
          })
          .exactOptional(),
        allow_friends: z
          .boolean()
          .meta({ description: "Allow friends to authenticate, even if you don't share a server." })
          .exactOptional(),
        plex_token: z
          .string()
          .min(1)
          .meta({ description: 'Plex token used to check friends' })
          .exactOptional(),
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
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(z.array(UsedBySchema)),
  postSourcesPlexRedeemToken: oc
    .route({
      method: 'POST',
      path: '/sources/plex/redeem_token/',
      tags: ['sources'],
      description:
        "Redeem a plex token, check it's access to resources against what's allowed\nfor the source, and redirect to an authentication/enrollment flow.",
    })
    .input(z.object({ slug: z.string().exactOptional(), plex_token: z.string().min(1) }))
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
    .input(z.object({ slug: z.string().exactOptional(), plex_token: z.string().min(1) })),
  getSourcesSaml: oc
    .route({
      method: 'GET',
      path: '/sources/saml/',
      tags: ['sources'],
      description: 'SAMLSource Viewset',
    })
    .input(
      z.object({
        allow_idp_initiated: z.stringbool().exactOptional(),
        authentication_flow: z.uuid().exactOptional(),
        binding_type: BindingTypeEnumSchema.exactOptional(),
        digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
        enabled: z.stringbool().exactOptional(),
        enrollment_flow: z.uuid().exactOptional(),
        force_authn: z.stringbool().exactOptional(),
        issuer_override: z.string().exactOptional(),
        managed: z.string().exactOptional(),
        name: z.string().exactOptional(),
        name_id_policy: SAMLNameIDPolicyEnumSchema.meta({
          description:
            'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.\n\n',
        }).exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        pre_authentication_flow: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
        signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
        signed_assertion: z.stringbool().exactOptional(),
        signed_response: z.stringbool().exactOptional(),
        signing_kp: z.uuid().exactOptional(),
        slo_url: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        sso_url: z.string().exactOptional(),
        temporary_user_delete_after: z.string().exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
        }).exactOptional(),
        verification_kp: z.uuid().exactOptional(),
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
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(SAMLSourceSchema),
  putSourcesSamlSlug: oc
    .route({
      method: 'PUT',
      path: '/sources/saml/{slug}/',
      tags: ['sources'],
      description: 'SAMLSource Viewset',
    })
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }),
        enabled: z.boolean().exactOptional(),
        promoted: z
          .boolean()
          .meta({
            description:
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          })
          .exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when authenticating existing users.' })
          .exactOptional(),
        enrollment_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when enrolling new users.' })
          .exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
        }).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
        icon: z.string().exactOptional(),
        group_matching_mode: GroupMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing group should be used or a new group created.',
        }).exactOptional(),
        pre_authentication_flow: z.uuid().meta({ description: 'Flow used before authentication.' }),
        issuer_override: z
          .string()
          .meta({ description: 'Also known as Entity ID. Defaults to the Metadata URL.' })
          .exactOptional(),
        sso_url: z
          .url()
          .min(1)
          .meta({ description: 'URL that the initial Login request is sent to.' }),
        slo_url: z
          .url()
          .nullable()
          .meta({ description: 'Optional URL if your IDP supports Single-Logout.' })
          .exactOptional(),
        allow_idp_initiated: z
          .boolean()
          .meta({
            description:
              'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
          })
          .exactOptional(),
        force_authn: z
          .boolean()
          .meta({
            description:
              'When enabled, the IdP will re-authenticate the user even if a session exists.',
          })
          .exactOptional(),
        name_id_policy: SAMLNameIDPolicyEnumSchema.meta({
          description:
            'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.',
        }).exactOptional(),
        binding_type: BindingTypeEnumSchema.exactOptional(),
        verification_kp: z
          .uuid()
          .nullable()
          .meta({
            description:
              "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
          })
          .exactOptional(),
        signing_kp: z
          .uuid()
          .nullable()
          .meta({
            description: 'Keypair used to sign outgoing Responses going to the Identity Provider.',
          })
          .exactOptional(),
        digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
        signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
        temporary_user_delete_after: z
          .string()
          .min(1)
          .meta({
            description:
              "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
          })
          .exactOptional(),
        encryption_kp: z
          .uuid()
          .nullable()
          .meta({
            description:
              'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
          })
          .exactOptional(),
        signed_assertion: z.boolean().exactOptional(),
        signed_response: z.boolean().exactOptional(),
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
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
  patchSourcesSamlSlug: oc
    .route({
      method: 'PATCH',
      path: '/sources/saml/{slug}/',
      tags: ['sources'],
      description: 'SAMLSource Viewset',
    })
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        promoted: z
          .boolean()
          .meta({
            description:
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          })
          .exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when authenticating existing users.' })
          .exactOptional(),
        enrollment_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when enrolling new users.' })
          .exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
        }).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
        icon: z.string().exactOptional(),
        group_matching_mode: GroupMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing group should be used or a new group created.',
        }).exactOptional(),
        pre_authentication_flow: z
          .uuid()
          .meta({ description: 'Flow used before authentication.' })
          .exactOptional(),
        issuer_override: z
          .string()
          .meta({ description: 'Also known as Entity ID. Defaults to the Metadata URL.' })
          .exactOptional(),
        sso_url: z
          .url()
          .min(1)
          .meta({ description: 'URL that the initial Login request is sent to.' })
          .exactOptional(),
        slo_url: z
          .url()
          .nullable()
          .meta({ description: 'Optional URL if your IDP supports Single-Logout.' })
          .exactOptional(),
        allow_idp_initiated: z
          .boolean()
          .meta({
            description:
              'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
          })
          .exactOptional(),
        force_authn: z
          .boolean()
          .meta({
            description:
              'When enabled, the IdP will re-authenticate the user even if a session exists.',
          })
          .exactOptional(),
        name_id_policy: SAMLNameIDPolicyEnumSchema.meta({
          description:
            'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.',
        }).exactOptional(),
        binding_type: BindingTypeEnumSchema.exactOptional(),
        verification_kp: z
          .uuid()
          .nullable()
          .meta({
            description:
              "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
          })
          .exactOptional(),
        signing_kp: z
          .uuid()
          .nullable()
          .meta({
            description: 'Keypair used to sign outgoing Responses going to the Identity Provider.',
          })
          .exactOptional(),
        digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
        signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
        temporary_user_delete_after: z
          .string()
          .min(1)
          .meta({
            description:
              "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
          })
          .exactOptional(),
        encryption_kp: z
          .uuid()
          .nullable()
          .meta({
            description:
              'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
          })
          .exactOptional(),
        signed_assertion: z.boolean().exactOptional(),
        signed_response: z.boolean().exactOptional(),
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
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(SAMLMetadataSchema),
  getSourcesSamlSlugUsedBy: oc
    .route({
      method: 'GET',
      path: '/sources/saml/{slug}/used_by/',
      tags: ['sources'],
      description: 'Get a list of all objects that use this object',
    })
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(z.array(UsedBySchema)),
  getSourcesScim: oc
    .route({
      method: 'GET',
      path: '/sources/scim/',
      tags: ['sources'],
      description: 'SCIMSource Viewset',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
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
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(SCIMSourceSchema),
  putSourcesScimSlug: oc
    .route({
      method: 'PUT',
      path: '/sources/scim/{slug}/',
      tags: ['sources'],
      description: 'SCIMSource Viewset',
    })
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }),
        enabled: z.boolean().exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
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
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
  patchSourcesScimSlug: oc
    .route({
      method: 'PATCH',
      path: '/sources/scim/{slug}/',
      tags: ['sources'],
      description: 'SCIMSource Viewset',
    })
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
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
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(z.array(UsedBySchema)),
  getSourcesScimGroups: oc
    .route({
      method: 'GET',
      path: '/sources/scim_groups/',
      tags: ['sources'],
      description: 'SCIMSourceGroup Viewset',
    })
    .input(
      z.object({
        group__group_uuid: z.uuid().exactOptional(),
        group__name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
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
    .input(z.object({ id: z.string() }))
    .output(SCIMSourceGroupSchema),
  putSourcesScimGroupsId: oc
    .route({
      method: 'PUT',
      path: '/sources/scim_groups/{id}/',
      tags: ['sources'],
      description: 'SCIMSourceGroup Viewset',
    })
    .input(
      z.object({
        id: z.string(),
        external_id: z.string().min(1),
        group: z.uuid(),
        source: z.uuid(),
        attributes: z.record(z.string(), z.any()).exactOptional(),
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
    .input(z.object({ id: z.string() })),
  patchSourcesScimGroupsId: oc
    .route({
      method: 'PATCH',
      path: '/sources/scim_groups/{id}/',
      tags: ['sources'],
      description: 'SCIMSourceGroup Viewset',
    })
    .input(
      z.object({
        id: z.string(),
        external_id: z.string().min(1).exactOptional(),
        group: z.uuid().exactOptional(),
        source: z.uuid().exactOptional(),
        attributes: z.record(z.string(), z.any()).exactOptional(),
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
    .input(z.object({ id: z.string() }))
    .output(z.array(UsedBySchema)),
  getSourcesScimUsers: oc
    .route({
      method: 'GET',
      path: '/sources/scim_users/',
      tags: ['sources'],
      description: 'SCIMSourceUser Viewset',
    })
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
        user__id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        user__username: z.string().exactOptional(),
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
    .input(z.object({ id: z.string() }))
    .output(SCIMSourceUserSchema),
  putSourcesScimUsersId: oc
    .route({
      method: 'PUT',
      path: '/sources/scim_users/{id}/',
      tags: ['sources'],
      description: 'SCIMSourceUser Viewset',
    })
    .input(
      z.object({
        id: z.string(),
        external_id: z.string().min(1),
        user: z.int(),
        source: z.uuid(),
        attributes: z.record(z.string(), z.any()).exactOptional(),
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
    .input(z.object({ id: z.string() })),
  patchSourcesScimUsersId: oc
    .route({
      method: 'PATCH',
      path: '/sources/scim_users/{id}/',
      tags: ['sources'],
      description: 'SCIMSourceUser Viewset',
    })
    .input(
      z.object({
        id: z.string(),
        external_id: z.string().min(1).exactOptional(),
        user: z.int().exactOptional(),
        source: z.uuid().exactOptional(),
        attributes: z.record(z.string(), z.any()).exactOptional(),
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
    .input(z.object({ id: z.string() }))
    .output(z.array(UsedBySchema)),
  getSourcesTelegram: oc
    .route({
      method: 'GET',
      path: '/sources/telegram/',
      tags: ['sources'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      z.object({
        authentication_flow: z.uuid().exactOptional(),
        bot_username: z.string().exactOptional(),
        enabled: z.stringbool().exactOptional(),
        enrollment_flow: z.uuid().exactOptional(),
        group_matching_mode: GroupMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing group should be used or a new group created.\n\n',
        }).exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        request_message_access: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.\n\n',
        }).exactOptional(),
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
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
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
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }),
        enabled: z.boolean().exactOptional(),
        promoted: z
          .boolean()
          .meta({
            description:
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          })
          .exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when authenticating existing users.' })
          .exactOptional(),
        enrollment_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when enrolling new users.' })
          .exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
        }).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
        icon: z.string().exactOptional(),
        bot_username: z.string().min(1).meta({ description: 'Telegram bot username' }),
        bot_token: z.string().min(1).meta({ description: 'Telegram bot token', writeOnly: true }),
        request_message_access: z
          .boolean()
          .meta({ description: 'Request access to send messages from your bot.' })
          .exactOptional(),
        pre_authentication_flow: z.uuid().meta({ description: 'Flow used before authentication.' }),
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
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    ),
  patchSourcesTelegramSlug: oc
    .route({
      method: 'PATCH',
      path: '/sources/telegram/{slug}/',
      tags: ['sources'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
    })
    .input(
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        promoted: z
          .boolean()
          .meta({
            description:
              'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
          })
          .exactOptional(),
        authentication_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when authenticating existing users.' })
          .exactOptional(),
        enrollment_flow: z
          .uuid()
          .nullable()
          .meta({ description: 'Flow to use when enrolling new users.' })
          .exactOptional(),
        user_property_mappings: z.array(z.uuid()).exactOptional(),
        group_property_mappings: z.array(z.uuid()).exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        user_matching_mode: UserMatchingModeEnumSchema.meta({
          description:
            'How the source determines if an existing user should be authenticated or a new user enrolled.',
        }).exactOptional(),
        user_path_template: z.string().min(1).exactOptional(),
        icon: z.string().exactOptional(),
        bot_username: z
          .string()
          .min(1)
          .meta({ description: 'Telegram bot username' })
          .exactOptional(),
        bot_token: z
          .string()
          .min(1)
          .meta({ description: 'Telegram bot token', writeOnly: true })
          .exactOptional(),
        request_message_access: z
          .boolean()
          .meta({ description: 'Request access to send messages from your bot.' })
          .exactOptional(),
        pre_authentication_flow: z
          .uuid()
          .meta({ description: 'Flow used before authentication.' })
          .exactOptional(),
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
      z.object({
        slug: z.string().meta({ description: 'Internal source name, used in URLs.' }),
        id: z.int(),
        first_name: z.string().min(1).max(255).exactOptional(),
        last_name: z.string().min(1).max(255).exactOptional(),
        username: z.string().min(1).max(255).exactOptional(),
        photo_url: z.url().min(1).exactOptional(),
        auth_date: z.int(),
        hash: z.string().min(1).max(64),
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
    .input(
      z.object({ slug: z.string().meta({ description: 'Internal source name, used in URLs.' }) }),
    )
    .output(z.array(UsedBySchema)),
  getSourcesUserConnectionsAll: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/all/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
        user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid(),
        identifier: z.string().min(1),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getSourcesUserConnectionsKerberos: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/kerberos/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
        user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid(),
        identifier: z.string().min(1),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getSourcesUserConnectionsLdap: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/ldap/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
        user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid(),
        identifier: z.string().min(1),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getSourcesUserConnectionsOauth: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/oauth/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
        user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid(),
        identifier: z.string().min(1),
        access_token: z.string().nullable().meta({ writeOnly: true }).exactOptional(),
        expires: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
        access_token: z.string().nullable().meta({ writeOnly: true }).exactOptional(),
        expires: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getSourcesUserConnectionsPlex: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/plex/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
        user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid(),
        identifier: z.string().min(1),
        plex_token: z.string().min(1).meta({ writeOnly: true }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
        plex_token: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getSourcesUserConnectionsSaml: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/saml/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
        user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid(),
        identifier: z.string().min(1),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getSourcesUserConnectionsTelegram: oc
    .route({
      method: 'GET',
      path: '/sources/user_connections/telegram/',
      tags: ['sources'],
      description: 'User-source connection Viewset',
    })
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        source__slug: z.string().exactOptional(),
        user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid(),
        identifier: z.string().min(1),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        source: z.uuid().exactOptional(),
        identifier: z.string().min(1).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(UsedBySchema)),
  getSsfStreams: oc
    .route({
      method: 'GET',
      path: '/ssf/streams/',
      tags: ['ssf'],
      description: 'SSFStream Viewset',
    })
    .input(
      z.object({
        delivery_method: DeliveryMethodEnumSchema.exactOptional(),
        endpoint_url: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ uuid: z.uuid() }))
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
    .input(z.object({ uuid: z.uuid() })),
  getStagesAccountLockdown: oc
    .route({
      method: 'GET',
      path: '/stages/account_lockdown/',
      tags: ['stages'],
      description: 'AccountLockdownStage Viewset',
    })
    .input(
      z.object({
        deactivate_user: z.stringbool().exactOptional(),
        delete_sessions: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        revoke_tokens: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
        self_service_completion_flow: z.uuid().exactOptional(),
        set_unusable_password: z.stringbool().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(AccountLockdownStageSchema),
  putStagesAccountLockdownStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/account_lockdown/{stage_uuid}/',
      tags: ['stages'],
      description: 'AccountLockdownStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        deactivate_user: z
          .boolean()
          .meta({ description: 'Deactivate the user account (set is_active to False)' })
          .exactOptional(),
        set_unusable_password: z
          .boolean()
          .meta({ description: 'Set an unusable password for the user' })
          .exactOptional(),
        delete_sessions: z
          .boolean()
          .meta({ description: 'Delete all active sessions for the user' })
          .exactOptional(),
        revoke_tokens: z
          .boolean()
          .meta({
            description:
              'Revoke all tokens for the user (API, app password, recovery, verification, OAuth)',
          })
          .exactOptional(),
        self_service_completion_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              "Flow to redirect users to after self-service lockdown. This flow should not require authentication since the user's session is deleted.",
          })
          .exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() })),
  patchStagesAccountLockdownStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/account_lockdown/{stage_uuid}/',
      tags: ['stages'],
      description: 'AccountLockdownStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        deactivate_user: z
          .boolean()
          .meta({ description: 'Deactivate the user account (set is_active to False)' })
          .exactOptional(),
        set_unusable_password: z
          .boolean()
          .meta({ description: 'Set an unusable password for the user' })
          .exactOptional(),
        delete_sessions: z
          .boolean()
          .meta({ description: 'Delete all active sessions for the user' })
          .exactOptional(),
        revoke_tokens: z
          .boolean()
          .meta({
            description:
              'Revoke all tokens for the user (API, app password, recovery, verification, OAuth)',
          })
          .exactOptional(),
        self_service_completion_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              "Flow to redirect users to after self-service lockdown. This flow should not require authentication since the user's session is deleted.",
          })
          .exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getStagesAll: oc
    .route({ method: 'GET', path: '/stages/all/', tags: ['stages'], description: 'Stage Viewset' })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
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
    .input(z.object({ stage_uuid: z.uuid() })),
  getStagesAllStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/all/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getStagesAllTypes: oc
    .route({
      method: 'GET',
      path: '/stages/all/types/',
      tags: ['stages'],
      description: 'Get all creatable types',
    })
    .output(z.array(TypeCreateSchema)),
  getStagesAllUserSettings: oc
    .route({
      method: 'GET',
      path: '/stages/all/user_settings/',
      tags: ['stages'],
      description: 'Get all stages the user can configure',
    })
    .output(z.array(UserSettingSchema)),
  getStagesAuthenticatorDuo: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/duo/',
      tags: ['stages'],
      description: 'AuthenticatorDuoStage Viewset',
    })
    .input(
      z.object({
        api_hostname: z.string().exactOptional(),
        client_id: z.string().exactOptional(),
        configure_flow: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(AuthenticatorDuoStageSchema),
  putStagesAuthenticatorDuoStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/authenticator/duo/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorDuoStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        configure_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          })
          .exactOptional(),
        friendly_name: z.string().exactOptional(),
        client_id: z.string().min(1),
        client_secret: z.string().min(1).meta({ writeOnly: true }),
        api_hostname: z.string().min(1),
        admin_integration_key: z.string().exactOptional(),
        admin_secret_key: z.string().meta({ writeOnly: true }).exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() })),
  patchStagesAuthenticatorDuoStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/authenticator/duo/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorDuoStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        configure_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          })
          .exactOptional(),
        friendly_name: z.string().exactOptional(),
        client_id: z.string().min(1).exactOptional(),
        client_secret: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
        api_hostname: z.string().min(1).exactOptional(),
        admin_integration_key: z.string().exactOptional(),
        admin_secret_key: z.string().meta({ writeOnly: true }).exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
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
      z.object({
        stage_uuid: z.uuid(),
        duo_user_id: z.string().min(1),
        username: z.string().min(1),
      }),
    ),
  postStagesAuthenticatorDuoStageUuidImportDevicesAutomatic: oc
    .route({
      method: 'POST',
      path: '/stages/authenticator/duo/{stage_uuid}/import_devices_automatic/',
      tags: ['stages'],
      description: 'Import duo devices into authentik',
    })
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(AuthenticatorDuoStageDeviceImportResponseSchema),
  getStagesAuthenticatorDuoStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/duo/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getStagesAuthenticatorEmail: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/email/',
      tags: ['stages'],
      description: 'AuthenticatorEmailStage Viewset',
    })
    .input(
      z.object({
        configure_flow: z.uuid().exactOptional(),
        friendly_name: z.string().exactOptional(),
        from_address: z.string().exactOptional(),
        host: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        password: z.string().exactOptional(),
        port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
        subject: z.string().exactOptional(),
        template: z.string().exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        token_expiry: z.string().exactOptional(),
        use_global_settings: z.stringbool().exactOptional(),
        use_ssl: z.stringbool().exactOptional(),
        use_tls: z.stringbool().exactOptional(),
        username: z.string().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(AuthenticatorEmailStageSchema),
  putStagesAuthenticatorEmailStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/authenticator/email/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorEmailStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        configure_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          })
          .exactOptional(),
        friendly_name: z.string().exactOptional(),
        use_global_settings: z
          .boolean()
          .meta({
            description:
              'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
          })
          .exactOptional(),
        host: z.string().min(1).exactOptional(),
        port: z.int().min(-2147483648).max(2147483647).exactOptional(),
        username: z.string().exactOptional(),
        password: z.string().meta({ writeOnly: true }).exactOptional(),
        use_tls: z.boolean().exactOptional(),
        use_ssl: z.boolean().exactOptional(),
        timeout: z.int().min(-2147483648).max(2147483647).exactOptional(),
        from_address: z.email().min(1).max(254).exactOptional(),
        subject: z.string().min(1).exactOptional(),
        token_expiry: z
          .string()
          .min(1)
          .meta({
            description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
          })
          .exactOptional(),
        template: z.string().min(1).exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() })),
  patchStagesAuthenticatorEmailStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/authenticator/email/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorEmailStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        configure_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          })
          .exactOptional(),
        friendly_name: z.string().exactOptional(),
        use_global_settings: z
          .boolean()
          .meta({
            description:
              'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
          })
          .exactOptional(),
        host: z.string().min(1).exactOptional(),
        port: z.int().min(-2147483648).max(2147483647).exactOptional(),
        username: z.string().exactOptional(),
        password: z.string().meta({ writeOnly: true }).exactOptional(),
        use_tls: z.boolean().exactOptional(),
        use_ssl: z.boolean().exactOptional(),
        timeout: z.int().min(-2147483648).max(2147483647).exactOptional(),
        from_address: z.email().min(1).max(254).exactOptional(),
        subject: z.string().min(1).exactOptional(),
        token_expiry: z
          .string()
          .min(1)
          .meta({
            description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
          })
          .exactOptional(),
        template: z.string().min(1).exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getStagesAuthenticatorEndpointGdtc: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/endpoint_gdtc/',
      tags: ['stages'],
      description: 'AuthenticatorEndpointGDTCStage Viewset',
    })
    .input(
      z.object({
        configure_flow: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(AuthenticatorEndpointGDTCStageSchema),
  putStagesAuthenticatorEndpointGdtcStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/authenticator/endpoint_gdtc/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorEndpointGDTCStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        configure_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          })
          .exactOptional(),
        friendly_name: z.string().exactOptional(),
        credentials: z.record(z.string(), z.any()),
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
    .input(z.object({ stage_uuid: z.uuid() })),
  patchStagesAuthenticatorEndpointGdtcStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/authenticator/endpoint_gdtc/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorEndpointGDTCStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        configure_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          })
          .exactOptional(),
        friendly_name: z.string().exactOptional(),
        credentials: z.record(z.string(), z.any()).exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getStagesAuthenticatorSms: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/sms/',
      tags: ['stages'],
      description: 'AuthenticatorSMSStage Viewset',
    })
    .input(
      z.object({
        account_sid: z.string().exactOptional(),
        auth: z.string().exactOptional(),
        auth_password: z.string().exactOptional(),
        auth_type: AuthTypeEnumSchema.exactOptional(),
        configure_flow: z.uuid().exactOptional(),
        friendly_name: z.string().exactOptional(),
        from_number: z.string().exactOptional(),
        mapping: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider: ProviderEnumSchema.exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
        verify_only: z.stringbool().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(AuthenticatorSMSStageSchema),
  putStagesAuthenticatorSmsStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/authenticator/sms/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorSMSStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        configure_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          })
          .exactOptional(),
        friendly_name: z.string().exactOptional(),
        provider: ProviderEnumSchema,
        from_number: z.string().min(1),
        account_sid: z.string().min(1),
        auth: z.string().min(1).meta({ writeOnly: true }),
        auth_password: z.string().meta({ writeOnly: true }).exactOptional(),
        auth_type: AuthTypeEnumSchema.exactOptional(),
        verify_only: z
          .boolean()
          .meta({
            description:
              'When enabled, the Phone number is only used during enrollment to verify the users authenticity. Only a hash of the phone number is saved to ensure it is not reused in the future.',
          })
          .exactOptional(),
        mapping: z
          .uuid()
          .nullable()
          .meta({ description: 'Optionally modify the payload being sent to custom providers.' })
          .exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() })),
  patchStagesAuthenticatorSmsStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/authenticator/sms/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorSMSStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        configure_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          })
          .exactOptional(),
        friendly_name: z.string().exactOptional(),
        provider: ProviderEnumSchema.exactOptional(),
        from_number: z.string().min(1).exactOptional(),
        account_sid: z.string().min(1).exactOptional(),
        auth: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
        auth_password: z.string().meta({ writeOnly: true }).exactOptional(),
        auth_type: AuthTypeEnumSchema.exactOptional(),
        verify_only: z
          .boolean()
          .meta({
            description:
              'When enabled, the Phone number is only used during enrollment to verify the users authenticity. Only a hash of the phone number is saved to ensure it is not reused in the future.',
          })
          .exactOptional(),
        mapping: z
          .uuid()
          .nullable()
          .meta({ description: 'Optionally modify the payload being sent to custom providers.' })
          .exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getStagesAuthenticatorStatic: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/static/',
      tags: ['stages'],
      description: 'AuthenticatorStaticStage Viewset',
    })
    .input(
      z.object({
        configure_flow: z.uuid().exactOptional(),
        friendly_name: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
        token_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        token_length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(AuthenticatorStaticStageSchema),
  putStagesAuthenticatorStaticStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/authenticator/static/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorStaticStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        configure_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          })
          .exactOptional(),
        friendly_name: z.string().exactOptional(),
        token_count: z.int().min(0).max(2147483647).exactOptional(),
        token_length: z.int().min(0).max(100).exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() })),
  patchStagesAuthenticatorStaticStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/authenticator/static/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorStaticStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        configure_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          })
          .exactOptional(),
        friendly_name: z.string().exactOptional(),
        token_count: z.int().min(0).max(2147483647).exactOptional(),
        token_length: z.int().min(0).max(100).exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getStagesAuthenticatorTotp: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/totp/',
      tags: ['stages'],
      description: 'AuthenticatorTOTPStage Viewset',
    })
    .input(
      z.object({
        configure_flow: z.uuid().exactOptional(),
        digits: DigitsEnumSchema.exactOptional(),
        friendly_name: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(AuthenticatorTOTPStageSchema),
  putStagesAuthenticatorTotpStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/authenticator/totp/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorTOTPStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        configure_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          })
          .exactOptional(),
        friendly_name: z.string().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() })),
  patchStagesAuthenticatorTotpStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/authenticator/totp/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorTOTPStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        configure_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          })
          .exactOptional(),
        friendly_name: z.string().exactOptional(),
        digits: DigitsEnumSchema.exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getStagesAuthenticatorValidate: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/validate/',
      tags: ['stages'],
      description: 'AuthenticatorValidateStage Viewset',
    })
    .input(
      z.object({
        configuration_stages: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        not_configured_action: NotConfiguredActionEnumSchema.exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(AuthenticatorValidateStageSchema),
  putStagesAuthenticatorValidateStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/authenticator/validate/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorValidateStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        not_configured_action: NotConfiguredActionEnumSchema.exactOptional(),
        device_classes: z
          .array(DeviceClassesEnumSchema)
          .meta({ description: 'Device classes which can be used to authenticate' })
          .exactOptional(),
        configuration_stages: z
          .array(z.uuid())
          .meta({
            description:
              "Stages used to configure Authenticator when user doesn't have any compatible devices. After this configuration Stage passes, the user is not prompted again.",
          })
          .exactOptional(),
        last_auth_threshold: z
          .string()
          .min(1)
          .meta({
            description:
              "If any of the user's device has been used within this threshold, this stage will be skipped",
          })
          .exactOptional(),
        webauthn_user_verification: UserVerificationEnumSchema.meta({
          description: 'Enforce user verification for WebAuthn devices.',
        }).exactOptional(),
        webauthn_hints: z.array(WebAuthnHintEnumSchema).exactOptional(),
        webauthn_additional_accepted_origins: z
          .array(z.string().min(1))
          .meta({
            description: 'Additional trusted origins for WebAuthn authentication. Matched exactly.',
          })
          .exactOptional(),
        webauthn_allowed_device_types: z.array(z.uuid()).exactOptional(),
        email_otp_throttling_factor: z.number().exactOptional(),
        sms_otp_throttling_factor: z.number().exactOptional(),
        totp_otp_throttling_factor: z.number().exactOptional(),
        static_otp_throttling_factor: z.number().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() })),
  patchStagesAuthenticatorValidateStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/authenticator/validate/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorValidateStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        not_configured_action: NotConfiguredActionEnumSchema.exactOptional(),
        device_classes: z
          .array(DeviceClassesEnumSchema)
          .meta({ description: 'Device classes which can be used to authenticate' })
          .exactOptional(),
        configuration_stages: z
          .array(z.uuid())
          .meta({
            description:
              "Stages used to configure Authenticator when user doesn't have any compatible devices. After this configuration Stage passes, the user is not prompted again.",
          })
          .exactOptional(),
        last_auth_threshold: z
          .string()
          .min(1)
          .meta({
            description:
              "If any of the user's device has been used within this threshold, this stage will be skipped",
          })
          .exactOptional(),
        webauthn_user_verification: UserVerificationEnumSchema.meta({
          description: 'Enforce user verification for WebAuthn devices.',
        }).exactOptional(),
        webauthn_hints: z.array(WebAuthnHintEnumSchema).exactOptional(),
        webauthn_additional_accepted_origins: z
          .array(z.string().min(1))
          .meta({
            description: 'Additional trusted origins for WebAuthn authentication. Matched exactly.',
          })
          .exactOptional(),
        webauthn_allowed_device_types: z.array(z.uuid()).exactOptional(),
        email_otp_throttling_factor: z.number().exactOptional(),
        sms_otp_throttling_factor: z.number().exactOptional(),
        totp_otp_throttling_factor: z.number().exactOptional(),
        static_otp_throttling_factor: z.number().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getStagesAuthenticatorWebauthn: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/webauthn/',
      tags: ['stages'],
      description: 'AuthenticatorWebAuthnStage Viewset',
    })
    .input(
      z.object({
        authenticator_attachment: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            AuthenticatorAttachmentEnumSchema.nullable(),
          )
          .exactOptional(),
        configure_flow: z.uuid().exactOptional(),
        device_type_restrictions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        max_attempts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resident_key_requirement: UserVerificationEnumSchema.exactOptional(),
        search: z.string().exactOptional(),
        user_verification: UserVerificationEnumSchema.exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(AuthenticatorWebAuthnStageSchema),
  putStagesAuthenticatorWebauthnStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/authenticator/webauthn/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorWebAuthnStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        configure_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          })
          .exactOptional(),
        friendly_name: z.string().exactOptional(),
        user_verification: UserVerificationEnumSchema.exactOptional(),
        authenticator_attachment: AuthenticatorAttachmentEnumSchema.nullable().exactOptional(),
        resident_key_requirement: UserVerificationEnumSchema.exactOptional(),
        hints: z.array(WebAuthnHintEnumSchema).exactOptional(),
        additional_accepted_origins: z
          .array(z.string().min(1))
          .meta({
            description: 'Additional trusted origins for WebAuthn registration. Matched exactly.',
          })
          .exactOptional(),
        device_type_restrictions: z.array(z.uuid()).exactOptional(),
        max_attempts: z.int().min(0).max(2147483647).exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() })),
  patchStagesAuthenticatorWebauthnStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/authenticator/webauthn/{stage_uuid}/',
      tags: ['stages'],
      description: 'AuthenticatorWebAuthnStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        configure_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          })
          .exactOptional(),
        friendly_name: z.string().exactOptional(),
        user_verification: UserVerificationEnumSchema.exactOptional(),
        authenticator_attachment: AuthenticatorAttachmentEnumSchema.nullable().exactOptional(),
        resident_key_requirement: UserVerificationEnumSchema.exactOptional(),
        hints: z.array(WebAuthnHintEnumSchema).exactOptional(),
        additional_accepted_origins: z
          .array(z.string().min(1))
          .meta({
            description: 'Additional trusted origins for WebAuthn registration. Matched exactly.',
          })
          .exactOptional(),
        device_type_restrictions: z.array(z.uuid()).exactOptional(),
        max_attempts: z.int().min(0).max(2147483647).exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getStagesAuthenticatorWebauthnDeviceTypes: oc
    .route({
      method: 'GET',
      path: '/stages/authenticator/webauthn_device_types/',
      tags: ['stages'],
      description: 'WebAuthnDeviceType Viewset',
    })
    .input(
      z.object({
        aaguid: z.uuid().exactOptional(),
        description: z.string().exactOptional(),
        icon: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ aaguid: z.uuid() }))
    .output(WebAuthnDeviceTypeSchema),
  getStagesCaptcha: oc
    .route({
      method: 'GET',
      path: '/stages/captcha/',
      tags: ['stages'],
      description: 'CaptchaStage Viewset',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        public_key: z.string().exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(CaptchaStageSchema),
  putStagesCaptchaStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/captcha/{stage_uuid}/',
      tags: ['stages'],
      description: 'CaptchaStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        public_key: z
          .string()
          .min(1)
          .meta({ description: 'Public key, acquired your captcha Provider.' }),
        private_key: z
          .string()
          .min(1)
          .meta({ description: 'Private key, acquired your captcha Provider.', writeOnly: true }),
        js_url: z.string().min(1).exactOptional(),
        api_url: z.string().min(1).exactOptional(),
        request_content_type: RequestContentTypeEnumSchema.exactOptional(),
        interactive: z.boolean().exactOptional(),
        score_min_threshold: z.number().exactOptional(),
        score_max_threshold: z.number().exactOptional(),
        error_on_invalid_score: z
          .boolean()
          .meta({
            description:
              'When enabled and the received captcha score is outside of the given threshold, the stage will show an error message. When not enabled, the flow will continue, but the data from the captcha will be available in the context for policy decisions',
          })
          .exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() })),
  patchStagesCaptchaStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/captcha/{stage_uuid}/',
      tags: ['stages'],
      description: 'CaptchaStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        public_key: z
          .string()
          .min(1)
          .meta({ description: 'Public key, acquired your captcha Provider.' })
          .exactOptional(),
        private_key: z
          .string()
          .min(1)
          .meta({ description: 'Private key, acquired your captcha Provider.', writeOnly: true })
          .exactOptional(),
        js_url: z.string().min(1).exactOptional(),
        api_url: z.string().min(1).exactOptional(),
        request_content_type: RequestContentTypeEnumSchema.exactOptional(),
        interactive: z.boolean().exactOptional(),
        score_min_threshold: z.number().exactOptional(),
        score_max_threshold: z.number().exactOptional(),
        error_on_invalid_score: z
          .boolean()
          .meta({
            description:
              'When enabled and the received captcha score is outside of the given threshold, the stage will show an error message. When not enabled, the flow will continue, but the data from the captcha will be available in the context for policy decisions',
          })
          .exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getStagesConsent: oc
    .route({
      method: 'GET',
      path: '/stages/consent/',
      tags: ['stages'],
      description: 'ConsentStage Viewset',
    })
    .input(
      z.object({
        consent_expire_in: z.string().exactOptional(),
        mode: ConsentModeEnumSchema.exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(ConsentStageSchema),
  putStagesConsentStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/consent/{stage_uuid}/',
      tags: ['stages'],
      description: 'ConsentStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        mode: ConsentModeEnumSchema.exactOptional(),
        consent_expire_in: z
          .string()
          .min(1)
          .meta({
            description:
              'Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() })),
  patchStagesConsentStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/consent/{stage_uuid}/',
      tags: ['stages'],
      description: 'ConsentStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        mode: ConsentModeEnumSchema.exactOptional(),
        consent_expire_in: z
          .string()
          .min(1)
          .meta({
            description:
              'Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getStagesDeny: oc
    .route({
      method: 'GET',
      path: '/stages/deny/',
      tags: ['stages'],
      description: 'DenyStage Viewset',
    })
    .input(
      z.object({
        deny_message: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(DenyStageSchema),
  putStagesDenyStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/deny/{stage_uuid}/',
      tags: ['stages'],
      description: 'DenyStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        deny_message: z.string().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() })),
  patchStagesDenyStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/deny/{stage_uuid}/',
      tags: ['stages'],
      description: 'DenyStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        deny_message: z.string().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getStagesDummy: oc
    .route({
      method: 'GET',
      path: '/stages/dummy/',
      tags: ['stages'],
      description: 'DummyStage Viewset',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
        throw_error: z.stringbool().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(DummyStageSchema),
  putStagesDummyStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/dummy/{stage_uuid}/',
      tags: ['stages'],
      description: 'DummyStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        throw_error: z.boolean().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() })),
  patchStagesDummyStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/dummy/{stage_uuid}/',
      tags: ['stages'],
      description: 'DummyStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        throw_error: z.boolean().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getStagesEmail: oc
    .route({
      method: 'GET',
      path: '/stages/email/',
      tags: ['stages'],
      description: 'EmailStage Viewset',
    })
    .input(
      z.object({
        activate_user_on_success: z.stringbool().exactOptional(),
        from_address: z.string().exactOptional(),
        host: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        subject: z.string().exactOptional(),
        template: z.string().exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        token_expiry: z.string().exactOptional(),
        use_global_settings: z.stringbool().exactOptional(),
        use_ssl: z.stringbool().exactOptional(),
        use_tls: z.stringbool().exactOptional(),
        username: z.string().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(EmailStageSchema),
  putStagesEmailStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/email/{stage_uuid}/',
      tags: ['stages'],
      description: 'EmailStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        use_global_settings: z
          .boolean()
          .meta({
            description:
              'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
          })
          .exactOptional(),
        host: z.string().min(1).exactOptional(),
        port: z.int().min(-2147483648).max(2147483647).exactOptional(),
        username: z.string().exactOptional(),
        password: z.string().meta({ writeOnly: true }).exactOptional(),
        use_tls: z.boolean().exactOptional(),
        use_ssl: z.boolean().exactOptional(),
        timeout: z.int().min(-2147483648).max(2147483647).exactOptional(),
        from_address: z.email().min(1).max(254).exactOptional(),
        token_expiry: z
          .string()
          .min(1)
          .meta({
            description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
          })
          .exactOptional(),
        subject: z.string().min(1).exactOptional(),
        template: z.string().min(1).exactOptional(),
        activate_user_on_success: z
          .boolean()
          .meta({ description: 'Activate users upon completion of stage.' })
          .exactOptional(),
        recovery_max_attempts: z.int().min(0).max(2147483647).exactOptional(),
        recovery_cache_timeout: z
          .string()
          .min(1)
          .meta({
            description:
              'The time window used to count recent account recovery attempts. If the number of attempts exceed recovery_max_attempts within this period, further attempts will be rate-limited. (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() })),
  patchStagesEmailStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/email/{stage_uuid}/',
      tags: ['stages'],
      description: 'EmailStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        use_global_settings: z
          .boolean()
          .meta({
            description:
              'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
          })
          .exactOptional(),
        host: z.string().min(1).exactOptional(),
        port: z.int().min(-2147483648).max(2147483647).exactOptional(),
        username: z.string().exactOptional(),
        password: z.string().meta({ writeOnly: true }).exactOptional(),
        use_tls: z.boolean().exactOptional(),
        use_ssl: z.boolean().exactOptional(),
        timeout: z.int().min(-2147483648).max(2147483647).exactOptional(),
        from_address: z.email().min(1).max(254).exactOptional(),
        token_expiry: z
          .string()
          .min(1)
          .meta({
            description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
          })
          .exactOptional(),
        subject: z.string().min(1).exactOptional(),
        template: z.string().min(1).exactOptional(),
        activate_user_on_success: z
          .boolean()
          .meta({ description: 'Activate users upon completion of stage.' })
          .exactOptional(),
        recovery_max_attempts: z.int().min(0).max(2147483647).exactOptional(),
        recovery_cache_timeout: z
          .string()
          .min(1)
          .meta({
            description:
              'The time window used to count recent account recovery attempts. If the number of attempts exceed recovery_max_attempts within this period, further attempts will be rate-limited. (Format: hours=1;minutes=2;seconds=3).',
          })
          .exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getStagesEmailTemplates: oc
    .route({
      method: 'GET',
      path: '/stages/email/templates/',
      tags: ['stages'],
      description: 'Get all available templates, including custom templates',
    })
    .output(z.array(TypeCreateSchema)),
  getStagesEndpoints: oc
    .route({
      method: 'GET',
      path: '/stages/endpoints/',
      tags: ['stages'],
      description: 'EndpointStage Viewset',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(EndpointStageSchema),
  putStagesEndpointsStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/endpoints/{stage_uuid}/',
      tags: ['stages'],
      description: 'EndpointStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        connector: z.uuid(),
        mode: StageModeEnumSchema.exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() })),
  patchStagesEndpointsStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/endpoints/{stage_uuid}/',
      tags: ['stages'],
      description: 'EndpointStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        connector: z.uuid().exactOptional(),
        mode: StageModeEnumSchema.exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getStagesIdentification: oc
    .route({
      method: 'GET',
      path: '/stages/identification/',
      tags: ['stages'],
      description: 'IdentificationStage Viewset',
    })
    .input(
      z.object({
        captcha_stage: z.uuid().exactOptional(),
        case_insensitive_matching: z.stringbool().exactOptional(),
        enrollment_flow: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        password_stage: z.uuid().exactOptional(),
        passwordless_flow: z.uuid().exactOptional(),
        recovery_flow: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
        show_matched_user: z.stringbool().exactOptional(),
        show_source_labels: z.stringbool().exactOptional(),
        webauthn_stage: z.uuid().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(IdentificationStageSchema),
  putStagesIdentificationStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/identification/{stage_uuid}/',
      tags: ['stages'],
      description: 'IdentificationStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        user_fields: z
          .array(UserFieldsEnumSchema)
          .meta({
            description:
              'Fields of the user object to match against. (Hold shift to select multiple options)',
          })
          .exactOptional(),
        password_stage: z
          .uuid()
          .nullable()
          .meta({
            description:
              'When set, shows a password field, instead of showing the password field as separate step.',
          })
          .exactOptional(),
        captcha_stage: z
          .uuid()
          .nullable()
          .meta({
            description:
              'When set, adds functionality exactly like a Captcha stage, but baked into the Identification stage.',
          })
          .exactOptional(),
        case_insensitive_matching: z
          .boolean()
          .meta({
            description: 'When enabled, user fields are matched regardless of their casing.',
          })
          .exactOptional(),
        show_matched_user: z
          .boolean()
          .meta({
            description:
              "When a valid username/email has been entered, and this option is enabled, the user's username and avatar will be shown. Otherwise, the text that the user entered will be shown",
          })
          .exactOptional(),
        enrollment_flow: z
          .uuid()
          .nullable()
          .meta({
            description: 'Optional enrollment flow, which is linked at the bottom of the page.',
          })
          .exactOptional(),
        recovery_flow: z
          .uuid()
          .nullable()
          .meta({
            description: 'Optional recovery flow, which is linked at the bottom of the page.',
          })
          .exactOptional(),
        passwordless_flow: z
          .uuid()
          .nullable()
          .meta({
            description: 'Optional passwordless flow, which is linked at the bottom of the page.',
          })
          .exactOptional(),
        sources: z
          .array(z.uuid())
          .meta({ description: 'Specify which sources should be shown.' })
          .exactOptional(),
        show_source_labels: z.boolean().exactOptional(),
        pretend_user_exists: z
          .boolean()
          .meta({
            description:
              'When enabled, the stage will succeed and continue even when incorrect user info is entered.',
          })
          .exactOptional(),
        enable_remember_me: z
          .boolean()
          .meta({
            description:
              "Show the user the 'Remember me on this device' toggle, allowing repeat users to skip straight to entering their password.",
          })
          .exactOptional(),
        webauthn_stage: z
          .uuid()
          .nullable()
          .meta({
            description:
              'When set, and conditional WebAuthn is available, allow the user to use their passkey as a first factor.',
          })
          .exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() })),
  patchStagesIdentificationStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/identification/{stage_uuid}/',
      tags: ['stages'],
      description: 'IdentificationStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        user_fields: z
          .array(UserFieldsEnumSchema)
          .meta({
            description:
              'Fields of the user object to match against. (Hold shift to select multiple options)',
          })
          .exactOptional(),
        password_stage: z
          .uuid()
          .nullable()
          .meta({
            description:
              'When set, shows a password field, instead of showing the password field as separate step.',
          })
          .exactOptional(),
        captcha_stage: z
          .uuid()
          .nullable()
          .meta({
            description:
              'When set, adds functionality exactly like a Captcha stage, but baked into the Identification stage.',
          })
          .exactOptional(),
        case_insensitive_matching: z
          .boolean()
          .meta({
            description: 'When enabled, user fields are matched regardless of their casing.',
          })
          .exactOptional(),
        show_matched_user: z
          .boolean()
          .meta({
            description:
              "When a valid username/email has been entered, and this option is enabled, the user's username and avatar will be shown. Otherwise, the text that the user entered will be shown",
          })
          .exactOptional(),
        enrollment_flow: z
          .uuid()
          .nullable()
          .meta({
            description: 'Optional enrollment flow, which is linked at the bottom of the page.',
          })
          .exactOptional(),
        recovery_flow: z
          .uuid()
          .nullable()
          .meta({
            description: 'Optional recovery flow, which is linked at the bottom of the page.',
          })
          .exactOptional(),
        passwordless_flow: z
          .uuid()
          .nullable()
          .meta({
            description: 'Optional passwordless flow, which is linked at the bottom of the page.',
          })
          .exactOptional(),
        sources: z
          .array(z.uuid())
          .meta({ description: 'Specify which sources should be shown.' })
          .exactOptional(),
        show_source_labels: z.boolean().exactOptional(),
        pretend_user_exists: z
          .boolean()
          .meta({
            description:
              'When enabled, the stage will succeed and continue even when incorrect user info is entered.',
          })
          .exactOptional(),
        enable_remember_me: z
          .boolean()
          .meta({
            description:
              "Show the user the 'Remember me on this device' toggle, allowing repeat users to skip straight to entering their password.",
          })
          .exactOptional(),
        webauthn_stage: z
          .uuid()
          .nullable()
          .meta({
            description:
              'When set, and conditional WebAuthn is available, allow the user to use their passkey as a first factor.',
          })
          .exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getStagesInvitationInvitations: oc
    .route({
      method: 'GET',
      path: '/stages/invitation/invitations/',
      tags: ['stages'],
      description: 'Invitation Viewset',
    })
    .input(
      z.object({
        created_by__username: z.string().exactOptional(),
        expires: z.iso.datetime({ offset: true }).exactOptional(),
        flow__slug: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ invite_uuid: z.uuid() }))
    .output(InvitationSchema),
  putStagesInvitationInvitationsInviteUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/invitation/invitations/{invite_uuid}/',
      tags: ['stages'],
      description: 'Invitation Viewset',
    })
    .input(
      z.object({
        invite_uuid: z.uuid(),
        name: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1),
        expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        fixed_data: z.record(z.string(), z.any()).exactOptional(),
        single_use: z
          .boolean()
          .meta({ description: 'When enabled, the invitation will be deleted after usage.' })
          .exactOptional(),
        flow: z
          .uuid()
          .nullable()
          .meta({ description: 'When set, only the configured flow can use this invitation.' })
          .exactOptional(),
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
    .input(z.object({ invite_uuid: z.uuid() })),
  patchStagesInvitationInvitationsInviteUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/invitation/invitations/{invite_uuid}/',
      tags: ['stages'],
      description: 'Invitation Viewset',
    })
    .input(
      z.object({
        invite_uuid: z.uuid(),
        name: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .exactOptional(),
        expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        fixed_data: z.record(z.string(), z.any()).exactOptional(),
        single_use: z
          .boolean()
          .meta({ description: 'When enabled, the invitation will be deleted after usage.' })
          .exactOptional(),
        flow: z
          .uuid()
          .nullable()
          .meta({ description: 'When set, only the configured flow can use this invitation.' })
          .exactOptional(),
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
      z.object({
        invite_uuid: z.uuid(),
        email_addresses: z.array(z.any()),
        cc_addresses: z.array(z.any()).exactOptional(),
        bcc_addresses: z.array(z.any()).exactOptional(),
        template: z.string().min(1).default('invitation').exactOptional(),
      }),
    ),
  getStagesInvitationInvitationsInviteUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/invitation/invitations/{invite_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(z.object({ invite_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getStagesInvitationStages: oc
    .route({
      method: 'GET',
      path: '/stages/invitation/stages/',
      tags: ['stages'],
      description: 'InvitationStage Viewset',
    })
    .input(
      z.object({
        continue_flow_without_invitation: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        no_flows: z.stringbool().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(InvitationStageSchema),
  putStagesInvitationStagesStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/invitation/stages/{stage_uuid}/',
      tags: ['stages'],
      description: 'InvitationStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        continue_flow_without_invitation: z
          .boolean()
          .meta({
            description:
              'If this flag is set, this Stage will jump to the next Stage when no Invitation is given. By default this Stage will cancel the Flow when no invitation is given.',
          })
          .exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() })),
  patchStagesInvitationStagesStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/invitation/stages/{stage_uuid}/',
      tags: ['stages'],
      description: 'InvitationStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        continue_flow_without_invitation: z
          .boolean()
          .meta({
            description:
              'If this flag is set, this Stage will jump to the next Stage when no Invitation is given. By default this Stage will cancel the Flow when no invitation is given.',
          })
          .exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getStagesMtls: oc
    .route({
      method: 'GET',
      path: '/stages/mtls/',
      tags: ['stages'],
      description: 'MutualTLSStage Viewset',
    })
    .input(
      z.object({
        cert_attribute: CertAttributeEnumSchema.exactOptional(),
        certificate_authorities: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        mode: StageModeEnumSchema.exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
        user_attribute: UserAttributeEnumSchema.exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(MutualTLSStageSchema),
  putStagesMtlsStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/mtls/{stage_uuid}/',
      tags: ['stages'],
      description: 'MutualTLSStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        mode: StageModeEnumSchema,
        certificate_authorities: z
          .array(z.uuid())
          .meta({
            description:
              'Configure certificate authorities to validate the certificate against. This option has a higher priority than the `client_certificate` option on `Brand`.',
          })
          .exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() })),
  patchStagesMtlsStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/mtls/{stage_uuid}/',
      tags: ['stages'],
      description: 'MutualTLSStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        mode: StageModeEnumSchema.exactOptional(),
        certificate_authorities: z
          .array(z.uuid())
          .meta({
            description:
              'Configure certificate authorities to validate the certificate against. This option has a higher priority than the `client_certificate` option on `Brand`.',
          })
          .exactOptional(),
        cert_attribute: CertAttributeEnumSchema.exactOptional(),
        user_attribute: UserAttributeEnumSchema.exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getStagesPassword: oc
    .route({
      method: 'GET',
      path: '/stages/password/',
      tags: ['stages'],
      description: 'PasswordStage Viewset',
    })
    .input(
      z.object({
        allow_show_password: z.stringbool().exactOptional(),
        configure_flow: z.uuid().exactOptional(),
        failed_attempts_before_cancel: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        failed_attempts_before_lockout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(PasswordStageSchema),
  putStagesPasswordStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/password/{stage_uuid}/',
      tags: ['stages'],
      description: 'PasswordStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        backends: z
          .array(BackendsEnumSchema)
          .meta({ description: 'Selection of backends to test the password against.' }),
        configure_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          })
          .exactOptional(),
        failed_attempts_before_cancel: z
          .int()
          .min(-2147483648)
          .max(2147483647)
          .meta({
            description:
              "How many attempts a user has before the flow is canceled. This only cancels the flow, it does not lock the user's password.",
          })
          .exactOptional(),
        failed_attempts_before_lockout: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({
            description:
              "How many consecutive failed attempts lock the user's password until an administrator unlocks it. Set to 0 to never lock.",
          })
          .exactOptional(),
        last_attempt_warning_message: z
          .string()
          .meta({
            description:
              'Warning shown when the user has one password attempt remaining. Leave blank to show no warning.',
          })
          .exactOptional(),
        lockout_message: z
          .string()
          .meta({
            description:
              "Message shown when the user's password has been locked. Leave blank to show a generic authentication error.",
          })
          .exactOptional(),
        allow_show_password: z
          .boolean()
          .meta({
            description:
              "When enabled, provides a 'show password' button with the password input field.",
          })
          .exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() })),
  patchStagesPasswordStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/password/{stage_uuid}/',
      tags: ['stages'],
      description: 'PasswordStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        backends: z
          .array(BackendsEnumSchema)
          .meta({ description: 'Selection of backends to test the password against.' })
          .exactOptional(),
        configure_flow: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
          })
          .exactOptional(),
        failed_attempts_before_cancel: z
          .int()
          .min(-2147483648)
          .max(2147483647)
          .meta({
            description:
              "How many attempts a user has before the flow is canceled. This only cancels the flow, it does not lock the user's password.",
          })
          .exactOptional(),
        failed_attempts_before_lockout: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({
            description:
              "How many consecutive failed attempts lock the user's password until an administrator unlocks it. Set to 0 to never lock.",
          })
          .exactOptional(),
        last_attempt_warning_message: z
          .string()
          .meta({
            description:
              'Warning shown when the user has one password attempt remaining. Leave blank to show no warning.',
          })
          .exactOptional(),
        lockout_message: z
          .string()
          .meta({
            description:
              "Message shown when the user's password has been locked. Leave blank to show a generic authentication error.",
          })
          .exactOptional(),
        allow_show_password: z
          .boolean()
          .meta({
            description:
              "When enabled, provides a 'show password' button with the password input field.",
          })
          .exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getStagesPromptPrompts: oc
    .route({
      method: 'GET',
      path: '/stages/prompt/prompts/',
      tags: ['stages'],
      description: 'Prompt Viewset',
    })
    .input(
      z.object({
        field_key: z.string().exactOptional(),
        label: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        placeholder: z.string().exactOptional(),
        search: z.string().exactOptional(),
        type: PromptTypeEnumSchema.exactOptional(),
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
    .input(z.object({ prompt_uuid: z.uuid() }))
    .output(PromptSchema),
  putStagesPromptPromptsPromptUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/prompt/prompts/{prompt_uuid}/',
      tags: ['stages'],
      description: 'Prompt Viewset',
    })
    .input(
      z.object({
        prompt_uuid: z.uuid(),
        name: z.string().min(1),
        field_key: z
          .string()
          .min(1)
          .meta({ description: 'Name of the form field, also used to store the value' }),
        label: z.string().min(1),
        type: PromptTypeEnumSchema,
        required: z.boolean().exactOptional(),
        placeholder: z
          .string()
          .meta({
            description:
              'Optionally provide a short hint that describes the expected input value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple choices.',
          })
          .exactOptional(),
        initial_value: z
          .string()
          .meta({
            description:
              'Optionally pre-fill the input with an initial value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple default choices.',
          })
          .exactOptional(),
        order: z.int().min(-2147483648).max(2147483647).exactOptional(),
        sub_text: z.string().exactOptional(),
        placeholder_expression: z.boolean().exactOptional(),
        initial_value_expression: z.boolean().exactOptional(),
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
    .input(z.object({ prompt_uuid: z.uuid() })),
  patchStagesPromptPromptsPromptUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/prompt/prompts/{prompt_uuid}/',
      tags: ['stages'],
      description: 'Prompt Viewset',
    })
    .input(
      z.object({
        prompt_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        field_key: z
          .string()
          .min(1)
          .meta({ description: 'Name of the form field, also used to store the value' })
          .exactOptional(),
        label: z.string().min(1).exactOptional(),
        type: PromptTypeEnumSchema.exactOptional(),
        required: z.boolean().exactOptional(),
        placeholder: z
          .string()
          .meta({
            description:
              'Optionally provide a short hint that describes the expected input value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple choices.',
          })
          .exactOptional(),
        initial_value: z
          .string()
          .meta({
            description:
              'Optionally pre-fill the input with an initial value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple default choices.',
          })
          .exactOptional(),
        order: z.int().min(-2147483648).max(2147483647).exactOptional(),
        sub_text: z.string().exactOptional(),
        placeholder_expression: z.boolean().exactOptional(),
        initial_value_expression: z.boolean().exactOptional(),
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
    .input(z.object({ prompt_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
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
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
        validation_policies: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(PromptStageSchema),
  putStagesPromptStagesStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/prompt/stages/{stage_uuid}/',
      tags: ['stages'],
      description: 'PromptStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        fields: z.array(z.uuid()),
        validation_policies: z.array(z.uuid()).exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() })),
  patchStagesPromptStagesStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/prompt/stages/{stage_uuid}/',
      tags: ['stages'],
      description: 'PromptStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        fields: z.array(z.uuid()).exactOptional(),
        validation_policies: z.array(z.uuid()).exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getStagesRedirect: oc
    .route({
      method: 'GET',
      path: '/stages/redirect/',
      tags: ['stages'],
      description: 'RedirectStage Viewset',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(RedirectStageSchema),
  putStagesRedirectStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/redirect/{stage_uuid}/',
      tags: ['stages'],
      description: 'RedirectStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        keep_context: z.boolean().exactOptional(),
        mode: RedirectStageModeEnumSchema,
        target_static: z.string().exactOptional(),
        target_flow: z.uuid().nullable().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() })),
  patchStagesRedirectStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/redirect/{stage_uuid}/',
      tags: ['stages'],
      description: 'RedirectStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        keep_context: z.boolean().exactOptional(),
        mode: RedirectStageModeEnumSchema.exactOptional(),
        target_static: z.string().exactOptional(),
        target_flow: z.uuid().nullable().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getStagesSource: oc
    .route({
      method: 'GET',
      path: '/stages/source/',
      tags: ['stages'],
      description: 'SourceStage Viewset',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resume_timeout: z.string().exactOptional(),
        search: z.string().exactOptional(),
        source: z.uuid().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(SourceStageSchema),
  putStagesSourceStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/source/{stage_uuid}/',
      tags: ['stages'],
      description: 'SourceStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        source: z.uuid(),
        resume_timeout: z
          .string()
          .min(1)
          .meta({
            description:
              'Amount of time a user can take to return from the source to continue the flow (Format: hours=-1;minutes=-2;seconds=-3)',
          })
          .exactOptional(),
        resume_on_match_failures: z
          .array(ResumeOnMatchFailuresEnumSchema)
          .meta({
            description: 'Source matching failure reasons for which the flow should resume.',
          })
          .exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() })),
  patchStagesSourceStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/source/{stage_uuid}/',
      tags: ['stages'],
      description: 'SourceStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        source: z.uuid().exactOptional(),
        resume_timeout: z
          .string()
          .min(1)
          .meta({
            description:
              'Amount of time a user can take to return from the source to continue the flow (Format: hours=-1;minutes=-2;seconds=-3)',
          })
          .exactOptional(),
        resume_on_match_failures: z
          .array(ResumeOnMatchFailuresEnumSchema)
          .meta({
            description: 'Source matching failure reasons for which the flow should resume.',
          })
          .exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getStagesUserDelete: oc
    .route({
      method: 'GET',
      path: '/stages/user_delete/',
      tags: ['stages'],
      description: 'UserDeleteStage Viewset',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(UserDeleteStageSchema),
  putStagesUserDeleteStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/user_delete/{stage_uuid}/',
      tags: ['stages'],
      description: 'UserDeleteStage Viewset',
    })
    .input(z.object({ stage_uuid: z.uuid(), name: z.string().min(1) }))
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
    .input(z.object({ stage_uuid: z.uuid() })),
  patchStagesUserDeleteStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/user_delete/{stage_uuid}/',
      tags: ['stages'],
      description: 'UserDeleteStage Viewset',
    })
    .input(z.object({ stage_uuid: z.uuid(), name: z.string().min(1).exactOptional() }))
    .output(UserDeleteStageSchema),
  getStagesUserDeleteStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/user_delete/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getStagesUserLogin: oc
    .route({
      method: 'GET',
      path: '/stages/user_login/',
      tags: ['stages'],
      description: 'UserLoginStage Viewset',
    })
    .input(
      z.object({
        geoip_binding: GeoipBindingEnumSchema.meta({
          description: 'Bind sessions created by this stage to the configured GeoIP location\n\n',
        }).exactOptional(),
        name: z.string().exactOptional(),
        network_binding: NetworkBindingEnumSchema.meta({
          description: 'Bind sessions created by this stage to the configured network\n\n',
        }).exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        remember_device: z.string().exactOptional(),
        remember_me_offset: z.string().exactOptional(),
        search: z.string().exactOptional(),
        session_duration: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
        terminate_other_sessions: z.stringbool().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(UserLoginStageSchema),
  putStagesUserLoginStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/user_login/{stage_uuid}/',
      tags: ['stages'],
      description: 'UserLoginStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        session_duration: z
          .string()
          .min(1)
          .meta({
            description:
              'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
          })
          .exactOptional(),
        terminate_other_sessions: z
          .boolean()
          .meta({ description: 'Terminate all other sessions of the user logging in.' })
          .exactOptional(),
        remember_me_offset: z
          .string()
          .min(1)
          .meta({
            description:
              'Offset the session will be extended by when the user picks the remember me option. Default of 0 means that the remember me option will not be shown. (Format: hours=-1;minutes=-2;seconds=-3)',
          })
          .exactOptional(),
        network_binding: NetworkBindingEnumSchema.meta({
          description: 'Bind sessions created by this stage to the configured network',
        }).exactOptional(),
        geoip_binding: GeoipBindingEnumSchema.meta({
          description: 'Bind sessions created by this stage to the configured GeoIP location',
        }).exactOptional(),
        remember_device: z
          .string()
          .min(1)
          .meta({
            description:
              'When set to a non-zero value, authentik will save a cookie with a longer expiry,to remember the device the user is logging in from. (Format: hours=-1;minutes=-2;seconds=-3)',
          })
          .exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() })),
  patchStagesUserLoginStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/user_login/{stage_uuid}/',
      tags: ['stages'],
      description: 'UserLoginStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        session_duration: z
          .string()
          .min(1)
          .meta({
            description:
              'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
          })
          .exactOptional(),
        terminate_other_sessions: z
          .boolean()
          .meta({ description: 'Terminate all other sessions of the user logging in.' })
          .exactOptional(),
        remember_me_offset: z
          .string()
          .min(1)
          .meta({
            description:
              'Offset the session will be extended by when the user picks the remember me option. Default of 0 means that the remember me option will not be shown. (Format: hours=-1;minutes=-2;seconds=-3)',
          })
          .exactOptional(),
        network_binding: NetworkBindingEnumSchema.meta({
          description: 'Bind sessions created by this stage to the configured network',
        }).exactOptional(),
        geoip_binding: GeoipBindingEnumSchema.meta({
          description: 'Bind sessions created by this stage to the configured GeoIP location',
        }).exactOptional(),
        remember_device: z
          .string()
          .min(1)
          .meta({
            description:
              'When set to a non-zero value, authentik will save a cookie with a longer expiry,to remember the device the user is logging in from. (Format: hours=-1;minutes=-2;seconds=-3)',
          })
          .exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getStagesUserLogout: oc
    .route({
      method: 'GET',
      path: '/stages/user_logout/',
      tags: ['stages'],
      description: 'UserLogoutStage Viewset',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(UserLogoutStageSchema),
  putStagesUserLogoutStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/user_logout/{stage_uuid}/',
      tags: ['stages'],
      description: 'UserLogoutStage Viewset',
    })
    .input(z.object({ stage_uuid: z.uuid(), name: z.string().min(1) }))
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
    .input(z.object({ stage_uuid: z.uuid() })),
  patchStagesUserLogoutStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/user_logout/{stage_uuid}/',
      tags: ['stages'],
      description: 'UserLogoutStage Viewset',
    })
    .input(z.object({ stage_uuid: z.uuid(), name: z.string().min(1).exactOptional() }))
    .output(UserLogoutStageSchema),
  getStagesUserLogoutStageUuidUsedBy: oc
    .route({
      method: 'GET',
      path: '/stages/user_logout/{stage_uuid}/used_by/',
      tags: ['stages'],
      description: 'Get a list of all objects that use this object',
    })
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getStagesUserWrite: oc
    .route({
      method: 'GET',
      path: '/stages/user_write/',
      tags: ['stages'],
      description: 'UserWriteStage Viewset',
    })
    .input(
      z.object({
        create_users_as_inactive: z.stringbool().exactOptional(),
        create_users_group: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        stage_uuid: z.uuid().exactOptional(),
        user_creation_mode: UserCreationModeEnumSchema.exactOptional(),
        user_path_template: z.string().exactOptional(),
        user_type: UserTypeEnumSchema.exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(UserWriteStageSchema),
  putStagesUserWriteStageUuid: oc
    .route({
      method: 'PUT',
      path: '/stages/user_write/{stage_uuid}/',
      tags: ['stages'],
      description: 'UserWriteStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1),
        user_creation_mode: UserCreationModeEnumSchema.exactOptional(),
        create_users_as_inactive: z
          .boolean()
          .meta({ description: 'When set, newly created users are inactive and cannot login.' })
          .exactOptional(),
        create_users_group: z
          .uuid()
          .nullable()
          .meta({ description: 'Optionally add newly created users to this group.' })
          .exactOptional(),
        user_type: UserTypeEnumSchema.exactOptional(),
        user_path_template: z.string().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() })),
  patchStagesUserWriteStageUuid: oc
    .route({
      method: 'PATCH',
      path: '/stages/user_write/{stage_uuid}/',
      tags: ['stages'],
      description: 'UserWriteStage Viewset',
    })
    .input(
      z.object({
        stage_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        user_creation_mode: UserCreationModeEnumSchema.exactOptional(),
        create_users_as_inactive: z
          .boolean()
          .meta({ description: 'When set, newly created users are inactive and cannot login.' })
          .exactOptional(),
        create_users_group: z
          .uuid()
          .nullable()
          .meta({ description: 'Optionally add newly created users to this group.' })
          .exactOptional(),
        user_type: UserTypeEnumSchema.exactOptional(),
        user_path_template: z.string().exactOptional(),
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
    .input(z.object({ stage_uuid: z.uuid() }))
    .output(z.array(UsedBySchema)),
  getTasksSchedules: oc
    .route({ method: 'GET', path: '/tasks/schedules/', tags: ['tasks'] })
    .input(
      z.object({
        actor_name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        paused: z.stringbool().exactOptional(),
        rel_obj_content_type__app_label: z.string().exactOptional(),
        rel_obj_content_type__model: z.string().exactOptional(),
        rel_obj_id: z.string().exactOptional(),
        rel_obj_id__isnull: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedScheduleListSchema),
  getTasksSchedulesId: oc
    .route({ method: 'GET', path: '/tasks/schedules/{id}/', tags: ['tasks'] })
    .input(z.object({ id: z.uuid() }))
    .output(ScheduleSchema),
  putTasksSchedulesId: oc
    .route({ method: 'PUT', path: '/tasks/schedules/{id}/', tags: ['tasks'] })
    .input(
      z.object({
        id: z.uuid(),
        rel_obj_id: z.string().min(1).nullable().exactOptional(),
        crontab: z.string().min(1).meta({ description: 'When to schedule tasks' }),
        paused: z.boolean().meta({ description: 'Pause this schedule' }).exactOptional(),
      }),
    )
    .output(ScheduleSchema),
  patchTasksSchedulesId: oc
    .route({ method: 'PATCH', path: '/tasks/schedules/{id}/', tags: ['tasks'] })
    .input(
      z.object({
        id: z.uuid(),
        rel_obj_id: z.string().min(1).nullable().exactOptional(),
        crontab: z.string().min(1).meta({ description: 'When to schedule tasks' }).exactOptional(),
        paused: z.boolean().meta({ description: 'Pause this schedule' }).exactOptional(),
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
    .input(z.object({ id: z.uuid() })),
  getTasksTasks: oc
    .route({ method: 'GET', path: '/tasks/tasks/', tags: ['tasks'] })
    .input(
      z.object({
        actor_name: z.string().exactOptional(),
        aggregated_status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TaskAggregatedStatusEnumSchema),
          )
          .exactOptional(),
        message_id: z.uuid().exactOptional(),
        message_id__in: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.uuid()),
            ),
          )
          .exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        queue_name: z.string().exactOptional(),
        rel_obj_content_type__app_label: z.string().exactOptional(),
        rel_obj_content_type__model: z.string().exactOptional(),
        rel_obj_id: z.string().exactOptional(),
        rel_obj_id__isnull: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
        state: TaskStatusEnumSchema.meta({ description: 'Task status\n\n' }).exactOptional(),
      }),
    )
    .output(PaginatedTaskListSchema),
  getTasksTasksMessageId: oc
    .route({ method: 'GET', path: '/tasks/tasks/{message_id}/', tags: ['tasks'] })
    .input(z.object({ message_id: z.uuid() }))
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
    .input(z.object({ message_id: z.uuid() })),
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
    .output(z.array(WorkerSchema)),
}

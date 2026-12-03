import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AccountProviderSchema,
  AdminCreateRunnerSchema,
  AdminGetWebhookStatus200ResponseSchema,
  ApiKeyListSchema,
  ApiKeyResponseSchema,
  CommandSchema,
  CompletionContextSchema,
  CompletionListSchema,
  CompressedScreenshotResponseSchema,
  ComputerUseStartResponseSchema,
  ComputerUseStatusResponseSchema,
  ComputerUseStopResponseSchema,
  CreateApiKeySchema,
  CreateDockerRegistrySchema,
  CreateLinkedAccountSchema,
  CreateOrganizationSchema,
  CreateRegionResponseSchema,
  CreateRegionSchema,
  CreateRunnerResponseSchema,
  CreateRunnerSchema,
  CreateSandboxSchema,
  CreateSnapshotSchema,
  CreateUserSchema,
  CreateVolumeSchema,
  DaytonaConfigurationSchema,
  DisplayInfoResponseSchema,
  DockerRegistrySchema,
  ExecuteResponseSchema,
  FileInfoSchema,
  GitCommitInfoSchema,
  GitCommitResponseSchema,
  GitStatusSchema,
  GpuTypeSchema,
  HealthControllerCheck200ResponseSchema,
  JobSchema,
  JobStatusSchema,
  ListBranchResponseSchema,
  ListSandboxesResponseSchema,
  LspSymbolSchema,
  MatchSchema,
  MetricsResponseSchema,
  MouseClickResponseSchema,
  MouseDragResponseSchema,
  MouseMoveResponseSchema,
  MousePositionSchema,
  MouseScrollResponseSchema,
  OrganizationInvitationSchema,
  OrganizationRoleSchema,
  OrganizationSchema,
  OrganizationUsageOverviewSchema,
  OrganizationUserSchema,
  OtelConfigSchema,
  PaginatedAuditLogsSchema,
  PaginatedJobsSchema,
  PaginatedLogsSchema,
  PaginatedSandboxesDeprecatedSchema,
  PaginatedSnapshotsSchema,
  PaginatedTracesSchema,
  PollJobsResponseSchema,
  PortPreviewUrlSchema,
  PositionSchema,
  ProcessErrorsResponseSchema,
  ProcessLogsResponseSchema,
  ProcessRestartResponseSchema,
  ProcessStatusResponseSchema,
  ProjectDirResponseSchema,
  PtyCreateResponseSchema,
  PtyListResponseSchema,
  PtySessionInfoSchema,
  RegenerateApiKeyResponseSchema,
  RegionQuotaSchema,
  RegionSchema,
  RegionScreenshotResponseSchema,
  RegistryPushAccessDtoSchema,
  ReplaceResultSchema,
  RunnerFullSchema,
  RunnerHealthcheckSchema,
  RunnerSchema,
  RunnerSnapshotDtoSchema,
  SandboxClassSchema,
  SandboxLabelsSchema,
  SandboxListSortDirectionSchema,
  SandboxListSortFieldSchema,
  SandboxSchema,
  SandboxStateSchema,
  ScreenshotResponseSchema,
  SearchFilesResponseSchema,
  SessionExecuteResponseSchema,
  SessionSchema,
  SignedPortPreviewUrlSchema,
  SnapshotDtoSchema,
  SnapshotManagerCredentialsSchema,
  SshAccessDtoSchema,
  SshAccessValidationDtoSchema,
  StorageAccessDtoSchema,
  ToolboxProxyUrlSchema,
  TraceSpanSchema,
  UrlSchema,
  UserHomeDirResponseSchema,
  UserSchema,
  VolumeDtoSchema,
  WebhookAppPortalAccessSchema,
  WebhookEventSchema,
  WebhookInitializationStatusSchema,
  WindowsResponseSchema,
  WorkDirResponseSchema,
} from './components'

export const contract = {
  getConfig: oc
    .route({
      method: 'GET',
      path: '/config',
      tags: ['config'],
      summary: 'Get config',
      successDescription: 'Daytona configuration',
    })
    .output(DaytonaConfigurationSchema),
  getApiKeys: oc
    .route({
      method: 'GET',
      path: '/api-keys',
      tags: ['api-keys'],
      summary: 'List API keys',
      successDescription: 'API keys retrieved successfully.',
    })
    .output(type(ApiKeyListSchema).array()),
  postApiKeys: oc
    .route({
      method: 'POST',
      path: '/api-keys',
      tags: ['api-keys'],
      summary: 'Create API key',
      successStatus: 201,
      successDescription: 'API key created successfully.',
    })
    .input(CreateApiKeySchema)
    .output(ApiKeyResponseSchema),
  getApiKeysCurrent: oc
    .route({
      method: 'GET',
      path: '/api-keys/current',
      tags: ['api-keys'],
      summary: "Get current API key's details",
      successDescription: 'API key retrieved successfully.',
    })
    .output(ApiKeyListSchema),
  getApiKeysName: oc
    .route({
      method: 'GET',
      path: '/api-keys/{name}',
      tags: ['api-keys'],
      summary: 'Get API key',
      successDescription: 'API key retrieved successfully.',
    })
    .input(type({ name: type('string') }))
    .output(ApiKeyListSchema),
  deleteApiKeysName: oc
    .route({
      method: 'DELETE',
      path: '/api-keys/{name}',
      tags: ['api-keys'],
      summary: 'Delete API key',
      successStatus: 204,
      successDescription: 'API key deleted successfully.',
    })
    .input(type({ name: type('string') })),
  deleteApiKeysUserIdName: oc
    .route({
      method: 'DELETE',
      path: '/api-keys/{userId}/{name}',
      tags: ['api-keys'],
      summary: 'Delete API key for user',
      successStatus: 204,
      successDescription: 'API key deleted successfully.',
    })
    .input(type({ userId: type('string'), name: type('string') })),
  getOrganizationsInvitations: oc
    .route({
      method: 'GET',
      path: '/organizations/invitations',
      tags: ['organizations'],
      summary: 'List organization invitations for authenticated user',
      successDescription: 'List of organization invitations',
    })
    .output(type(OrganizationInvitationSchema).array()),
  getOrganizationsInvitationsCount: oc
    .route({
      method: 'GET',
      path: '/organizations/invitations/count',
      tags: ['organizations'],
      summary: 'Get count of organization invitations for authenticated user',
      successDescription: 'Count of organization invitations',
    })
    .output(type('number')),
  postOrganizationsInvitationsInvitationIdAccept: oc
    .route({
      method: 'POST',
      path: '/organizations/invitations/{invitationId}/accept',
      tags: ['organizations'],
      summary: 'Accept organization invitation',
      successDescription: 'Organization invitation accepted successfully',
    })
    .input(type({ invitationId: type('string') }))
    .output(OrganizationInvitationSchema),
  postOrganizationsInvitationsInvitationIdDecline: oc
    .route({
      method: 'POST',
      path: '/organizations/invitations/{invitationId}/decline',
      tags: ['organizations'],
      summary: 'Decline organization invitation',
      successDescription: 'Organization invitation declined successfully',
    })
    .input(type({ invitationId: type('string') })),
  getOrganizations: oc
    .route({
      method: 'GET',
      path: '/organizations',
      tags: ['organizations'],
      summary: 'List organizations',
      successDescription: 'List of organizations',
    })
    .output(type(OrganizationSchema).array()),
  postOrganizations: oc
    .route({
      method: 'POST',
      path: '/organizations',
      tags: ['organizations'],
      summary: 'Create organization',
      successStatus: 201,
      successDescription: 'Organization created successfully',
    })
    .input(CreateOrganizationSchema)
    .output(OrganizationSchema),
  patchOrganizationsOrganizationIdDefaultRegion: oc
    .route({
      method: 'PATCH',
      path: '/organizations/{organizationId}/default-region',
      tags: ['organizations'],
      summary: 'Set default region for organization',
      successStatus: 204,
      successDescription: 'Default region set successfully',
    })
    .input(
      type({
        organizationId: type('string'),
        defaultRegionId: type('string').describe(
          'The ID of the default region for the organization',
        ),
      }),
    ),
  getOrganizationsOrganizationId: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}',
      tags: ['organizations'],
      summary: 'Get organization by ID',
      successDescription: 'Organization details',
    })
    .input(type({ organizationId: type('string') }))
    .output(OrganizationSchema),
  deleteOrganizationsOrganizationId: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{organizationId}',
      tags: ['organizations'],
      summary: 'Delete organization',
      successStatus: 204,
      successDescription: 'Organization deleted successfully',
    })
    .input(type({ organizationId: type('string') })),
  getOrganizationsOrganizationIdUsage: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/usage',
      tags: ['organizations'],
      summary: 'Get organization current usage overview',
      successDescription: 'Current usage overview',
    })
    .input(type({ organizationId: type('string') }))
    .output(OrganizationUsageOverviewSchema),
  patchOrganizationsOrganizationIdQuota: oc
    .route({
      method: 'PATCH',
      path: '/organizations/{organizationId}/quota',
      tags: ['organizations'],
      summary: 'Update organization quota',
      successStatus: 204,
      successDescription: 'Organization quota updated successfully',
    })
    .input(
      type({
        organizationId: type('string'),
        maxCpuPerSandbox: type('number | null'),
        maxMemoryPerSandbox: type('number | null'),
        maxDiskPerSandbox: type('number | null'),
        snapshotQuota: type('number | null'),
        maxSnapshotSize: type('number | null'),
        volumeQuota: type('number | null'),
        authenticatedRateLimit: type('number | null'),
        sandboxCreateRateLimit: type('number | null'),
        sandboxLifecycleRateLimit: type('number | null'),
        authenticatedRateLimitTtlSeconds: type('number | null'),
        sandboxCreateRateLimitTtlSeconds: type('number | null'),
        sandboxLifecycleRateLimitTtlSeconds: type('number | null'),
        snapshotDeactivationTimeoutMinutes: type('number | null').describe(
          'Time in minutes before an unused snapshot is deactivated',
        ),
      }),
    ),
  patchOrganizationsOrganizationIdQuotaRegionId: oc
    .route({
      method: 'PATCH',
      path: '/organizations/{organizationId}/quota/{regionId}',
      tags: ['organizations'],
      summary: 'Update organization region quota',
      successStatus: 204,
      successDescription: 'Region quota updated successfully',
    })
    .input(
      type({
        organizationId: type('string'),
        regionId: type('string'),
        'sandboxClass?': SandboxClassSchema,
        totalCpuQuota: type('number | null'),
        totalMemoryQuota: type('number | null'),
        totalDiskQuota: type('number | null'),
        totalGpuQuota: type('number | null'),
        'allowedGpuTypes?': type(type(GpuTypeSchema).array()).or('null'),
        'maxCpuPerSandbox?': type('number | null'),
        'maxMemoryPerSandbox?': type('number | null'),
        'maxDiskPerSandbox?': type('number | null'),
        'maxDiskPerNonEphemeralSandbox?': type('number | null'),
        'maxCpuPerGpuSandbox?': type('number | null'),
        'maxMemoryPerGpuSandbox?': type('number | null'),
        'maxDiskPerGpuSandbox?': type('number | null'),
      }),
    ),
  postOrganizationsOrganizationIdLeave: oc
    .route({
      method: 'POST',
      path: '/organizations/{organizationId}/leave',
      tags: ['organizations'],
      summary: 'Leave organization',
      successStatus: 204,
      successDescription: 'Organization left successfully',
    })
    .input(type({ organizationId: type('string') })),
  postOrganizationsOrganizationIdSuspend: oc
    .route({
      method: 'POST',
      path: '/organizations/{organizationId}/suspend',
      tags: ['organizations'],
      summary: 'Suspend organization',
      successStatus: 204,
      successDescription: 'Organization suspended successfully',
    })
    .input(
      type({
        organizationId: type('string'),
        reason: type('string').describe('Suspension reason'),
        until: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Suspension until'),
        'suspensionCleanupGracePeriodHours?': type('number >= 0').describe(
          'Suspension cleanup grace period hours',
        ),
      }),
    ),
  postOrganizationsOrganizationIdUnsuspend: oc
    .route({
      method: 'POST',
      path: '/organizations/{organizationId}/unsuspend',
      tags: ['organizations'],
      summary: 'Unsuspend organization',
      successStatus: 204,
      successDescription: 'Organization unsuspended successfully',
    })
    .input(type({ organizationId: type('string') })),
  getOrganizationsOtelConfigBySandboxAuthTokenAuthToken: oc
    .route({
      method: 'GET',
      path: '/organizations/otel-config/by-sandbox-auth-token/{authToken}',
      tags: ['organizations'],
      summary: 'Get organization OTEL config by sandbox auth token',
      successDescription: 'OTEL Config',
    })
    .input(type({ authToken: type('string') }))
    .output(OtelConfigSchema),
  getOrganizationsOrganizationIdOtelConfig: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/otel-config',
      tags: ['organizations'],
      summary: 'Get organization OTEL config by organization ID',
      successDescription: 'OTEL Config',
    })
    .input(type({ organizationId: type('string') }))
    .output(OtelConfigSchema),
  putOrganizationsOrganizationIdOtelConfig: oc
    .route({
      method: 'PUT',
      path: '/organizations/{organizationId}/otel-config',
      tags: ['organizations'],
      summary: 'Update organization OpenTelemetry configuration',
      successStatus: 204,
      successDescription: 'OpenTelemetry configuration updated successfully',
    })
    .input(
      type({
        organizationId: type('string'),
        endpoint: type('string').describe('Endpoint'),
        'headers?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe('Headers'),
      }),
    ),
  deleteOrganizationsOrganizationIdOtelConfig: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{organizationId}/otel-config',
      tags: ['organizations'],
      summary: 'Delete organization OpenTelemetry configuration',
      successStatus: 204,
      successDescription: 'OpenTelemetry configuration deleted successfully',
    })
    .input(type({ organizationId: type('string') })),
  postOrganizationsOrganizationIdSandboxDefaultLimitedNetworkEgress: oc
    .route({
      method: 'POST',
      path: '/organizations/{organizationId}/sandbox-default-limited-network-egress',
      tags: ['organizations'],
      summary: 'Update sandbox default limited network egress',
      successStatus: 204,
      successDescription: 'Sandbox default limited network egress updated successfully',
    })
    .input(
      type({
        organizationId: type('string'),
        sandboxDefaultLimitedNetworkEgress: type('boolean').describe(
          'Sandbox default limited network egress',
        ),
      }),
    ),
  putOrganizationsOrganizationIdExperimentalConfig: oc
    .route({
      method: 'PUT',
      path: '/organizations/{organizationId}/experimental-config',
      tags: ['organizations'],
      summary: 'Update experimental configuration',
    })
    .input(type({ organizationId: type('string') })),
  getOrganizationsOrganizationIdRoles: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/roles',
      tags: ['organizations'],
      summary: 'List organization roles',
      successDescription: 'List of organization roles',
    })
    .input(type({ organizationId: type('string') }))
    .output(type(OrganizationRoleSchema).array()),
  postOrganizationsOrganizationIdRoles: oc
    .route({
      method: 'POST',
      path: '/organizations/{organizationId}/roles',
      tags: ['organizations'],
      summary: 'Create organization role',
      successStatus: 201,
      successDescription: 'Organization role created successfully',
    })
    .input(
      type({
        organizationId: type('string'),
        name: type('string').describe('The name of the role'),
        description: type('string').describe('The description of the role'),
        permissions: type(
          "'write:registries' | 'delete:registries' | 'write:snapshots' | 'delete:snapshots' | 'write:sandboxes' | 'delete:sandboxes' | 'read:volumes' | 'write:volumes' | 'delete:volumes' | 'write:regions' | 'delete:regions' | 'read:runners' | 'write:runners' | 'delete:runners' | 'read:audit_logs'",
        )
          .array()
          .describe('The list of permissions assigned to the role'),
      }),
    )
    .output(OrganizationRoleSchema),
  putOrganizationsOrganizationIdRolesRoleId: oc
    .route({
      method: 'PUT',
      path: '/organizations/{organizationId}/roles/{roleId}',
      tags: ['organizations'],
      summary: 'Update organization role',
      successDescription: 'Role updated successfully',
    })
    .input(
      type({
        organizationId: type('string'),
        roleId: type('string'),
        name: type('string').describe('The name of the role'),
        description: type('string').describe('The description of the role'),
        permissions: type(
          "'write:registries' | 'delete:registries' | 'write:snapshots' | 'delete:snapshots' | 'write:sandboxes' | 'delete:sandboxes' | 'read:volumes' | 'write:volumes' | 'delete:volumes' | 'write:regions' | 'delete:regions' | 'read:runners' | 'write:runners' | 'delete:runners' | 'read:audit_logs'",
        )
          .array()
          .describe('The list of permissions assigned to the role'),
      }),
    )
    .output(OrganizationRoleSchema),
  deleteOrganizationsOrganizationIdRolesRoleId: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{organizationId}/roles/{roleId}',
      tags: ['organizations'],
      summary: 'Delete organization role',
      successStatus: 204,
      successDescription: 'Organization role deleted successfully',
    })
    .input(type({ organizationId: type('string'), roleId: type('string') })),
  getOrganizationsOrganizationIdUsers: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/users',
      tags: ['organizations'],
      summary: 'List organization members',
      successDescription: 'List of organization members',
    })
    .input(type({ organizationId: type('string') }))
    .output(type(OrganizationUserSchema).array()),
  postOrganizationsOrganizationIdUsersUserIdAccess: oc
    .route({
      method: 'POST',
      path: '/organizations/{organizationId}/users/{userId}/access',
      tags: ['organizations'],
      summary: 'Update access for organization member',
      successDescription: 'Access updated successfully',
    })
    .input(
      type({
        organizationId: type('string'),
        userId: type('string'),
        role: type("'owner' | 'member'").describe('Organization member role'),
        assignedRoleIds: type('string[]').describe('Array of assigned role IDs'),
      }),
    )
    .output(OrganizationUserSchema),
  deleteOrganizationsOrganizationIdUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{organizationId}/users/{userId}',
      tags: ['organizations'],
      summary: 'Delete organization member',
      successStatus: 204,
      successDescription: 'User removed from organization successfully',
    })
    .input(type({ organizationId: type('string'), userId: type('string') })),
  getOrganizationsOrganizationIdInvitations: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/invitations',
      tags: ['organizations'],
      summary: 'List pending organization invitations',
      successDescription: 'List of pending organization invitations',
    })
    .input(type({ organizationId: type('string') }))
    .output(type(OrganizationInvitationSchema).array()),
  postOrganizationsOrganizationIdInvitations: oc
    .route({
      method: 'POST',
      path: '/organizations/{organizationId}/invitations',
      tags: ['organizations'],
      summary: 'Create organization invitation',
      successStatus: 201,
      successDescription: 'Organization invitation created successfully',
    })
    .input(
      type({
        organizationId: type('string'),
        email: type('string').describe('Email address of the invitee'),
        role: type("'owner' | 'member'").describe('Organization member role for the invitee'),
        assignedRoleIds: type('string[]').describe('Array of assigned role IDs for the invitee'),
        'expiresAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Expiration date of the invitation'),
      }),
    )
    .output(OrganizationInvitationSchema),
  putOrganizationsOrganizationIdInvitationsInvitationId: oc
    .route({
      method: 'PUT',
      path: '/organizations/{organizationId}/invitations/{invitationId}',
      tags: ['organizations'],
      summary: 'Update organization invitation',
      successDescription: 'Organization invitation updated successfully',
    })
    .input(
      type({
        organizationId: type('string'),
        invitationId: type('string'),
        role: type("'owner' | 'member'").describe('Organization member role'),
        assignedRoleIds: type('string[]').describe('Array of role IDs'),
        'expiresAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Expiration date of the invitation'),
      }),
    )
    .output(OrganizationInvitationSchema),
  postOrganizationsOrganizationIdInvitationsInvitationIdCancel: oc
    .route({
      method: 'POST',
      path: '/organizations/{organizationId}/invitations/{invitationId}/cancel',
      tags: ['organizations'],
      summary: 'Cancel organization invitation',
      successStatus: 204,
      successDescription: 'Organization invitation cancelled successfully',
    })
    .input(type({ organizationId: type('string'), invitationId: type('string') })),
  getRegions: oc
    .route({
      method: 'GET',
      path: '/regions',
      tags: ['organizations'],
      summary: 'List all available regions for the organization',
      successDescription: 'List of all available regions',
    })
    .output(type(RegionSchema).array()),
  postRegions: oc
    .route({
      method: 'POST',
      path: '/regions',
      tags: ['organizations'],
      summary: 'Create a new region',
      successStatus: 201,
      successDescription: 'The region has been successfully created.',
    })
    .input(CreateRegionSchema)
    .output(CreateRegionResponseSchema),
  getRegionsId: oc
    .route({
      method: 'GET',
      path: '/regions/{id}',
      tags: ['organizations'],
      summary: 'Get region by ID',
    })
    .input(type({ id: type('string') }))
    .output(RegionSchema),
  deleteRegionsId: oc
    .route({
      method: 'DELETE',
      path: '/regions/{id}',
      tags: ['organizations'],
      summary: 'Delete a region',
      successStatus: 204,
      successDescription: 'The region has been successfully deleted.',
    })
    .input(type({ id: type('string') })),
  patchRegionsId: oc
    .route({
      method: 'PATCH',
      path: '/regions/{id}',
      tags: ['organizations'],
      summary: 'Update region configuration',
    })
    .input(
      type({
        id: type('string'),
        'proxyUrl?': type('string | null').describe('Proxy URL for the region'),
        'sshGatewayUrl?': type('string | null').describe('SSH Gateway URL for the region'),
        'snapshotManagerUrl?': type('string | null').describe(
          'Snapshot Manager URL for the region',
        ),
      }),
    ),
  postRegionsIdRegenerateProxyApiKey: oc
    .route({
      method: 'POST',
      path: '/regions/{id}/regenerate-proxy-api-key',
      tags: ['organizations'],
      summary: 'Regenerate proxy API key for a region',
      successDescription: 'The proxy API key has been successfully regenerated.',
    })
    .input(type({ id: type('string') }))
    .output(RegenerateApiKeyResponseSchema),
  postRegionsIdRegenerateSshGatewayApiKey: oc
    .route({
      method: 'POST',
      path: '/regions/{id}/regenerate-ssh-gateway-api-key',
      tags: ['organizations'],
      summary: 'Regenerate SSH gateway API key for a region',
      successDescription: 'The SSH gateway API key has been successfully regenerated.',
    })
    .input(type({ id: type('string') }))
    .output(RegenerateApiKeyResponseSchema),
  postRegionsIdRegenerateSnapshotManagerCredentials: oc
    .route({
      method: 'POST',
      path: '/regions/{id}/regenerate-snapshot-manager-credentials',
      tags: ['organizations'],
      summary: 'Regenerate snapshot manager credentials for a region',
      successDescription: 'The snapshot manager credentials have been successfully regenerated.',
    })
    .input(type({ id: type('string') }))
    .output(SnapshotManagerCredentialsSchema),
  getUsersMe: oc
    .route({
      method: 'GET',
      path: '/users/me',
      tags: ['users'],
      summary: 'Get authenticated user',
      successDescription: 'User details',
    })
    .output(UserSchema),
  getUsersAccountProviders: oc
    .route({
      method: 'GET',
      path: '/users/account-providers',
      tags: ['users'],
      summary: 'Get available account providers',
      successDescription: 'Available account providers',
    })
    .output(type(AccountProviderSchema).array()),
  postUsersLinkedAccounts: oc
    .route({
      method: 'POST',
      path: '/users/linked-accounts',
      tags: ['users'],
      summary: 'Link account',
      successStatus: 204,
      successDescription: 'Account linked successfully',
    })
    .input(CreateLinkedAccountSchema),
  deleteUsersLinkedAccountsProviderProviderUserId: oc
    .route({
      method: 'DELETE',
      path: '/users/linked-accounts/{provider}/{providerUserId}',
      tags: ['users'],
      summary: 'Unlink account',
      successStatus: 204,
      successDescription: 'Account unlinked successfully',
    })
    .input(type({ provider: type('string'), providerUserId: type('string') })),
  postUsersMfaSmsEnroll: oc
    .route({
      method: 'POST',
      path: '/users/mfa/sms/enroll',
      tags: ['users'],
      summary: 'Enroll in SMS MFA',
      successDescription: 'SMS MFA enrollment URL',
    })
    .output(type('string')),
  getSharedRegions: oc
    .route({
      method: 'GET',
      path: '/shared-regions',
      tags: ['regions'],
      summary: 'List all shared regions',
      successDescription: 'List of all shared regions',
    })
    .output(type(RegionSchema).array()),
  getSandbox: oc
    .route({
      method: 'GET',
      path: '/sandbox',
      tags: ['sandbox'],
      summary: 'List sandboxes',
      description: 'Advanced filtering and ordering. Eventually consistent.',
    })
    .input(
      type({
        'cursor?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 200'),
        'id?': type('string'),
        'name?': type('string'),
        'labels?': type('string'),
        'includeErroredDeleted?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'states?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SandboxStateSchema).array(),
        ),
        'snapshots?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'regionIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sandboxClasses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SandboxClassSchema).array(),
        ),
        'minCpu?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'maxCpu?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'minMemoryGiB?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'maxMemoryGiB?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'minDiskGiB?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'maxDiskGiB?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'isPublic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isRecoverable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'createdAtAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'lastEventAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'lastEventBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'sort?': SandboxListSortFieldSchema,
        'order?': SandboxListSortDirectionSchema,
      }),
    )
    .output(ListSandboxesResponseSchema),
  postSandbox: oc
    .route({
      method: 'POST',
      path: '/sandbox',
      tags: ['sandbox'],
      summary: 'Create a new sandbox',
      successDescription: 'The sandbox has been successfully created.',
    })
    .input(CreateSandboxSchema)
    .output(SandboxSchema),
  getSandboxPaginated: oc
    .route({
      method: 'GET',
      path: '/sandbox/paginated',
      tags: ['sandbox'],
      summary: '[DEPRECATED] List all sandboxes paginated',
      deprecated: true,
      successDescription: 'Paginated list of all sandboxes',
    })
    .input(
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 200'),
        'id?': type('string'),
        'name?': type('string'),
        'labels?': type('string'),
        'includeErroredDeleted?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'states?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'creating',
              'restoring',
              'destroying',
              'started',
              'stopped',
              'starting',
              'stopping',
              'error',
              'build_failed',
              'pending_build',
              'building_snapshot',
              'unknown',
              'pulling_snapshot',
              'archived',
              'archiving',
              'resizing',
              'snapshotting',
              'forking',
              'pausing',
              'paused',
              'resuming',
            ),
          ).array(),
        ),
        'snapshots?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'regions?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'minCpu?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'maxCpu?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'minMemoryGiB?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'maxMemoryGiB?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'minDiskGiB?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'maxDiskGiB?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'lastEventAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'lastEventBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'sort?': type(
          "'id' | 'name' | 'state' | 'snapshot' | 'region' | 'updatedAt' | 'createdAt' | 'lastActivityAt'",
        ),
        'order?': type("'asc' | 'desc'"),
      }),
    )
    .output(PaginatedSandboxesDeprecatedSchema),
  getSandboxForRunner: oc
    .route({
      method: 'GET',
      path: '/sandbox/for-runner',
      tags: ['sandbox'],
      summary: 'Get sandboxes for the authenticated runner',
      successDescription: 'List of sandboxes for the authenticated runner',
    })
    .input(
      type({
        'states?': type('string'),
        'skipReconcilingSandboxes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(SandboxSchema).array()),
  getSandboxSandboxIdOrName: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxIdOrName}',
      tags: ['sandbox'],
      summary: 'Get sandbox details',
      successDescription: 'Sandbox details',
    })
    .input(
      type({
        sandboxIdOrName: type('string'),
        'verbose?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(SandboxSchema),
  deleteSandboxSandboxIdOrName: oc
    .route({
      method: 'DELETE',
      path: '/sandbox/{sandboxIdOrName}',
      tags: ['sandbox'],
      summary: 'Delete sandbox',
      successDescription: 'Sandbox has been deleted',
    })
    .input(type({ sandboxIdOrName: type('string') }))
    .output(SandboxSchema),
  postSandboxSandboxIdOrNameRecover: oc
    .route({
      method: 'POST',
      path: '/sandbox/{sandboxIdOrName}/recover',
      tags: ['sandbox'],
      summary: 'Recover sandbox from error state',
      successDescription: 'Recovery initiated',
    })
    .input(
      type({
        sandboxIdOrName: type('string'),
        'skipStart?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(SandboxSchema),
  postSandboxSandboxIdOrNameStart: oc
    .route({
      method: 'POST',
      path: '/sandbox/{sandboxIdOrName}/start',
      tags: ['sandbox'],
      summary: 'Start or resume sandbox',
      description:
        'Starts a stopped or archived sandbox, or resumes a paused sandbox. The transition taken depends on the current sandbox state.',
      successDescription:
        'Sandbox has been started, is being restored from archived state, or is being resumed from paused',
    })
    .input(type({ sandboxIdOrName: type('string') }))
    .output(SandboxSchema),
  postSandboxSandboxIdOrNameStop: oc
    .route({
      method: 'POST',
      path: '/sandbox/{sandboxIdOrName}/stop',
      tags: ['sandbox'],
      summary: 'Stop sandbox',
      successDescription: 'Sandbox has been stopped',
    })
    .input(
      type({
        sandboxIdOrName: type('string'),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(SandboxSchema),
  postSandboxSandboxIdOrNamePause: oc
    .route({
      method: 'POST',
      path: '/sandbox/{sandboxIdOrName}/pause',
      tags: ['sandbox'],
      summary: 'Pause sandbox',
      successDescription: 'Sandbox pause has been initiated',
    })
    .input(type({ sandboxIdOrName: type('string') }))
    .output(SandboxSchema),
  postSandboxSandboxIdOrNameResize: oc
    .route({
      method: 'POST',
      path: '/sandbox/{sandboxIdOrName}/resize',
      tags: ['sandbox'],
      summary: 'Resize sandbox resources',
      successDescription: 'Sandbox has been resized',
    })
    .input(
      type({
        sandboxIdOrName: type('string'),
        'cpu?': type('number.integer >= 1').describe(
          'CPU cores to allocate to the sandbox (minimum: 1)',
        ),
        'memory?': type('number.integer >= 1').describe(
          'Memory in GB to allocate to the sandbox (minimum: 1)',
        ),
        'disk?': type('number.integer >= 1').describe(
          'Disk space in GB to allocate to the sandbox (can only be increased)',
        ),
      }),
    )
    .output(SandboxSchema),
  putSandboxSandboxIdOrNameLabels: oc
    .route({
      method: 'PUT',
      path: '/sandbox/{sandboxIdOrName}/labels',
      tags: ['sandbox'],
      summary: 'Replace sandbox labels',
      successDescription: 'Labels have been successfully replaced',
    })
    .input(
      type({
        sandboxIdOrName: type('string'),
        labels: type({ '[string]': 'string' }).describe('Key-value pairs of labels'),
      }),
    )
    .output(SandboxLabelsSchema),
  putSandboxSandboxIdState: oc
    .route({
      method: 'PUT',
      path: '/sandbox/{sandboxId}/state',
      tags: ['sandbox'],
      summary: 'Update sandbox state',
      successDescription: 'Sandbox state has been successfully updated',
    })
    .input(
      type({
        sandboxId: type('string'),
        state: type
          .enumerated(
            'creating',
            'restoring',
            'destroyed',
            'destroying',
            'started',
            'stopped',
            'starting',
            'stopping',
            'error',
            'build_failed',
            'pending_build',
            'building_snapshot',
            'unknown',
            'pulling_snapshot',
            'archived',
            'archiving',
            'resizing',
            'snapshotting',
            'forking',
            'pausing',
            'paused',
            'resuming',
          )
          .describe('The new state for the sandbox'),
        'errorReason?': type('string').describe(
          'Optional error message when reporting an error state',
        ),
        'recoverable?': type('boolean').describe('Whether the sandbox is recoverable'),
      }),
    ),
  postSandboxSandboxIdOrNameBackup: oc
    .route({
      method: 'POST',
      path: '/sandbox/{sandboxIdOrName}/backup',
      tags: ['sandbox'],
      summary: 'Create sandbox backup',
      successDescription: 'Sandbox backup has been initiated',
    })
    .input(type({ sandboxIdOrName: type('string') }))
    .output(SandboxSchema),
  postSandboxSandboxIdOrNameSnapshot: oc
    .route({
      method: 'POST',
      path: '/sandbox/{sandboxIdOrName}/snapshot',
      tags: ['sandbox'],
      summary: 'Create a snapshot from a sandbox',
      successDescription: 'Snapshot creation has been initiated',
    })
    .input(
      type({
        sandboxIdOrName: type('string'),
        name: type('string').describe('Name for the new snapshot'),
        'includeMemory?': type('boolean').describe(
          "Include the VM's memory in the snapshot. VM sandboxes only. When true the sandbox must be STARTED; when false (default) VM sandboxes must be STOPPED. Container sandboxes do not support memory snapshots.",
        ),
      }),
    )
    .output(SandboxSchema),
  postSandboxSandboxIdOrNameFork: oc
    .route({
      method: 'POST',
      path: '/sandbox/{sandboxIdOrName}/fork',
      tags: ['sandbox'],
      summary: 'Fork a sandbox',
      successDescription: 'Fork operation has been initiated',
    })
    .input(
      type({
        sandboxIdOrName: type('string'),
        'name?': type('string').describe(
          'The name for the forked sandbox. If not provided, a unique name will be generated.',
        ),
      }),
    )
    .output(SandboxSchema),
  getSandboxSandboxIdOrNameForks: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxIdOrName}/forks',
      tags: ['sandbox'],
      summary: 'Get sandbox fork children',
    })
    .input(
      type({
        sandboxIdOrName: type('string'),
        'includeDestroyed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(SandboxSchema).array()),
  getSandboxSandboxIdOrNameParent: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxIdOrName}/parent',
      tags: ['sandbox'],
      summary: 'Get sandbox fork parent',
    })
    .input(type({ sandboxIdOrName: type('string') }))
    .output(SandboxSchema),
  getSandboxSandboxIdOrNameAncestors: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxIdOrName}/ancestors',
      tags: ['sandbox'],
      summary: 'Get sandbox fork ancestor chain',
    })
    .input(type({ sandboxIdOrName: type('string') }))
    .output(type(SandboxSchema).array()),
  postSandboxSandboxIdOrNamePublicIsPublic: oc
    .route({
      method: 'POST',
      path: '/sandbox/{sandboxIdOrName}/public/{isPublic}',
      tags: ['sandbox'],
      summary: 'Update public status',
      successDescription: 'Public status has been successfully updated',
    })
    .input(
      type({
        sandboxIdOrName: type('string'),
        isPublic: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(SandboxSchema),
  postSandboxSandboxIdLastActivity: oc
    .route({
      method: 'POST',
      path: '/sandbox/{sandboxId}/last-activity',
      tags: ['sandbox'],
      summary: 'Update sandbox last activity',
      successStatus: 201,
      successDescription: 'Last activity has been updated',
    })
    .input(type({ sandboxId: type('string') })),
  postSandboxSandboxIdOrNameAutostopInterval: oc
    .route({
      method: 'POST',
      path: '/sandbox/{sandboxIdOrName}/autostop/{interval}',
      tags: ['sandbox'],
      summary: 'Set sandbox auto-stop interval',
      successDescription: 'Auto-stop interval has been set',
    })
    .input(
      type({
        sandboxIdOrName: type('string'),
        interval: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(SandboxSchema),
  postSandboxSandboxIdOrNameAutoarchiveInterval: oc
    .route({
      method: 'POST',
      path: '/sandbox/{sandboxIdOrName}/autoarchive/{interval}',
      tags: ['sandbox'],
      summary: 'Set sandbox auto-archive interval',
      successDescription: 'Auto-archive interval has been set',
    })
    .input(
      type({
        sandboxIdOrName: type('string'),
        interval: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(SandboxSchema),
  postSandboxSandboxIdOrNameAutodeleteInterval: oc
    .route({
      method: 'POST',
      path: '/sandbox/{sandboxIdOrName}/autodelete/{interval}',
      tags: ['sandbox'],
      summary: 'Set sandbox auto-delete interval',
      successDescription: 'Auto-delete interval has been set',
    })
    .input(
      type({
        sandboxIdOrName: type('string'),
        interval: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(SandboxSchema),
  postSandboxSandboxIdOrNameNetworkSettings: oc
    .route({
      method: 'POST',
      path: '/sandbox/{sandboxIdOrName}/network-settings',
      tags: ['sandbox'],
      summary: 'Update sandbox network settings',
      description:
        'Changes outbound network policy on the runner for a running sandbox (for example block all traffic, restore access, or set a CIDR allow list).',
      successDescription: 'Network settings have been updated',
    })
    .input(
      type({
        sandboxIdOrName: type('string'),
        'networkBlockAll?': type('boolean').describe(
          'Whether to block all network access for the sandbox',
        ),
        'networkAllowList?': type('string').describe(
          'Comma-separated list of allowed CIDR network addresses for the sandbox',
        ),
        'domainAllowList?': type('string').describe(
          'Comma-separated list of allowed domains for the sandbox',
        ),
      }),
    )
    .output(SandboxSchema),
  postSandboxSandboxIdOrNameArchive: oc
    .route({
      method: 'POST',
      path: '/sandbox/{sandboxIdOrName}/archive',
      tags: ['sandbox'],
      summary: 'Archive sandbox',
      successDescription: 'Sandbox has been archived',
    })
    .input(type({ sandboxIdOrName: type('string') }))
    .output(SandboxSchema),
  getSandboxSandboxIdOrNamePortsPortPreviewUrl: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxIdOrName}/ports/{port}/preview-url',
      tags: ['sandbox'],
      summary: 'Get preview URL for a sandbox port',
      successDescription: 'Preview URL for the specified port',
    })
    .input(
      type({
        sandboxIdOrName: type('string'),
        port: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(PortPreviewUrlSchema),
  getSandboxSandboxIdOrNamePortsPortSignedPreviewUrl: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxIdOrName}/ports/{port}/signed-preview-url',
      tags: ['sandbox'],
      summary: 'Get signed preview URL for a sandbox port',
      successDescription: 'Signed preview URL for the specified port',
    })
    .input(
      type({
        sandboxIdOrName: type('string'),
        port: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expiresInSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SignedPortPreviewUrlSchema),
  postSandboxSandboxIdOrNamePortsPortSignedPreviewUrlTokenExpire: oc
    .route({
      method: 'POST',
      path: '/sandbox/{sandboxIdOrName}/ports/{port}/signed-preview-url/{token}/expire',
      tags: ['sandbox'],
      summary: 'Expire signed preview URL for a sandbox port',
      successDescription: 'Signed preview URL has been expired',
    })
    .input(
      type({
        sandboxIdOrName: type('string'),
        port: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        token: type('string'),
      }),
    ),
  getSandboxSandboxIdOrNameBuildLogs: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxIdOrName}/build-logs',
      tags: ['sandbox'],
      summary: 'Get build logs',
      description: 'This endpoint is deprecated. Use `getBuildLogsUrl` instead.',
      deprecated: true,
      successDescription: 'Build logs stream',
    })
    .input(
      type({
        sandboxIdOrName: type('string'),
        'follow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getSandboxSandboxIdOrNameBuildLogsUrl: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxIdOrName}/build-logs-url',
      tags: ['sandbox'],
      summary: 'Get build logs URL',
      successDescription: 'Build logs URL',
    })
    .input(type({ sandboxIdOrName: type('string') }))
    .output(UrlSchema),
  postSandboxSandboxIdOrNameSshAccess: oc
    .route({
      method: 'POST',
      path: '/sandbox/{sandboxIdOrName}/ssh-access',
      tags: ['sandbox'],
      summary: 'Create SSH access for sandbox',
      successDescription: 'SSH access has been created',
    })
    .input(
      type({
        sandboxIdOrName: type('string'),
        'expiresInMinutes?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(SshAccessDtoSchema),
  deleteSandboxSandboxIdOrNameSshAccess: oc
    .route({
      method: 'DELETE',
      path: '/sandbox/{sandboxIdOrName}/ssh-access',
      tags: ['sandbox'],
      summary: 'Revoke SSH access for sandbox',
      successDescription: 'SSH access has been revoked',
    })
    .input(type({ sandboxIdOrName: type('string'), 'token?': type('string') }))
    .output(SandboxSchema),
  getSandboxSshAccessValidate: oc
    .route({
      method: 'GET',
      path: '/sandbox/ssh-access/validate',
      tags: ['sandbox'],
      summary: 'Validate SSH access for sandbox',
      successDescription: 'SSH access validation result',
    })
    .input(type({ token: type('string') }))
    .output(SshAccessValidationDtoSchema),
  getSandboxSandboxIdToolboxProxyUrl: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxId}/toolbox-proxy-url',
      tags: ['sandbox'],
      summary: 'Get toolbox proxy URL for a sandbox',
      successDescription: 'Toolbox proxy URL for the specified sandbox',
    })
    .input(type({ sandboxId: type('string') }))
    .output(ToolboxProxyUrlSchema),
  getSandboxSandboxIdOrganization: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxId}/organization',
      tags: ['sandbox'],
      summary: 'Get organization by sandbox ID',
      successDescription: 'Organization',
    })
    .input(type({ sandboxId: type('string') }))
    .output(OrganizationSchema),
  getSandboxSandboxIdRegionQuota: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxId}/region-quota',
      tags: ['sandbox'],
      summary: 'Get region quota by sandbox ID',
      successDescription: 'Region quota',
    })
    .input(type({ sandboxId: type('string') }))
    .output(RegionQuotaSchema),
  getRunners: oc
    .route({ method: 'GET', path: '/runners', tags: ['runners'], summary: 'List all runners' })
    .input(type({ 'regionId?': type('string') }))
    .output(type(RunnerSchema).array()),
  postRunners: oc
    .route({
      method: 'POST',
      path: '/runners',
      tags: ['runners'],
      summary: 'Create runner',
      successStatus: 201,
    })
    .input(CreateRunnerSchema)
    .output(CreateRunnerResponseSchema),
  getRunnersMe: oc
    .route({
      method: 'GET',
      path: '/runners/me',
      tags: ['runners'],
      summary: 'Get info for authenticated runner',
      successDescription: 'Runner info',
    })
    .output(RunnerFullSchema),
  getRunnersBySandboxSandboxId: oc
    .route({
      method: 'GET',
      path: '/runners/by-sandbox/{sandboxId}',
      tags: ['runners'],
      summary: 'Get runner by sandbox ID',
    })
    .input(type({ sandboxId: type('string') }))
    .output(RunnerFullSchema),
  getRunnersBySnapshotRef: oc
    .route({
      method: 'GET',
      path: '/runners/by-snapshot-ref',
      tags: ['runners'],
      summary: 'Get runners by snapshot ref',
    })
    .input(type({ ref: type('string') }))
    .output(type(RunnerSnapshotDtoSchema).array()),
  getRunnersId: oc
    .route({ method: 'GET', path: '/runners/{id}', tags: ['runners'], summary: 'Get runner by ID' })
    .input(type({ id: type('string') }))
    .output(RunnerSchema),
  deleteRunnersId: oc
    .route({
      method: 'DELETE',
      path: '/runners/{id}',
      tags: ['runners'],
      summary: 'Delete runner',
      successStatus: 204,
    })
    .input(type({ id: type('string') })),
  getRunnersIdFull: oc
    .route({
      method: 'GET',
      path: '/runners/{id}/full',
      tags: ['runners'],
      summary: 'Get runner by ID',
    })
    .input(type({ id: type('string') }))
    .output(RunnerFullSchema),
  patchRunnersIdScheduling: oc
    .route({
      method: 'PATCH',
      path: '/runners/{id}/scheduling',
      tags: ['runners'],
      summary: 'Update runner scheduling status',
    })
    .input(type({ id: type('string') }))
    .output(RunnerSchema),
  patchRunnersIdDraining: oc
    .route({
      method: 'PATCH',
      path: '/runners/{id}/draining',
      tags: ['runners'],
      summary: 'Update runner draining status',
    })
    .input(type({ id: type('string') }))
    .output(RunnerSchema),
  postRunnersHealthcheck: oc
    .route({
      method: 'POST',
      path: '/runners/healthcheck',
      tags: ['runners'],
      summary: 'Runner healthcheck',
      description:
        'Endpoint for version 2 runners to send healthcheck and metrics. Updates lastChecked timestamp and runner metrics.',
      successDescription: 'Healthcheck received',
    })
    .input(RunnerHealthcheckSchema),
  getToolboxSandboxIdToolboxProjectDir: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/project-dir',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get sandbox project dir',
      deprecated: true,
      successDescription: 'Project directory retrieved successfully',
    })
    .input(type({ sandboxId: type('string') }))
    .output(ProjectDirResponseSchema),
  getToolboxSandboxIdToolboxUserHomeDir: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/user-home-dir',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get sandbox user home dir',
      deprecated: true,
      successDescription: 'User home directory retrieved successfully',
    })
    .input(type({ sandboxId: type('string') }))
    .output(UserHomeDirResponseSchema),
  getToolboxSandboxIdToolboxWorkDir: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/work-dir',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get sandbox work-dir',
      deprecated: true,
      successDescription: 'Work-dir retrieved successfully',
    })
    .input(type({ sandboxId: type('string') }))
    .output(WorkDirResponseSchema),
  getToolboxSandboxIdToolboxFiles: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/files',
      tags: ['toolbox'],
      summary: '[DEPRECATED] List files',
      deprecated: true,
      successDescription: 'Files listed successfully',
    })
    .input(type({ sandboxId: type('string'), 'path?': type('string') }))
    .output(type(FileInfoSchema).array()),
  deleteToolboxSandboxIdToolboxFiles: oc
    .route({
      method: 'DELETE',
      path: '/toolbox/{sandboxId}/toolbox/files',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Delete file',
      description: 'Delete file inside sandbox',
      deprecated: true,
      successDescription: 'File deleted successfully',
    })
    .input(
      type({
        sandboxId: type('string'),
        'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        path: type('string'),
      }),
    ),
  getToolboxSandboxIdToolboxFilesDownload: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/files/download',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Download file',
      description: 'Download file from sandbox',
      deprecated: true,
      successDescription: 'File downloaded successfully',
    })
    .input(type({ sandboxId: type('string'), path: type('string') }))
    .output(type('File')),
  postToolboxSandboxIdToolboxFilesBulkDownload: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/files/bulk-download',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Download multiple files',
      description: 'Streams back a multipart/form-data bundle of the requested paths',
      deprecated: true,
      successDescription: 'A multipart/form-data response with each file as a part',
    })
    .input(
      type({
        sandboxId: type('string'),
        paths: type('string[]').describe('List of remote file paths to download'),
      }),
    )
    .output(type('File')),
  getToolboxSandboxIdToolboxFilesFind: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/files/find',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Search for text/pattern in files',
      description: 'Search for text/pattern inside sandbox files',
      deprecated: true,
      successDescription: 'Search completed successfully',
    })
    .input(type({ sandboxId: type('string'), path: type('string'), pattern: type('string') }))
    .output(type(MatchSchema).array()),
  postToolboxSandboxIdToolboxFilesFolder: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/files/folder',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Create folder',
      description: 'Create folder inside sandbox',
      deprecated: true,
      successDescription: 'Folder created successfully',
    })
    .input(type({ sandboxId: type('string'), path: type('string'), mode: type('string') })),
  getToolboxSandboxIdToolboxFilesInfo: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/files/info',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get file info',
      description: 'Get file info inside sandbox',
      deprecated: true,
      successDescription: 'File info retrieved successfully',
    })
    .input(type({ sandboxId: type('string'), path: type('string') }))
    .output(FileInfoSchema),
  postToolboxSandboxIdToolboxFilesMove: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/files/move',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Move file',
      description: 'Move file inside sandbox',
      deprecated: true,
      successDescription: 'File moved successfully',
    })
    .input(
      type({ sandboxId: type('string'), source: type('string'), destination: type('string') }),
    ),
  postToolboxSandboxIdToolboxFilesPermissions: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/files/permissions',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Set file permissions',
      description: 'Set file owner/group/permissions inside sandbox',
      deprecated: true,
      successDescription: 'File permissions updated successfully',
    })
    .input(
      type({
        sandboxId: type('string'),
        path: type('string'),
        'owner?': type('string'),
        'group?': type('string'),
        'mode?': type('string'),
      }),
    ),
  postToolboxSandboxIdToolboxFilesReplace: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/files/replace',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Replace in files',
      description: 'Replace text/pattern in multiple files inside sandbox',
      deprecated: true,
      successDescription: 'Text replaced successfully',
    })
    .input(
      type({
        sandboxId: type('string'),
        files: type('string[]'),
        pattern: type('string'),
        newValue: type('string'),
      }),
    )
    .output(type(ReplaceResultSchema).array()),
  getToolboxSandboxIdToolboxFilesSearch: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/files/search',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Search files',
      description: 'Search for files inside sandbox',
      deprecated: true,
      successDescription: 'Search completed successfully',
    })
    .input(type({ sandboxId: type('string'), path: type('string'), pattern: type('string') }))
    .output(SearchFilesResponseSchema),
  postToolboxSandboxIdToolboxFilesUpload: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/files/upload',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Upload file',
      description: 'Upload file inside sandbox',
      deprecated: true,
      successDescription: 'File uploaded successfully',
    })
    .input(type({ sandboxId: type('string'), path: type('string') })),
  postToolboxSandboxIdToolboxFilesBulkUpload: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/files/bulk-upload',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Upload multiple files',
      description: 'Upload multiple files inside sandbox',
      deprecated: true,
      successDescription: 'Files uploaded successfully',
    })
    .input(type({ sandboxId: type('string') })),
  postToolboxSandboxIdToolboxGitAdd: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/git/add',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Add files',
      description: 'Add files to git commit',
      deprecated: true,
      successDescription: 'Files added to git successfully',
    })
    .input(
      type({
        sandboxId: type('string'),
        path: type('string'),
        files: type('string[]').describe('files to add (use . for all files)'),
      }),
    ),
  getToolboxSandboxIdToolboxGitBranches: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/git/branches',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get branch list',
      description: 'Get branch list from git repository',
      deprecated: true,
      successDescription: 'Branch list retrieved successfully',
    })
    .input(type({ sandboxId: type('string'), path: type('string') }))
    .output(ListBranchResponseSchema),
  postToolboxSandboxIdToolboxGitBranches: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/git/branches',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Create branch',
      description: 'Create branch on git repository',
      deprecated: true,
      successDescription: 'Branch created successfully',
    })
    .input(type({ sandboxId: type('string'), path: type('string'), name: type('string') })),
  deleteToolboxSandboxIdToolboxGitBranches: oc
    .route({
      method: 'DELETE',
      path: '/toolbox/{sandboxId}/toolbox/git/branches',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Delete branch',
      description: 'Delete branch on git repository',
      deprecated: true,
      successDescription: 'Branch deleted successfully',
    })
    .input(type({ sandboxId: type('string'), path: type('string'), name: type('string') })),
  postToolboxSandboxIdToolboxGitClone: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/git/clone',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Clone repository',
      description: 'Clone git repository',
      deprecated: true,
      successDescription: 'Repository cloned successfully',
    })
    .input(
      type({
        sandboxId: type('string'),
        url: type('string'),
        path: type('string'),
        'username?': type('string'),
        'password?': type('string'),
        'branch?': type('string'),
        'commit_id?': type('string'),
      }),
    ),
  postToolboxSandboxIdToolboxGitCommit: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/git/commit',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Commit changes',
      description: 'Commit changes to git repository',
      deprecated: true,
      successDescription: 'Changes committed successfully',
    })
    .input(
      type({
        sandboxId: type('string'),
        path: type('string'),
        message: type('string'),
        author: type('string'),
        email: type('string'),
        'allow_empty?': type('boolean').describe(
          'Allow creating an empty commit when no changes are staged',
        ),
      }),
    )
    .output(GitCommitResponseSchema),
  getToolboxSandboxIdToolboxGitHistory: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/git/history',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get commit history',
      description: 'Get commit history from git repository',
      deprecated: true,
      successDescription: 'Commit history retrieved successfully',
    })
    .input(type({ sandboxId: type('string'), path: type('string') }))
    .output(type(GitCommitInfoSchema).array()),
  postToolboxSandboxIdToolboxGitPull: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/git/pull',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Pull changes',
      description: 'Pull changes from remote',
      deprecated: true,
      successDescription: 'Changes pulled successfully',
    })
    .input(
      type({
        sandboxId: type('string'),
        path: type('string'),
        'username?': type('string'),
        'password?': type('string'),
      }),
    ),
  postToolboxSandboxIdToolboxGitPush: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/git/push',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Push changes',
      description: 'Push changes to remote',
      deprecated: true,
      successDescription: 'Changes pushed successfully',
    })
    .input(
      type({
        sandboxId: type('string'),
        path: type('string'),
        'username?': type('string'),
        'password?': type('string'),
      }),
    ),
  postToolboxSandboxIdToolboxGitCheckout: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/git/checkout',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Checkout branch',
      description: 'Checkout branch or commit in git repository',
      deprecated: true,
      successDescription: 'Branch checked out successfully',
    })
    .input(type({ sandboxId: type('string'), path: type('string'), branch: type('string') })),
  getToolboxSandboxIdToolboxGitStatus: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/git/status',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get git status',
      description: 'Get status from git repository',
      deprecated: true,
      successDescription: 'Git status retrieved successfully',
    })
    .input(type({ sandboxId: type('string'), path: type('string') }))
    .output(GitStatusSchema),
  postToolboxSandboxIdToolboxProcessExecute: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/process/execute',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Execute command',
      description: 'Execute command synchronously inside sandbox',
      deprecated: true,
      successDescription: 'Command executed successfully',
    })
    .input(
      type({
        sandboxId: type('string'),
        command: type('string'),
        'cwd?': type('string').describe('Current working directory'),
        'timeout?': type('number').describe('Timeout in seconds, defaults to 10 seconds'),
      }),
    )
    .output(ExecuteResponseSchema),
  getToolboxSandboxIdToolboxProcessSession: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/process/session',
      tags: ['toolbox'],
      summary: '[DEPRECATED] List sessions',
      description: 'List all active sessions in the sandbox',
      deprecated: true,
      successDescription: 'Sessions retrieved successfully',
    })
    .input(type({ sandboxId: type('string') }))
    .output(type(SessionSchema).array()),
  postToolboxSandboxIdToolboxProcessSession: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/process/session',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Create session',
      description: 'Create a new session in the sandbox',
      deprecated: true,
    })
    .input(
      type({
        sandboxId: type('string'),
        sessionId: type('string').describe('The ID of the session'),
      }),
    ),
  getToolboxSandboxIdToolboxProcessSessionSessionId: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/process/session/{sessionId}',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get session',
      description: 'Get session by ID',
      deprecated: true,
      successDescription: 'Session retrieved successfully',
    })
    .input(type({ sandboxId: type('string'), sessionId: type('string') }))
    .output(SessionSchema),
  deleteToolboxSandboxIdToolboxProcessSessionSessionId: oc
    .route({
      method: 'DELETE',
      path: '/toolbox/{sandboxId}/toolbox/process/session/{sessionId}',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Delete session',
      description: 'Delete a specific session',
      deprecated: true,
      successDescription: 'Session deleted successfully',
    })
    .input(type({ sandboxId: type('string'), sessionId: type('string') })),
  postToolboxSandboxIdToolboxProcessSessionSessionIdExec: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/process/session/{sessionId}/exec',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Execute command in session',
      description: 'Execute a command in a specific session',
      deprecated: true,
      successDescription: 'Command executed successfully',
    })
    .input(
      type({
        sandboxId: type('string'),
        sessionId: type('string'),
        command: type('string').describe('The command to execute'),
        'runAsync?': type('boolean').describe('Whether to execute the command asynchronously'),
        'async?': type('boolean').describe(
          'Deprecated: Use runAsync instead. Whether to execute the command asynchronously',
        ),
      }),
    )
    .output(SessionExecuteResponseSchema),
  getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandId: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/process/session/{sessionId}/command/{commandId}',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get session command',
      description: 'Get session command by ID',
      deprecated: true,
      successDescription: 'Session command retrieved successfully',
    })
    .input(
      type({ sandboxId: type('string'), sessionId: type('string'), commandId: type('string') }),
    )
    .output(CommandSchema),
  getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogs: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/process/session/{sessionId}/command/{commandId}/logs',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get command logs',
      description: 'Get logs for a specific command in a session',
      deprecated: true,
      successDescription: 'Command log stream marked with stdout and stderr prefixes',
    })
    .input(
      type({
        sandboxId: type('string'),
        sessionId: type('string'),
        commandId: type('string'),
        'follow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getToolboxSandboxIdToolboxProcessPty: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/process/pty',
      tags: ['toolbox'],
      summary: '[DEPRECATED] List PTY sessions',
      description: 'List all active PTY sessions in the sandbox',
      deprecated: true,
      successDescription: 'PTY sessions retrieved successfully',
    })
    .input(type({ sandboxId: type('string') }))
    .output(PtyListResponseSchema),
  postToolboxSandboxIdToolboxProcessPty: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/process/pty',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Create PTY session',
      description: 'Create a new PTY session in the sandbox',
      deprecated: true,
      successStatus: 201,
      successDescription: 'PTY session created successfully',
    })
    .input(
      type({
        sandboxId: type('string'),
        id: type('string').describe('The unique identifier for the PTY session'),
        'cwd?': type('string').describe(
          "Starting directory for the PTY session, defaults to the sandbox's working directory",
        ),
        'envs?': type({}).describe('Environment variables for the PTY session'),
        'cols?': type('number').describe('Number of terminal columns'),
        'rows?': type('number').describe('Number of terminal rows'),
        'lazyStart?': type('boolean').describe(
          'Whether to start the PTY session lazily (only start when first client connects)',
        ),
      }),
    )
    .output(PtyCreateResponseSchema),
  getToolboxSandboxIdToolboxProcessPtySessionId: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/process/pty/{sessionId}',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get PTY session',
      description: 'Get PTY session information by ID',
      deprecated: true,
      successDescription: 'PTY session retrieved successfully',
    })
    .input(type({ sandboxId: type('string'), sessionId: type('string') }))
    .output(PtySessionInfoSchema),
  deleteToolboxSandboxIdToolboxProcessPtySessionId: oc
    .route({
      method: 'DELETE',
      path: '/toolbox/{sandboxId}/toolbox/process/pty/{sessionId}',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Delete PTY session',
      description: 'Delete a PTY session and terminate the associated process',
      deprecated: true,
      successDescription: 'PTY session deleted successfully',
    })
    .input(type({ sandboxId: type('string'), sessionId: type('string') })),
  postToolboxSandboxIdToolboxProcessPtySessionIdResize: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/process/pty/{sessionId}/resize',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Resize PTY session',
      description: 'Resize a PTY session',
      deprecated: true,
      successDescription: 'PTY session resized successfully',
    })
    .input(
      type({
        sandboxId: type('string'),
        sessionId: type('string'),
        cols: type('number').describe('Number of terminal columns'),
        rows: type('number').describe('Number of terminal rows'),
      }),
    )
    .output(PtySessionInfoSchema),
  postToolboxSandboxIdToolboxLspCompletions: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/lsp/completions',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get Lsp Completions',
      description:
        'The Completion request is sent from the client to the server to compute completion items at a given cursor position.',
      deprecated: true,
    })
    .input(
      type({
        sandboxId: type('string'),
        languageId: type('string').describe('Language identifier'),
        pathToProject: type('string').describe('Path to the project'),
        uri: type('string').describe('Document URI'),
        position: PositionSchema,
        'context?': CompletionContextSchema,
      }),
    )
    .output(CompletionListSchema),
  postToolboxSandboxIdToolboxLspDidClose: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/lsp/did-close',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Call Lsp DidClose',
      description:
        'The document close notification is sent from the client to the server when the document got closed in the client.',
      deprecated: true,
    })
    .input(
      type({
        sandboxId: type('string'),
        languageId: type('string').describe('Language identifier'),
        pathToProject: type('string').describe('Path to the project'),
        uri: type('string').describe('Document URI'),
      }),
    ),
  postToolboxSandboxIdToolboxLspDidOpen: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/lsp/did-open',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Call Lsp DidOpen',
      description:
        'The document open notification is sent from the client to the server to signal newly opened text documents.',
      deprecated: true,
    })
    .input(
      type({
        sandboxId: type('string'),
        languageId: type('string').describe('Language identifier'),
        pathToProject: type('string').describe('Path to the project'),
        uri: type('string').describe('Document URI'),
      }),
    ),
  getToolboxSandboxIdToolboxLspDocumentSymbols: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/lsp/document-symbols',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Call Lsp DocumentSymbols',
      description: 'The document symbol request is sent from the client to the server.',
      deprecated: true,
    })
    .input(
      type({
        sandboxId: type('string'),
        languageId: type('string'),
        pathToProject: type('string'),
        uri: type('string'),
      }),
    )
    .output(type(LspSymbolSchema).array()),
  postToolboxSandboxIdToolboxLspStart: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/lsp/start',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Start Lsp server',
      description: 'Start Lsp server process inside sandbox project',
      deprecated: true,
    })
    .input(
      type({
        sandboxId: type('string'),
        languageId: type('string').describe('Language identifier'),
        pathToProject: type('string').describe('Path to the project'),
      }),
    ),
  postToolboxSandboxIdToolboxLspStop: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/lsp/stop',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Stop Lsp server',
      description: 'Stop Lsp server process inside sandbox project',
      deprecated: true,
    })
    .input(
      type({
        sandboxId: type('string'),
        languageId: type('string').describe('Language identifier'),
        pathToProject: type('string').describe('Path to the project'),
      }),
    ),
  getToolboxSandboxIdToolboxLspWorkspaceSymbols: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/lsp/workspace-symbols',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Call Lsp WorkspaceSymbols',
      description:
        'The workspace symbol request is sent from the client to the server to list project-wide symbols matching the query string.',
      deprecated: true,
    })
    .input(
      type({
        sandboxId: type('string'),
        languageId: type('string'),
        pathToProject: type('string'),
        query: type('string'),
      }),
    )
    .output(type(LspSymbolSchema).array()),
  postToolboxSandboxIdToolboxComputeruseStart: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/computeruse/start',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Start computer use processes',
      description: 'Start all VNC desktop processes (Xvfb, xfce4, x11vnc, novnc)',
      deprecated: true,
      successDescription: 'Computer use processes started successfully',
    })
    .input(type({ sandboxId: type('string') }))
    .output(ComputerUseStartResponseSchema),
  postToolboxSandboxIdToolboxComputeruseStop: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/computeruse/stop',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Stop computer use processes',
      description: 'Stop all VNC desktop processes (Xvfb, xfce4, x11vnc, novnc)',
      deprecated: true,
      successDescription: 'Computer use processes stopped successfully',
    })
    .input(type({ sandboxId: type('string') }))
    .output(ComputerUseStopResponseSchema),
  getToolboxSandboxIdToolboxComputeruseStatus: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/computeruse/status',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get computer use status',
      description: 'Get status of all VNC desktop processes',
      deprecated: true,
      successDescription: 'Computer use status retrieved successfully',
    })
    .input(type({ sandboxId: type('string') }))
    .output(ComputerUseStatusResponseSchema),
  getToolboxSandboxIdToolboxComputeruseProcessProcessNameStatus: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/computeruse/process/{processName}/status',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get process status',
      description: 'Get status of a specific VNC process',
      deprecated: true,
      successDescription: 'Process status retrieved successfully',
    })
    .input(type({ processName: type('string'), sandboxId: type('string') }))
    .output(ProcessStatusResponseSchema),
  postToolboxSandboxIdToolboxComputeruseProcessProcessNameRestart: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/computeruse/process/{processName}/restart',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Restart process',
      description: 'Restart a specific VNC process',
      deprecated: true,
      successDescription: 'Process restarted successfully',
    })
    .input(type({ processName: type('string'), sandboxId: type('string') }))
    .output(ProcessRestartResponseSchema),
  getToolboxSandboxIdToolboxComputeruseProcessProcessNameLogs: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/computeruse/process/{processName}/logs',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get process logs',
      description: 'Get logs for a specific VNC process',
      deprecated: true,
      successDescription: 'Process logs retrieved successfully',
    })
    .input(type({ processName: type('string'), sandboxId: type('string') }))
    .output(ProcessLogsResponseSchema),
  getToolboxSandboxIdToolboxComputeruseProcessProcessNameErrors: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/computeruse/process/{processName}/errors',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get process errors',
      description: 'Get error logs for a specific VNC process',
      deprecated: true,
      successDescription: 'Process errors retrieved successfully',
    })
    .input(type({ processName: type('string'), sandboxId: type('string') }))
    .output(ProcessErrorsResponseSchema),
  getToolboxSandboxIdToolboxComputeruseMousePosition: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/computeruse/mouse/position',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get mouse position',
      description: 'Get current mouse cursor position',
      deprecated: true,
      successDescription: 'Mouse position retrieved successfully',
    })
    .input(type({ sandboxId: type('string') }))
    .output(MousePositionSchema),
  postToolboxSandboxIdToolboxComputeruseMouseMove: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/computeruse/mouse/move',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Move mouse',
      description: 'Move mouse cursor to specified coordinates',
      deprecated: true,
      successDescription: 'Mouse moved successfully',
    })
    .input(
      type({
        sandboxId: type('string'),
        x: type('number').describe('The target X coordinate to move the mouse cursor to'),
        y: type('number').describe('The target Y coordinate to move the mouse cursor to'),
      }),
    )
    .output(MouseMoveResponseSchema),
  postToolboxSandboxIdToolboxComputeruseMouseClick: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/computeruse/mouse/click',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Click mouse',
      description: 'Click mouse at specified coordinates',
      deprecated: true,
      successDescription: 'Mouse clicked successfully',
    })
    .input(
      type({
        sandboxId: type('string'),
        x: type('number').describe('The X coordinate where to perform the mouse click'),
        y: type('number').describe('The Y coordinate where to perform the mouse click'),
        'button?': type('string').describe(
          'The mouse button to click (left, right, middle). Defaults to left',
        ),
        'double?': type('boolean').describe(
          'Whether to perform a double-click instead of a single click',
        ),
      }),
    )
    .output(MouseClickResponseSchema),
  postToolboxSandboxIdToolboxComputeruseMouseDrag: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/computeruse/mouse/drag',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Drag mouse',
      description: 'Drag mouse from start to end coordinates',
      deprecated: true,
      successDescription: 'Mouse dragged successfully',
    })
    .input(
      type({
        sandboxId: type('string'),
        startX: type('number').describe('The starting X coordinate for the drag operation'),
        startY: type('number').describe('The starting Y coordinate for the drag operation'),
        endX: type('number').describe('The ending X coordinate for the drag operation'),
        endY: type('number').describe('The ending Y coordinate for the drag operation'),
        'button?': type('string').describe(
          'The mouse button to use for dragging (left, right, middle). Defaults to left',
        ),
      }),
    )
    .output(MouseDragResponseSchema),
  postToolboxSandboxIdToolboxComputeruseMouseScroll: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/computeruse/mouse/scroll',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Scroll mouse',
      description: 'Scroll mouse at specified coordinates',
      deprecated: true,
      successDescription: 'Mouse scrolled successfully',
    })
    .input(
      type({
        sandboxId: type('string'),
        x: type('number').describe('The X coordinate where to perform the scroll operation'),
        y: type('number').describe('The Y coordinate where to perform the scroll operation'),
        direction: type('string').describe('The scroll direction (up, down)'),
        'amount?': type('number').describe('The number of scroll units to scroll. Defaults to 1'),
      }),
    )
    .output(MouseScrollResponseSchema),
  postToolboxSandboxIdToolboxComputeruseKeyboardType: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/computeruse/keyboard/type',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Type text',
      description: 'Type text using keyboard',
      deprecated: true,
      successDescription: 'Text typed successfully',
    })
    .input(
      type({
        sandboxId: type('string'),
        text: type('string').describe('The text to type using the keyboard'),
        'delay?': type('number').describe(
          'Delay in milliseconds between keystrokes. Defaults to 0',
        ),
      }),
    ),
  postToolboxSandboxIdToolboxComputeruseKeyboardKey: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/computeruse/keyboard/key',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Press key',
      description: 'Press a key with optional modifiers',
      deprecated: true,
      successDescription: 'Key pressed successfully',
    })
    .input(
      type({
        sandboxId: type('string'),
        key: type('string').describe('The key to press (e.g., a, b, c, enter, space, etc.)'),
        'modifiers?': type('string[]').describe(
          'Array of modifier keys to press along with the main key (ctrl, alt, shift, cmd)',
        ),
      }),
    ),
  postToolboxSandboxIdToolboxComputeruseKeyboardHotkey: oc
    .route({
      method: 'POST',
      path: '/toolbox/{sandboxId}/toolbox/computeruse/keyboard/hotkey',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Press hotkey',
      description: 'Press a hotkey combination',
      deprecated: true,
      successDescription: 'Hotkey pressed successfully',
    })
    .input(
      type({
        sandboxId: type('string'),
        keys: type('string').describe(
          'The hotkey combination to press (e.g., "ctrl+c", "cmd+v", "alt+tab")',
        ),
      }),
    ),
  getToolboxSandboxIdToolboxComputeruseScreenshot: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/computeruse/screenshot',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Take screenshot',
      description: 'Take a screenshot of the entire screen',
      deprecated: true,
      successDescription: 'Screenshot taken successfully',
    })
    .input(
      type({
        sandboxId: type('string'),
        'show_cursor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ScreenshotResponseSchema),
  getToolboxSandboxIdToolboxComputeruseScreenshotRegion: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/computeruse/screenshot/region',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Take region screenshot',
      description: 'Take a screenshot of a specific region',
      deprecated: true,
      successDescription: 'Region screenshot taken successfully',
    })
    .input(
      type({
        sandboxId: type('string'),
        'show_cursor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        height: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        width: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        y: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        x: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(RegionScreenshotResponseSchema),
  getToolboxSandboxIdToolboxComputeruseScreenshotCompressed: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/computeruse/screenshot/compressed',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Take compressed screenshot',
      description: 'Take a compressed screenshot with format, quality, and scale options',
      deprecated: true,
      successDescription: 'Compressed screenshot taken successfully',
    })
    .input(
      type({
        sandboxId: type('string'),
        'scale?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'quality?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'format?': type('string'),
        'show_cursor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(CompressedScreenshotResponseSchema),
  getToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressed: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/computeruse/screenshot/region/compressed',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Take compressed region screenshot',
      description: 'Take a compressed screenshot of a specific region',
      deprecated: true,
      successDescription: 'Compressed region screenshot taken successfully',
    })
    .input(
      type({
        sandboxId: type('string'),
        'scale?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'quality?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'format?': type('string'),
        'show_cursor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        height: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        width: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        y: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        x: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(CompressedScreenshotResponseSchema),
  getToolboxSandboxIdToolboxComputeruseDisplayInfo: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/computeruse/display/info',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get display info',
      description: 'Get information about displays',
      deprecated: true,
      successDescription: 'Display info retrieved successfully',
    })
    .input(type({ sandboxId: type('string') }))
    .output(DisplayInfoResponseSchema),
  getToolboxSandboxIdToolboxComputeruseDisplayWindows: oc
    .route({
      method: 'GET',
      path: '/toolbox/{sandboxId}/toolbox/computeruse/display/windows',
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get windows',
      description: 'Get list of open windows',
      deprecated: true,
      successDescription: 'Windows list retrieved successfully',
    })
    .input(type({ sandboxId: type('string') }))
    .output(WindowsResponseSchema),
  getSnapshots: oc
    .route({
      method: 'GET',
      path: '/snapshots',
      tags: ['snapshots'],
      summary: 'List all snapshots',
      successDescription: 'Paginated list of all snapshots',
    })
    .input(
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 200'),
        'name?': type('string'),
        'sort?': type("'name' | 'state' | 'lastUsedAt' | 'createdAt'"),
        'order?': type("'asc' | 'desc'"),
      }),
    )
    .output(PaginatedSnapshotsSchema),
  postSnapshots: oc
    .route({
      method: 'POST',
      path: '/snapshots',
      tags: ['snapshots'],
      summary: 'Create a new snapshot',
      successDescription: 'The snapshot has been successfully created.',
    })
    .input(CreateSnapshotSchema)
    .output(SnapshotDtoSchema),
  getSnapshotsId: oc
    .route({
      method: 'GET',
      path: '/snapshots/{id}',
      tags: ['snapshots'],
      summary: 'Get snapshot by ID or name',
      successDescription: 'The snapshot',
    })
    .input(type({ id: type('string') }))
    .output(SnapshotDtoSchema),
  deleteSnapshotsId: oc
    .route({
      method: 'DELETE',
      path: '/snapshots/{id}',
      tags: ['snapshots'],
      summary: 'Delete snapshot',
      successDescription: 'Snapshot has been deleted',
    })
    .input(type({ id: type('string') })),
  getSnapshotsIdBuildLogs: oc
    .route({
      method: 'GET',
      path: '/snapshots/{id}/build-logs',
      tags: ['snapshots'],
      summary: 'Get snapshot build logs',
      description: 'This endpoint is deprecated. Use `getSnapshotBuildLogsUrl` instead.',
      deprecated: true,
    })
    .input(
      type({
        id: type('string'),
        'follow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getSnapshotsIdBuildLogsUrl: oc
    .route({
      method: 'GET',
      path: '/snapshots/{id}/build-logs-url',
      tags: ['snapshots'],
      summary: 'Get snapshot build logs URL',
      successDescription: 'The snapshot build logs URL',
    })
    .input(type({ id: type('string') }))
    .output(UrlSchema),
  postSnapshotsIdActivate: oc
    .route({
      method: 'POST',
      path: '/snapshots/{id}/activate',
      tags: ['snapshots'],
      summary: 'Activate a snapshot',
      successDescription: 'The snapshot has been successfully activated.',
    })
    .input(type({ id: type('string') }))
    .output(SnapshotDtoSchema),
  postSnapshotsIdDeactivate: oc
    .route({
      method: 'POST',
      path: '/snapshots/{id}/deactivate',
      tags: ['snapshots'],
      summary: 'Deactivate a snapshot',
      successStatus: 204,
      successDescription: 'The snapshot has been successfully deactivated.',
    })
    .input(type({ id: type('string') })),
  getPreviewSandboxIdPublic: oc
    .route({
      method: 'GET',
      path: '/preview/{sandboxId}/public',
      tags: ['preview'],
      summary: 'Check if sandbox is public',
      successDescription: 'Public status of the sandbox',
    })
    .input(type({ sandboxId: type('string') }))
    .output(type('boolean')),
  getPreviewSandboxIdValidateAuthToken: oc
    .route({
      method: 'GET',
      path: '/preview/{sandboxId}/validate/{authToken}',
      tags: ['preview'],
      summary: 'Check if sandbox auth token is valid',
      successDescription: 'Sandbox auth token validation status',
    })
    .input(type({ sandboxId: type('string'), authToken: type('string') }))
    .output(type('boolean')),
  getPreviewSandboxIdAccess: oc
    .route({
      method: 'GET',
      path: '/preview/{sandboxId}/access',
      tags: ['preview'],
      summary: 'Check if user has access to the sandbox',
      successDescription: 'User access status to the sandbox',
    })
    .input(type({ sandboxId: type('string') }))
    .output(type('boolean')),
  getPreviewSignedPreviewTokenPortSandboxId: oc
    .route({
      method: 'GET',
      path: '/preview/{signedPreviewToken}/{port}/sandbox-id',
      tags: ['preview'],
      summary: 'Get sandbox ID from signed preview URL token',
      successDescription: 'Sandbox ID from signed preview URL token',
    })
    .input(
      type({
        signedPreviewToken: type('string'),
        port: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(type('string')),
  getVolumes: oc
    .route({
      method: 'GET',
      path: '/volumes',
      tags: ['volumes'],
      summary: 'List all volumes',
      successDescription: 'List of all volumes',
    })
    .input(
      type({
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(VolumeDtoSchema).array()),
  postVolumes: oc
    .route({
      method: 'POST',
      path: '/volumes',
      tags: ['volumes'],
      summary: 'Create a new volume',
      successDescription: 'The volume has been successfully created.',
    })
    .input(CreateVolumeSchema)
    .output(VolumeDtoSchema),
  getVolumesVolumeId: oc
    .route({
      method: 'GET',
      path: '/volumes/{volumeId}',
      tags: ['volumes'],
      summary: 'Get volume details',
      successDescription: 'Volume details',
    })
    .input(type({ volumeId: type('string') }))
    .output(VolumeDtoSchema),
  deleteVolumesVolumeId: oc
    .route({
      method: 'DELETE',
      path: '/volumes/{volumeId}',
      tags: ['volumes'],
      summary: 'Delete volume',
      successDescription: 'Volume has been marked for deletion',
    })
    .input(type({ volumeId: type('string') })),
  getVolumesByNameName: oc
    .route({
      method: 'GET',
      path: '/volumes/by-name/{name}',
      tags: ['volumes'],
      summary: 'Get volume details by name',
      successDescription: 'Volume details',
    })
    .input(type({ name: type('string') }))
    .output(VolumeDtoSchema),
  getJobs: oc
    .route({
      method: 'GET',
      path: '/jobs',
      tags: ['jobs'],
      summary: 'List jobs for the runner',
      description:
        'Returns a paginated list of jobs for the runner, optionally filtered by status.',
      successDescription: 'List of jobs for the runner',
    })
    .input(
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 200'),
        'status?': JobStatusSchema,
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(PaginatedJobsSchema),
  getJobsPoll: oc
    .route({
      method: 'GET',
      path: '/jobs/poll',
      tags: ['jobs'],
      summary: 'Long poll for jobs',
      description:
        'Long poll endpoint for runners to fetch pending jobs. Returns immediately if jobs are available, otherwise waits up to timeout seconds.',
      successDescription: 'List of jobs for the runner',
    })
    .input(
      type({
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(PollJobsResponseSchema),
  getJobsJobId: oc
    .route({
      method: 'GET',
      path: '/jobs/{jobId}',
      tags: ['jobs'],
      summary: 'Get job details',
      successDescription: 'Job details',
    })
    .input(type({ jobId: type('string') }))
    .output(JobSchema),
  postJobsJobIdStatus: oc
    .route({
      method: 'POST',
      path: '/jobs/{jobId}/status',
      tags: ['jobs'],
      summary: 'Update job status',
      successDescription: 'Job status updated successfully',
    })
    .input(
      type({
        jobId: type('string'),
        status: JobStatusSchema.describe('The new status of the job'),
        'errorMessage?': type('string').describe('Error message if the job failed'),
        'resultMetadata?': type('string').describe('Result metadata for the job'),
      }),
    )
    .output(JobSchema),
  getDockerRegistry: oc
    .route({
      method: 'GET',
      path: '/docker-registry',
      tags: ['docker-registry'],
      summary: 'List registries',
      successDescription: 'List of all docker registries',
    })
    .output(type(DockerRegistrySchema).array()),
  postDockerRegistry: oc
    .route({
      method: 'POST',
      path: '/docker-registry',
      tags: ['docker-registry'],
      summary: 'Create registry',
      successStatus: 201,
      successDescription: 'The docker registry has been successfully created.',
    })
    .input(CreateDockerRegistrySchema)
    .output(DockerRegistrySchema),
  getDockerRegistryRegistryPushAccess: oc
    .route({
      method: 'GET',
      path: '/docker-registry/registry-push-access',
      tags: ['docker-registry'],
      summary: 'Get temporary registry access for pushing snapshots',
      successDescription: 'Temporary registry access has been generated',
    })
    .input(type({ 'regionId?': type('string') }))
    .output(RegistryPushAccessDtoSchema),
  getDockerRegistryId: oc
    .route({
      method: 'GET',
      path: '/docker-registry/{id}',
      tags: ['docker-registry'],
      summary: 'Get registry',
      successDescription: 'The docker registry',
    })
    .input(type({ id: type('string') }))
    .output(DockerRegistrySchema),
  deleteDockerRegistryId: oc
    .route({
      method: 'DELETE',
      path: '/docker-registry/{id}',
      tags: ['docker-registry'],
      summary: 'Delete registry',
      successStatus: 204,
      successDescription: 'The docker registry has been successfully deleted.',
    })
    .input(type({ id: type('string') })),
  patchDockerRegistryId: oc
    .route({
      method: 'PATCH',
      path: '/docker-registry/{id}',
      tags: ['docker-registry'],
      summary: 'Update registry',
      successDescription: 'The docker registry has been successfully updated.',
    })
    .input(
      type({
        id: type('string'),
        name: type('string').describe('Registry name'),
        url: type('string').describe('Registry URL'),
        username: type('string').describe('Registry username'),
        'password?': type('string').describe('Registry password'),
        'project?': type('string').describe('Registry project'),
      }),
    )
    .output(DockerRegistrySchema),
  getAdminRunners: oc
    .route({ method: 'GET', path: '/admin/runners', tags: ['admin'], summary: 'List all runners' })
    .input(type({ 'regionId?': type('string') }))
    .output(type(RunnerFullSchema).array()),
  postAdminRunners: oc
    .route({
      method: 'POST',
      path: '/admin/runners',
      tags: ['admin'],
      summary: 'Create runner',
      successStatus: 201,
    })
    .input(AdminCreateRunnerSchema)
    .output(CreateRunnerResponseSchema),
  getAdminRunnersId: oc
    .route({
      method: 'GET',
      path: '/admin/runners/{id}',
      tags: ['admin'],
      summary: 'Get runner by ID',
    })
    .input(type({ id: type('string') }))
    .output(RunnerFullSchema),
  deleteAdminRunnersId: oc
    .route({
      method: 'DELETE',
      path: '/admin/runners/{id}',
      tags: ['admin'],
      summary: 'Delete runner',
      successStatus: 204,
    })
    .input(type({ id: type('string') })),
  patchAdminRunnersIdScheduling: oc
    .route({
      method: 'PATCH',
      path: '/admin/runners/{id}/scheduling',
      tags: ['admin'],
      summary: 'Update runner scheduling status',
      successStatus: 204,
    })
    .input(type({ id: type('string') })),
  postAdminSandboxSandboxIdRecover: oc
    .route({
      method: 'POST',
      path: '/admin/sandbox/{sandboxId}/recover',
      tags: ['admin'],
      summary: 'Recover sandbox from error state as an admin',
      successDescription: 'Recovery initiated',
    })
    .input(type({ sandboxId: type('string') }))
    .output(SandboxSchema),
  getAdminUsers: oc.route({
    method: 'GET',
    path: '/admin/users',
    tags: ['admin'],
    summary: 'List all users',
  }),
  postAdminUsers: oc
    .route({
      method: 'POST',
      path: '/admin/users',
      tags: ['admin'],
      summary: 'Create user',
      successStatus: 201,
    })
    .input(CreateUserSchema),
  postAdminUsersIdRegenerateKeyPair: oc
    .route({
      method: 'POST',
      path: '/admin/users/{id}/regenerate-key-pair',
      tags: ['admin'],
      summary: 'Regenerate user key pair',
      successStatus: 201,
    })
    .input(type({ id: type('string') })),
  getAdminUsersId: oc
    .route({
      method: 'GET',
      path: '/admin/users/{id}',
      tags: ['admin'],
      summary: 'Get user by ID',
      successDescription: 'User details',
    })
    .input(type({ id: type('string') }))
    .output(UserSchema),
  postAdminWebhooksOrganizationsOrganizationIdSend: oc
    .route({
      method: 'POST',
      path: '/admin/webhooks/organizations/{organizationId}/send',
      tags: ['admin'],
      summary: 'Send a webhook message to an organization',
      successDescription: 'Webhook message sent successfully',
    })
    .input(
      type({
        organizationId: type('string'),
        eventType: WebhookEventSchema.describe('The type of event being sent'),
        payload: type({}).describe('The payload data to send'),
        'eventId?': type('string').describe('Optional event ID for idempotency'),
      }),
    ),
  getAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttempts: oc
    .route({
      method: 'GET',
      path: '/admin/webhooks/organizations/{organizationId}/messages/{messageId}/attempts',
      tags: ['admin'],
      summary: 'Get delivery attempts for a webhook message',
      successDescription: 'List of delivery attempts',
    })
    .input(type({ organizationId: type('string'), messageId: type('string') }))
    .output(type(type({})).array()),
  getAdminWebhooksStatus: oc
    .route({
      method: 'GET',
      path: '/admin/webhooks/status',
      tags: ['admin'],
      summary: 'Get webhook service status',
      successDescription: 'Webhook service status',
    })
    .output(AdminGetWebhookStatus200ResponseSchema),
  postAdminWebhooksOrganizationsOrganizationIdInitialize: oc
    .route({
      method: 'POST',
      path: '/admin/webhooks/organizations/{organizationId}/initialize',
      tags: ['admin'],
      summary: 'Initialize webhooks for an organization',
      successStatus: 201,
      successDescription: 'Webhooks initialized successfully',
    })
    .input(type({ organizationId: type('string') })),
  postAdminDockerRegistryIdSetDefault: oc
    .route({
      method: 'POST',
      path: '/admin/docker-registry/{id}/set-default',
      tags: ['admin'],
      summary: 'Set default registry',
      successDescription: 'The docker registry has been set as default.',
    })
    .input(type({ id: type('string') }))
    .output(DockerRegistrySchema),
  getAdminSnapshotsCanCleanupImage: oc
    .route({
      method: 'GET',
      path: '/admin/snapshots/can-cleanup-image',
      tags: ['admin'],
      summary: 'Check if an image can be cleaned up',
      successDescription: 'Boolean indicating if image can be cleaned up',
    })
    .input(type({ imageName: type('string') }))
    .output(type('boolean')),
  patchAdminSnapshotsIdGeneral: oc
    .route({
      method: 'PATCH',
      path: '/admin/snapshots/{id}/general',
      tags: ['admin'],
      summary: 'Set snapshot general status',
      successDescription: 'Snapshot general status has been set',
    })
    .input(
      type({
        id: type('string'),
        general: type('boolean').describe('Whether the snapshot is general'),
      }),
    )
    .output(SnapshotDtoSchema),
  getAdminAudit: oc
    .route({
      method: 'GET',
      path: '/admin/audit',
      tags: ['admin'],
      summary: 'Get all audit logs',
      successDescription: 'Paginated list of all audit logs',
    })
    .input(
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 200'),
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'nextToken?': type('string'),
      }),
    )
    .output(PaginatedAuditLogsSchema),
  postAdminOrganizationsOrganizationIdQuotaRegionId: oc
    .route({
      method: 'POST',
      path: '/admin/organizations/{organizationId}/quota/{regionId}',
      tags: ['admin'],
      summary: 'Create organization region quota',
      successStatus: 201,
      successDescription: 'Region quota created successfully',
    })
    .input(
      type({
        organizationId: type('string'),
        regionId: type('string'),
        sandboxClass: SandboxClassSchema,
        totalCpuQuota: type('number'),
        totalMemoryQuota: type('number'),
        totalDiskQuota: type('number'),
        totalGpuQuota: type('number'),
        'allowedGpuTypes?': type(type(GpuTypeSchema).array()).or('null'),
        'maxCpuPerSandbox?': type('number | null'),
        'maxMemoryPerSandbox?': type('number | null'),
        'maxDiskPerSandbox?': type('number | null'),
        'maxDiskPerNonEphemeralSandbox?': type('number | null'),
        'maxCpuPerGpuSandbox?': type('number | null'),
        'maxMemoryPerGpuSandbox?': type('number | null'),
        'maxDiskPerGpuSandbox?': type('number | null'),
      }),
    )
    .output(RegionQuotaSchema),
  patchAdminOrganizationsOrganizationIdQuotaRegionId: oc
    .route({
      method: 'PATCH',
      path: '/admin/organizations/{organizationId}/quota/{regionId}',
      tags: ['admin'],
      summary: 'Update organization region quota',
      successStatus: 204,
      successDescription: 'Region quota updated successfully',
    })
    .input(
      type({
        organizationId: type('string'),
        regionId: type('string'),
        'sandboxClass?': SandboxClassSchema,
        totalCpuQuota: type('number | null'),
        totalMemoryQuota: type('number | null'),
        totalDiskQuota: type('number | null'),
        totalGpuQuota: type('number | null'),
        'allowedGpuTypes?': type(type(GpuTypeSchema).array()).or('null'),
        'maxCpuPerSandbox?': type('number | null'),
        'maxMemoryPerSandbox?': type('number | null'),
        'maxDiskPerSandbox?': type('number | null'),
        'maxDiskPerNonEphemeralSandbox?': type('number | null'),
        'maxCpuPerGpuSandbox?': type('number | null'),
        'maxMemoryPerGpuSandbox?': type('number | null'),
        'maxDiskPerGpuSandbox?': type('number | null'),
      }),
    ),
  getAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClass: oc
    .route({
      method: 'GET',
      path: '/admin/organizations/{organizationId}/quota/{regionId}/{sandboxClass}',
      tags: ['admin'],
      summary: 'Get organization region quota',
      successDescription: 'Region quota',
    })
    .input(
      type({
        organizationId: type('string'),
        regionId: type('string'),
        sandboxClass: SandboxClassSchema,
      }),
    )
    .output(RegionQuotaSchema),
  deleteAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClass: oc
    .route({
      method: 'DELETE',
      path: '/admin/organizations/{organizationId}/quota/{regionId}/{sandboxClass}',
      tags: ['admin'],
      summary: 'Delete organization region quota',
      successStatus: 204,
      successDescription: 'Region quota deleted successfully',
    })
    .input(
      type({
        organizationId: type('string'),
        regionId: type('string'),
        sandboxClass: SandboxClassSchema,
      }),
    ),
  postWebhooksOrganizationsOrganizationIdAppPortalAccess: oc
    .route({
      method: 'POST',
      path: '/webhooks/organizations/{organizationId}/app-portal-access',
      tags: ['webhooks'],
      summary: 'Get Svix Consumer App Portal access for an organization',
      successDescription: 'App Portal access generated successfully',
    })
    .input(type({ organizationId: type('string') }))
    .output(WebhookAppPortalAccessSchema),
  getWebhooksOrganizationsOrganizationIdInitializationStatus: oc
    .route({
      method: 'GET',
      path: '/webhooks/organizations/{organizationId}/initialization-status',
      tags: ['webhooks'],
      summary: 'Get webhook initialization status for an organization',
      successDescription: 'Webhook initialization status',
    })
    .input(type({ organizationId: type('string') }))
    .output(WebhookInitializationStatusSchema),
  postWebhooksOrganizationsOrganizationIdInitialize: oc
    .route({
      method: 'POST',
      path: '/webhooks/organizations/{organizationId}/initialize',
      tags: ['webhooks'],
      summary: 'Initialize webhooks for an organization',
      successStatus: 201,
      successDescription: 'Webhooks initialized successfully',
    })
    .input(type({ organizationId: type('string') }))
    .output(WebhookInitializationStatusSchema),
  postWebhooksOrganizationsOrganizationIdRefreshEndpoints: oc
    .route({
      method: 'POST',
      path: '/webhooks/organizations/{organizationId}/refresh-endpoints',
      tags: ['webhooks'],
      summary: 'Refresh cached endpoint presence flag for an organization',
      successStatus: 204,
      successDescription: 'Endpoint flag refreshed',
    })
    .input(type({ organizationId: type('string') })),
  getAuditOrganizationsOrganizationId: oc
    .route({
      method: 'GET',
      path: '/audit/organizations/{organizationId}',
      tags: ['audit'],
      summary: 'Get audit logs for organization',
      successDescription: 'Paginated list of organization audit logs',
    })
    .input(
      type({
        organizationId: type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 200'),
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'nextToken?': type('string'),
      }),
    )
    .output(PaginatedAuditLogsSchema),
  getObjectStoragePushAccess: oc
    .route({
      method: 'GET',
      path: '/object-storage/push-access',
      tags: ['object-storage'],
      summary: 'Get temporary storage access for pushing objects',
      successDescription: 'Temporary storage access has been generated',
    })
    .output(StorageAccessDtoSchema),
  getHealth: oc.route({ method: 'GET', path: '/health', tags: ['Health'] }),
  getHealthReady: oc
    .route({
      method: 'GET',
      path: '/health/ready',
      tags: ['Health'],
      successDescription: 'The Health Check is successful',
    })
    .output(HealthControllerCheck200ResponseSchema),
  getSandboxSandboxIdTelemetryLogs: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxId}/telemetry/logs',
      tags: ['sandbox'],
      summary: 'Get sandbox logs',
      description: 'Retrieve OTEL logs for a sandbox within a time range',
      successDescription: 'Paginated list of log entries',
    })
    .input(
      type({
        sandboxId: type('string'),
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'severities?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': type('string'),
      }),
    )
    .output(PaginatedLogsSchema),
  getSandboxSandboxIdTelemetryTraces: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxId}/telemetry/traces',
      tags: ['sandbox'],
      summary: 'Get sandbox traces',
      description: 'Retrieve OTEL traces for a sandbox within a time range',
      successDescription: 'Paginated list of trace summaries',
    })
    .input(
      type({
        sandboxId: type('string'),
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(PaginatedTracesSchema),
  getSandboxSandboxIdTelemetryTracesTraceId: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxId}/telemetry/traces/{traceId}',
      tags: ['sandbox'],
      summary: 'Get trace spans',
      description: 'Retrieve all spans for a specific trace',
      successDescription: 'List of spans in the trace',
    })
    .input(type({ sandboxId: type('string'), traceId: type('string') }))
    .output(type(TraceSpanSchema).array()),
  getSandboxSandboxIdTelemetryMetrics: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxId}/telemetry/metrics',
      tags: ['sandbox'],
      summary: 'Get sandbox metrics',
      description: 'Retrieve OTEL metrics for a sandbox within a time range',
      successDescription: 'Metrics time series data',
    })
    .input(
      type({
        sandboxId: type('string'),
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'metricNames?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(MetricsResponseSchema),
}

import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .output(z.array(ApiKeyListSchema)),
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
    .input(z.object({ name: z.string() }))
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
    .input(z.object({ name: z.string() })),
  deleteApiKeysUserIdName: oc
    .route({
      method: 'DELETE',
      path: '/api-keys/{userId}/{name}',
      tags: ['api-keys'],
      summary: 'Delete API key for user',
      successStatus: 204,
      successDescription: 'API key deleted successfully.',
    })
    .input(z.object({ userId: z.string(), name: z.string() })),
  getOrganizationsInvitations: oc
    .route({
      method: 'GET',
      path: '/organizations/invitations',
      tags: ['organizations'],
      summary: 'List organization invitations for authenticated user',
      successDescription: 'List of organization invitations',
    })
    .output(z.array(OrganizationInvitationSchema)),
  getOrganizationsInvitationsCount: oc
    .route({
      method: 'GET',
      path: '/organizations/invitations/count',
      tags: ['organizations'],
      summary: 'Get count of organization invitations for authenticated user',
      successDescription: 'Count of organization invitations',
    })
    .output(z.number()),
  postOrganizationsInvitationsInvitationIdAccept: oc
    .route({
      method: 'POST',
      path: '/organizations/invitations/{invitationId}/accept',
      tags: ['organizations'],
      summary: 'Accept organization invitation',
      successDescription: 'Organization invitation accepted successfully',
    })
    .input(z.object({ invitationId: z.string() }))
    .output(OrganizationInvitationSchema),
  postOrganizationsInvitationsInvitationIdDecline: oc
    .route({
      method: 'POST',
      path: '/organizations/invitations/{invitationId}/decline',
      tags: ['organizations'],
      summary: 'Decline organization invitation',
      successDescription: 'Organization invitation declined successfully',
    })
    .input(z.object({ invitationId: z.string() })),
  getOrganizations: oc
    .route({
      method: 'GET',
      path: '/organizations',
      tags: ['organizations'],
      summary: 'List organizations',
      successDescription: 'List of organizations',
    })
    .output(z.array(OrganizationSchema)),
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
      z.object({
        organizationId: z.string(),
        defaultRegionId: z
          .string()
          .meta({
            description: 'The ID of the default region for the organization',
            examples: ['us'],
          }),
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
    .input(z.object({ organizationId: z.string() }))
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
    .input(z.object({ organizationId: z.string() })),
  getOrganizationsOrganizationIdUsage: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/usage',
      tags: ['organizations'],
      summary: 'Get organization current usage overview',
      successDescription: 'Current usage overview',
    })
    .input(z.object({ organizationId: z.string() }))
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
      z.object({
        organizationId: z.string(),
        maxCpuPerSandbox: z.number().nullable(),
        maxMemoryPerSandbox: z.number().nullable(),
        maxDiskPerSandbox: z.number().nullable(),
        snapshotQuota: z.number().nullable(),
        maxSnapshotSize: z.number().nullable(),
        volumeQuota: z.number().nullable(),
        authenticatedRateLimit: z.number().nullable(),
        sandboxCreateRateLimit: z.number().nullable(),
        sandboxLifecycleRateLimit: z.number().nullable(),
        authenticatedRateLimitTtlSeconds: z.number().nullable(),
        sandboxCreateRateLimitTtlSeconds: z.number().nullable(),
        sandboxLifecycleRateLimitTtlSeconds: z.number().nullable(),
        snapshotDeactivationTimeoutMinutes: z
          .number()
          .nullable()
          .meta({ description: 'Time in minutes before an unused snapshot is deactivated' }),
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
      z.object({
        organizationId: z.string(),
        regionId: z.string(),
        sandboxClass: SandboxClassSchema.exactOptional(),
        totalCpuQuota: z.number().nullable(),
        totalMemoryQuota: z.number().nullable(),
        totalDiskQuota: z.number().nullable(),
        totalGpuQuota: z.number().nullable(),
        allowedGpuTypes: z.array(GpuTypeSchema).nullable().exactOptional(),
        maxCpuPerSandbox: z.number().nullable().exactOptional(),
        maxMemoryPerSandbox: z.number().nullable().exactOptional(),
        maxDiskPerSandbox: z.number().nullable().exactOptional(),
        maxDiskPerNonEphemeralSandbox: z.number().nullable().exactOptional(),
        maxCpuPerGpuSandbox: z.number().nullable().exactOptional(),
        maxMemoryPerGpuSandbox: z.number().nullable().exactOptional(),
        maxDiskPerGpuSandbox: z.number().nullable().exactOptional(),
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
    .input(z.object({ organizationId: z.string() })),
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
      z.object({
        organizationId: z.string(),
        reason: z.string().meta({ description: 'Suspension reason' }),
        until: z.iso.datetime({ offset: true }).meta({ description: 'Suspension until' }),
        suspensionCleanupGracePeriodHours: z
          .number()
          .min(0)
          .meta({ description: 'Suspension cleanup grace period hours' })
          .exactOptional(),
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
    .input(z.object({ organizationId: z.string() })),
  getOrganizationsOtelConfigBySandboxAuthTokenAuthToken: oc
    .route({
      method: 'GET',
      path: '/organizations/otel-config/by-sandbox-auth-token/{authToken}',
      tags: ['organizations'],
      summary: 'Get organization OTEL config by sandbox auth token',
      successDescription: 'OTEL Config',
    })
    .input(z.object({ authToken: z.string() }))
    .output(OtelConfigSchema),
  getOrganizationsOrganizationIdOtelConfig: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/otel-config',
      tags: ['organizations'],
      summary: 'Get organization OTEL config by organization ID',
      successDescription: 'OTEL Config',
    })
    .input(z.object({ organizationId: z.string() }))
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
      z.object({
        organizationId: z.string(),
        endpoint: z.string().meta({ description: 'Endpoint' }),
        headers: z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Headers', examples: [{ 'x-api-key': 'my-api-key' }] })
          .exactOptional(),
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
    .input(z.object({ organizationId: z.string() })),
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
      z.object({
        organizationId: z.string(),
        sandboxDefaultLimitedNetworkEgress: z
          .boolean()
          .meta({ description: 'Sandbox default limited network egress' }),
      }),
    ),
  putOrganizationsOrganizationIdExperimentalConfig: oc
    .route({
      method: 'PUT',
      path: '/organizations/{organizationId}/experimental-config',
      tags: ['organizations'],
      summary: 'Update experimental configuration',
    })
    .input(z.object({ organizationId: z.string() })),
  getOrganizationsOrganizationIdRoles: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/roles',
      tags: ['organizations'],
      summary: 'List organization roles',
      successDescription: 'List of organization roles',
    })
    .input(z.object({ organizationId: z.string() }))
    .output(z.array(OrganizationRoleSchema)),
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
      z.object({
        organizationId: z.string(),
        name: z.string().meta({ description: 'The name of the role', examples: ['Maintainer'] }),
        description: z
          .string()
          .meta({
            description: 'The description of the role',
            examples: ['Can manage all resources'],
          }),
        permissions: z
          .array(
            z.enum([
              'write:registries',
              'delete:registries',
              'write:snapshots',
              'delete:snapshots',
              'write:sandboxes',
              'delete:sandboxes',
              'read:volumes',
              'write:volumes',
              'delete:volumes',
              'write:regions',
              'delete:regions',
              'read:runners',
              'write:runners',
              'delete:runners',
              'read:audit_logs',
            ]),
          )
          .meta({ description: 'The list of permissions assigned to the role' }),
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
      z.object({
        organizationId: z.string(),
        roleId: z.string(),
        name: z.string().meta({ description: 'The name of the role', examples: ['Maintainer'] }),
        description: z
          .string()
          .meta({
            description: 'The description of the role',
            examples: ['Can manage all resources'],
          }),
        permissions: z
          .array(
            z.enum([
              'write:registries',
              'delete:registries',
              'write:snapshots',
              'delete:snapshots',
              'write:sandboxes',
              'delete:sandboxes',
              'read:volumes',
              'write:volumes',
              'delete:volumes',
              'write:regions',
              'delete:regions',
              'read:runners',
              'write:runners',
              'delete:runners',
              'read:audit_logs',
            ]),
          )
          .meta({ description: 'The list of permissions assigned to the role' }),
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
    .input(z.object({ organizationId: z.string(), roleId: z.string() })),
  getOrganizationsOrganizationIdUsers: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/users',
      tags: ['organizations'],
      summary: 'List organization members',
      successDescription: 'List of organization members',
    })
    .input(z.object({ organizationId: z.string() }))
    .output(z.array(OrganizationUserSchema)),
  postOrganizationsOrganizationIdUsersUserIdAccess: oc
    .route({
      method: 'POST',
      path: '/organizations/{organizationId}/users/{userId}/access',
      tags: ['organizations'],
      summary: 'Update access for organization member',
      successDescription: 'Access updated successfully',
    })
    .input(
      z.object({
        organizationId: z.string(),
        userId: z.string(),
        role: z
          .enum(['owner', 'member'])
          .default('member')
          .meta({ description: 'Organization member role' }),
        assignedRoleIds: z
          .array(z.string())
          .default(['00000000-0000-0000-0000-000000000001'])
          .meta({ description: 'Array of assigned role IDs' }),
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
    .input(z.object({ organizationId: z.string(), userId: z.string() })),
  getOrganizationsOrganizationIdInvitations: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/invitations',
      tags: ['organizations'],
      summary: 'List pending organization invitations',
      successDescription: 'List of pending organization invitations',
    })
    .input(z.object({ organizationId: z.string() }))
    .output(z.array(OrganizationInvitationSchema)),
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
      z.object({
        organizationId: z.string(),
        email: z
          .string()
          .meta({ description: 'Email address of the invitee', examples: ['mail@example.com'] }),
        role: z
          .enum(['owner', 'member'])
          .default('member')
          .meta({ description: 'Organization member role for the invitee' }),
        assignedRoleIds: z
          .array(z.string())
          .default(['00000000-0000-0000-0000-000000000001'])
          .meta({ description: 'Array of assigned role IDs for the invitee' }),
        expiresAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Expiration date of the invitation',
            examples: ['2021-12-31T23:59:59Z'],
          })
          .exactOptional(),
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
      z.object({
        organizationId: z.string(),
        invitationId: z.string(),
        role: z.enum(['owner', 'member']).meta({ description: 'Organization member role' }),
        assignedRoleIds: z.array(z.string()).meta({ description: 'Array of role IDs' }),
        expiresAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Expiration date of the invitation',
            examples: ['2021-12-31T23:59:59Z'],
          })
          .exactOptional(),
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
    .input(z.object({ organizationId: z.string(), invitationId: z.string() })),
  getRegions: oc
    .route({
      method: 'GET',
      path: '/regions',
      tags: ['organizations'],
      summary: 'List all available regions for the organization',
      successDescription: 'List of all available regions',
    })
    .output(z.array(RegionSchema)),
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
    .input(z.object({ id: z.string() }))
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
    .input(z.object({ id: z.string() })),
  patchRegionsId: oc
    .route({
      method: 'PATCH',
      path: '/regions/{id}',
      tags: ['organizations'],
      summary: 'Update region configuration',
    })
    .input(
      z.object({
        id: z.string(),
        proxyUrl: z
          .string()
          .nullable()
          .meta({
            description: 'Proxy URL for the region',
            examples: ['https://proxy.example.com'],
          })
          .exactOptional(),
        sshGatewayUrl: z
          .string()
          .nullable()
          .meta({
            description: 'SSH Gateway URL for the region',
            examples: ['ssh://ssh-gateway.example.com'],
          })
          .exactOptional(),
        snapshotManagerUrl: z
          .string()
          .nullable()
          .meta({
            description: 'Snapshot Manager URL for the region',
            examples: ['https://snapshot-manager.example.com'],
          })
          .exactOptional(),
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
    .input(z.object({ id: z.string() }))
    .output(RegenerateApiKeyResponseSchema),
  postRegionsIdRegenerateSshGatewayApiKey: oc
    .route({
      method: 'POST',
      path: '/regions/{id}/regenerate-ssh-gateway-api-key',
      tags: ['organizations'],
      summary: 'Regenerate SSH gateway API key for a region',
      successDescription: 'The SSH gateway API key has been successfully regenerated.',
    })
    .input(z.object({ id: z.string() }))
    .output(RegenerateApiKeyResponseSchema),
  postRegionsIdRegenerateSnapshotManagerCredentials: oc
    .route({
      method: 'POST',
      path: '/regions/{id}/regenerate-snapshot-manager-credentials',
      tags: ['organizations'],
      summary: 'Regenerate snapshot manager credentials for a region',
      successDescription: 'The snapshot manager credentials have been successfully regenerated.',
    })
    .input(z.object({ id: z.string() }))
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
    .output(z.array(AccountProviderSchema)),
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
    .input(z.object({ provider: z.string(), providerUserId: z.string() })),
  postUsersMfaSmsEnroll: oc
    .route({
      method: 'POST',
      path: '/users/mfa/sms/enroll',
      tags: ['users'],
      summary: 'Enroll in SMS MFA',
      successDescription: 'SMS MFA enrollment URL',
    })
    .output(z.string()),
  getSharedRegions: oc
    .route({
      method: 'GET',
      path: '/shared-regions',
      tags: ['regions'],
      summary: 'List all shared regions',
      successDescription: 'List of all shared regions',
    })
    .output(z.array(RegionSchema)),
  getSandbox: oc
    .route({
      method: 'GET',
      path: '/sandbox',
      tags: ['sandbox'],
      summary: 'List sandboxes',
      description: 'Advanced filtering and ordering. Eventually consistent.',
    })
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(200),
          )
          .default(100)
          .exactOptional(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        labels: z
          .string()
          .meta({ examples: ['{"label1": "value1", "label2": "value2"}'] })
          .exactOptional(),
        includeErroredDeleted: z.stringbool().default(false).exactOptional(),
        states: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SandboxStateSchema),
          )
          .exactOptional(),
        snapshots: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        regionIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sandboxClasses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SandboxClassSchema),
          )
          .exactOptional(),
        minCpu: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        maxCpu: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        minMemoryGiB: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        maxMemoryGiB: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        minDiskGiB: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        maxDiskGiB: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        isPublic: z.stringbool().exactOptional(),
        isRecoverable: z.stringbool().exactOptional(),
        createdAtAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2024-01-01T00:00:00Z'] })
          .exactOptional(),
        createdAtBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2024-12-31T23:59:59Z'] })
          .exactOptional(),
        lastEventAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2024-01-01T00:00:00Z'] })
          .exactOptional(),
        lastEventBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2024-12-31T23:59:59Z'] })
          .exactOptional(),
        sort: SandboxListSortFieldSchema.exactOptional(),
        order: SandboxListSortDirectionSchema.exactOptional(),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(200),
          )
          .default(100)
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['abc123'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['abc123'] })
          .exactOptional(),
        labels: z
          .string()
          .meta({ examples: ['{"label1": "value1", "label2": "value2"}'] })
          .exactOptional(),
        includeErroredDeleted: z.stringbool().default(false).exactOptional(),
        states: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .exactOptional(),
        snapshots: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        regions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        minCpu: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        maxCpu: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        minMemoryGiB: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        maxMemoryGiB: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        minDiskGiB: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        maxDiskGiB: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        lastEventAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2024-01-01T00:00:00Z'] })
          .exactOptional(),
        lastEventBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2024-12-31T23:59:59Z'] })
          .exactOptional(),
        sort: z
          .enum([
            'id',
            'name',
            'state',
            'snapshot',
            'region',
            'updatedAt',
            'createdAt',
            'lastActivityAt',
          ])
          .default('createdAt')
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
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
      z.object({
        states: z.string().exactOptional(),
        skipReconcilingSandboxes: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(SandboxSchema)),
  getSandboxSandboxIdOrName: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxIdOrName}',
      tags: ['sandbox'],
      summary: 'Get sandbox details',
      successDescription: 'Sandbox details',
    })
    .input(z.object({ sandboxIdOrName: z.string(), verbose: z.stringbool().exactOptional() }))
    .output(SandboxSchema),
  deleteSandboxSandboxIdOrName: oc
    .route({
      method: 'DELETE',
      path: '/sandbox/{sandboxIdOrName}',
      tags: ['sandbox'],
      summary: 'Delete sandbox',
      successDescription: 'Sandbox has been deleted',
    })
    .input(z.object({ sandboxIdOrName: z.string() }))
    .output(SandboxSchema),
  postSandboxSandboxIdOrNameRecover: oc
    .route({
      method: 'POST',
      path: '/sandbox/{sandboxIdOrName}/recover',
      tags: ['sandbox'],
      summary: 'Recover sandbox from error state',
      successDescription: 'Recovery initiated',
    })
    .input(z.object({ sandboxIdOrName: z.string(), skipStart: z.stringbool().exactOptional() }))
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
    .input(z.object({ sandboxIdOrName: z.string() }))
    .output(SandboxSchema),
  postSandboxSandboxIdOrNameStop: oc
    .route({
      method: 'POST',
      path: '/sandbox/{sandboxIdOrName}/stop',
      tags: ['sandbox'],
      summary: 'Stop sandbox',
      successDescription: 'Sandbox has been stopped',
    })
    .input(z.object({ sandboxIdOrName: z.string(), force: z.stringbool().exactOptional() }))
    .output(SandboxSchema),
  postSandboxSandboxIdOrNamePause: oc
    .route({
      method: 'POST',
      path: '/sandbox/{sandboxIdOrName}/pause',
      tags: ['sandbox'],
      summary: 'Pause sandbox',
      successDescription: 'Sandbox pause has been initiated',
    })
    .input(z.object({ sandboxIdOrName: z.string() }))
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
      z.object({
        sandboxIdOrName: z.string(),
        cpu: z
          .int()
          .min(1)
          .meta({ description: 'CPU cores to allocate to the sandbox (minimum: 1)', examples: [2] })
          .exactOptional(),
        memory: z
          .int()
          .min(1)
          .meta({
            description: 'Memory in GB to allocate to the sandbox (minimum: 1)',
            examples: [4],
          })
          .exactOptional(),
        disk: z
          .int()
          .min(1)
          .meta({
            description: 'Disk space in GB to allocate to the sandbox (can only be increased)',
            examples: [20],
          })
          .exactOptional(),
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
      z.object({
        sandboxIdOrName: z.string(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description: 'Key-value pairs of labels',
            examples: [{ environment: 'dev', team: 'backend' }],
          }),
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
      z.object({
        sandboxId: z.string(),
        state: z
          .enum([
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
          ])
          .meta({ description: 'The new state for the sandbox', examples: ['started'] }),
        errorReason: z
          .string()
          .meta({
            description: 'Optional error message when reporting an error state',
            examples: ['Failed to pull snapshot image'],
          })
          .exactOptional(),
        recoverable: z
          .boolean()
          .meta({ description: 'Whether the sandbox is recoverable', examples: [true] })
          .exactOptional(),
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
    .input(z.object({ sandboxIdOrName: z.string() }))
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
      z.object({
        sandboxIdOrName: z.string(),
        name: z
          .string()
          .meta({ description: 'Name for the new snapshot', examples: ['my-dev-env-v1'] }),
        includeMemory: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Include the VM's memory in the snapshot. VM sandboxes only. When true the sandbox must be STARTED; when false (default) VM sandboxes must be STOPPED. Container sandboxes do not support memory snapshots.",
          })
          .exactOptional(),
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
      z.object({
        sandboxIdOrName: z.string(),
        name: z
          .string()
          .meta({
            description:
              'The name for the forked sandbox. If not provided, a unique name will be generated.',
            examples: ['my-forked-sandbox'],
          })
          .exactOptional(),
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
      z.object({ sandboxIdOrName: z.string(), includeDestroyed: z.stringbool().exactOptional() }),
    )
    .output(z.array(SandboxSchema)),
  getSandboxSandboxIdOrNameParent: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxIdOrName}/parent',
      tags: ['sandbox'],
      summary: 'Get sandbox fork parent',
    })
    .input(z.object({ sandboxIdOrName: z.string() }))
    .output(SandboxSchema),
  getSandboxSandboxIdOrNameAncestors: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxIdOrName}/ancestors',
      tags: ['sandbox'],
      summary: 'Get sandbox fork ancestor chain',
    })
    .input(z.object({ sandboxIdOrName: z.string() }))
    .output(z.array(SandboxSchema)),
  postSandboxSandboxIdOrNamePublicIsPublic: oc
    .route({
      method: 'POST',
      path: '/sandbox/{sandboxIdOrName}/public/{isPublic}',
      tags: ['sandbox'],
      summary: 'Update public status',
      successDescription: 'Public status has been successfully updated',
    })
    .input(z.object({ sandboxIdOrName: z.string(), isPublic: z.stringbool() }))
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
    .input(z.object({ sandboxId: z.string() })),
  postSandboxSandboxIdOrNameAutostopInterval: oc
    .route({
      method: 'POST',
      path: '/sandbox/{sandboxIdOrName}/autostop/{interval}',
      tags: ['sandbox'],
      summary: 'Set sandbox auto-stop interval',
      successDescription: 'Auto-stop interval has been set',
    })
    .input(
      z.object({
        sandboxIdOrName: z.string(),
        interval: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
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
      z.object({
        sandboxIdOrName: z.string(),
        interval: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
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
      z.object({
        sandboxIdOrName: z.string(),
        interval: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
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
      z.object({
        sandboxIdOrName: z.string(),
        networkBlockAll: z
          .boolean()
          .meta({
            description: 'Whether to block all network access for the sandbox',
            examples: [false],
          })
          .exactOptional(),
        networkAllowList: z
          .string()
          .meta({
            description: 'Comma-separated list of allowed CIDR network addresses for the sandbox',
            examples: ['192.168.1.0/16,10.0.0.0/24'],
          })
          .exactOptional(),
        domainAllowList: z
          .string()
          .meta({
            description: 'Comma-separated list of allowed domains for the sandbox',
            examples: ['example.com,*.daytona.io'],
          })
          .exactOptional(),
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
    .input(z.object({ sandboxIdOrName: z.string() }))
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
      z.object({
        sandboxIdOrName: z.string(),
        port: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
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
      z.object({
        sandboxIdOrName: z.string(),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        expiresInSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        sandboxIdOrName: z.string(),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        token: z.string(),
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
    .input(z.object({ sandboxIdOrName: z.string(), follow: z.stringbool().exactOptional() })),
  getSandboxSandboxIdOrNameBuildLogsUrl: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxIdOrName}/build-logs-url',
      tags: ['sandbox'],
      summary: 'Get build logs URL',
      successDescription: 'Build logs URL',
    })
    .input(z.object({ sandboxIdOrName: z.string() }))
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
      z.object({
        sandboxIdOrName: z.string(),
        expiresInMinutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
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
    .input(z.object({ sandboxIdOrName: z.string(), token: z.string().exactOptional() }))
    .output(SandboxSchema),
  getSandboxSshAccessValidate: oc
    .route({
      method: 'GET',
      path: '/sandbox/ssh-access/validate',
      tags: ['sandbox'],
      summary: 'Validate SSH access for sandbox',
      successDescription: 'SSH access validation result',
    })
    .input(z.object({ token: z.string() }))
    .output(SshAccessValidationDtoSchema),
  getSandboxSandboxIdToolboxProxyUrl: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxId}/toolbox-proxy-url',
      tags: ['sandbox'],
      summary: 'Get toolbox proxy URL for a sandbox',
      successDescription: 'Toolbox proxy URL for the specified sandbox',
    })
    .input(z.object({ sandboxId: z.string() }))
    .output(ToolboxProxyUrlSchema),
  getSandboxSandboxIdOrganization: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxId}/organization',
      tags: ['sandbox'],
      summary: 'Get organization by sandbox ID',
      successDescription: 'Organization',
    })
    .input(z.object({ sandboxId: z.string() }))
    .output(OrganizationSchema),
  getSandboxSandboxIdRegionQuota: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxId}/region-quota',
      tags: ['sandbox'],
      summary: 'Get region quota by sandbox ID',
      successDescription: 'Region quota',
    })
    .input(z.object({ sandboxId: z.string() }))
    .output(RegionQuotaSchema),
  getRunners: oc
    .route({ method: 'GET', path: '/runners', tags: ['runners'], summary: 'List all runners' })
    .input(z.object({ regionId: z.string().exactOptional() }))
    .output(z.array(RunnerSchema)),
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
    .input(z.object({ sandboxId: z.string() }))
    .output(RunnerFullSchema),
  getRunnersBySnapshotRef: oc
    .route({
      method: 'GET',
      path: '/runners/by-snapshot-ref',
      tags: ['runners'],
      summary: 'Get runners by snapshot ref',
    })
    .input(z.object({ ref: z.string() }))
    .output(z.array(RunnerSnapshotDtoSchema)),
  getRunnersId: oc
    .route({ method: 'GET', path: '/runners/{id}', tags: ['runners'], summary: 'Get runner by ID' })
    .input(z.object({ id: z.string() }))
    .output(RunnerSchema),
  deleteRunnersId: oc
    .route({
      method: 'DELETE',
      path: '/runners/{id}',
      tags: ['runners'],
      summary: 'Delete runner',
      successStatus: 204,
    })
    .input(z.object({ id: z.string() })),
  getRunnersIdFull: oc
    .route({
      method: 'GET',
      path: '/runners/{id}/full',
      tags: ['runners'],
      summary: 'Get runner by ID',
    })
    .input(z.object({ id: z.string() }))
    .output(RunnerFullSchema),
  patchRunnersIdScheduling: oc
    .route({
      method: 'PATCH',
      path: '/runners/{id}/scheduling',
      tags: ['runners'],
      summary: 'Update runner scheduling status',
    })
    .input(z.object({ id: z.string() }))
    .output(RunnerSchema),
  patchRunnersIdDraining: oc
    .route({
      method: 'PATCH',
      path: '/runners/{id}/draining',
      tags: ['runners'],
      summary: 'Update runner draining status',
    })
    .input(z.object({ id: z.string() }))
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
    .input(z.object({ sandboxId: z.string() }))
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
    .input(z.object({ sandboxId: z.string() }))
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
    .input(z.object({ sandboxId: z.string() }))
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
    .input(z.object({ sandboxId: z.string(), path: z.string().exactOptional() }))
    .output(z.array(FileInfoSchema)),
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
      z.object({
        sandboxId: z.string(),
        recursive: z.stringbool().exactOptional(),
        path: z.string(),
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
    .input(z.object({ sandboxId: z.string(), path: z.string() }))
    .output(z.file()),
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
      z.object({
        sandboxId: z.string(),
        paths: z.array(z.string()).meta({ description: 'List of remote file paths to download' }),
      }),
    )
    .output(z.file()),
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
    .input(z.object({ sandboxId: z.string(), path: z.string(), pattern: z.string() }))
    .output(z.array(MatchSchema)),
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
    .input(z.object({ sandboxId: z.string(), path: z.string(), mode: z.string() })),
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
    .input(z.object({ sandboxId: z.string(), path: z.string() }))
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
    .input(z.object({ sandboxId: z.string(), source: z.string(), destination: z.string() })),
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
      z.object({
        sandboxId: z.string(),
        path: z.string(),
        owner: z.string().exactOptional(),
        group: z.string().exactOptional(),
        mode: z.string().exactOptional(),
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
      z.object({
        sandboxId: z.string(),
        files: z.array(z.string()),
        pattern: z.string(),
        newValue: z.string(),
      }),
    )
    .output(z.array(ReplaceResultSchema)),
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
    .input(z.object({ sandboxId: z.string(), path: z.string(), pattern: z.string() }))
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
    .input(z.object({ sandboxId: z.string(), path: z.string() })),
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
    .input(z.object({ sandboxId: z.string() })),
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
      z.object({
        sandboxId: z.string(),
        path: z.string(),
        files: z.array(z.string()).meta({ description: 'files to add (use . for all files)' }),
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
    .input(z.object({ sandboxId: z.string(), path: z.string() }))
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
    .input(z.object({ sandboxId: z.string(), path: z.string(), name: z.string() })),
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
    .input(z.object({ sandboxId: z.string(), path: z.string(), name: z.string() })),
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
      z.object({
        sandboxId: z.string(),
        url: z.string(),
        path: z.string(),
        username: z.string().exactOptional(),
        password: z.string().exactOptional(),
        branch: z.string().exactOptional(),
        commit_id: z.string().exactOptional(),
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
      z.object({
        sandboxId: z.string(),
        path: z.string(),
        message: z.string(),
        author: z.string(),
        email: z.string(),
        allow_empty: z
          .boolean()
          .default(false)
          .meta({ description: 'Allow creating an empty commit when no changes are staged' })
          .exactOptional(),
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
    .input(z.object({ sandboxId: z.string(), path: z.string() }))
    .output(z.array(GitCommitInfoSchema)),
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
      z.object({
        sandboxId: z.string(),
        path: z.string(),
        username: z.string().exactOptional(),
        password: z.string().exactOptional(),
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
      z.object({
        sandboxId: z.string(),
        path: z.string(),
        username: z.string().exactOptional(),
        password: z.string().exactOptional(),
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
    .input(z.object({ sandboxId: z.string(), path: z.string(), branch: z.string() })),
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
    .input(z.object({ sandboxId: z.string(), path: z.string() }))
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
      z.object({
        sandboxId: z.string(),
        command: z.string(),
        cwd: z.string().meta({ description: 'Current working directory' }).exactOptional(),
        timeout: z
          .number()
          .meta({ description: 'Timeout in seconds, defaults to 10 seconds' })
          .exactOptional(),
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
    .input(z.object({ sandboxId: z.string() }))
    .output(z.array(SessionSchema)),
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
      z.object({
        sandboxId: z.string(),
        sessionId: z
          .string()
          .meta({ description: 'The ID of the session', examples: ['session-123'] }),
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
    .input(z.object({ sandboxId: z.string(), sessionId: z.string() }))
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
    .input(z.object({ sandboxId: z.string(), sessionId: z.string() })),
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
      z.object({
        sandboxId: z.string(),
        sessionId: z.string(),
        command: z.string().meta({ description: 'The command to execute', examples: ['ls -la'] }),
        runAsync: z
          .boolean()
          .meta({ description: 'Whether to execute the command asynchronously', examples: [false] })
          .exactOptional(),
        async: z
          .boolean()
          .meta({
            description:
              'Deprecated: Use runAsync instead. Whether to execute the command asynchronously',
            examples: [false],
            deprecated: true,
          })
          .exactOptional(),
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
    .input(z.object({ sandboxId: z.string(), sessionId: z.string(), commandId: z.string() }))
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
      z.object({
        sandboxId: z.string(),
        sessionId: z.string(),
        commandId: z.string(),
        follow: z.stringbool().exactOptional(),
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
    .input(z.object({ sandboxId: z.string() }))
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
      z.object({
        sandboxId: z.string(),
        id: z
          .string()
          .meta({
            description: 'The unique identifier for the PTY session',
            examples: ['pty-session-12345'],
          }),
        cwd: z
          .string()
          .meta({
            description:
              "Starting directory for the PTY session, defaults to the sandbox's working directory",
            examples: ['/home/user'],
          })
          .exactOptional(),
        envs: z
          .object({})
          .meta({
            description: 'Environment variables for the PTY session',
            examples: [{ TERM: 'xterm-256color', PS1: '\\u@daytona:\\w$ ' }],
          })
          .exactOptional(),
        cols: z
          .number()
          .meta({ description: 'Number of terminal columns', examples: [80] })
          .exactOptional(),
        rows: z
          .number()
          .meta({ description: 'Number of terminal rows', examples: [24] })
          .exactOptional(),
        lazyStart: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether to start the PTY session lazily (only start when first client connects)',
            examples: [false],
          })
          .exactOptional(),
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
    .input(z.object({ sandboxId: z.string(), sessionId: z.string() }))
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
    .input(z.object({ sandboxId: z.string(), sessionId: z.string() })),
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
      z.object({
        sandboxId: z.string(),
        sessionId: z.string(),
        cols: z.number().meta({ description: 'Number of terminal columns', examples: [80] }),
        rows: z.number().meta({ description: 'Number of terminal rows', examples: [24] }),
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
      z.object({
        sandboxId: z.string(),
        languageId: z.string().meta({ description: 'Language identifier' }),
        pathToProject: z.string().meta({ description: 'Path to the project' }),
        uri: z.string().meta({ description: 'Document URI' }),
        position: PositionSchema,
        context: CompletionContextSchema.exactOptional(),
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
      z.object({
        sandboxId: z.string(),
        languageId: z.string().meta({ description: 'Language identifier' }),
        pathToProject: z.string().meta({ description: 'Path to the project' }),
        uri: z.string().meta({ description: 'Document URI' }),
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
      z.object({
        sandboxId: z.string(),
        languageId: z.string().meta({ description: 'Language identifier' }),
        pathToProject: z.string().meta({ description: 'Path to the project' }),
        uri: z.string().meta({ description: 'Document URI' }),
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
      z.object({
        sandboxId: z.string(),
        languageId: z.string(),
        pathToProject: z.string(),
        uri: z.string(),
      }),
    )
    .output(z.array(LspSymbolSchema)),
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
      z.object({
        sandboxId: z.string(),
        languageId: z.string().meta({ description: 'Language identifier' }),
        pathToProject: z.string().meta({ description: 'Path to the project' }),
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
      z.object({
        sandboxId: z.string(),
        languageId: z.string().meta({ description: 'Language identifier' }),
        pathToProject: z.string().meta({ description: 'Path to the project' }),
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
      z.object({
        sandboxId: z.string(),
        languageId: z.string(),
        pathToProject: z.string(),
        query: z.string(),
      }),
    )
    .output(z.array(LspSymbolSchema)),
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
    .input(z.object({ sandboxId: z.string() }))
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
    .input(z.object({ sandboxId: z.string() }))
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
    .input(z.object({ sandboxId: z.string() }))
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
    .input(z.object({ processName: z.string(), sandboxId: z.string() }))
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
    .input(z.object({ processName: z.string(), sandboxId: z.string() }))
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
    .input(z.object({ processName: z.string(), sandboxId: z.string() }))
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
    .input(z.object({ processName: z.string(), sandboxId: z.string() }))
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
    .input(z.object({ sandboxId: z.string() }))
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
      z.object({
        sandboxId: z.string(),
        x: z
          .number()
          .meta({
            description: 'The target X coordinate to move the mouse cursor to',
            examples: [150],
          }),
        y: z
          .number()
          .meta({
            description: 'The target Y coordinate to move the mouse cursor to',
            examples: [250],
          }),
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
      z.object({
        sandboxId: z.string(),
        x: z
          .number()
          .meta({
            description: 'The X coordinate where to perform the mouse click',
            examples: [100],
          }),
        y: z
          .number()
          .meta({
            description: 'The Y coordinate where to perform the mouse click',
            examples: [200],
          }),
        button: z
          .string()
          .meta({
            description: 'The mouse button to click (left, right, middle). Defaults to left',
            examples: ['left'],
          })
          .exactOptional(),
        double: z
          .boolean()
          .meta({
            description: 'Whether to perform a double-click instead of a single click',
            examples: [false],
          })
          .exactOptional(),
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
      z.object({
        sandboxId: z.string(),
        startX: z
          .number()
          .meta({
            description: 'The starting X coordinate for the drag operation',
            examples: [100],
          }),
        startY: z
          .number()
          .meta({
            description: 'The starting Y coordinate for the drag operation',
            examples: [200],
          }),
        endX: z
          .number()
          .meta({ description: 'The ending X coordinate for the drag operation', examples: [300] }),
        endY: z
          .number()
          .meta({ description: 'The ending Y coordinate for the drag operation', examples: [400] }),
        button: z
          .string()
          .meta({
            description:
              'The mouse button to use for dragging (left, right, middle). Defaults to left',
            examples: ['left'],
          })
          .exactOptional(),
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
      z.object({
        sandboxId: z.string(),
        x: z
          .number()
          .meta({
            description: 'The X coordinate where to perform the scroll operation',
            examples: [100],
          }),
        y: z
          .number()
          .meta({
            description: 'The Y coordinate where to perform the scroll operation',
            examples: [200],
          }),
        direction: z
          .string()
          .meta({ description: 'The scroll direction (up, down)', examples: ['down'] }),
        amount: z
          .number()
          .meta({
            description: 'The number of scroll units to scroll. Defaults to 1',
            examples: [3],
          })
          .exactOptional(),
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
      z.object({
        sandboxId: z.string(),
        text: z
          .string()
          .meta({
            description: 'The text to type using the keyboard',
            examples: ['Hello, World!'],
          }),
        delay: z
          .number()
          .meta({
            description: 'Delay in milliseconds between keystrokes. Defaults to 0',
            examples: [100],
          })
          .exactOptional(),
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
      z.object({
        sandboxId: z.string(),
        key: z
          .string()
          .meta({
            description: 'The key to press (e.g., a, b, c, enter, space, etc.)',
            examples: ['enter'],
          }),
        modifiers: z
          .array(z.string())
          .meta({
            description:
              'Array of modifier keys to press along with the main key (ctrl, alt, shift, cmd)',
            examples: [['ctrl', 'shift']],
          })
          .exactOptional(),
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
      z.object({
        sandboxId: z.string(),
        keys: z
          .string()
          .meta({
            description: 'The hotkey combination to press (e.g., "ctrl+c", "cmd+v", "alt+tab")',
            examples: ['ctrl+c'],
          }),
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
    .input(z.object({ sandboxId: z.string(), show_cursor: z.stringbool().exactOptional() }))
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
      z.object({
        sandboxId: z.string(),
        show_cursor: z.stringbool().exactOptional(),
        height: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        width: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        y: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        x: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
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
      z.object({
        sandboxId: z.string(),
        scale: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        format: z.string().exactOptional(),
        show_cursor: z.stringbool().exactOptional(),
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
      z.object({
        sandboxId: z.string(),
        scale: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        format: z.string().exactOptional(),
        show_cursor: z.stringbool().exactOptional(),
        height: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        width: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        y: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        x: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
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
    .input(z.object({ sandboxId: z.string() }))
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
    .input(z.object({ sandboxId: z.string() }))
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(200),
          )
          .default(100)
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['abc123'] })
          .exactOptional(),
        sort: z
          .enum(['name', 'state', 'lastUsedAt', 'createdAt'])
          .default('lastUsedAt')
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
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
    .input(z.object({ id: z.string() }))
    .output(SnapshotDtoSchema),
  deleteSnapshotsId: oc
    .route({
      method: 'DELETE',
      path: '/snapshots/{id}',
      tags: ['snapshots'],
      summary: 'Delete snapshot',
      successDescription: 'Snapshot has been deleted',
    })
    .input(z.object({ id: z.string() })),
  getSnapshotsIdBuildLogs: oc
    .route({
      method: 'GET',
      path: '/snapshots/{id}/build-logs',
      tags: ['snapshots'],
      summary: 'Get snapshot build logs',
      description: 'This endpoint is deprecated. Use `getSnapshotBuildLogsUrl` instead.',
      deprecated: true,
    })
    .input(z.object({ id: z.string(), follow: z.stringbool().exactOptional() })),
  getSnapshotsIdBuildLogsUrl: oc
    .route({
      method: 'GET',
      path: '/snapshots/{id}/build-logs-url',
      tags: ['snapshots'],
      summary: 'Get snapshot build logs URL',
      successDescription: 'The snapshot build logs URL',
    })
    .input(z.object({ id: z.string() }))
    .output(UrlSchema),
  postSnapshotsIdActivate: oc
    .route({
      method: 'POST',
      path: '/snapshots/{id}/activate',
      tags: ['snapshots'],
      summary: 'Activate a snapshot',
      successDescription: 'The snapshot has been successfully activated.',
    })
    .input(z.object({ id: z.string() }))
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
    .input(z.object({ id: z.string() })),
  getPreviewSandboxIdPublic: oc
    .route({
      method: 'GET',
      path: '/preview/{sandboxId}/public',
      tags: ['preview'],
      summary: 'Check if sandbox is public',
      successDescription: 'Public status of the sandbox',
    })
    .input(z.object({ sandboxId: z.string() }))
    .output(z.boolean()),
  getPreviewSandboxIdValidateAuthToken: oc
    .route({
      method: 'GET',
      path: '/preview/{sandboxId}/validate/{authToken}',
      tags: ['preview'],
      summary: 'Check if sandbox auth token is valid',
      successDescription: 'Sandbox auth token validation status',
    })
    .input(z.object({ sandboxId: z.string(), authToken: z.string() }))
    .output(z.boolean()),
  getPreviewSandboxIdAccess: oc
    .route({
      method: 'GET',
      path: '/preview/{sandboxId}/access',
      tags: ['preview'],
      summary: 'Check if user has access to the sandbox',
      successDescription: 'User access status to the sandbox',
    })
    .input(z.object({ sandboxId: z.string() }))
    .output(z.boolean()),
  getPreviewSignedPreviewTokenPortSandboxId: oc
    .route({
      method: 'GET',
      path: '/preview/{signedPreviewToken}/{port}/sandbox-id',
      tags: ['preview'],
      summary: 'Get sandbox ID from signed preview URL token',
      successDescription: 'Sandbox ID from signed preview URL token',
    })
    .input(
      z.object({
        signedPreviewToken: z.string(),
        port: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    )
    .output(z.string()),
  getVolumes: oc
    .route({
      method: 'GET',
      path: '/volumes',
      tags: ['volumes'],
      summary: 'List all volumes',
      successDescription: 'List of all volumes',
    })
    .input(z.object({ includeDeleted: z.stringbool().exactOptional() }))
    .output(z.array(VolumeDtoSchema)),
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
    .input(z.object({ volumeId: z.string() }))
    .output(VolumeDtoSchema),
  deleteVolumesVolumeId: oc
    .route({
      method: 'DELETE',
      path: '/volumes/{volumeId}',
      tags: ['volumes'],
      summary: 'Delete volume',
      successDescription: 'Volume has been marked for deletion',
    })
    .input(z.object({ volumeId: z.string() })),
  getVolumesByNameName: oc
    .route({
      method: 'GET',
      path: '/volumes/by-name/{name}',
      tags: ['volumes'],
      summary: 'Get volume details by name',
      successDescription: 'Volume details',
    })
    .input(z.object({ name: z.string() }))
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(200),
          )
          .default(100)
          .exactOptional(),
        status: JobStatusSchema.exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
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
      z.object({
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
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
    .input(z.object({ jobId: z.string() }))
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
      z.object({
        jobId: z.string(),
        status: JobStatusSchema.meta({
          description: 'The new status of the job',
          examples: ['IN_PROGRESS'],
        }),
        errorMessage: z
          .string()
          .meta({
            description: 'Error message if the job failed',
            examples: ['Failed to create sandbox'],
          })
          .exactOptional(),
        resultMetadata: z
          .string()
          .meta({ description: 'Result metadata for the job' })
          .exactOptional(),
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
    .output(z.array(DockerRegistrySchema)),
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
    .input(z.object({ regionId: z.string().exactOptional() }))
    .output(RegistryPushAccessDtoSchema),
  getDockerRegistryId: oc
    .route({
      method: 'GET',
      path: '/docker-registry/{id}',
      tags: ['docker-registry'],
      summary: 'Get registry',
      successDescription: 'The docker registry',
    })
    .input(z.object({ id: z.string() }))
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
    .input(z.object({ id: z.string() })),
  patchDockerRegistryId: oc
    .route({
      method: 'PATCH',
      path: '/docker-registry/{id}',
      tags: ['docker-registry'],
      summary: 'Update registry',
      successDescription: 'The docker registry has been successfully updated.',
    })
    .input(
      z.object({
        id: z.string(),
        name: z.string().meta({ description: 'Registry name' }),
        url: z.string().meta({ description: 'Registry URL' }),
        username: z.string().meta({ description: 'Registry username' }),
        password: z.string().meta({ description: 'Registry password' }).exactOptional(),
        project: z.string().meta({ description: 'Registry project' }).exactOptional(),
      }),
    )
    .output(DockerRegistrySchema),
  getAdminRunners: oc
    .route({ method: 'GET', path: '/admin/runners', tags: ['admin'], summary: 'List all runners' })
    .input(z.object({ regionId: z.string().exactOptional() }))
    .output(z.array(RunnerFullSchema)),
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
    .input(z.object({ id: z.string() }))
    .output(RunnerFullSchema),
  deleteAdminRunnersId: oc
    .route({
      method: 'DELETE',
      path: '/admin/runners/{id}',
      tags: ['admin'],
      summary: 'Delete runner',
      successStatus: 204,
    })
    .input(z.object({ id: z.string() })),
  patchAdminRunnersIdScheduling: oc
    .route({
      method: 'PATCH',
      path: '/admin/runners/{id}/scheduling',
      tags: ['admin'],
      summary: 'Update runner scheduling status',
      successStatus: 204,
    })
    .input(z.object({ id: z.string() })),
  postAdminSandboxSandboxIdRecover: oc
    .route({
      method: 'POST',
      path: '/admin/sandbox/{sandboxId}/recover',
      tags: ['admin'],
      summary: 'Recover sandbox from error state as an admin',
      successDescription: 'Recovery initiated',
    })
    .input(z.object({ sandboxId: z.string() }))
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
    .input(z.object({ id: z.string() })),
  getAdminUsersId: oc
    .route({
      method: 'GET',
      path: '/admin/users/{id}',
      tags: ['admin'],
      summary: 'Get user by ID',
      successDescription: 'User details',
    })
    .input(z.object({ id: z.string() }))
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
      z.object({
        organizationId: z.string(),
        eventType: WebhookEventSchema.meta({
          description: 'The type of event being sent',
          examples: ['sandbox.created'],
        }),
        payload: z
          .object({})
          .meta({
            description: 'The payload data to send',
            examples: [{ id: 'sandbox-123', name: 'My Sandbox' }],
          }),
        eventId: z
          .string()
          .meta({
            description: 'Optional event ID for idempotency',
            examples: ['evt_1234567890abcdef'],
          })
          .exactOptional(),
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
    .input(z.object({ organizationId: z.string(), messageId: z.string() }))
    .output(z.array(z.object({}))),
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
    .input(z.object({ organizationId: z.string() })),
  postAdminDockerRegistryIdSetDefault: oc
    .route({
      method: 'POST',
      path: '/admin/docker-registry/{id}/set-default',
      tags: ['admin'],
      summary: 'Set default registry',
      successDescription: 'The docker registry has been set as default.',
    })
    .input(z.object({ id: z.string() }))
    .output(DockerRegistrySchema),
  getAdminSnapshotsCanCleanupImage: oc
    .route({
      method: 'GET',
      path: '/admin/snapshots/can-cleanup-image',
      tags: ['admin'],
      summary: 'Check if an image can be cleaned up',
      successDescription: 'Boolean indicating if image can be cleaned up',
    })
    .input(z.object({ imageName: z.string() }))
    .output(z.boolean()),
  patchAdminSnapshotsIdGeneral: oc
    .route({
      method: 'PATCH',
      path: '/admin/snapshots/{id}/general',
      tags: ['admin'],
      summary: 'Set snapshot general status',
      successDescription: 'Snapshot general status has been set',
    })
    .input(
      z.object({
        id: z.string(),
        general: z
          .boolean()
          .meta({ description: 'Whether the snapshot is general', examples: [true] }),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(200),
          )
          .default(100)
          .exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        nextToken: z.string().exactOptional(),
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
      z.object({
        organizationId: z.string(),
        regionId: z.string(),
        sandboxClass: SandboxClassSchema,
        totalCpuQuota: z.number(),
        totalMemoryQuota: z.number(),
        totalDiskQuota: z.number(),
        totalGpuQuota: z.number(),
        allowedGpuTypes: z.array(GpuTypeSchema).nullable().exactOptional(),
        maxCpuPerSandbox: z.number().nullable().exactOptional(),
        maxMemoryPerSandbox: z.number().nullable().exactOptional(),
        maxDiskPerSandbox: z.number().nullable().exactOptional(),
        maxDiskPerNonEphemeralSandbox: z.number().nullable().exactOptional(),
        maxCpuPerGpuSandbox: z.number().nullable().exactOptional(),
        maxMemoryPerGpuSandbox: z.number().nullable().exactOptional(),
        maxDiskPerGpuSandbox: z.number().nullable().exactOptional(),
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
      z.object({
        organizationId: z.string(),
        regionId: z.string(),
        sandboxClass: SandboxClassSchema.exactOptional(),
        totalCpuQuota: z.number().nullable(),
        totalMemoryQuota: z.number().nullable(),
        totalDiskQuota: z.number().nullable(),
        totalGpuQuota: z.number().nullable(),
        allowedGpuTypes: z.array(GpuTypeSchema).nullable().exactOptional(),
        maxCpuPerSandbox: z.number().nullable().exactOptional(),
        maxMemoryPerSandbox: z.number().nullable().exactOptional(),
        maxDiskPerSandbox: z.number().nullable().exactOptional(),
        maxDiskPerNonEphemeralSandbox: z.number().nullable().exactOptional(),
        maxCpuPerGpuSandbox: z.number().nullable().exactOptional(),
        maxMemoryPerGpuSandbox: z.number().nullable().exactOptional(),
        maxDiskPerGpuSandbox: z.number().nullable().exactOptional(),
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
      z.object({
        organizationId: z.string(),
        regionId: z.string(),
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
      z.object({
        organizationId: z.string(),
        regionId: z.string(),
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
    .input(z.object({ organizationId: z.string() }))
    .output(WebhookAppPortalAccessSchema),
  getWebhooksOrganizationsOrganizationIdInitializationStatus: oc
    .route({
      method: 'GET',
      path: '/webhooks/organizations/{organizationId}/initialization-status',
      tags: ['webhooks'],
      summary: 'Get webhook initialization status for an organization',
      successDescription: 'Webhook initialization status',
    })
    .input(z.object({ organizationId: z.string() }))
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
    .input(z.object({ organizationId: z.string() }))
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
    .input(z.object({ organizationId: z.string() })),
  getAuditOrganizationsOrganizationId: oc
    .route({
      method: 'GET',
      path: '/audit/organizations/{organizationId}',
      tags: ['audit'],
      summary: 'Get audit logs for organization',
      successDescription: 'Paginated list of organization audit logs',
    })
    .input(
      z.object({
        organizationId: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(200),
          )
          .default(100)
          .exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        nextToken: z.string().exactOptional(),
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
      z.object({
        sandboxId: z.string(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        severities: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        sandboxId: z.string(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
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
    .input(z.object({ sandboxId: z.string(), traceId: z.string() }))
    .output(z.array(TraceSpanSchema)),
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
      z.object({
        sandboxId: z.string(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
        metricNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(MetricsResponseSchema),
}

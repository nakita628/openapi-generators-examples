import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .output(v.array(ApiKeyListSchema)),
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
    .input(v.object({ name: v.string() }))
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
    .input(v.object({ name: v.string() })),
  deleteApiKeysUserIdName: oc
    .route({
      method: 'DELETE',
      path: '/api-keys/{userId}/{name}',
      tags: ['api-keys'],
      summary: 'Delete API key for user',
      successStatus: 204,
      successDescription: 'API key deleted successfully.',
    })
    .input(v.object({ userId: v.string(), name: v.string() })),
  getOrganizationsInvitations: oc
    .route({
      method: 'GET',
      path: '/organizations/invitations',
      tags: ['organizations'],
      summary: 'List organization invitations for authenticated user',
      successDescription: 'List of organization invitations',
    })
    .output(v.array(OrganizationInvitationSchema)),
  getOrganizationsInvitationsCount: oc
    .route({
      method: 'GET',
      path: '/organizations/invitations/count',
      tags: ['organizations'],
      summary: 'Get count of organization invitations for authenticated user',
      successDescription: 'Count of organization invitations',
    })
    .output(v.number()),
  postOrganizationsInvitationsInvitationIdAccept: oc
    .route({
      method: 'POST',
      path: '/organizations/invitations/{invitationId}/accept',
      tags: ['organizations'],
      summary: 'Accept organization invitation',
      successDescription: 'Organization invitation accepted successfully',
    })
    .input(v.object({ invitationId: v.string() }))
    .output(OrganizationInvitationSchema),
  postOrganizationsInvitationsInvitationIdDecline: oc
    .route({
      method: 'POST',
      path: '/organizations/invitations/{invitationId}/decline',
      tags: ['organizations'],
      summary: 'Decline organization invitation',
      successDescription: 'Organization invitation declined successfully',
    })
    .input(v.object({ invitationId: v.string() })),
  getOrganizations: oc
    .route({
      method: 'GET',
      path: '/organizations',
      tags: ['organizations'],
      summary: 'List organizations',
      successDescription: 'List of organizations',
    })
    .output(v.array(OrganizationSchema)),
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
      v.object({
        organizationId: v.string(),
        defaultRegionId: v.pipe(
          v.string(),
          v.description('The ID of the default region for the organization'),
          v.metadata({ examples: ['us'] }),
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
    .input(v.object({ organizationId: v.string() }))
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
    .input(v.object({ organizationId: v.string() })),
  getOrganizationsOrganizationIdUsage: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/usage',
      tags: ['organizations'],
      summary: 'Get organization current usage overview',
      successDescription: 'Current usage overview',
    })
    .input(v.object({ organizationId: v.string() }))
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
      v.object({
        organizationId: v.string(),
        maxCpuPerSandbox: v.nullable(v.number()),
        maxMemoryPerSandbox: v.nullable(v.number()),
        maxDiskPerSandbox: v.nullable(v.number()),
        snapshotQuota: v.nullable(v.number()),
        maxSnapshotSize: v.nullable(v.number()),
        volumeQuota: v.nullable(v.number()),
        authenticatedRateLimit: v.nullable(v.number()),
        sandboxCreateRateLimit: v.nullable(v.number()),
        sandboxLifecycleRateLimit: v.nullable(v.number()),
        authenticatedRateLimitTtlSeconds: v.nullable(v.number()),
        sandboxCreateRateLimitTtlSeconds: v.nullable(v.number()),
        sandboxLifecycleRateLimitTtlSeconds: v.nullable(v.number()),
        snapshotDeactivationTimeoutMinutes: v.pipe(
          v.nullable(v.number()),
          v.description('Time in minutes before an unused snapshot is deactivated'),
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
      v.object({
        organizationId: v.string(),
        regionId: v.string(),
        sandboxClass: v.optional(SandboxClassSchema),
        totalCpuQuota: v.nullable(v.number()),
        totalMemoryQuota: v.nullable(v.number()),
        totalDiskQuota: v.nullable(v.number()),
        totalGpuQuota: v.nullable(v.number()),
        allowedGpuTypes: v.optional(v.nullable(v.array(GpuTypeSchema))),
        maxCpuPerSandbox: v.optional(v.nullable(v.number())),
        maxMemoryPerSandbox: v.optional(v.nullable(v.number())),
        maxDiskPerSandbox: v.optional(v.nullable(v.number())),
        maxDiskPerNonEphemeralSandbox: v.optional(v.nullable(v.number())),
        maxCpuPerGpuSandbox: v.optional(v.nullable(v.number())),
        maxMemoryPerGpuSandbox: v.optional(v.nullable(v.number())),
        maxDiskPerGpuSandbox: v.optional(v.nullable(v.number())),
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
    .input(v.object({ organizationId: v.string() })),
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
      v.object({
        organizationId: v.string(),
        reason: v.pipe(v.string(), v.description('Suspension reason')),
        until: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Suspension until'),
        ),
        suspensionCleanupGracePeriodHours: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(0)),
            v.description('Suspension cleanup grace period hours'),
          ),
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
    .input(v.object({ organizationId: v.string() })),
  getOrganizationsOtelConfigBySandboxAuthTokenAuthToken: oc
    .route({
      method: 'GET',
      path: '/organizations/otel-config/by-sandbox-auth-token/{authToken}',
      tags: ['organizations'],
      summary: 'Get organization OTEL config by sandbox auth token',
      successDescription: 'OTEL Config',
    })
    .input(v.object({ authToken: v.string() }))
    .output(OtelConfigSchema),
  getOrganizationsOrganizationIdOtelConfig: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/otel-config',
      tags: ['organizations'],
      summary: 'Get organization OTEL config by organization ID',
      successDescription: 'OTEL Config',
    })
    .input(v.object({ organizationId: v.string() }))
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
      v.object({
        organizationId: v.string(),
        endpoint: v.pipe(v.string(), v.description('Endpoint')),
        headers: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description('Headers'),
            v.metadata({ examples: [{ 'x-api-key': 'my-api-key' }] }),
          ),
        ),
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
    .input(v.object({ organizationId: v.string() })),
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
      v.object({
        organizationId: v.string(),
        sandboxDefaultLimitedNetworkEgress: v.pipe(
          v.boolean(),
          v.description('Sandbox default limited network egress'),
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
    .input(v.object({ organizationId: v.string() })),
  getOrganizationsOrganizationIdRoles: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/roles',
      tags: ['organizations'],
      summary: 'List organization roles',
      successDescription: 'List of organization roles',
    })
    .input(v.object({ organizationId: v.string() }))
    .output(v.array(OrganizationRoleSchema)),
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
      v.object({
        organizationId: v.string(),
        name: v.pipe(
          v.string(),
          v.description('The name of the role'),
          v.metadata({ examples: ['Maintainer'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description('The description of the role'),
          v.metadata({ examples: ['Can manage all resources'] }),
        ),
        permissions: v.pipe(
          v.array(
            v.picklist([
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
          ),
          v.description('The list of permissions assigned to the role'),
        ),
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
      v.object({
        organizationId: v.string(),
        roleId: v.string(),
        name: v.pipe(
          v.string(),
          v.description('The name of the role'),
          v.metadata({ examples: ['Maintainer'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description('The description of the role'),
          v.metadata({ examples: ['Can manage all resources'] }),
        ),
        permissions: v.pipe(
          v.array(
            v.picklist([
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
          ),
          v.description('The list of permissions assigned to the role'),
        ),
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
    .input(v.object({ organizationId: v.string(), roleId: v.string() })),
  getOrganizationsOrganizationIdUsers: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/users',
      tags: ['organizations'],
      summary: 'List organization members',
      successDescription: 'List of organization members',
    })
    .input(v.object({ organizationId: v.string() }))
    .output(v.array(OrganizationUserSchema)),
  postOrganizationsOrganizationIdUsersUserIdAccess: oc
    .route({
      method: 'POST',
      path: '/organizations/{organizationId}/users/{userId}/access',
      tags: ['organizations'],
      summary: 'Update access for organization member',
      successDescription: 'Access updated successfully',
    })
    .input(
      v.object({
        organizationId: v.string(),
        userId: v.string(),
        role: v.pipe(
          v.optional(v.picklist(['owner', 'member']), 'member'),
          v.description('Organization member role'),
        ),
        assignedRoleIds: v.pipe(
          v.optional(v.array(v.string()), ['00000000-0000-0000-0000-000000000001']),
          v.description('Array of assigned role IDs'),
        ),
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
    .input(v.object({ organizationId: v.string(), userId: v.string() })),
  getOrganizationsOrganizationIdInvitations: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}/invitations',
      tags: ['organizations'],
      summary: 'List pending organization invitations',
      successDescription: 'List of pending organization invitations',
    })
    .input(v.object({ organizationId: v.string() }))
    .output(v.array(OrganizationInvitationSchema)),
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
      v.object({
        organizationId: v.string(),
        email: v.pipe(
          v.string(),
          v.description('Email address of the invitee'),
          v.metadata({ examples: ['mail@example.com'] }),
        ),
        role: v.pipe(
          v.optional(v.picklist(['owner', 'member']), 'member'),
          v.description('Organization member role for the invitee'),
        ),
        assignedRoleIds: v.pipe(
          v.optional(v.array(v.string()), ['00000000-0000-0000-0000-000000000001']),
          v.description('Array of assigned role IDs for the invitee'),
        ),
        expiresAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Expiration date of the invitation'),
            v.metadata({ examples: ['2021-12-31T23:59:59Z'] }),
          ),
        ),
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
      v.object({
        organizationId: v.string(),
        invitationId: v.string(),
        role: v.pipe(v.picklist(['owner', 'member']), v.description('Organization member role')),
        assignedRoleIds: v.pipe(v.array(v.string()), v.description('Array of role IDs')),
        expiresAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Expiration date of the invitation'),
            v.metadata({ examples: ['2021-12-31T23:59:59Z'] }),
          ),
        ),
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
    .input(v.object({ organizationId: v.string(), invitationId: v.string() })),
  getRegions: oc
    .route({
      method: 'GET',
      path: '/regions',
      tags: ['organizations'],
      summary: 'List all available regions for the organization',
      successDescription: 'List of all available regions',
    })
    .output(v.array(RegionSchema)),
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
    .input(v.object({ id: v.string() }))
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
    .input(v.object({ id: v.string() })),
  patchRegionsId: oc
    .route({
      method: 'PATCH',
      path: '/regions/{id}',
      tags: ['organizations'],
      summary: 'Update region configuration',
    })
    .input(
      v.object({
        id: v.string(),
        proxyUrl: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Proxy URL for the region'),
            v.metadata({ examples: ['https://proxy.example.com'] }),
          ),
        ),
        sshGatewayUrl: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('SSH Gateway URL for the region'),
            v.metadata({ examples: ['ssh://ssh-gateway.example.com'] }),
          ),
        ),
        snapshotManagerUrl: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Snapshot Manager URL for the region'),
            v.metadata({ examples: ['https://snapshot-manager.example.com'] }),
          ),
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
    .input(v.object({ id: v.string() }))
    .output(RegenerateApiKeyResponseSchema),
  postRegionsIdRegenerateSshGatewayApiKey: oc
    .route({
      method: 'POST',
      path: '/regions/{id}/regenerate-ssh-gateway-api-key',
      tags: ['organizations'],
      summary: 'Regenerate SSH gateway API key for a region',
      successDescription: 'The SSH gateway API key has been successfully regenerated.',
    })
    .input(v.object({ id: v.string() }))
    .output(RegenerateApiKeyResponseSchema),
  postRegionsIdRegenerateSnapshotManagerCredentials: oc
    .route({
      method: 'POST',
      path: '/regions/{id}/regenerate-snapshot-manager-credentials',
      tags: ['organizations'],
      summary: 'Regenerate snapshot manager credentials for a region',
      successDescription: 'The snapshot manager credentials have been successfully regenerated.',
    })
    .input(v.object({ id: v.string() }))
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
    .output(v.array(AccountProviderSchema)),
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
    .input(v.object({ provider: v.string(), providerUserId: v.string() })),
  postUsersMfaSmsEnroll: oc
    .route({
      method: 'POST',
      path: '/users/mfa/sms/enroll',
      tags: ['users'],
      summary: 'Enroll in SMS MFA',
      successDescription: 'SMS MFA enrollment URL',
    })
    .output(v.string()),
  getSharedRegions: oc
    .route({
      method: 'GET',
      path: '/shared-regions',
      tags: ['regions'],
      summary: 'List all shared regions',
      successDescription: 'List of all shared regions',
    })
    .output(v.array(RegionSchema)),
  getSandbox: oc
    .route({
      method: 'GET',
      path: '/sandbox',
      tags: ['sandbox'],
      summary: 'List sandboxes',
      description: 'Advanced filtering and ordering. Eventually consistent.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        labels: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['{"label1": "value1", "label2": "value2"}'] }),
          ),
        ),
        includeErroredDeleted: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        states: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SandboxStateSchema),
          ),
        ),
        snapshots: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        regionIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sandboxClasses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SandboxClassSchema),
          ),
        ),
        minCpu: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        maxCpu: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        minMemoryGiB: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        maxMemoryGiB: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        minDiskGiB: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        maxDiskGiB: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        isPublic: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isRecoverable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        createdAtAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01T00:00:00Z'] }),
          ),
        ),
        createdAtBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-12-31T23:59:59Z'] }),
          ),
        ),
        lastEventAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01T00:00:00Z'] }),
          ),
        ),
        lastEventBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-12-31T23:59:59Z'] }),
          ),
        ),
        sort: v.optional(SandboxListSortFieldSchema),
        order: v.optional(SandboxListSortDirectionSchema),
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
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['abc123'] }))),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['abc123'] }))),
        labels: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['{"label1": "value1", "label2": "value2"}'] }),
          ),
        ),
        includeErroredDeleted: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        states: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
        ),
        snapshots: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        regions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        minCpu: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        maxCpu: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        minMemoryGiB: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        maxMemoryGiB: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        minDiskGiB: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        maxDiskGiB: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        lastEventAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01T00:00:00Z'] }),
          ),
        ),
        lastEventBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-12-31T23:59:59Z'] }),
          ),
        ),
        sort: v.optional(
          v.optional(
            v.picklist([
              'id',
              'name',
              'state',
              'snapshot',
              'region',
              'updatedAt',
              'createdAt',
              'lastActivityAt',
            ]),
            'createdAt',
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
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
      v.object({
        states: v.optional(v.string()),
        skipReconcilingSandboxes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(SandboxSchema)),
  getSandboxSandboxIdOrName: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxIdOrName}',
      tags: ['sandbox'],
      summary: 'Get sandbox details',
      successDescription: 'Sandbox details',
    })
    .input(
      v.object({
        sandboxIdOrName: v.string(),
        verbose: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
    .input(v.object({ sandboxIdOrName: v.string() }))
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
      v.object({
        sandboxIdOrName: v.string(),
        skipStart: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
    .input(v.object({ sandboxIdOrName: v.string() }))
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
      v.object({
        sandboxIdOrName: v.string(),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
    .input(v.object({ sandboxIdOrName: v.string() }))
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
      v.object({
        sandboxIdOrName: v.string(),
        cpu: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('CPU cores to allocate to the sandbox (minimum: 1)'),
            v.metadata({ examples: [2] }),
          ),
        ),
        memory: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('Memory in GB to allocate to the sandbox (minimum: 1)'),
            v.metadata({ examples: [4] }),
          ),
        ),
        disk: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('Disk space in GB to allocate to the sandbox (can only be increased)'),
            v.metadata({ examples: [20] }),
          ),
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
      v.object({
        sandboxIdOrName: v.string(),
        labels: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Key-value pairs of labels'),
          v.metadata({ examples: [{ environment: 'dev', team: 'backend' }] }),
        ),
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
      v.object({
        sandboxId: v.string(),
        state: v.pipe(
          v.picklist([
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
          ]),
          v.description('The new state for the sandbox'),
          v.metadata({ examples: ['started'] }),
        ),
        errorReason: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional error message when reporting an error state'),
            v.metadata({ examples: ['Failed to pull snapshot image'] }),
          ),
        ),
        recoverable: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the sandbox is recoverable'),
            v.metadata({ examples: [true] }),
          ),
        ),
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
    .input(v.object({ sandboxIdOrName: v.string() }))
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
      v.object({
        sandboxIdOrName: v.string(),
        name: v.pipe(
          v.string(),
          v.description('Name for the new snapshot'),
          v.metadata({ examples: ['my-dev-env-v1'] }),
        ),
        includeMemory: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "Include the VM's memory in the snapshot. VM sandboxes only. When true the sandbox must be STARTED; when false (default) VM sandboxes must be STOPPED. Container sandboxes do not support memory snapshots.",
            ),
          ),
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
      v.object({
        sandboxIdOrName: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name for the forked sandbox. If not provided, a unique name will be generated.',
            ),
            v.metadata({ examples: ['my-forked-sandbox'] }),
          ),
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
      v.object({
        sandboxIdOrName: v.string(),
        includeDestroyed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(SandboxSchema)),
  getSandboxSandboxIdOrNameParent: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxIdOrName}/parent',
      tags: ['sandbox'],
      summary: 'Get sandbox fork parent',
    })
    .input(v.object({ sandboxIdOrName: v.string() }))
    .output(SandboxSchema),
  getSandboxSandboxIdOrNameAncestors: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxIdOrName}/ancestors',
      tags: ['sandbox'],
      summary: 'Get sandbox fork ancestor chain',
    })
    .input(v.object({ sandboxIdOrName: v.string() }))
    .output(v.array(SandboxSchema)),
  postSandboxSandboxIdOrNamePublicIsPublic: oc
    .route({
      method: 'POST',
      path: '/sandbox/{sandboxIdOrName}/public/{isPublic}',
      tags: ['sandbox'],
      summary: 'Update public status',
      successDescription: 'Public status has been successfully updated',
    })
    .input(
      v.object({
        sandboxIdOrName: v.string(),
        isPublic: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
    .input(v.object({ sandboxId: v.string() })),
  postSandboxSandboxIdOrNameAutostopInterval: oc
    .route({
      method: 'POST',
      path: '/sandbox/{sandboxIdOrName}/autostop/{interval}',
      tags: ['sandbox'],
      summary: 'Set sandbox auto-stop interval',
      successDescription: 'Auto-stop interval has been set',
    })
    .input(
      v.object({
        sandboxIdOrName: v.string(),
        interval: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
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
      v.object({
        sandboxIdOrName: v.string(),
        interval: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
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
      v.object({
        sandboxIdOrName: v.string(),
        interval: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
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
      v.object({
        sandboxIdOrName: v.string(),
        networkBlockAll: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to block all network access for the sandbox'),
            v.metadata({ examples: [false] }),
          ),
        ),
        networkAllowList: v.optional(
          v.pipe(
            v.string(),
            v.description('Comma-separated list of allowed CIDR network addresses for the sandbox'),
            v.metadata({ examples: ['192.168.1.0/16,10.0.0.0/24'] }),
          ),
        ),
        domainAllowList: v.optional(
          v.pipe(
            v.string(),
            v.description('Comma-separated list of allowed domains for the sandbox'),
            v.metadata({ examples: ['example.com,*.daytona.io'] }),
          ),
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
    .input(v.object({ sandboxIdOrName: v.string() }))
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
      v.object({
        sandboxIdOrName: v.string(),
        port: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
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
      v.object({
        sandboxIdOrName: v.string(),
        port: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        expiresInSeconds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        sandboxIdOrName: v.string(),
        port: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        token: v.string(),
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
      v.object({
        sandboxIdOrName: v.string(),
        follow: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
    .input(v.object({ sandboxIdOrName: v.string() }))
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
      v.object({
        sandboxIdOrName: v.string(),
        expiresInMinutes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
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
    .input(v.object({ sandboxIdOrName: v.string(), token: v.optional(v.string()) }))
    .output(SandboxSchema),
  getSandboxSshAccessValidate: oc
    .route({
      method: 'GET',
      path: '/sandbox/ssh-access/validate',
      tags: ['sandbox'],
      summary: 'Validate SSH access for sandbox',
      successDescription: 'SSH access validation result',
    })
    .input(v.object({ token: v.string() }))
    .output(SshAccessValidationDtoSchema),
  getSandboxSandboxIdToolboxProxyUrl: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxId}/toolbox-proxy-url',
      tags: ['sandbox'],
      summary: 'Get toolbox proxy URL for a sandbox',
      successDescription: 'Toolbox proxy URL for the specified sandbox',
    })
    .input(v.object({ sandboxId: v.string() }))
    .output(ToolboxProxyUrlSchema),
  getSandboxSandboxIdOrganization: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxId}/organization',
      tags: ['sandbox'],
      summary: 'Get organization by sandbox ID',
      successDescription: 'Organization',
    })
    .input(v.object({ sandboxId: v.string() }))
    .output(OrganizationSchema),
  getSandboxSandboxIdRegionQuota: oc
    .route({
      method: 'GET',
      path: '/sandbox/{sandboxId}/region-quota',
      tags: ['sandbox'],
      summary: 'Get region quota by sandbox ID',
      successDescription: 'Region quota',
    })
    .input(v.object({ sandboxId: v.string() }))
    .output(RegionQuotaSchema),
  getRunners: oc
    .route({ method: 'GET', path: '/runners', tags: ['runners'], summary: 'List all runners' })
    .input(v.object({ regionId: v.optional(v.string()) }))
    .output(v.array(RunnerSchema)),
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
    .input(v.object({ sandboxId: v.string() }))
    .output(RunnerFullSchema),
  getRunnersBySnapshotRef: oc
    .route({
      method: 'GET',
      path: '/runners/by-snapshot-ref',
      tags: ['runners'],
      summary: 'Get runners by snapshot ref',
    })
    .input(v.object({ ref: v.string() }))
    .output(v.array(RunnerSnapshotDtoSchema)),
  getRunnersId: oc
    .route({ method: 'GET', path: '/runners/{id}', tags: ['runners'], summary: 'Get runner by ID' })
    .input(v.object({ id: v.string() }))
    .output(RunnerSchema),
  deleteRunnersId: oc
    .route({
      method: 'DELETE',
      path: '/runners/{id}',
      tags: ['runners'],
      summary: 'Delete runner',
      successStatus: 204,
    })
    .input(v.object({ id: v.string() })),
  getRunnersIdFull: oc
    .route({
      method: 'GET',
      path: '/runners/{id}/full',
      tags: ['runners'],
      summary: 'Get runner by ID',
    })
    .input(v.object({ id: v.string() }))
    .output(RunnerFullSchema),
  patchRunnersIdScheduling: oc
    .route({
      method: 'PATCH',
      path: '/runners/{id}/scheduling',
      tags: ['runners'],
      summary: 'Update runner scheduling status',
    })
    .input(v.object({ id: v.string() }))
    .output(RunnerSchema),
  patchRunnersIdDraining: oc
    .route({
      method: 'PATCH',
      path: '/runners/{id}/draining',
      tags: ['runners'],
      summary: 'Update runner draining status',
    })
    .input(v.object({ id: v.string() }))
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
    .input(v.object({ sandboxId: v.string() }))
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
    .input(v.object({ sandboxId: v.string() }))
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
    .input(v.object({ sandboxId: v.string() }))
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
    .input(v.object({ sandboxId: v.string(), path: v.optional(v.string()) }))
    .output(v.array(FileInfoSchema)),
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
      v.object({
        sandboxId: v.string(),
        recursive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        path: v.string(),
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
    .input(v.object({ sandboxId: v.string(), path: v.string() }))
    .output(v.file()),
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
      v.object({
        sandboxId: v.string(),
        paths: v.pipe(v.array(v.string()), v.description('List of remote file paths to download')),
      }),
    )
    .output(v.file()),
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
    .input(v.object({ sandboxId: v.string(), path: v.string(), pattern: v.string() }))
    .output(v.array(MatchSchema)),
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
    .input(v.object({ sandboxId: v.string(), path: v.string(), mode: v.string() })),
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
    .input(v.object({ sandboxId: v.string(), path: v.string() }))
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
    .input(v.object({ sandboxId: v.string(), source: v.string(), destination: v.string() })),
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
      v.object({
        sandboxId: v.string(),
        path: v.string(),
        owner: v.optional(v.string()),
        group: v.optional(v.string()),
        mode: v.optional(v.string()),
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
      v.object({
        sandboxId: v.string(),
        files: v.array(v.string()),
        pattern: v.string(),
        newValue: v.string(),
      }),
    )
    .output(v.array(ReplaceResultSchema)),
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
    .input(v.object({ sandboxId: v.string(), path: v.string(), pattern: v.string() }))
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
    .input(v.object({ sandboxId: v.string(), path: v.string() })),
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
    .input(v.object({ sandboxId: v.string() })),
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
      v.object({
        sandboxId: v.string(),
        path: v.string(),
        files: v.pipe(v.array(v.string()), v.description('files to add (use . for all files)')),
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
    .input(v.object({ sandboxId: v.string(), path: v.string() }))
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
    .input(v.object({ sandboxId: v.string(), path: v.string(), name: v.string() })),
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
    .input(v.object({ sandboxId: v.string(), path: v.string(), name: v.string() })),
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
      v.object({
        sandboxId: v.string(),
        url: v.string(),
        path: v.string(),
        username: v.optional(v.string()),
        password: v.optional(v.string()),
        branch: v.optional(v.string()),
        commit_id: v.optional(v.string()),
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
      v.object({
        sandboxId: v.string(),
        path: v.string(),
        message: v.string(),
        author: v.string(),
        email: v.string(),
        allow_empty: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('Allow creating an empty commit when no changes are staged'),
          ),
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
    .input(v.object({ sandboxId: v.string(), path: v.string() }))
    .output(v.array(GitCommitInfoSchema)),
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
      v.object({
        sandboxId: v.string(),
        path: v.string(),
        username: v.optional(v.string()),
        password: v.optional(v.string()),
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
      v.object({
        sandboxId: v.string(),
        path: v.string(),
        username: v.optional(v.string()),
        password: v.optional(v.string()),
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
    .input(v.object({ sandboxId: v.string(), path: v.string(), branch: v.string() })),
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
    .input(v.object({ sandboxId: v.string(), path: v.string() }))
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
      v.object({
        sandboxId: v.string(),
        command: v.string(),
        cwd: v.optional(v.pipe(v.string(), v.description('Current working directory'))),
        timeout: v.optional(
          v.pipe(v.number(), v.description('Timeout in seconds, defaults to 10 seconds')),
        ),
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
    .input(v.object({ sandboxId: v.string() }))
    .output(v.array(SessionSchema)),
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
      v.object({
        sandboxId: v.string(),
        sessionId: v.pipe(
          v.string(),
          v.description('The ID of the session'),
          v.metadata({ examples: ['session-123'] }),
        ),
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
    .input(v.object({ sandboxId: v.string(), sessionId: v.string() }))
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
    .input(v.object({ sandboxId: v.string(), sessionId: v.string() })),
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
      v.object({
        sandboxId: v.string(),
        sessionId: v.string(),
        command: v.pipe(
          v.string(),
          v.description('The command to execute'),
          v.metadata({ examples: ['ls -la'] }),
        ),
        runAsync: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to execute the command asynchronously'),
            v.metadata({ examples: [false] }),
          ),
        ),
        async: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Deprecated: Use runAsync instead. Whether to execute the command asynchronously',
            ),
            v.metadata({ examples: [false], deprecated: true }),
          ),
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
    .input(v.object({ sandboxId: v.string(), sessionId: v.string(), commandId: v.string() }))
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
      v.object({
        sandboxId: v.string(),
        sessionId: v.string(),
        commandId: v.string(),
        follow: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
    .input(v.object({ sandboxId: v.string() }))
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
      v.object({
        sandboxId: v.string(),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for the PTY session'),
          v.metadata({ examples: ['pty-session-12345'] }),
        ),
        cwd: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Starting directory for the PTY session, defaults to the sandbox's working directory",
            ),
            v.metadata({ examples: ['/home/user'] }),
          ),
        ),
        envs: v.optional(
          v.pipe(
            v.object({}),
            v.description('Environment variables for the PTY session'),
            v.metadata({ examples: [{ TERM: 'xterm-256color', PS1: '\\u@daytona:\\w$ ' }] }),
          ),
        ),
        cols: v.optional(
          v.pipe(
            v.number(),
            v.description('Number of terminal columns'),
            v.metadata({ examples: [80] }),
          ),
        ),
        rows: v.optional(
          v.pipe(
            v.number(),
            v.description('Number of terminal rows'),
            v.metadata({ examples: [24] }),
          ),
        ),
        lazyStart: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether to start the PTY session lazily (only start when first client connects)',
            ),
            v.metadata({ examples: [false] }),
          ),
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
    .input(v.object({ sandboxId: v.string(), sessionId: v.string() }))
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
    .input(v.object({ sandboxId: v.string(), sessionId: v.string() })),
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
      v.object({
        sandboxId: v.string(),
        sessionId: v.string(),
        cols: v.pipe(
          v.number(),
          v.description('Number of terminal columns'),
          v.metadata({ examples: [80] }),
        ),
        rows: v.pipe(
          v.number(),
          v.description('Number of terminal rows'),
          v.metadata({ examples: [24] }),
        ),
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
      v.object({
        sandboxId: v.string(),
        languageId: v.pipe(v.string(), v.description('Language identifier')),
        pathToProject: v.pipe(v.string(), v.description('Path to the project')),
        uri: v.pipe(v.string(), v.description('Document URI')),
        position: PositionSchema,
        context: v.optional(CompletionContextSchema),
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
      v.object({
        sandboxId: v.string(),
        languageId: v.pipe(v.string(), v.description('Language identifier')),
        pathToProject: v.pipe(v.string(), v.description('Path to the project')),
        uri: v.pipe(v.string(), v.description('Document URI')),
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
      v.object({
        sandboxId: v.string(),
        languageId: v.pipe(v.string(), v.description('Language identifier')),
        pathToProject: v.pipe(v.string(), v.description('Path to the project')),
        uri: v.pipe(v.string(), v.description('Document URI')),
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
      v.object({
        sandboxId: v.string(),
        languageId: v.string(),
        pathToProject: v.string(),
        uri: v.string(),
      }),
    )
    .output(v.array(LspSymbolSchema)),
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
      v.object({
        sandboxId: v.string(),
        languageId: v.pipe(v.string(), v.description('Language identifier')),
        pathToProject: v.pipe(v.string(), v.description('Path to the project')),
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
      v.object({
        sandboxId: v.string(),
        languageId: v.pipe(v.string(), v.description('Language identifier')),
        pathToProject: v.pipe(v.string(), v.description('Path to the project')),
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
      v.object({
        sandboxId: v.string(),
        languageId: v.string(),
        pathToProject: v.string(),
        query: v.string(),
      }),
    )
    .output(v.array(LspSymbolSchema)),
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
    .input(v.object({ sandboxId: v.string() }))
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
    .input(v.object({ sandboxId: v.string() }))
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
    .input(v.object({ sandboxId: v.string() }))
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
    .input(v.object({ processName: v.string(), sandboxId: v.string() }))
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
    .input(v.object({ processName: v.string(), sandboxId: v.string() }))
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
    .input(v.object({ processName: v.string(), sandboxId: v.string() }))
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
    .input(v.object({ processName: v.string(), sandboxId: v.string() }))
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
    .input(v.object({ sandboxId: v.string() }))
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
      v.object({
        sandboxId: v.string(),
        x: v.pipe(
          v.number(),
          v.description('The target X coordinate to move the mouse cursor to'),
          v.metadata({ examples: [150] }),
        ),
        y: v.pipe(
          v.number(),
          v.description('The target Y coordinate to move the mouse cursor to'),
          v.metadata({ examples: [250] }),
        ),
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
      v.object({
        sandboxId: v.string(),
        x: v.pipe(
          v.number(),
          v.description('The X coordinate where to perform the mouse click'),
          v.metadata({ examples: [100] }),
        ),
        y: v.pipe(
          v.number(),
          v.description('The Y coordinate where to perform the mouse click'),
          v.metadata({ examples: [200] }),
        ),
        button: v.optional(
          v.pipe(
            v.string(),
            v.description('The mouse button to click (left, right, middle). Defaults to left'),
            v.metadata({ examples: ['left'] }),
          ),
        ),
        double: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to perform a double-click instead of a single click'),
            v.metadata({ examples: [false] }),
          ),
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
      v.object({
        sandboxId: v.string(),
        startX: v.pipe(
          v.number(),
          v.description('The starting X coordinate for the drag operation'),
          v.metadata({ examples: [100] }),
        ),
        startY: v.pipe(
          v.number(),
          v.description('The starting Y coordinate for the drag operation'),
          v.metadata({ examples: [200] }),
        ),
        endX: v.pipe(
          v.number(),
          v.description('The ending X coordinate for the drag operation'),
          v.metadata({ examples: [300] }),
        ),
        endY: v.pipe(
          v.number(),
          v.description('The ending Y coordinate for the drag operation'),
          v.metadata({ examples: [400] }),
        ),
        button: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The mouse button to use for dragging (left, right, middle). Defaults to left',
            ),
            v.metadata({ examples: ['left'] }),
          ),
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
      v.object({
        sandboxId: v.string(),
        x: v.pipe(
          v.number(),
          v.description('The X coordinate where to perform the scroll operation'),
          v.metadata({ examples: [100] }),
        ),
        y: v.pipe(
          v.number(),
          v.description('The Y coordinate where to perform the scroll operation'),
          v.metadata({ examples: [200] }),
        ),
        direction: v.pipe(
          v.string(),
          v.description('The scroll direction (up, down)'),
          v.metadata({ examples: ['down'] }),
        ),
        amount: v.optional(
          v.pipe(
            v.number(),
            v.description('The number of scroll units to scroll. Defaults to 1'),
            v.metadata({ examples: [3] }),
          ),
        ),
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
      v.object({
        sandboxId: v.string(),
        text: v.pipe(
          v.string(),
          v.description('The text to type using the keyboard'),
          v.metadata({ examples: ['Hello, World!'] }),
        ),
        delay: v.optional(
          v.pipe(
            v.number(),
            v.description('Delay in milliseconds between keystrokes. Defaults to 0'),
            v.metadata({ examples: [100] }),
          ),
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
      v.object({
        sandboxId: v.string(),
        key: v.pipe(
          v.string(),
          v.description('The key to press (e.g., a, b, c, enter, space, etc.)'),
          v.metadata({ examples: ['enter'] }),
        ),
        modifiers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of modifier keys to press along with the main key (ctrl, alt, shift, cmd)',
            ),
            v.metadata({ examples: [['ctrl', 'shift']] }),
          ),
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
      v.object({
        sandboxId: v.string(),
        keys: v.pipe(
          v.string(),
          v.description('The hotkey combination to press (e.g., "ctrl+c", "cmd+v", "alt+tab")'),
          v.metadata({ examples: ['ctrl+c'] }),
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
      v.object({
        sandboxId: v.string(),
        show_cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.object({
        sandboxId: v.string(),
        show_cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        height: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        width: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        y: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        x: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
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
      v.object({
        sandboxId: v.string(),
        scale: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        quality: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        format: v.optional(v.string()),
        show_cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.object({
        sandboxId: v.string(),
        scale: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        quality: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        format: v.optional(v.string()),
        show_cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        height: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        width: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        y: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        x: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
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
    .input(v.object({ sandboxId: v.string() }))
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
    .input(v.object({ sandboxId: v.string() }))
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
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['abc123'] }))),
        sort: v.optional(
          v.optional(v.picklist(['name', 'state', 'lastUsedAt', 'createdAt']), 'lastUsedAt'),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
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
    .input(v.object({ id: v.string() }))
    .output(SnapshotDtoSchema),
  deleteSnapshotsId: oc
    .route({
      method: 'DELETE',
      path: '/snapshots/{id}',
      tags: ['snapshots'],
      summary: 'Delete snapshot',
      successDescription: 'Snapshot has been deleted',
    })
    .input(v.object({ id: v.string() })),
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
      v.object({
        id: v.string(),
        follow: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
    .input(v.object({ id: v.string() }))
    .output(UrlSchema),
  postSnapshotsIdActivate: oc
    .route({
      method: 'POST',
      path: '/snapshots/{id}/activate',
      tags: ['snapshots'],
      summary: 'Activate a snapshot',
      successDescription: 'The snapshot has been successfully activated.',
    })
    .input(v.object({ id: v.string() }))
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
    .input(v.object({ id: v.string() })),
  getPreviewSandboxIdPublic: oc
    .route({
      method: 'GET',
      path: '/preview/{sandboxId}/public',
      tags: ['preview'],
      summary: 'Check if sandbox is public',
      successDescription: 'Public status of the sandbox',
    })
    .input(v.object({ sandboxId: v.string() }))
    .output(v.boolean()),
  getPreviewSandboxIdValidateAuthToken: oc
    .route({
      method: 'GET',
      path: '/preview/{sandboxId}/validate/{authToken}',
      tags: ['preview'],
      summary: 'Check if sandbox auth token is valid',
      successDescription: 'Sandbox auth token validation status',
    })
    .input(v.object({ sandboxId: v.string(), authToken: v.string() }))
    .output(v.boolean()),
  getPreviewSandboxIdAccess: oc
    .route({
      method: 'GET',
      path: '/preview/{sandboxId}/access',
      tags: ['preview'],
      summary: 'Check if user has access to the sandbox',
      successDescription: 'User access status to the sandbox',
    })
    .input(v.object({ sandboxId: v.string() }))
    .output(v.boolean()),
  getPreviewSignedPreviewTokenPortSandboxId: oc
    .route({
      method: 'GET',
      path: '/preview/{signedPreviewToken}/{port}/sandbox-id',
      tags: ['preview'],
      summary: 'Get sandbox ID from signed preview URL token',
      successDescription: 'Sandbox ID from signed preview URL token',
    })
    .input(
      v.object({
        signedPreviewToken: v.string(),
        port: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    )
    .output(v.string()),
  getVolumes: oc
    .route({
      method: 'GET',
      path: '/volumes',
      tags: ['volumes'],
      summary: 'List all volumes',
      successDescription: 'List of all volumes',
    })
    .input(
      v.object({
        includeDeleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(VolumeDtoSchema)),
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
    .input(v.object({ volumeId: v.string() }))
    .output(VolumeDtoSchema),
  deleteVolumesVolumeId: oc
    .route({
      method: 'DELETE',
      path: '/volumes/{volumeId}',
      tags: ['volumes'],
      summary: 'Delete volume',
      successDescription: 'Volume has been marked for deletion',
    })
    .input(v.object({ volumeId: v.string() })),
  getVolumesByNameName: oc
    .route({
      method: 'GET',
      path: '/volumes/by-name/{name}',
      tags: ['volumes'],
      summary: 'Get volume details by name',
      successDescription: 'Volume details',
    })
    .input(v.object({ name: v.string() }))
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
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        status: v.optional(JobStatusSchema),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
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
      v.object({
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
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
    .input(v.object({ jobId: v.string() }))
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
      v.object({
        jobId: v.string(),
        status: v.pipe(
          JobStatusSchema,
          v.description('The new status of the job'),
          v.metadata({ examples: ['IN_PROGRESS'] }),
        ),
        errorMessage: v.optional(
          v.pipe(
            v.string(),
            v.description('Error message if the job failed'),
            v.metadata({ examples: ['Failed to create sandbox'] }),
          ),
        ),
        resultMetadata: v.optional(
          v.pipe(v.string(), v.description('Result metadata for the job')),
        ),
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
    .output(v.array(DockerRegistrySchema)),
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
    .input(v.object({ regionId: v.optional(v.string()) }))
    .output(RegistryPushAccessDtoSchema),
  getDockerRegistryId: oc
    .route({
      method: 'GET',
      path: '/docker-registry/{id}',
      tags: ['docker-registry'],
      summary: 'Get registry',
      successDescription: 'The docker registry',
    })
    .input(v.object({ id: v.string() }))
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
    .input(v.object({ id: v.string() })),
  patchDockerRegistryId: oc
    .route({
      method: 'PATCH',
      path: '/docker-registry/{id}',
      tags: ['docker-registry'],
      summary: 'Update registry',
      successDescription: 'The docker registry has been successfully updated.',
    })
    .input(
      v.object({
        id: v.string(),
        name: v.pipe(v.string(), v.description('Registry name')),
        url: v.pipe(v.string(), v.description('Registry URL')),
        username: v.pipe(v.string(), v.description('Registry username')),
        password: v.optional(v.pipe(v.string(), v.description('Registry password'))),
        project: v.optional(v.pipe(v.string(), v.description('Registry project'))),
      }),
    )
    .output(DockerRegistrySchema),
  getAdminRunners: oc
    .route({ method: 'GET', path: '/admin/runners', tags: ['admin'], summary: 'List all runners' })
    .input(v.object({ regionId: v.optional(v.string()) }))
    .output(v.array(RunnerFullSchema)),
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
    .input(v.object({ id: v.string() }))
    .output(RunnerFullSchema),
  deleteAdminRunnersId: oc
    .route({
      method: 'DELETE',
      path: '/admin/runners/{id}',
      tags: ['admin'],
      summary: 'Delete runner',
      successStatus: 204,
    })
    .input(v.object({ id: v.string() })),
  patchAdminRunnersIdScheduling: oc
    .route({
      method: 'PATCH',
      path: '/admin/runners/{id}/scheduling',
      tags: ['admin'],
      summary: 'Update runner scheduling status',
      successStatus: 204,
    })
    .input(v.object({ id: v.string() })),
  postAdminSandboxSandboxIdRecover: oc
    .route({
      method: 'POST',
      path: '/admin/sandbox/{sandboxId}/recover',
      tags: ['admin'],
      summary: 'Recover sandbox from error state as an admin',
      successDescription: 'Recovery initiated',
    })
    .input(v.object({ sandboxId: v.string() }))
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
    .input(v.object({ id: v.string() })),
  getAdminUsersId: oc
    .route({
      method: 'GET',
      path: '/admin/users/{id}',
      tags: ['admin'],
      summary: 'Get user by ID',
      successDescription: 'User details',
    })
    .input(v.object({ id: v.string() }))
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
      v.object({
        organizationId: v.string(),
        eventType: v.pipe(
          WebhookEventSchema,
          v.description('The type of event being sent'),
          v.metadata({ examples: ['sandbox.created'] }),
        ),
        payload: v.pipe(
          v.object({}),
          v.description('The payload data to send'),
          v.metadata({ examples: [{ id: 'sandbox-123', name: 'My Sandbox' }] }),
        ),
        eventId: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional event ID for idempotency'),
            v.metadata({ examples: ['evt_1234567890abcdef'] }),
          ),
        ),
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
    .input(v.object({ organizationId: v.string(), messageId: v.string() }))
    .output(v.array(v.object({}))),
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
    .input(v.object({ organizationId: v.string() })),
  postAdminDockerRegistryIdSetDefault: oc
    .route({
      method: 'POST',
      path: '/admin/docker-registry/{id}/set-default',
      tags: ['admin'],
      summary: 'Set default registry',
      successDescription: 'The docker registry has been set as default.',
    })
    .input(v.object({ id: v.string() }))
    .output(DockerRegistrySchema),
  getAdminSnapshotsCanCleanupImage: oc
    .route({
      method: 'GET',
      path: '/admin/snapshots/can-cleanup-image',
      tags: ['admin'],
      summary: 'Check if an image can be cleaned up',
      successDescription: 'Boolean indicating if image can be cleaned up',
    })
    .input(v.object({ imageName: v.string() }))
    .output(v.boolean()),
  patchAdminSnapshotsIdGeneral: oc
    .route({
      method: 'PATCH',
      path: '/admin/snapshots/{id}/general',
      tags: ['admin'],
      summary: 'Set snapshot general status',
      successDescription: 'Snapshot general status has been set',
    })
    .input(
      v.object({
        id: v.string(),
        general: v.pipe(
          v.boolean(),
          v.description('Whether the snapshot is general'),
          v.metadata({ examples: [true] }),
        ),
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
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        nextToken: v.optional(v.string()),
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
      v.object({
        organizationId: v.string(),
        regionId: v.string(),
        sandboxClass: SandboxClassSchema,
        totalCpuQuota: v.number(),
        totalMemoryQuota: v.number(),
        totalDiskQuota: v.number(),
        totalGpuQuota: v.number(),
        allowedGpuTypes: v.optional(v.nullable(v.array(GpuTypeSchema))),
        maxCpuPerSandbox: v.optional(v.nullable(v.number())),
        maxMemoryPerSandbox: v.optional(v.nullable(v.number())),
        maxDiskPerSandbox: v.optional(v.nullable(v.number())),
        maxDiskPerNonEphemeralSandbox: v.optional(v.nullable(v.number())),
        maxCpuPerGpuSandbox: v.optional(v.nullable(v.number())),
        maxMemoryPerGpuSandbox: v.optional(v.nullable(v.number())),
        maxDiskPerGpuSandbox: v.optional(v.nullable(v.number())),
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
      v.object({
        organizationId: v.string(),
        regionId: v.string(),
        sandboxClass: v.optional(SandboxClassSchema),
        totalCpuQuota: v.nullable(v.number()),
        totalMemoryQuota: v.nullable(v.number()),
        totalDiskQuota: v.nullable(v.number()),
        totalGpuQuota: v.nullable(v.number()),
        allowedGpuTypes: v.optional(v.nullable(v.array(GpuTypeSchema))),
        maxCpuPerSandbox: v.optional(v.nullable(v.number())),
        maxMemoryPerSandbox: v.optional(v.nullable(v.number())),
        maxDiskPerSandbox: v.optional(v.nullable(v.number())),
        maxDiskPerNonEphemeralSandbox: v.optional(v.nullable(v.number())),
        maxCpuPerGpuSandbox: v.optional(v.nullable(v.number())),
        maxMemoryPerGpuSandbox: v.optional(v.nullable(v.number())),
        maxDiskPerGpuSandbox: v.optional(v.nullable(v.number())),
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
      v.object({
        organizationId: v.string(),
        regionId: v.string(),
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
      v.object({
        organizationId: v.string(),
        regionId: v.string(),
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
    .input(v.object({ organizationId: v.string() }))
    .output(WebhookAppPortalAccessSchema),
  getWebhooksOrganizationsOrganizationIdInitializationStatus: oc
    .route({
      method: 'GET',
      path: '/webhooks/organizations/{organizationId}/initialization-status',
      tags: ['webhooks'],
      summary: 'Get webhook initialization status for an organization',
      successDescription: 'Webhook initialization status',
    })
    .input(v.object({ organizationId: v.string() }))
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
    .input(v.object({ organizationId: v.string() }))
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
    .input(v.object({ organizationId: v.string() })),
  getAuditOrganizationsOrganizationId: oc
    .route({
      method: 'GET',
      path: '/audit/organizations/{organizationId}',
      tags: ['audit'],
      summary: 'Get audit logs for organization',
      successDescription: 'Paginated list of organization audit logs',
    })
    .input(
      v.object({
        organizationId: v.string(),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        nextToken: v.optional(v.string()),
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
      v.object({
        sandboxId: v.string(),
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        severities: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        search: v.optional(v.string()),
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
      v.object({
        sandboxId: v.string(),
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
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
    .input(v.object({ sandboxId: v.string(), traceId: v.string() }))
    .output(v.array(TraceSpanSchema)),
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
      v.object({
        sandboxId: v.string(),
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        metricNames: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(MetricsResponseSchema),
}

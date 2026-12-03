import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateOrganizationSchema,
  GpuTypeSchema,
  OrganizationInvitationSchema,
  OrganizationRoleSchema,
  OrganizationSchema,
  OrganizationUsageOverviewSchema,
  OrganizationUserSchema,
  OtelConfigSchema,
  SandboxClassSchema,
} from '../components'

export const getOrganizationsInvitations = os
  .route({
    method: 'GET',
    path: '/organizations/invitations',
    tags: ['organizations'],
    summary: 'List organization invitations for authenticated user',
    successDescription: 'List of organization invitations',
  })
  .output(v.array(OrganizationInvitationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsInvitationsCount = os
  .route({
    method: 'GET',
    path: '/organizations/invitations/count',
    tags: ['organizations'],
    summary: 'Get count of organization invitations for authenticated user',
    successDescription: 'Count of organization invitations',
  })
  .output(v.number())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsInvitationsInvitationIdAccept = os
  .route({
    method: 'POST',
    path: '/organizations/invitations/{invitationId}/accept',
    tags: ['organizations'],
    summary: 'Accept organization invitation',
    successDescription: 'Organization invitation accepted successfully',
  })
  .input(v.object({ invitationId: v.string() }))
  .output(OrganizationInvitationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsInvitationsInvitationIdDecline = os
  .route({
    method: 'POST',
    path: '/organizations/invitations/{invitationId}/decline',
    tags: ['organizations'],
    summary: 'Decline organization invitation',
    successDescription: 'Organization invitation declined successfully',
  })
  .input(v.object({ invitationId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizations = os
  .route({
    method: 'GET',
    path: '/organizations',
    tags: ['organizations'],
    summary: 'List organizations',
    successDescription: 'List of organizations',
  })
  .output(v.array(OrganizationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizations = os
  .route({
    method: 'POST',
    path: '/organizations',
    tags: ['organizations'],
    summary: 'Create organization',
    successStatus: 201,
    successDescription: 'Organization created successfully',
  })
  .input(CreateOrganizationSchema)
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationsOrganizationIdDefaultRegion = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationId = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}',
    tags: ['organizations'],
    summary: 'Get organization by ID',
    successDescription: 'Organization details',
  })
  .input(v.object({ organizationId: v.string() }))
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsOrganizationId = os
  .route({
    method: 'DELETE',
    path: '/organizations/{organizationId}',
    tags: ['organizations'],
    summary: 'Delete organization',
    successStatus: 204,
    successDescription: 'Organization deleted successfully',
  })
  .input(v.object({ organizationId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdUsage = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/usage',
    tags: ['organizations'],
    summary: 'Get organization current usage overview',
    successDescription: 'Current usage overview',
  })
  .input(v.object({ organizationId: v.string() }))
  .output(OrganizationUsageOverviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationsOrganizationIdQuota = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationsOrganizationIdQuotaRegionId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationIdLeave = os
  .route({
    method: 'POST',
    path: '/organizations/{organizationId}/leave',
    tags: ['organizations'],
    summary: 'Leave organization',
    successStatus: 204,
    successDescription: 'Organization left successfully',
  })
  .input(v.object({ organizationId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationIdSuspend = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationIdUnsuspend = os
  .route({
    method: 'POST',
    path: '/organizations/{organizationId}/unsuspend',
    tags: ['organizations'],
    summary: 'Unsuspend organization',
    successStatus: 204,
    successDescription: 'Organization unsuspended successfully',
  })
  .input(v.object({ organizationId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOtelConfigBySandboxAuthTokenAuthToken = os
  .route({
    method: 'GET',
    path: '/organizations/otel-config/by-sandbox-auth-token/{authToken}',
    tags: ['organizations'],
    summary: 'Get organization OTEL config by sandbox auth token',
    successDescription: 'OTEL Config',
  })
  .input(v.object({ authToken: v.string() }))
  .output(OtelConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdOtelConfig = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/otel-config',
    tags: ['organizations'],
    summary: 'Get organization OTEL config by organization ID',
    successDescription: 'OTEL Config',
  })
  .input(v.object({ organizationId: v.string() }))
  .output(OtelConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsOrganizationIdOtelConfig = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsOrganizationIdOtelConfig = os
  .route({
    method: 'DELETE',
    path: '/organizations/{organizationId}/otel-config',
    tags: ['organizations'],
    summary: 'Delete organization OpenTelemetry configuration',
    successStatus: 204,
    successDescription: 'OpenTelemetry configuration deleted successfully',
  })
  .input(v.object({ organizationId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationIdSandboxDefaultLimitedNetworkEgress = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsOrganizationIdExperimentalConfig = os
  .route({
    method: 'PUT',
    path: '/organizations/{organizationId}/experimental-config',
    tags: ['organizations'],
    summary: 'Update experimental configuration',
  })
  .input(v.object({ organizationId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdRoles = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/roles',
    tags: ['organizations'],
    summary: 'List organization roles',
    successDescription: 'List of organization roles',
  })
  .input(v.object({ organizationId: v.string() }))
  .output(v.array(OrganizationRoleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationIdRoles = os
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
  .output(OrganizationRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsOrganizationIdRolesRoleId = os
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
  .output(OrganizationRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsOrganizationIdRolesRoleId = os
  .route({
    method: 'DELETE',
    path: '/organizations/{organizationId}/roles/{roleId}',
    tags: ['organizations'],
    summary: 'Delete organization role',
    successStatus: 204,
    successDescription: 'Organization role deleted successfully',
  })
  .input(v.object({ organizationId: v.string(), roleId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdUsers = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/users',
    tags: ['organizations'],
    summary: 'List organization members',
    successDescription: 'List of organization members',
  })
  .input(v.object({ organizationId: v.string() }))
  .output(v.array(OrganizationUserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationIdUsersUserIdAccess = os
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
  .output(OrganizationUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsOrganizationIdUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/organizations/{organizationId}/users/{userId}',
    tags: ['organizations'],
    summary: 'Delete organization member',
    successStatus: 204,
    successDescription: 'User removed from organization successfully',
  })
  .input(v.object({ organizationId: v.string(), userId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdInvitations = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/invitations',
    tags: ['organizations'],
    summary: 'List pending organization invitations',
    successDescription: 'List of pending organization invitations',
  })
  .input(v.object({ organizationId: v.string() }))
  .output(v.array(OrganizationInvitationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationIdInvitations = os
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
  .output(OrganizationInvitationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsOrganizationIdInvitationsInvitationId = os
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
  .output(OrganizationInvitationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationIdInvitationsInvitationIdCancel = os
  .route({
    method: 'POST',
    path: '/organizations/{organizationId}/invitations/{invitationId}/cancel',
    tags: ['organizations'],
    summary: 'Cancel organization invitation',
    successStatus: 204,
    successDescription: 'Organization invitation cancelled successfully',
  })
  .input(v.object({ organizationId: v.string(), invitationId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

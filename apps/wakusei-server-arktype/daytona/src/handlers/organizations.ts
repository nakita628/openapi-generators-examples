import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(OrganizationInvitationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsInvitationsCount = os
  .route({
    method: 'GET',
    path: '/organizations/invitations/count',
    tags: ['organizations'],
    summary: 'Get count of organization invitations for authenticated user',
    successDescription: 'Count of organization invitations',
  })
  .output(type('number'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsInvitationsInvitationIdAccept = os
  .route({
    method: 'POST',
    path: '/organizations/invitations/{invitationId}/accept',
    tags: ['organizations'],
    summary: 'Accept organization invitation',
    successDescription: 'Organization invitation accepted successfully',
  })
  .input(type({ invitationId: type('string') }))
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
  .input(type({ invitationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizations = os
  .route({
    method: 'GET',
    path: '/organizations',
    tags: ['organizations'],
    summary: 'List organizations',
    successDescription: 'List of organizations',
  })
  .output(type(OrganizationSchema).array())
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
    type({
      organizationId: type('string'),
      defaultRegionId: type('string').describe('The ID of the default region for the organization'),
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
  .input(type({ organizationId: type('string') }))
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
  .input(type({ organizationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdUsage = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/usage',
    tags: ['organizations'],
    summary: 'Get organization current usage overview',
    successDescription: 'Current usage overview',
  })
  .input(type({ organizationId: type('string') }))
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
  .input(type({ organizationId: type('string') }))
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
  .input(type({ organizationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOtelConfigBySandboxAuthTokenAuthToken = os
  .route({
    method: 'GET',
    path: '/organizations/otel-config/by-sandbox-auth-token/{authToken}',
    tags: ['organizations'],
    summary: 'Get organization OTEL config by sandbox auth token',
    successDescription: 'OTEL Config',
  })
  .input(type({ authToken: type('string') }))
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
  .input(type({ organizationId: type('string') }))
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
    type({
      organizationId: type('string'),
      endpoint: type('string').describe('Endpoint'),
      'headers?': type(type({ '[string]': 'string' }))
        .or('null')
        .describe('Headers'),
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
  .input(type({ organizationId: type('string') }))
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
    type({
      organizationId: type('string'),
      sandboxDefaultLimitedNetworkEgress: type('boolean').describe(
        'Sandbox default limited network egress',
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
  .input(type({ organizationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdRoles = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/roles',
    tags: ['organizations'],
    summary: 'List organization roles',
    successDescription: 'List of organization roles',
  })
  .input(type({ organizationId: type('string') }))
  .output(type(OrganizationRoleSchema).array())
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
  .input(type({ organizationId: type('string'), roleId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdUsers = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/users',
    tags: ['organizations'],
    summary: 'List organization members',
    successDescription: 'List of organization members',
  })
  .input(type({ organizationId: type('string') }))
  .output(type(OrganizationUserSchema).array())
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
    type({
      organizationId: type('string'),
      userId: type('string'),
      role: type("'owner' | 'member'").describe('Organization member role'),
      assignedRoleIds: type('string[]').describe('Array of assigned role IDs'),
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
  .input(type({ organizationId: type('string'), userId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdInvitations = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/invitations',
    tags: ['organizations'],
    summary: 'List pending organization invitations',
    successDescription: 'List of pending organization invitations',
  })
  .input(type({ organizationId: type('string') }))
  .output(type(OrganizationInvitationSchema).array())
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
  .input(type({ organizationId: type('string'), invitationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

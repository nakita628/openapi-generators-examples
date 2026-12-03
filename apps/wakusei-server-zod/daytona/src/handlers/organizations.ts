import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(OrganizationInvitationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsInvitationsCount = os
  .route({
    method: 'GET',
    path: '/organizations/invitations/count',
    tags: ['organizations'],
    summary: 'Get count of organization invitations for authenticated user',
    successDescription: 'Count of organization invitations',
  })
  .output(z.number())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsInvitationsInvitationIdAccept = os
  .route({
    method: 'POST',
    path: '/organizations/invitations/{invitationId}/accept',
    tags: ['organizations'],
    summary: 'Accept organization invitation',
    successDescription: 'Organization invitation accepted successfully',
  })
  .input(z.object({ invitationId: z.string() }))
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
  .input(z.object({ invitationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizations = os
  .route({
    method: 'GET',
    path: '/organizations',
    tags: ['organizations'],
    summary: 'List organizations',
    successDescription: 'List of organizations',
  })
  .output(z.array(OrganizationSchema))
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
    z.object({
      organizationId: z.string(),
      defaultRegionId: z
        .string()
        .meta({
          description: 'The ID of the default region for the organization',
          examples: ['us'],
        }),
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
  .input(z.object({ organizationId: z.string() }))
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
  .input(z.object({ organizationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdUsage = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/usage',
    tags: ['organizations'],
    summary: 'Get organization current usage overview',
    successDescription: 'Current usage overview',
  })
  .input(z.object({ organizationId: z.string() }))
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
  .input(z.object({ organizationId: z.string() }))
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
  .input(z.object({ organizationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOtelConfigBySandboxAuthTokenAuthToken = os
  .route({
    method: 'GET',
    path: '/organizations/otel-config/by-sandbox-auth-token/{authToken}',
    tags: ['organizations'],
    summary: 'Get organization OTEL config by sandbox auth token',
    successDescription: 'OTEL Config',
  })
  .input(z.object({ authToken: z.string() }))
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
  .input(z.object({ organizationId: z.string() }))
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
    z.object({
      organizationId: z.string(),
      endpoint: z.string().meta({ description: 'Endpoint' }),
      headers: z
        .record(z.string(), z.string())
        .nullable()
        .meta({ description: 'Headers', examples: [{ 'x-api-key': 'my-api-key' }] })
        .exactOptional(),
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
  .input(z.object({ organizationId: z.string() }))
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
    z.object({
      organizationId: z.string(),
      sandboxDefaultLimitedNetworkEgress: z
        .boolean()
        .meta({ description: 'Sandbox default limited network egress' }),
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
  .input(z.object({ organizationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdRoles = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/roles',
    tags: ['organizations'],
    summary: 'List organization roles',
    successDescription: 'List of organization roles',
  })
  .input(z.object({ organizationId: z.string() }))
  .output(z.array(OrganizationRoleSchema))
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
  .input(z.object({ organizationId: z.string(), roleId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdUsers = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/users',
    tags: ['organizations'],
    summary: 'List organization members',
    successDescription: 'List of organization members',
  })
  .input(z.object({ organizationId: z.string() }))
  .output(z.array(OrganizationUserSchema))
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
  .input(z.object({ organizationId: z.string(), userId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdInvitations = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/invitations',
    tags: ['organizations'],
    summary: 'List pending organization invitations',
    successDescription: 'List of pending organization invitations',
  })
  .input(z.object({ organizationId: z.string() }))
  .output(z.array(OrganizationInvitationSchema))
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
  .input(z.object({ organizationId: z.string(), invitationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

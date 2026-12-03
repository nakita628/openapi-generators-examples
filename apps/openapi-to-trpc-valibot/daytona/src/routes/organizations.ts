import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizationsInvitations: t.procedure
    .output(v.array(OrganizationInvitationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsInvitationsCount: t.procedure.output(v.number()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrganizationsInvitationsInvitationIdAccept: t.procedure
    .input(v.object({ invitationId: v.string() }))
    .output(OrganizationInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsInvitationsInvitationIdDecline: t.procedure
    .input(v.object({ invitationId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizations: t.procedure.output(v.array(OrganizationSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrganizations: t.procedure
    .input(CreateOrganizationSchema)
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationIdDefaultRegion: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationId: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationId: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdUsage: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(OrganizationUsageOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationIdQuota: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationIdQuotaRegionId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdLeave: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdSuspend: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdUnsuspend: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOtelConfigBySandboxAuthTokenAuthToken: t.procedure
    .input(v.object({ authToken: v.string() }))
    .output(OtelConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdOtelConfig: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(OtelConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdOtelConfig: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdOtelConfig: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdSandboxDefaultLimitedNetworkEgress: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        sandboxDefaultLimitedNetworkEgress: v.pipe(
          v.boolean(),
          v.description('Sandbox default limited network egress'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdExperimentalConfig: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        body: v.pipe(
          v.any(),
          v.metadata({
            examples: [
              { otel: { endpoint: 'http://otel-collector:4317', headers: { 'api-key': 'XXX' } } },
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdRoles: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(v.array(OrganizationRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdRoles: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdRolesRoleId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdRolesRoleId: t.procedure
    .input(v.object({ organizationId: v.string(), roleId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdUsers: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(v.array(OrganizationUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdUsersUserIdAccess: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdUsersUserId: t.procedure
    .input(v.object({ organizationId: v.string(), userId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdInvitations: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(v.array(OrganizationInvitationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdInvitations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdInvitationsInvitationId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdInvitationsInvitationIdCancel: t.procedure
    .input(v.object({ organizationId: v.string(), invitationId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

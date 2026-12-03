import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizationsInvitations: t.procedure
    .output(z.array(OrganizationInvitationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsInvitationsCount: t.procedure.output(z.number()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrganizationsInvitationsInvitationIdAccept: t.procedure
    .input(z.object({ invitationId: z.string() }))
    .output(OrganizationInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsInvitationsInvitationIdDecline: t.procedure
    .input(z.object({ invitationId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizations: t.procedure.output(z.array(OrganizationSchema)).query(() => {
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationId: t.procedure
    .input(z.object({ organizationId: z.string() }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationId: t.procedure
    .input(z.object({ organizationId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdUsage: t.procedure
    .input(z.object({ organizationId: z.string() }))
    .output(OrganizationUsageOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationIdQuota: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationIdQuotaRegionId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdLeave: t.procedure
    .input(z.object({ organizationId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdSuspend: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdUnsuspend: t.procedure
    .input(z.object({ organizationId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOtelConfigBySandboxAuthTokenAuthToken: t.procedure
    .input(z.object({ authToken: z.string() }))
    .output(OtelConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdOtelConfig: t.procedure
    .input(z.object({ organizationId: z.string() }))
    .output(OtelConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdOtelConfig: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdOtelConfig: t.procedure
    .input(z.object({ organizationId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdSandboxDefaultLimitedNetworkEgress: t.procedure
    .input(
      z.object({
        organizationId: z.string(),
        sandboxDefaultLimitedNetworkEgress: z
          .boolean()
          .meta({ description: 'Sandbox default limited network egress' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdExperimentalConfig: t.procedure
    .input(
      z.object({
        organizationId: z.string(),
        body: z
          .any()
          .meta({
            examples: [
              { otel: { endpoint: 'http://otel-collector:4317', headers: { 'api-key': 'XXX' } } },
            ],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdRoles: t.procedure
    .input(z.object({ organizationId: z.string() }))
    .output(z.array(OrganizationRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdRoles: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdRolesRoleId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdRolesRoleId: t.procedure
    .input(z.object({ organizationId: z.string(), roleId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdUsers: t.procedure
    .input(z.object({ organizationId: z.string() }))
    .output(z.array(OrganizationUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdUsersUserIdAccess: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdUsersUserId: t.procedure
    .input(z.object({ organizationId: z.string(), userId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdInvitations: t.procedure
    .input(z.object({ organizationId: z.string() }))
    .output(z.array(OrganizationInvitationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdInvitations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdInvitationsInvitationId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdInvitationsInvitationIdCancel: t.procedure
    .input(z.object({ organizationId: z.string(), invitationId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

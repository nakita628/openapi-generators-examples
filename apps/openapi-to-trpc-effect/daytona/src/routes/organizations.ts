import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .output(Schema.toStandardSchemaV1(Schema.Array(OrganizationInvitationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsInvitationsCount: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Number))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsInvitationsInvitationIdAccept: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ invitationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrganizationInvitationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsInvitationsInvitationIdDecline: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ invitationId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizations: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(OrganizationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizations: t.procedure
    .input(Schema.toStandardSchemaV1(CreateOrganizationSchema))
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationIdDefaultRegion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          defaultRegionId: Schema.String.annotate({
            description: 'The ID of the default region for the organization',
            jsonSchemaExamples: ['us'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdUsage: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrganizationUsageOverviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationIdQuota: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          maxCpuPerSandbox: Schema.NullOr(Schema.Number),
          maxMemoryPerSandbox: Schema.NullOr(Schema.Number),
          maxDiskPerSandbox: Schema.NullOr(Schema.Number),
          snapshotQuota: Schema.NullOr(Schema.Number),
          maxSnapshotSize: Schema.NullOr(Schema.Number),
          volumeQuota: Schema.NullOr(Schema.Number),
          authenticatedRateLimit: Schema.NullOr(Schema.Number),
          sandboxCreateRateLimit: Schema.NullOr(Schema.Number),
          sandboxLifecycleRateLimit: Schema.NullOr(Schema.Number),
          authenticatedRateLimitTtlSeconds: Schema.NullOr(Schema.Number),
          sandboxCreateRateLimitTtlSeconds: Schema.NullOr(Schema.Number),
          sandboxLifecycleRateLimitTtlSeconds: Schema.NullOr(Schema.Number),
          snapshotDeactivationTimeoutMinutes: Schema.NullOr(Schema.Number).annotate({
            description: 'Time in minutes before an unused snapshot is deactivated',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationIdQuotaRegionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          regionId: Schema.String,
          sandboxClass: Schema.optionalKey(SandboxClassSchema),
          totalCpuQuota: Schema.NullOr(Schema.Number),
          totalMemoryQuota: Schema.NullOr(Schema.Number),
          totalDiskQuota: Schema.NullOr(Schema.Number),
          totalGpuQuota: Schema.NullOr(Schema.Number),
          allowedGpuTypes: Schema.optionalKey(Schema.NullOr(Schema.Array(GpuTypeSchema))),
          maxCpuPerSandbox: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          maxMemoryPerSandbox: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          maxDiskPerSandbox: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          maxDiskPerNonEphemeralSandbox: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          maxCpuPerGpuSandbox: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          maxMemoryPerGpuSandbox: Schema.optionalKey(Schema.NullOr(Schema.Number)),
          maxDiskPerGpuSandbox: Schema.optionalKey(Schema.NullOr(Schema.Number)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdLeave: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdSuspend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          reason: Schema.String.annotate({ description: 'Suspension reason' }),
          until: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Suspension until' }),
          suspensionCleanupGracePeriodHours: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'Suspension cleanup grace period hours',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdUnsuspend: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOtelConfigBySandboxAuthTokenAuthToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ authToken: Schema.String })))
    .output(Schema.toStandardSchemaV1(OtelConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdOtelConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OtelConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdOtelConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          endpoint: Schema.String.annotate({ description: 'Endpoint' }),
          headers: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
              description: 'Headers',
              jsonSchemaExamples: [{ 'x-api-key': 'my-api-key' }],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdOtelConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdSandboxDefaultLimitedNetworkEgress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          sandboxDefaultLimitedNetworkEgress: Schema.Boolean.annotate({
            description: 'Sandbox default limited network egress',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdExperimentalConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          body: Schema.Unknown.annotate({
            jsonSchemaExamples: [
              { otel: { endpoint: 'http://otel-collector:4317', headers: { 'api-key': 'XXX' } } },
            ],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdRoles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(OrganizationRoleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          name: Schema.String.annotate({
            description: 'The name of the role',
            jsonSchemaExamples: ['Maintainer'],
          }),
          description: Schema.String.annotate({
            description: 'The description of the role',
            jsonSchemaExamples: ['Can manage all resources'],
          }),
          permissions: Schema.Array(
            Schema.Literals([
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
          ).annotate({ description: 'The list of permissions assigned to the role' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdRolesRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          roleId: Schema.String,
          name: Schema.String.annotate({
            description: 'The name of the role',
            jsonSchemaExamples: ['Maintainer'],
          }),
          description: Schema.String.annotate({
            description: 'The description of the role',
            jsonSchemaExamples: ['Can manage all resources'],
          }),
          permissions: Schema.Array(
            Schema.Literals([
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
          ).annotate({ description: 'The list of permissions assigned to the role' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdRolesRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, roleId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdUsers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(OrganizationUserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdUsersUserIdAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          userId: Schema.String,
          role: Schema.Literals(['owner', 'member'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('member')))
            .annotate({ description: 'Organization member role' }),
          assignedRoleIds: Schema.Array(Schema.String)
            .pipe(
              Schema.withDecodingDefault(Effect.succeed(['00000000-0000-0000-0000-000000000001'])),
            )
            .annotate({ description: 'Array of assigned role IDs' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, userId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdInvitations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(OrganizationInvitationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          email: Schema.String.annotate({
            description: 'Email address of the invitee',
            jsonSchemaExamples: ['mail@example.com'],
          }),
          role: Schema.Literals(['owner', 'member'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('member')))
            .annotate({ description: 'Organization member role for the invitee' }),
          assignedRoleIds: Schema.Array(Schema.String)
            .pipe(
              Schema.withDecodingDefault(Effect.succeed(['00000000-0000-0000-0000-000000000001'])),
            )
            .annotate({ description: 'Array of assigned role IDs for the invitee' }),
          expiresAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Expiration date of the invitation',
              jsonSchemaExamples: ['2021-12-31T23:59:59Z'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationInvitationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdInvitationsInvitationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          invitationId: Schema.String,
          role: Schema.Literals(['owner', 'member']).annotate({
            description: 'Organization member role',
          }),
          assignedRoleIds: Schema.Array(Schema.String).annotate({
            description: 'Array of role IDs',
          }),
          expiresAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Expiration date of the invitation',
              jsonSchemaExamples: ['2021-12-31T23:59:59Z'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationInvitationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdInvitationsInvitationIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, invitationId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

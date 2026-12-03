import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AdminCreateRunnerSchema,
  AdminGetWebhookStatus200ResponseSchema,
  CreateRunnerResponseSchema,
  CreateUserSchema,
  DockerRegistrySchema,
  GpuTypeSchema,
  PaginatedAuditLogsSchema,
  RegionQuotaSchema,
  RunnerFullSchema,
  SandboxClassSchema,
  SandboxSchema,
  SnapshotDtoSchema,
  UserSchema,
  WebhookEventSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdminRunners: t.procedure
    .input(v.partial(v.object({ regionId: v.string() })))
    .output(v.array(RunnerFullSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRunners: t.procedure
    .input(AdminCreateRunnerSchema)
    .output(CreateRunnerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRunnersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RunnerFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRunnersId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAdminRunnersIdScheduling: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminSandboxSandboxIdRecover: t.procedure
    .input(v.object({ sandboxId: v.string() }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsers: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminUsers: t.procedure.input(CreateUserSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminUsersIdRegenerateKeyPair: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminWebhooksOrganizationsOrganizationIdSend: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttempts: t.procedure
    .input(v.object({ organizationId: v.string(), messageId: v.string() }))
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminWebhooksStatus: t.procedure.output(AdminGetWebhookStatus200ResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminWebhooksOrganizationsOrganizationIdInitialize: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDockerRegistryIdSetDefault: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DockerRegistrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminSnapshotsCanCleanupImage: t.procedure
    .input(v.object({ imageName: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminSnapshotsIdGeneral: t.procedure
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
    .output(SnapshotDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminAudit: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.minValue(1)), 1),
        limit: v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(200)), 100),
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
    .output(PaginatedAuditLogsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminOrganizationsOrganizationIdQuotaRegionId: t.procedure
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
    .output(RegionQuotaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminOrganizationsOrganizationIdQuotaRegionId: t.procedure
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
  getAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClass: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        regionId: v.string(),
        sandboxClass: SandboxClassSchema,
      }),
    )
    .output(RegionQuotaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClass: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        regionId: v.string(),
        sandboxClass: SandboxClassSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ regionId: z.string().exactOptional() }))
    .output(z.array(RunnerFullSchema))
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
    .input(z.object({ id: z.string() }))
    .output(RunnerFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRunnersId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAdminRunnersIdScheduling: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminSandboxSandboxIdRecover: t.procedure
    .input(z.object({ sandboxId: z.string() }))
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
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminWebhooksOrganizationsOrganizationIdSend: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttempts: t.procedure
    .input(z.object({ organizationId: z.string(), messageId: z.string() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminWebhooksStatus: t.procedure.output(AdminGetWebhookStatus200ResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminWebhooksOrganizationsOrganizationIdInitialize: t.procedure
    .input(z.object({ organizationId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDockerRegistryIdSetDefault: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DockerRegistrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminSnapshotsCanCleanupImage: t.procedure
    .input(z.object({ imageName: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminSnapshotsIdGeneral: t.procedure
    .input(
      z.object({
        id: z.string(),
        general: z
          .boolean()
          .meta({ description: 'Whether the snapshot is general', examples: [true] }),
      }),
    )
    .output(SnapshotDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminAudit: t.procedure
    .input(
      z.object({
        page: z.number().min(1).default(1).exactOptional(),
        limit: z.number().min(1).max(200).default(100).exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(PaginatedAuditLogsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminOrganizationsOrganizationIdQuotaRegionId: t.procedure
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
    .output(RegionQuotaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminOrganizationsOrganizationIdQuotaRegionId: t.procedure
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
  getAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClass: t.procedure
    .input(
      z.object({
        organizationId: z.string(),
        regionId: z.string(),
        sandboxClass: SandboxClassSchema,
      }),
    )
    .output(RegionQuotaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClass: t.procedure
    .input(
      z.object({
        organizationId: z.string(),
        regionId: z.string(),
        sandboxClass: SandboxClassSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ regionId: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RunnerFullSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRunners: t.procedure
    .input(Schema.toStandardSchemaV1(AdminCreateRunnerSchema))
    .output(Schema.toStandardSchemaV1(CreateRunnerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRunnersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RunnerFullSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRunnersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminRunnersIdScheduling: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminSandboxSandboxIdRecover: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })))
    .output(Schema.toStandardSchemaV1(SandboxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsers: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminUsers: t.procedure.input(Schema.toStandardSchemaV1(CreateUserSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminUsersIdRegenerateKeyPair: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminWebhooksOrganizationsOrganizationIdSend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          eventType: WebhookEventSchema.annotate({
            description: 'The type of event being sent',
            jsonSchemaExamples: ['sandbox.created'],
          }),
          payload: Schema.Struct({}).annotate({
            description: 'The payload data to send',
            jsonSchemaExamples: [{ id: 'sandbox-123', name: 'My Sandbox' }],
          }),
          eventId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional event ID for idempotency',
              jsonSchemaExamples: ['evt_1234567890abcdef'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttempts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, messageId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminWebhooksStatus: t.procedure
    .output(Schema.toStandardSchemaV1(AdminGetWebhookStatus200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminWebhooksOrganizationsOrganizationIdInitialize: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDockerRegistryIdSetDefault: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DockerRegistrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminSnapshotsCanCleanupImage: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ imageName: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminSnapshotsIdGeneral: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          general: Schema.Boolean.annotate({
            description: 'Whether the snapshot is general',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SnapshotDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminAudit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          limit: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedAuditLogsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminOrganizationsOrganizationIdQuotaRegionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          regionId: Schema.String,
          sandboxClass: SandboxClassSchema,
          totalCpuQuota: Schema.Number,
          totalMemoryQuota: Schema.Number,
          totalDiskQuota: Schema.Number,
          totalGpuQuota: Schema.Number,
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
    .output(Schema.toStandardSchemaV1(RegionQuotaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminOrganizationsOrganizationIdQuotaRegionId: t.procedure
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
  getAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClass: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          regionId: Schema.String,
          sandboxClass: SandboxClassSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegionQuotaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClass: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          regionId: Schema.String,
          sandboxClass: SandboxClassSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

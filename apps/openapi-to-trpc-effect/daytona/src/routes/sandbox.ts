import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CreateSandboxSchema,
  ListSandboxesResponseSchema,
  MetricsResponseSchema,
  OrganizationSchema,
  PaginatedLogsSchema,
  PaginatedSandboxesDeprecatedSchema,
  PaginatedTracesSchema,
  PortPreviewUrlSchema,
  RegionQuotaSchema,
  SandboxClassSchema,
  SandboxLabelsSchema,
  SandboxListSortDirectionSchema,
  SandboxListSortFieldSchema,
  SandboxSchema,
  SandboxStateSchema,
  SignedPortPreviewUrlSchema,
  SshAccessDtoSchema,
  SshAccessValidationDtoSchema,
  ToolboxProxyUrlSchema,
  TraceSpanSchema,
  UrlSchema,
} from '../components'

const t = initTRPC.create()

export const sandboxRouter = t.router({
  getSandbox: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          labels: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['{"label1": "value1", "label2": "value2"}'],
            }),
          ),
          includeErroredDeleted: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          states: Schema.optionalKey(Schema.Array(SandboxStateSchema)),
          snapshots: Schema.optionalKey(Schema.Array(Schema.String)),
          regionIds: Schema.optionalKey(Schema.Array(Schema.String)),
          sandboxClasses: Schema.optionalKey(Schema.Array(SandboxClassSchema)),
          minCpu: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(1))),
          maxCpu: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(1))),
          minMemoryGiB: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(1))),
          maxMemoryGiB: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(1))),
          minDiskGiB: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(1))),
          maxDiskGiB: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(1))),
          isPublic: Schema.optionalKey(Schema.Boolean),
          isRecoverable: Schema.optionalKey(Schema.Boolean),
          createdAtAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00Z'] }),
          ),
          createdAtBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2024-12-31T23:59:59Z'] }),
          ),
          lastEventAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00Z'] }),
          ),
          lastEventBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2024-12-31T23:59:59Z'] }),
          ),
          sort: Schema.optionalKey(SandboxListSortFieldSchema),
          order: Schema.optionalKey(SandboxListSortDirectionSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSandboxesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandbox: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSandboxSchema))
    .output(Schema.toStandardSchemaV1(SandboxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxPaginated: t.procedure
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
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['abc123'] })),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['abc123'] })),
          labels: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['{"label1": "value1", "label2": "value2"}'],
            }),
          ),
          includeErroredDeleted: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          states: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          snapshots: Schema.optionalKey(Schema.Array(Schema.String)),
          regions: Schema.optionalKey(Schema.Array(Schema.String)),
          minCpu: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(1))),
          maxCpu: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(1))),
          minMemoryGiB: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(1))),
          maxMemoryGiB: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(1))),
          minDiskGiB: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(1))),
          maxDiskGiB: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(1))),
          lastEventAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00Z'] }),
          ),
          lastEventBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2024-12-31T23:59:59Z'] }),
          ),
          sort: Schema.Literals([
            'id',
            'name',
            'state',
            'snapshot',
            'region',
            'updatedAt',
            'createdAt',
            'lastActivityAt',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('createdAt'))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedSandboxesDeprecatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxForRunner: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          states: Schema.optionalKey(Schema.String),
          skipReconcilingSandboxes: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SandboxSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxIdOrName: Schema.String,
          verbose: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SandboxSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSandboxSandboxIdOrName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })))
    .output(Schema.toStandardSchemaV1(SandboxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameRecover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxIdOrName: Schema.String,
          skipStart: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SandboxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameStart: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })))
    .output(Schema.toStandardSchemaV1(SandboxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxIdOrName: Schema.String,
          force: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SandboxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNamePause: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })))
    .output(Schema.toStandardSchemaV1(SandboxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameResize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxIdOrName: Schema.String,
          cpu: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description: 'CPU cores to allocate to the sandbox (minimum: 1)',
              jsonSchemaExamples: [2],
            }),
          ),
          memory: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description: 'Memory in GB to allocate to the sandbox (minimum: 1)',
              jsonSchemaExamples: [4],
            }),
          ),
          disk: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description: 'Disk space in GB to allocate to the sandbox (can only be increased)',
              jsonSchemaExamples: [20],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SandboxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSandboxSandboxIdOrNameLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxIdOrName: Schema.String,
          labels: Schema.Record(Schema.String, Schema.String).annotate({
            description: 'Key-value pairs of labels',
            jsonSchemaExamples: [{ environment: 'dev', team: 'backend' }],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SandboxLabelsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSandboxSandboxIdState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          state: Schema.Literals([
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
          ]).annotate({
            description: 'The new state for the sandbox',
            jsonSchemaExamples: ['started'],
          }),
          errorReason: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional error message when reporting an error state',
              jsonSchemaExamples: ['Failed to pull snapshot image'],
            }),
          ),
          recoverable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the sandbox is recoverable',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameBackup: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })))
    .output(Schema.toStandardSchemaV1(SandboxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxIdOrName: Schema.String,
          name: Schema.String.annotate({
            description: 'Name for the new snapshot',
            jsonSchemaExamples: ['my-dev-env-v1'],
          }),
          includeMemory: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "Include the VM's memory in the snapshot. VM sandboxes only. When true the sandbox must be STARTED; when false (default) VM sandboxes must be STOPPED. Container sandboxes do not support memory snapshots.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SandboxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameFork: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxIdOrName: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name for the forked sandbox. If not provided, a unique name will be generated.',
              jsonSchemaExamples: ['my-forked-sandbox'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SandboxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNameForks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxIdOrName: Schema.String,
          includeDestroyed: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SandboxSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNameParent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })))
    .output(Schema.toStandardSchemaV1(SandboxSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNameAncestors: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(SandboxSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNamePublicIsPublic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxIdOrName: Schema.String, isPublic: Schema.Boolean }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SandboxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdLastActivity: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameAutostopInterval: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxIdOrName: Schema.String, interval: Schema.Number }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SandboxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameAutoarchiveInterval: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxIdOrName: Schema.String, interval: Schema.Number }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SandboxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameAutodeleteInterval: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxIdOrName: Schema.String, interval: Schema.Number }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SandboxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameNetworkSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxIdOrName: Schema.String,
          networkBlockAll: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to block all network access for the sandbox',
              jsonSchemaExamples: [false],
            }),
          ),
          networkAllowList: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Comma-separated list of allowed CIDR network addresses for the sandbox',
              jsonSchemaExamples: ['192.168.1.0/16,10.0.0.0/24'],
            }),
          ),
          domainAllowList: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Comma-separated list of allowed domains for the sandbox',
              jsonSchemaExamples: ['example.com,*.daytona.io'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SandboxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameArchive: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })))
    .output(Schema.toStandardSchemaV1(SandboxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNamePortsPortPreviewUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxIdOrName: Schema.String, port: Schema.Number }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortPreviewUrlSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNamePortsPortSignedPreviewUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxIdOrName: Schema.String,
          port: Schema.Number.check(Schema.isInt()),
          expiresInSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SignedPortPreviewUrlSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNamePortsPortSignedPreviewUrlTokenExpire: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxIdOrName: Schema.String,
          port: Schema.Number.check(Schema.isInt()),
          token: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNameBuildLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxIdOrName: Schema.String,
          follow: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNameBuildLogsUrl: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })))
    .output(Schema.toStandardSchemaV1(UrlSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameSshAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxIdOrName: Schema.String,
          expiresInMinutes: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SshAccessDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSandboxSandboxIdOrNameSshAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxIdOrName: Schema.String, token: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SandboxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSshAccessValidate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })))
    .output(Schema.toStandardSchemaV1(SshAccessValidationDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdToolboxProxyUrl: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ToolboxProxyUrlSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrganization: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdRegionQuota: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })))
    .output(Schema.toStandardSchemaV1(RegionQuotaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdTelemetryLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          page: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          severities: Schema.optionalKey(Schema.Array(Schema.String)),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedLogsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdTelemetryTraces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          page: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedTracesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdTelemetryTracesTraceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxId: Schema.String, traceId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TraceSpanSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdTelemetryMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          metricNames: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetricsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

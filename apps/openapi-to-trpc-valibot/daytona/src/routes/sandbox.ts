import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        cursor: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(200)), 100),
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        labels: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['{"label1": "value1", "label2": "value2"}'] }),
          ),
        ),
        includeErroredDeleted: v.optional(v.boolean(), false),
        states: v.optional(v.array(SandboxStateSchema)),
        snapshots: v.optional(v.array(v.string())),
        regionIds: v.optional(v.array(v.string())),
        sandboxClasses: v.optional(v.array(SandboxClassSchema)),
        minCpu: v.optional(v.pipe(v.number(), v.minValue(1))),
        maxCpu: v.optional(v.pipe(v.number(), v.minValue(1))),
        minMemoryGiB: v.optional(v.pipe(v.number(), v.minValue(1))),
        maxMemoryGiB: v.optional(v.pipe(v.number(), v.minValue(1))),
        minDiskGiB: v.optional(v.pipe(v.number(), v.minValue(1))),
        maxDiskGiB: v.optional(v.pipe(v.number(), v.minValue(1))),
        isPublic: v.optional(v.boolean()),
        isRecoverable: v.optional(v.boolean()),
        createdAtAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01T00:00:00Z'] }),
          ),
        ),
        createdAtBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-12-31T23:59:59Z'] }),
          ),
        ),
        lastEventAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01T00:00:00Z'] }),
          ),
        ),
        lastEventBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-12-31T23:59:59Z'] }),
          ),
        ),
        sort: v.optional(SandboxListSortFieldSchema),
        order: v.optional(SandboxListSortDirectionSchema),
      }),
    )
    .output(ListSandboxesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandbox: t.procedure
    .input(CreateSandboxSchema)
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxPaginated: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.minValue(1)), 1),
        limit: v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(200)), 100),
        id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['abc123'] }))),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['abc123'] }))),
        labels: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['{"label1": "value1", "label2": "value2"}'] }),
          ),
        ),
        includeErroredDeleted: v.optional(v.boolean(), false),
        states: v.optional(
          v.array(
            v.picklist([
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
        snapshots: v.optional(v.array(v.string())),
        regions: v.optional(v.array(v.string())),
        minCpu: v.optional(v.pipe(v.number(), v.minValue(1))),
        maxCpu: v.optional(v.pipe(v.number(), v.minValue(1))),
        minMemoryGiB: v.optional(v.pipe(v.number(), v.minValue(1))),
        maxMemoryGiB: v.optional(v.pipe(v.number(), v.minValue(1))),
        minDiskGiB: v.optional(v.pipe(v.number(), v.minValue(1))),
        maxDiskGiB: v.optional(v.pipe(v.number(), v.minValue(1))),
        lastEventAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01T00:00:00Z'] }),
          ),
        ),
        lastEventBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-12-31T23:59:59Z'] }),
          ),
        ),
        sort: v.optional(
          v.picklist([
            'id',
            'name',
            'state',
            'snapshot',
            'region',
            'updatedAt',
            'createdAt',
            'lastActivityAt',
          ]),
          'createdAt',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
      }),
    )
    .output(PaginatedSandboxesDeprecatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxForRunner: t.procedure
    .input(v.partial(v.object({ states: v.string(), skipReconcilingSandboxes: v.boolean() })))
    .output(v.array(SandboxSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrName: t.procedure
    .input(v.object({ sandboxIdOrName: v.string(), verbose: v.optional(v.boolean()) }))
    .output(SandboxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSandboxSandboxIdOrName: t.procedure
    .input(v.object({ sandboxIdOrName: v.string() }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameRecover: t.procedure
    .input(v.object({ sandboxIdOrName: v.string(), skipStart: v.optional(v.boolean()) }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameStart: t.procedure
    .input(v.object({ sandboxIdOrName: v.string() }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameStop: t.procedure
    .input(v.object({ sandboxIdOrName: v.string(), force: v.optional(v.boolean()) }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNamePause: t.procedure
    .input(v.object({ sandboxIdOrName: v.string() }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameResize: t.procedure
    .input(
      v.object({
        sandboxIdOrName: v.string(),
        cpu: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('CPU cores to allocate to the sandbox (minimum: 1)'),
            v.metadata({ examples: [2] }),
          ),
        ),
        memory: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('Memory in GB to allocate to the sandbox (minimum: 1)'),
            v.metadata({ examples: [4] }),
          ),
        ),
        disk: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('Disk space in GB to allocate to the sandbox (can only be increased)'),
            v.metadata({ examples: [20] }),
          ),
        ),
      }),
    )
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSandboxSandboxIdOrNameLabels: t.procedure
    .input(
      v.object({
        sandboxIdOrName: v.string(),
        labels: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Key-value pairs of labels'),
          v.metadata({ examples: [{ environment: 'dev', team: 'backend' }] }),
        ),
      }),
    )
    .output(SandboxLabelsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSandboxSandboxIdState: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        state: v.pipe(
          v.picklist([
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
          ]),
          v.description('The new state for the sandbox'),
          v.metadata({ examples: ['started'] }),
        ),
        errorReason: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional error message when reporting an error state'),
            v.metadata({ examples: ['Failed to pull snapshot image'] }),
          ),
        ),
        recoverable: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the sandbox is recoverable'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameBackup: t.procedure
    .input(v.object({ sandboxIdOrName: v.string() }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameSnapshot: t.procedure
    .input(
      v.object({
        sandboxIdOrName: v.string(),
        name: v.pipe(
          v.string(),
          v.description('Name for the new snapshot'),
          v.metadata({ examples: ['my-dev-env-v1'] }),
        ),
        includeMemory: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Include the VM's memory in the snapshot. VM sandboxes only. When true the sandbox must be STARTED; when false (default) VM sandboxes must be STOPPED. Container sandboxes do not support memory snapshots.",
          ),
        ),
      }),
    )
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameFork: t.procedure
    .input(
      v.object({
        sandboxIdOrName: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name for the forked sandbox. If not provided, a unique name will be generated.',
            ),
            v.metadata({ examples: ['my-forked-sandbox'] }),
          ),
        ),
      }),
    )
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNameForks: t.procedure
    .input(v.object({ sandboxIdOrName: v.string(), includeDestroyed: v.optional(v.boolean()) }))
    .output(v.array(SandboxSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNameParent: t.procedure
    .input(v.object({ sandboxIdOrName: v.string() }))
    .output(SandboxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNameAncestors: t.procedure
    .input(v.object({ sandboxIdOrName: v.string() }))
    .output(v.array(SandboxSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNamePublicIsPublic: t.procedure
    .input(v.object({ sandboxIdOrName: v.string(), isPublic: v.boolean() }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdLastActivity: t.procedure
    .input(v.object({ sandboxId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameAutostopInterval: t.procedure
    .input(v.object({ sandboxIdOrName: v.string(), interval: v.number() }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameAutoarchiveInterval: t.procedure
    .input(v.object({ sandboxIdOrName: v.string(), interval: v.number() }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameAutodeleteInterval: t.procedure
    .input(v.object({ sandboxIdOrName: v.string(), interval: v.number() }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameNetworkSettings: t.procedure
    .input(
      v.object({
        sandboxIdOrName: v.string(),
        networkBlockAll: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to block all network access for the sandbox'),
            v.metadata({ examples: [false] }),
          ),
        ),
        networkAllowList: v.optional(
          v.pipe(
            v.string(),
            v.description('Comma-separated list of allowed CIDR network addresses for the sandbox'),
            v.metadata({ examples: ['192.168.1.0/16,10.0.0.0/24'] }),
          ),
        ),
        domainAllowList: v.optional(
          v.pipe(
            v.string(),
            v.description('Comma-separated list of allowed domains for the sandbox'),
            v.metadata({ examples: ['example.com,*.daytona.io'] }),
          ),
        ),
      }),
    )
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameArchive: t.procedure
    .input(v.object({ sandboxIdOrName: v.string() }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNamePortsPortPreviewUrl: t.procedure
    .input(v.object({ sandboxIdOrName: v.string(), port: v.number() }))
    .output(PortPreviewUrlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNamePortsPortSignedPreviewUrl: t.procedure
    .input(
      v.object({
        sandboxIdOrName: v.string(),
        port: v.pipe(v.number(), v.integer()),
        expiresInSeconds: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(SignedPortPreviewUrlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNamePortsPortSignedPreviewUrlTokenExpire: t.procedure
    .input(
      v.object({
        sandboxIdOrName: v.string(),
        port: v.pipe(v.number(), v.integer()),
        token: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNameBuildLogs: t.procedure
    .input(v.object({ sandboxIdOrName: v.string(), follow: v.optional(v.boolean()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNameBuildLogsUrl: t.procedure
    .input(v.object({ sandboxIdOrName: v.string() }))
    .output(UrlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameSshAccess: t.procedure
    .input(v.object({ sandboxIdOrName: v.string(), expiresInMinutes: v.optional(v.number()) }))
    .output(SshAccessDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSandboxSandboxIdOrNameSshAccess: t.procedure
    .input(v.object({ sandboxIdOrName: v.string(), token: v.optional(v.string()) }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSshAccessValidate: t.procedure
    .input(v.object({ token: v.string() }))
    .output(SshAccessValidationDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdToolboxProxyUrl: t.procedure
    .input(v.object({ sandboxId: v.string() }))
    .output(ToolboxProxyUrlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrganization: t.procedure
    .input(v.object({ sandboxId: v.string() }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdRegionQuota: t.procedure
    .input(v.object({ sandboxId: v.string() }))
    .output(RegionQuotaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdTelemetryLogs: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        page: v.optional(v.number(), 1),
        limit: v.optional(v.number(), 100),
        severities: v.optional(v.array(v.string())),
        search: v.optional(v.string()),
      }),
    )
    .output(PaginatedLogsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdTelemetryTraces: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        page: v.optional(v.number(), 1),
        limit: v.optional(v.number(), 100),
      }),
    )
    .output(PaginatedTracesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdTelemetryTracesTraceId: t.procedure
    .input(v.object({ sandboxId: v.string(), traceId: v.string() }))
    .output(v.array(TraceSpanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdTelemetryMetrics: t.procedure
    .input(
      v.object({
        sandboxId: v.string(),
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        metricNames: v.optional(v.array(v.string())),
      }),
    )
    .output(MetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

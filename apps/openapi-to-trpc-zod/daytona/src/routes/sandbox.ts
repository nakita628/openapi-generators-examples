import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        cursor: z.string().exactOptional(),
        limit: z.number().min(1).max(200).default(100).exactOptional(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        labels: z
          .string()
          .meta({ examples: ['{"label1": "value1", "label2": "value2"}'] })
          .exactOptional(),
        includeErroredDeleted: z.boolean().default(false).exactOptional(),
        states: z.array(SandboxStateSchema).exactOptional(),
        snapshots: z.array(z.string()).exactOptional(),
        regionIds: z.array(z.string()).exactOptional(),
        sandboxClasses: z.array(SandboxClassSchema).exactOptional(),
        minCpu: z.number().min(1).exactOptional(),
        maxCpu: z.number().min(1).exactOptional(),
        minMemoryGiB: z.number().min(1).exactOptional(),
        maxMemoryGiB: z.number().min(1).exactOptional(),
        minDiskGiB: z.number().min(1).exactOptional(),
        maxDiskGiB: z.number().min(1).exactOptional(),
        isPublic: z.boolean().exactOptional(),
        isRecoverable: z.boolean().exactOptional(),
        createdAtAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2024-01-01T00:00:00Z'] })
          .exactOptional(),
        createdAtBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2024-12-31T23:59:59Z'] })
          .exactOptional(),
        lastEventAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2024-01-01T00:00:00Z'] })
          .exactOptional(),
        lastEventBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2024-12-31T23:59:59Z'] })
          .exactOptional(),
        sort: SandboxListSortFieldSchema.exactOptional(),
        order: SandboxListSortDirectionSchema.exactOptional(),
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
      z.object({
        page: z.number().min(1).default(1).exactOptional(),
        limit: z.number().min(1).max(200).default(100).exactOptional(),
        id: z
          .string()
          .meta({ examples: ['abc123'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['abc123'] })
          .exactOptional(),
        labels: z
          .string()
          .meta({ examples: ['{"label1": "value1", "label2": "value2"}'] })
          .exactOptional(),
        includeErroredDeleted: z.boolean().default(false).exactOptional(),
        states: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        snapshots: z.array(z.string()).exactOptional(),
        regions: z.array(z.string()).exactOptional(),
        minCpu: z.number().min(1).exactOptional(),
        maxCpu: z.number().min(1).exactOptional(),
        minMemoryGiB: z.number().min(1).exactOptional(),
        maxMemoryGiB: z.number().min(1).exactOptional(),
        minDiskGiB: z.number().min(1).exactOptional(),
        maxDiskGiB: z.number().min(1).exactOptional(),
        lastEventAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2024-01-01T00:00:00Z'] })
          .exactOptional(),
        lastEventBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2024-12-31T23:59:59Z'] })
          .exactOptional(),
        sort: z
          .enum([
            'id',
            'name',
            'state',
            'snapshot',
            'region',
            'updatedAt',
            'createdAt',
            'lastActivityAt',
          ])
          .default('createdAt')
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(PaginatedSandboxesDeprecatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxForRunner: t.procedure
    .input(
      z.object({
        states: z.string().exactOptional(),
        skipReconcilingSandboxes: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(SandboxSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrName: t.procedure
    .input(z.object({ sandboxIdOrName: z.string(), verbose: z.boolean().exactOptional() }))
    .output(SandboxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSandboxSandboxIdOrName: t.procedure
    .input(z.object({ sandboxIdOrName: z.string() }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameRecover: t.procedure
    .input(z.object({ sandboxIdOrName: z.string(), skipStart: z.boolean().exactOptional() }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameStart: t.procedure
    .input(z.object({ sandboxIdOrName: z.string() }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameStop: t.procedure
    .input(z.object({ sandboxIdOrName: z.string(), force: z.boolean().exactOptional() }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNamePause: t.procedure
    .input(z.object({ sandboxIdOrName: z.string() }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameResize: t.procedure
    .input(
      z.object({
        sandboxIdOrName: z.string(),
        cpu: z
          .int()
          .min(1)
          .meta({ description: 'CPU cores to allocate to the sandbox (minimum: 1)', examples: [2] })
          .exactOptional(),
        memory: z
          .int()
          .min(1)
          .meta({
            description: 'Memory in GB to allocate to the sandbox (minimum: 1)',
            examples: [4],
          })
          .exactOptional(),
        disk: z
          .int()
          .min(1)
          .meta({
            description: 'Disk space in GB to allocate to the sandbox (can only be increased)',
            examples: [20],
          })
          .exactOptional(),
      }),
    )
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSandboxSandboxIdOrNameLabels: t.procedure
    .input(
      z.object({
        sandboxIdOrName: z.string(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description: 'Key-value pairs of labels',
            examples: [{ environment: 'dev', team: 'backend' }],
          }),
      }),
    )
    .output(SandboxLabelsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSandboxSandboxIdState: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        state: z
          .enum([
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
          ])
          .meta({ description: 'The new state for the sandbox', examples: ['started'] }),
        errorReason: z
          .string()
          .meta({
            description: 'Optional error message when reporting an error state',
            examples: ['Failed to pull snapshot image'],
          })
          .exactOptional(),
        recoverable: z
          .boolean()
          .meta({ description: 'Whether the sandbox is recoverable', examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameBackup: t.procedure
    .input(z.object({ sandboxIdOrName: z.string() }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameSnapshot: t.procedure
    .input(
      z.object({
        sandboxIdOrName: z.string(),
        name: z
          .string()
          .meta({ description: 'Name for the new snapshot', examples: ['my-dev-env-v1'] }),
        includeMemory: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Include the VM's memory in the snapshot. VM sandboxes only. When true the sandbox must be STARTED; when false (default) VM sandboxes must be STOPPED. Container sandboxes do not support memory snapshots.",
          })
          .exactOptional(),
      }),
    )
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameFork: t.procedure
    .input(
      z.object({
        sandboxIdOrName: z.string(),
        name: z
          .string()
          .meta({
            description:
              'The name for the forked sandbox. If not provided, a unique name will be generated.',
            examples: ['my-forked-sandbox'],
          })
          .exactOptional(),
      }),
    )
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNameForks: t.procedure
    .input(z.object({ sandboxIdOrName: z.string(), includeDestroyed: z.boolean().exactOptional() }))
    .output(z.array(SandboxSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNameParent: t.procedure
    .input(z.object({ sandboxIdOrName: z.string() }))
    .output(SandboxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNameAncestors: t.procedure
    .input(z.object({ sandboxIdOrName: z.string() }))
    .output(z.array(SandboxSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNamePublicIsPublic: t.procedure
    .input(z.object({ sandboxIdOrName: z.string(), isPublic: z.boolean() }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdLastActivity: t.procedure
    .input(z.object({ sandboxId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameAutostopInterval: t.procedure
    .input(z.object({ sandboxIdOrName: z.string(), interval: z.number() }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameAutoarchiveInterval: t.procedure
    .input(z.object({ sandboxIdOrName: z.string(), interval: z.number() }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameAutodeleteInterval: t.procedure
    .input(z.object({ sandboxIdOrName: z.string(), interval: z.number() }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameNetworkSettings: t.procedure
    .input(
      z.object({
        sandboxIdOrName: z.string(),
        networkBlockAll: z
          .boolean()
          .meta({
            description: 'Whether to block all network access for the sandbox',
            examples: [false],
          })
          .exactOptional(),
        networkAllowList: z
          .string()
          .meta({
            description: 'Comma-separated list of allowed CIDR network addresses for the sandbox',
            examples: ['192.168.1.0/16,10.0.0.0/24'],
          })
          .exactOptional(),
        domainAllowList: z
          .string()
          .meta({
            description: 'Comma-separated list of allowed domains for the sandbox',
            examples: ['example.com,*.daytona.io'],
          })
          .exactOptional(),
      }),
    )
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameArchive: t.procedure
    .input(z.object({ sandboxIdOrName: z.string() }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNamePortsPortPreviewUrl: t.procedure
    .input(z.object({ sandboxIdOrName: z.string(), port: z.number() }))
    .output(PortPreviewUrlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNamePortsPortSignedPreviewUrl: t.procedure
    .input(
      z.object({
        sandboxIdOrName: z.string(),
        port: z.int(),
        expiresInSeconds: z.int().exactOptional(),
      }),
    )
    .output(SignedPortPreviewUrlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNamePortsPortSignedPreviewUrlTokenExpire: t.procedure
    .input(z.object({ sandboxIdOrName: z.string(), port: z.int(), token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNameBuildLogs: t.procedure
    .input(z.object({ sandboxIdOrName: z.string(), follow: z.boolean().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrNameBuildLogsUrl: t.procedure
    .input(z.object({ sandboxIdOrName: z.string() }))
    .output(UrlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxSandboxIdOrNameSshAccess: t.procedure
    .input(z.object({ sandboxIdOrName: z.string(), expiresInMinutes: z.number().exactOptional() }))
    .output(SshAccessDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSandboxSandboxIdOrNameSshAccess: t.procedure
    .input(z.object({ sandboxIdOrName: z.string(), token: z.string().exactOptional() }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSshAccessValidate: t.procedure
    .input(z.object({ token: z.string() }))
    .output(SshAccessValidationDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdToolboxProxyUrl: t.procedure
    .input(z.object({ sandboxId: z.string() }))
    .output(ToolboxProxyUrlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdOrganization: t.procedure
    .input(z.object({ sandboxId: z.string() }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdRegionQuota: t.procedure
    .input(z.object({ sandboxId: z.string() }))
    .output(RegionQuotaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdTelemetryLogs: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
        page: z.number().default(1).exactOptional(),
        limit: z.number().default(100).exactOptional(),
        severities: z.array(z.string()).exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedLogsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdTelemetryTraces: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
        page: z.number().default(1).exactOptional(),
        limit: z.number().default(100).exactOptional(),
      }),
    )
    .output(PaginatedTracesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdTelemetryTracesTraceId: t.procedure
    .input(z.object({ sandboxId: z.string(), traceId: z.string() }))
    .output(z.array(TraceSpanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxIdTelemetryMetrics: t.procedure
    .input(
      z.object({
        sandboxId: z.string(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
        metricNames: z.array(z.string()).exactOptional(),
      }),
    )
    .output(MetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

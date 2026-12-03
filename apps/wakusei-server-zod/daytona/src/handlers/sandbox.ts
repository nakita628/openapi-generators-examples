import { os } from '@orpc/server'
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

export const getSandbox = os
  .route({
    method: 'GET',
    path: '/sandbox',
    tags: ['sandbox'],
    summary: 'List sandboxes',
    description: 'Advanced filtering and ordering. Eventually consistent.',
  })
  .input(
    z.object({
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1).max(200),
        )
        .default(100)
        .exactOptional(),
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      labels: z
        .string()
        .meta({ examples: ['{"label1": "value1", "label2": "value2"}'] })
        .exactOptional(),
      includeErroredDeleted: z.stringbool().default(false).exactOptional(),
      states: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SandboxStateSchema),
        )
        .exactOptional(),
      snapshots: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      regionIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      sandboxClasses: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SandboxClassSchema),
        )
        .exactOptional(),
      minCpu: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
      maxCpu: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
      minMemoryGiB: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
      maxMemoryGiB: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
      minDiskGiB: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
      maxDiskGiB: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
      isPublic: z.stringbool().exactOptional(),
      isRecoverable: z.stringbool().exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandbox = os
  .route({
    method: 'POST',
    path: '/sandbox',
    tags: ['sandbox'],
    summary: 'Create a new sandbox',
    successDescription: 'The sandbox has been successfully created.',
  })
  .input(CreateSandboxSchema)
  .output(SandboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxPaginated = os
  .route({
    method: 'GET',
    path: '/sandbox/paginated',
    tags: ['sandbox'],
    summary: '[DEPRECATED] List all sandboxes paginated',
    deprecated: true,
    successDescription: 'Paginated list of all sandboxes',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .default(1)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1).max(200),
        )
        .default(100)
        .exactOptional(),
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
      includeErroredDeleted: z.stringbool().default(false).exactOptional(),
      states: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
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
          ),
        )
        .exactOptional(),
      snapshots: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      regions: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      minCpu: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
      maxCpu: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
      minMemoryGiB: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
      maxMemoryGiB: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
      minDiskGiB: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
      maxDiskGiB: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxForRunner = os
  .route({
    method: 'GET',
    path: '/sandbox/for-runner',
    tags: ['sandbox'],
    summary: 'Get sandboxes for the authenticated runner',
    successDescription: 'List of sandboxes for the authenticated runner',
  })
  .input(
    z.object({
      states: z.string().exactOptional(),
      skipReconcilingSandboxes: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(SandboxSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxSandboxIdOrName = os
  .route({
    method: 'GET',
    path: '/sandbox/{sandboxIdOrName}',
    tags: ['sandbox'],
    summary: 'Get sandbox details',
    successDescription: 'Sandbox details',
  })
  .input(z.object({ sandboxIdOrName: z.string(), verbose: z.stringbool().exactOptional() }))
  .output(SandboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSandboxSandboxIdOrName = os
  .route({
    method: 'DELETE',
    path: '/sandbox/{sandboxIdOrName}',
    tags: ['sandbox'],
    summary: 'Delete sandbox',
    successDescription: 'Sandbox has been deleted',
  })
  .input(z.object({ sandboxIdOrName: z.string() }))
  .output(SandboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxSandboxIdOrNameRecover = os
  .route({
    method: 'POST',
    path: '/sandbox/{sandboxIdOrName}/recover',
    tags: ['sandbox'],
    summary: 'Recover sandbox from error state',
    successDescription: 'Recovery initiated',
  })
  .input(z.object({ sandboxIdOrName: z.string(), skipStart: z.stringbool().exactOptional() }))
  .output(SandboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxSandboxIdOrNameStart = os
  .route({
    method: 'POST',
    path: '/sandbox/{sandboxIdOrName}/start',
    tags: ['sandbox'],
    summary: 'Start or resume sandbox',
    description:
      'Starts a stopped or archived sandbox, or resumes a paused sandbox. The transition taken depends on the current sandbox state.',
    successDescription:
      'Sandbox has been started, is being restored from archived state, or is being resumed from paused',
  })
  .input(z.object({ sandboxIdOrName: z.string() }))
  .output(SandboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxSandboxIdOrNameStop = os
  .route({
    method: 'POST',
    path: '/sandbox/{sandboxIdOrName}/stop',
    tags: ['sandbox'],
    summary: 'Stop sandbox',
    successDescription: 'Sandbox has been stopped',
  })
  .input(z.object({ sandboxIdOrName: z.string(), force: z.stringbool().exactOptional() }))
  .output(SandboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxSandboxIdOrNamePause = os
  .route({
    method: 'POST',
    path: '/sandbox/{sandboxIdOrName}/pause',
    tags: ['sandbox'],
    summary: 'Pause sandbox',
    successDescription: 'Sandbox pause has been initiated',
  })
  .input(z.object({ sandboxIdOrName: z.string() }))
  .output(SandboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxSandboxIdOrNameResize = os
  .route({
    method: 'POST',
    path: '/sandbox/{sandboxIdOrName}/resize',
    tags: ['sandbox'],
    summary: 'Resize sandbox resources',
    successDescription: 'Sandbox has been resized',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSandboxSandboxIdOrNameLabels = os
  .route({
    method: 'PUT',
    path: '/sandbox/{sandboxIdOrName}/labels',
    tags: ['sandbox'],
    summary: 'Replace sandbox labels',
    successDescription: 'Labels have been successfully replaced',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSandboxSandboxIdState = os
  .route({
    method: 'PUT',
    path: '/sandbox/{sandboxId}/state',
    tags: ['sandbox'],
    summary: 'Update sandbox state',
    successDescription: 'Sandbox state has been successfully updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxSandboxIdOrNameBackup = os
  .route({
    method: 'POST',
    path: '/sandbox/{sandboxIdOrName}/backup',
    tags: ['sandbox'],
    summary: 'Create sandbox backup',
    successDescription: 'Sandbox backup has been initiated',
  })
  .input(z.object({ sandboxIdOrName: z.string() }))
  .output(SandboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxSandboxIdOrNameSnapshot = os
  .route({
    method: 'POST',
    path: '/sandbox/{sandboxIdOrName}/snapshot',
    tags: ['sandbox'],
    summary: 'Create a snapshot from a sandbox',
    successDescription: 'Snapshot creation has been initiated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxSandboxIdOrNameFork = os
  .route({
    method: 'POST',
    path: '/sandbox/{sandboxIdOrName}/fork',
    tags: ['sandbox'],
    summary: 'Fork a sandbox',
    successDescription: 'Fork operation has been initiated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxSandboxIdOrNameForks = os
  .route({
    method: 'GET',
    path: '/sandbox/{sandboxIdOrName}/forks',
    tags: ['sandbox'],
    summary: 'Get sandbox fork children',
  })
  .input(
    z.object({ sandboxIdOrName: z.string(), includeDestroyed: z.stringbool().exactOptional() }),
  )
  .output(z.array(SandboxSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxSandboxIdOrNameParent = os
  .route({
    method: 'GET',
    path: '/sandbox/{sandboxIdOrName}/parent',
    tags: ['sandbox'],
    summary: 'Get sandbox fork parent',
  })
  .input(z.object({ sandboxIdOrName: z.string() }))
  .output(SandboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxSandboxIdOrNameAncestors = os
  .route({
    method: 'GET',
    path: '/sandbox/{sandboxIdOrName}/ancestors',
    tags: ['sandbox'],
    summary: 'Get sandbox fork ancestor chain',
  })
  .input(z.object({ sandboxIdOrName: z.string() }))
  .output(z.array(SandboxSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxSandboxIdOrNamePublicIsPublic = os
  .route({
    method: 'POST',
    path: '/sandbox/{sandboxIdOrName}/public/{isPublic}',
    tags: ['sandbox'],
    summary: 'Update public status',
    successDescription: 'Public status has been successfully updated',
  })
  .input(z.object({ sandboxIdOrName: z.string(), isPublic: z.stringbool() }))
  .output(SandboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxSandboxIdLastActivity = os
  .route({
    method: 'POST',
    path: '/sandbox/{sandboxId}/last-activity',
    tags: ['sandbox'],
    summary: 'Update sandbox last activity',
    successStatus: 201,
    successDescription: 'Last activity has been updated',
  })
  .input(z.object({ sandboxId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxSandboxIdOrNameAutostopInterval = os
  .route({
    method: 'POST',
    path: '/sandbox/{sandboxIdOrName}/autostop/{interval}',
    tags: ['sandbox'],
    summary: 'Set sandbox auto-stop interval',
    successDescription: 'Auto-stop interval has been set',
  })
  .input(
    z.object({
      sandboxIdOrName: z.string(),
      interval: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(SandboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxSandboxIdOrNameAutoarchiveInterval = os
  .route({
    method: 'POST',
    path: '/sandbox/{sandboxIdOrName}/autoarchive/{interval}',
    tags: ['sandbox'],
    summary: 'Set sandbox auto-archive interval',
    successDescription: 'Auto-archive interval has been set',
  })
  .input(
    z.object({
      sandboxIdOrName: z.string(),
      interval: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(SandboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxSandboxIdOrNameAutodeleteInterval = os
  .route({
    method: 'POST',
    path: '/sandbox/{sandboxIdOrName}/autodelete/{interval}',
    tags: ['sandbox'],
    summary: 'Set sandbox auto-delete interval',
    successDescription: 'Auto-delete interval has been set',
  })
  .input(
    z.object({
      sandboxIdOrName: z.string(),
      interval: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(SandboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxSandboxIdOrNameNetworkSettings = os
  .route({
    method: 'POST',
    path: '/sandbox/{sandboxIdOrName}/network-settings',
    tags: ['sandbox'],
    summary: 'Update sandbox network settings',
    description:
      'Changes outbound network policy on the runner for a running sandbox (for example block all traffic, restore access, or set a CIDR allow list).',
    successDescription: 'Network settings have been updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxSandboxIdOrNameArchive = os
  .route({
    method: 'POST',
    path: '/sandbox/{sandboxIdOrName}/archive',
    tags: ['sandbox'],
    summary: 'Archive sandbox',
    successDescription: 'Sandbox has been archived',
  })
  .input(z.object({ sandboxIdOrName: z.string() }))
  .output(SandboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxSandboxIdOrNamePortsPortPreviewUrl = os
  .route({
    method: 'GET',
    path: '/sandbox/{sandboxIdOrName}/ports/{port}/preview-url',
    tags: ['sandbox'],
    summary: 'Get preview URL for a sandbox port',
    successDescription: 'Preview URL for the specified port',
  })
  .input(
    z.object({
      sandboxIdOrName: z.string(),
      port: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(PortPreviewUrlSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxSandboxIdOrNamePortsPortSignedPreviewUrl = os
  .route({
    method: 'GET',
    path: '/sandbox/{sandboxIdOrName}/ports/{port}/signed-preview-url',
    tags: ['sandbox'],
    summary: 'Get signed preview URL for a sandbox port',
    successDescription: 'Signed preview URL for the specified port',
  })
  .input(
    z.object({
      sandboxIdOrName: z.string(),
      port: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      expiresInSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(SignedPortPreviewUrlSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxSandboxIdOrNamePortsPortSignedPreviewUrlTokenExpire = os
  .route({
    method: 'POST',
    path: '/sandbox/{sandboxIdOrName}/ports/{port}/signed-preview-url/{token}/expire',
    tags: ['sandbox'],
    summary: 'Expire signed preview URL for a sandbox port',
    successDescription: 'Signed preview URL has been expired',
  })
  .input(
    z.object({
      sandboxIdOrName: z.string(),
      port: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxSandboxIdOrNameBuildLogs = os
  .route({
    method: 'GET',
    path: '/sandbox/{sandboxIdOrName}/build-logs',
    tags: ['sandbox'],
    summary: 'Get build logs',
    description: 'This endpoint is deprecated. Use `getBuildLogsUrl` instead.',
    deprecated: true,
    successDescription: 'Build logs stream',
  })
  .input(z.object({ sandboxIdOrName: z.string(), follow: z.stringbool().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxSandboxIdOrNameBuildLogsUrl = os
  .route({
    method: 'GET',
    path: '/sandbox/{sandboxIdOrName}/build-logs-url',
    tags: ['sandbox'],
    summary: 'Get build logs URL',
    successDescription: 'Build logs URL',
  })
  .input(z.object({ sandboxIdOrName: z.string() }))
  .output(UrlSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxSandboxIdOrNameSshAccess = os
  .route({
    method: 'POST',
    path: '/sandbox/{sandboxIdOrName}/ssh-access',
    tags: ['sandbox'],
    summary: 'Create SSH access for sandbox',
    successDescription: 'SSH access has been created',
  })
  .input(
    z.object({
      sandboxIdOrName: z.string(),
      expiresInMinutes: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(SshAccessDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSandboxSandboxIdOrNameSshAccess = os
  .route({
    method: 'DELETE',
    path: '/sandbox/{sandboxIdOrName}/ssh-access',
    tags: ['sandbox'],
    summary: 'Revoke SSH access for sandbox',
    successDescription: 'SSH access has been revoked',
  })
  .input(z.object({ sandboxIdOrName: z.string(), token: z.string().exactOptional() }))
  .output(SandboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxSshAccessValidate = os
  .route({
    method: 'GET',
    path: '/sandbox/ssh-access/validate',
    tags: ['sandbox'],
    summary: 'Validate SSH access for sandbox',
    successDescription: 'SSH access validation result',
  })
  .input(z.object({ token: z.string() }))
  .output(SshAccessValidationDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxSandboxIdToolboxProxyUrl = os
  .route({
    method: 'GET',
    path: '/sandbox/{sandboxId}/toolbox-proxy-url',
    tags: ['sandbox'],
    summary: 'Get toolbox proxy URL for a sandbox',
    successDescription: 'Toolbox proxy URL for the specified sandbox',
  })
  .input(z.object({ sandboxId: z.string() }))
  .output(ToolboxProxyUrlSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxSandboxIdOrganization = os
  .route({
    method: 'GET',
    path: '/sandbox/{sandboxId}/organization',
    tags: ['sandbox'],
    summary: 'Get organization by sandbox ID',
    successDescription: 'Organization',
  })
  .input(z.object({ sandboxId: z.string() }))
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxSandboxIdRegionQuota = os
  .route({
    method: 'GET',
    path: '/sandbox/{sandboxId}/region-quota',
    tags: ['sandbox'],
    summary: 'Get region quota by sandbox ID',
    successDescription: 'Region quota',
  })
  .input(z.object({ sandboxId: z.string() }))
  .output(RegionQuotaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxSandboxIdTelemetryLogs = os
  .route({
    method: 'GET',
    path: '/sandbox/{sandboxId}/telemetry/logs',
    tags: ['sandbox'],
    summary: 'Get sandbox logs',
    description: 'Retrieve OTEL logs for a sandbox within a time range',
    successDescription: 'Paginated list of log entries',
  })
  .input(
    z.object({
      sandboxId: z.string(),
      from: z.iso.datetime({ offset: true }),
      to: z.iso.datetime({ offset: true }),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(100)
        .exactOptional(),
      severities: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(PaginatedLogsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxSandboxIdTelemetryTraces = os
  .route({
    method: 'GET',
    path: '/sandbox/{sandboxId}/telemetry/traces',
    tags: ['sandbox'],
    summary: 'Get sandbox traces',
    description: 'Retrieve OTEL traces for a sandbox within a time range',
    successDescription: 'Paginated list of trace summaries',
  })
  .input(
    z.object({
      sandboxId: z.string(),
      from: z.iso.datetime({ offset: true }),
      to: z.iso.datetime({ offset: true }),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(PaginatedTracesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxSandboxIdTelemetryTracesTraceId = os
  .route({
    method: 'GET',
    path: '/sandbox/{sandboxId}/telemetry/traces/{traceId}',
    tags: ['sandbox'],
    summary: 'Get trace spans',
    description: 'Retrieve all spans for a specific trace',
    successDescription: 'List of spans in the trace',
  })
  .input(z.object({ sandboxId: z.string(), traceId: z.string() }))
  .output(z.array(TraceSpanSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxSandboxIdTelemetryMetrics = os
  .route({
    method: 'GET',
    path: '/sandbox/{sandboxId}/telemetry/metrics',
    tags: ['sandbox'],
    summary: 'Get sandbox metrics',
    description: 'Retrieve OTEL metrics for a sandbox within a time range',
    successDescription: 'Metrics time series data',
  })
  .input(
    z.object({
      sandboxId: z.string(),
      from: z.iso.datetime({ offset: true }),
      to: z.iso.datetime({ offset: true }),
      metricNames: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(MetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

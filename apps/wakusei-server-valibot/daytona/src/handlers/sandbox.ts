import { os } from '@orpc/server'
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

export const getSandbox = os
  .route({
    method: 'GET',
    path: '/sandbox',
    tags: ['sandbox'],
    summary: 'List sandboxes',
    description: 'Advanced filtering and ordering. Eventually consistent.',
  })
  .input(
    v.object({
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      labels: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['{"label1": "value1", "label2": "value2"}'] })),
      ),
      includeErroredDeleted: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      states: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SandboxStateSchema),
        ),
      ),
      snapshots: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      regionIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      sandboxClasses: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SandboxClassSchema),
        ),
      ),
      minCpu: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
        ),
      ),
      maxCpu: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
        ),
      ),
      minMemoryGiB: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
        ),
      ),
      maxMemoryGiB: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
        ),
      ),
      minDiskGiB: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
        ),
      ),
      maxDiskGiB: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
        ),
      ),
      isPublic: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isRecoverable: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['abc123'] }))),
      name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['abc123'] }))),
      labels: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['{"label1": "value1", "label2": "value2"}'] })),
      ),
      includeErroredDeleted: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      states: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      snapshots: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      regions: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      minCpu: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
        ),
      ),
      maxCpu: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
        ),
      ),
      minMemoryGiB: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
        ),
      ),
      maxMemoryGiB: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
        ),
      ),
      minDiskGiB: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
        ),
      ),
      maxDiskGiB: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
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
      sort: v.optional(
        v.optional(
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
      ),
      order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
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
    v.object({
      states: v.optional(v.string()),
      skipReconcilingSandboxes: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(SandboxSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxSandboxIdOrName = os
  .route({
    method: 'GET',
    path: '/sandbox/{sandboxIdOrName}',
    tags: ['sandbox'],
    summary: 'Get sandbox details',
    successDescription: 'Sandbox details',
  })
  .input(
    v.object({
      sandboxIdOrName: v.string(),
      verbose: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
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
  .input(v.object({ sandboxIdOrName: v.string() }))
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
  .input(
    v.object({
      sandboxIdOrName: v.string(),
      skipStart: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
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
  .input(v.object({ sandboxIdOrName: v.string() }))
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
  .input(
    v.object({
      sandboxIdOrName: v.string(),
      force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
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
  .input(v.object({ sandboxIdOrName: v.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxSandboxIdOrNameBackup = os
  .route({
    method: 'POST',
    path: '/sandbox/{sandboxIdOrName}/backup',
    tags: ['sandbox'],
    summary: 'Create sandbox backup',
    successDescription: 'Sandbox backup has been initiated',
  })
  .input(v.object({ sandboxIdOrName: v.string() }))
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
    v.object({
      sandboxIdOrName: v.string(),
      name: v.pipe(
        v.string(),
        v.description('Name for the new snapshot'),
        v.metadata({ examples: ['my-dev-env-v1'] }),
      ),
      includeMemory: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Include the VM's memory in the snapshot. VM sandboxes only. When true the sandbox must be STARTED; when false (default) VM sandboxes must be STOPPED. Container sandboxes do not support memory snapshots.",
          ),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxSandboxIdOrNameForks = os
  .route({
    method: 'GET',
    path: '/sandbox/{sandboxIdOrName}/forks',
    tags: ['sandbox'],
    summary: 'Get sandbox fork children',
  })
  .input(
    v.object({
      sandboxIdOrName: v.string(),
      includeDestroyed: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(SandboxSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxSandboxIdOrNameParent = os
  .route({
    method: 'GET',
    path: '/sandbox/{sandboxIdOrName}/parent',
    tags: ['sandbox'],
    summary: 'Get sandbox fork parent',
  })
  .input(v.object({ sandboxIdOrName: v.string() }))
  .output(SandboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxSandboxIdOrNameAncestors = os
  .route({
    method: 'GET',
    path: '/sandbox/{sandboxIdOrName}/ancestors',
    tags: ['sandbox'],
    summary: 'Get sandbox fork ancestor chain',
  })
  .input(v.object({ sandboxIdOrName: v.string() }))
  .output(v.array(SandboxSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxSandboxIdOrNamePublicIsPublic = os
  .route({
    method: 'POST',
    path: '/sandbox/{sandboxIdOrName}/public/{isPublic}',
    tags: ['sandbox'],
    summary: 'Update public status',
    successDescription: 'Public status has been successfully updated',
  })
  .input(
    v.object({
      sandboxIdOrName: v.string(),
      isPublic: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  )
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
  .input(v.object({ sandboxId: v.string() }))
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
    v.object({
      sandboxIdOrName: v.string(),
      interval: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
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
    v.object({
      sandboxIdOrName: v.string(),
      interval: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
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
    v.object({
      sandboxIdOrName: v.string(),
      interval: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxSandboxIdOrNameArchive = os
  .route({
    method: 'POST',
    path: '/sandbox/{sandboxIdOrName}/archive',
    tags: ['sandbox'],
    summary: 'Archive sandbox',
    successDescription: 'Sandbox has been archived',
  })
  .input(v.object({ sandboxIdOrName: v.string() }))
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
    v.object({
      sandboxIdOrName: v.string(),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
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
    v.object({
      sandboxIdOrName: v.string(),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expiresInSeconds: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      sandboxIdOrName: v.string(),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      token: v.string(),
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
  .input(
    v.object({
      sandboxIdOrName: v.string(),
      follow: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxSandboxIdOrNameBuildLogsUrl = os
  .route({
    method: 'GET',
    path: '/sandbox/{sandboxIdOrName}/build-logs-url',
    tags: ['sandbox'],
    summary: 'Get build logs URL',
    successDescription: 'Build logs URL',
  })
  .input(v.object({ sandboxIdOrName: v.string() }))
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
    v.object({
      sandboxIdOrName: v.string(),
      expiresInMinutes: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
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
  .input(v.object({ sandboxIdOrName: v.string(), token: v.optional(v.string()) }))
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
  .input(v.object({ token: v.string() }))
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
  .input(v.object({ sandboxId: v.string() }))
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
  .input(v.object({ sandboxId: v.string() }))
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
  .input(v.object({ sandboxId: v.string() }))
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
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      severities: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      search: v.optional(v.string()),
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
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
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
  .input(v.object({ sandboxId: v.string(), traceId: v.string() }))
  .output(v.array(TraceSpanSchema))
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
      metricNames: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(MetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

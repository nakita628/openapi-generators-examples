import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'cursor?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 200'),
      'id?': type('string'),
      'name?': type('string'),
      'labels?': type('string'),
      'includeErroredDeleted?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'states?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SandboxStateSchema).array(),
      ),
      'snapshots?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'regionIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sandboxClasses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SandboxClassSchema).array(),
      ),
      'minCpu?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1'),
      'maxCpu?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1'),
      'minMemoryGiB?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1'),
      'maxMemoryGiB?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1'),
      'minDiskGiB?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1'),
      'maxDiskGiB?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1'),
      'isPublic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isRecoverable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'createdAtAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'lastEventAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'lastEventBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'sort?': SandboxListSortFieldSchema,
      'order?': SandboxListSortDirectionSchema,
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
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 200'),
      'id?': type('string'),
      'name?': type('string'),
      'labels?': type('string'),
      'includeErroredDeleted?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'states?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'snapshots?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'regions?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'minCpu?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1'),
      'maxCpu?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1'),
      'minMemoryGiB?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1'),
      'maxMemoryGiB?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1'),
      'minDiskGiB?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1'),
      'maxDiskGiB?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1'),
      'lastEventAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'lastEventBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'sort?': type(
        "'id' | 'name' | 'state' | 'snapshot' | 'region' | 'updatedAt' | 'createdAt' | 'lastActivityAt'",
      ),
      'order?': type("'asc' | 'desc'"),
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
    type({
      'states?': type('string'),
      'skipReconcilingSandboxes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(type(SandboxSchema).array())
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
    type({
      sandboxIdOrName: type('string'),
      'verbose?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ sandboxIdOrName: type('string') }))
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
    type({
      sandboxIdOrName: type('string'),
      'skipStart?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ sandboxIdOrName: type('string') }))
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
    type({
      sandboxIdOrName: type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ sandboxIdOrName: type('string') }))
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
    type({
      sandboxIdOrName: type('string'),
      'cpu?': type('number.integer >= 1').describe(
        'CPU cores to allocate to the sandbox (minimum: 1)',
      ),
      'memory?': type('number.integer >= 1').describe(
        'Memory in GB to allocate to the sandbox (minimum: 1)',
      ),
      'disk?': type('number.integer >= 1').describe(
        'Disk space in GB to allocate to the sandbox (can only be increased)',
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
    type({
      sandboxIdOrName: type('string'),
      labels: type({ '[string]': 'string' }).describe('Key-value pairs of labels'),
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
    type({
      sandboxId: type('string'),
      state: type
        .enumerated(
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
        )
        .describe('The new state for the sandbox'),
      'errorReason?': type('string').describe(
        'Optional error message when reporting an error state',
      ),
      'recoverable?': type('boolean').describe('Whether the sandbox is recoverable'),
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
  .input(type({ sandboxIdOrName: type('string') }))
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
    type({
      sandboxIdOrName: type('string'),
      name: type('string').describe('Name for the new snapshot'),
      'includeMemory?': type('boolean').describe(
        "Include the VM's memory in the snapshot. VM sandboxes only. When true the sandbox must be STARTED; when false (default) VM sandboxes must be STOPPED. Container sandboxes do not support memory snapshots.",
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
    type({
      sandboxIdOrName: type('string'),
      'name?': type('string').describe(
        'The name for the forked sandbox. If not provided, a unique name will be generated.',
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
    type({
      sandboxIdOrName: type('string'),
      'includeDestroyed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(SandboxSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxSandboxIdOrNameParent = os
  .route({
    method: 'GET',
    path: '/sandbox/{sandboxIdOrName}/parent',
    tags: ['sandbox'],
    summary: 'Get sandbox fork parent',
  })
  .input(type({ sandboxIdOrName: type('string') }))
  .output(SandboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxSandboxIdOrNameAncestors = os
  .route({
    method: 'GET',
    path: '/sandbox/{sandboxIdOrName}/ancestors',
    tags: ['sandbox'],
    summary: 'Get sandbox fork ancestor chain',
  })
  .input(type({ sandboxIdOrName: type('string') }))
  .output(type(SandboxSchema).array())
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
    type({
      sandboxIdOrName: type('string'),
      isPublic: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ sandboxId: type('string') }))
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
    type({
      sandboxIdOrName: type('string'),
      interval: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      sandboxIdOrName: type('string'),
      interval: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      sandboxIdOrName: type('string'),
      interval: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      sandboxIdOrName: type('string'),
      'networkBlockAll?': type('boolean').describe(
        'Whether to block all network access for the sandbox',
      ),
      'networkAllowList?': type('string').describe(
        'Comma-separated list of allowed CIDR network addresses for the sandbox',
      ),
      'domainAllowList?': type('string').describe(
        'Comma-separated list of allowed domains for the sandbox',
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
  .input(type({ sandboxIdOrName: type('string') }))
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
    type({
      sandboxIdOrName: type('string'),
      port: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      sandboxIdOrName: type('string'),
      port: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expiresInSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      sandboxIdOrName: type('string'),
      port: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      token: type('string'),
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
    type({
      sandboxIdOrName: type('string'),
      'follow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ sandboxIdOrName: type('string') }))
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
    type({
      sandboxIdOrName: type('string'),
      'expiresInMinutes?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
  .input(type({ sandboxIdOrName: type('string'), 'token?': type('string') }))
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
  .input(type({ token: type('string') }))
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
  .input(type({ sandboxId: type('string') }))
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
  .input(type({ sandboxId: type('string') }))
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
  .input(type({ sandboxId: type('string') }))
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
    type({
      sandboxId: type('string'),
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      to: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'severities?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': type('string'),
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
    type({
      sandboxId: type('string'),
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      to: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
  .input(type({ sandboxId: type('string'), traceId: type('string') }))
  .output(type(TraceSpanSchema).array())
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
    type({
      sandboxId: type('string'),
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      to: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'metricNames?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(MetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

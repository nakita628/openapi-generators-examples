import { os } from '@orpc/server'
import { type } from 'arktype'
import { RunnableStatsSchema, WorkerPingSchema } from '../components'

export const getWorkersCustomTags = os
  .route({
    method: 'GET',
    path: '/workers/custom_tags',
    tags: ['worker'],
    summary:
      'get all instance custom tags (tags are used to dispatch jobs to different worker groups)',
    successDescription: 'list of custom tags',
  })
  .input(
    type({
      'show_workspace_restriction?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkersGetDefaultTags = os
  .route({
    method: 'GET',
    path: '/workers/get_default_tags',
    tags: ['worker'],
    summary: 'get all instance default tags',
    successDescription: 'list of default tags',
  })
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkersIsDefaultTagsPerWorkspace = os
  .route({
    method: 'GET',
    path: '/workers/is_default_tags_per_workspace',
    tags: ['worker'],
    summary: 'is default tags per workspace',
    successDescription: 'is the default tags per workspace',
  })
  .output(type('boolean'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkersDevWorkspaceIsolation = os
  .route({
    method: 'GET',
    path: '/workers/dev_workspace_isolation',
    tags: ['worker'],
    summary: 'get whether the jobs of dev workspaces and forks run on their own worker groups',
    successDescription: 'dev workspace isolation',
  })
  .output(
    type({
      enabled: type('boolean').describe(
        'whether new jobs of dev workspaces and forks are queued on suffixed tags',
      ),
      suffix: type('string').describe(
        'the suffix of those tags, which worker groups serving dev workspaces listen with',
      ),
      skip_non_dev_forks: type('boolean').describe(
        "whether forks of a workspace that is not a dev workspace, nor under one, run on their parent's workers instead",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkersList = os
  .route({
    method: 'GET',
    path: '/workers/list',
    tags: ['worker'],
    summary: 'list workers',
    successDescription: 'a list of workers',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ping_since?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(WorkerPingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkersExistsWorkersWithTags = os
  .route({
    method: 'GET',
    path: '/workers/exists_workers_with_tags',
    tags: ['worker'],
    summary: 'exists workers with tags',
    successDescription: 'map of tags to whether at least one worker with the tag exists',
  })
  .input(type({ tags: type('string'), 'workspace?': type('string') }))
  .output(type({ '[string]': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkersQueueMetrics = os
  .route({
    method: 'GET',
    path: '/workers/queue_metrics',
    tags: ['worker'],
    summary: 'get queue metrics',
    successDescription: 'metrics',
  })
  .output(
    type(
      type({ id: 'string', values: type(type({ created_at: 'string', value: 'number' })).array() }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkersRunnableStats = os
  .route({
    method: 'GET',
    path: '/workers/runnable_stats',
    tags: ['worker'],
    summary:
      'get resource usage per runnable and worker group over a time window (require devops role)',
    successDescription: 'resource usage per runnable and worker group, heaviest first',
  })
  .input(
    type({
      'window_secs?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'worker_group?': type('string'),
      'workspace?': type('string'),
      'order_by?': type("'total_duration' | 'max_memory' | 'cpu'"),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(RunnableStatsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkersQueueMetricsSeries = os
  .route({
    method: 'GET',
    path: '/workers/queue_metrics_series',
    tags: ['worker'],
    summary: 'get the queue metrics of a time window, as a bounded line per tag',
    successDescription:
      'jobs waiting and queue delay per tag, as the vertices of lines joined by straight segments',
  })
  .input(
    type({
      'window_secs?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      from: type('number.integer').describe('start of the window, in epoch milliseconds'),
      to: type('number.integer').describe('end of the window, in epoch milliseconds'),
      tags: type(
        type({
          tag: 'string',
          count: type('number[][]').describe(
            '[epoch ms, jobs waiting more than 3 seconds] vertices',
          ),
          delay: type('number[][]').describe(
            '[epoch ms, seconds the next job has waited] vertices',
          ),
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkersQueueStatus = os
  .route({
    method: 'GET',
    path: '/workers/queue_status',
    tags: ['worker'],
    summary: 'get the live queue status of every tag with jobs waiting or running',
    successDescription: 'queue status per tag',
  })
  .output(
    type(
      type({
        tag: 'string',
        waiting: type('number.integer').describe(
          'jobs due for more than 3 seconds that no worker has picked up',
        ),
        'delay?': type('number').describe(
          'seconds the job the next pull would take has been waiting, absent when none is',
        ),
        running: 'number.integer',
        workers: type('number.integer').describe(
          'workers that pinged in the last minute and pull this tag',
        ),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkersQueueCounts = os
  .route({
    method: 'GET',
    path: '/workers/queue_counts',
    tags: ['worker'],
    summary: 'get counts of jobs waiting for an executor per tag',
    successDescription: 'queue counts',
  })
  .output(type({ '[string]': 'number.integer' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkersQueueRunningCounts = os
  .route({
    method: 'GET',
    path: '/workers/queue_running_counts',
    tags: ['worker'],
    summary: 'get counts of currently running jobs per tag',
    successDescription: 'queue running counts',
  })
  .output(type({ '[string]': 'number.integer' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkersWorkspaceFairnessEvents = os
  .route({
    method: 'GET',
    path: '/workers/workspace_fairness_events',
    tags: ['worker'],
    summary: 'list last 100 workspace-fairness cap/uncap events (cloud-only)',
    successDescription: 'workspace fairness events (empty on non-cloud)',
  })
  .output(
    type(
      type({
        timestamp: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        operation: 'string',
        'workspace_id?': 'string | null',
        'parameters?': 'unknown | null',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

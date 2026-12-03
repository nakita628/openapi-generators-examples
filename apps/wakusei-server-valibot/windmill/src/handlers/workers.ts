import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      show_workspace_restriction: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkersGetDefaultTags = os
  .route({
    method: 'GET',
    path: '/workers/get_default_tags',
    tags: ['worker'],
    summary: 'get all instance default tags',
    successDescription: 'list of default tags',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkersIsDefaultTagsPerWorkspace = os
  .route({
    method: 'GET',
    path: '/workers/is_default_tags_per_workspace',
    tags: ['worker'],
    summary: 'is default tags per workspace',
    successDescription: 'is the default tags per workspace',
  })
  .output(v.boolean())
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
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('whether new jobs of dev workspaces and forks are queued on suffixed tags'),
      ),
      suffix: v.pipe(
        v.string(),
        v.description(
          'the suffix of those tags, which worker groups serving dev workspaces listen with',
        ),
      ),
      skip_non_dev_forks: v.pipe(
        v.boolean(),
        v.description(
          "whether forks of a workspace that is not a dev workspace, nor under one, run on their parent's workers instead",
        ),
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
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      ping_since: v.optional(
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
  .output(v.array(WorkerPingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkersExistsWorkersWithTags = os
  .route({
    method: 'GET',
    path: '/workers/exists_workers_with_tags',
    tags: ['worker'],
    summary: 'exists workers with tags',
    successDescription: 'map of tags to whether at least one worker with the tag exists',
  })
  .input(v.object({ tags: v.string(), workspace: v.optional(v.string()) }))
  .output(v.record(v.string(), v.boolean()))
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
    v.array(
      v.object({
        id: v.string(),
        values: v.array(v.object({ created_at: v.string(), value: v.number() })),
      }),
    ),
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
    v.object({
      window_secs: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      worker_group: v.optional(v.string()),
      workspace: v.optional(v.string()),
      order_by: v.optional(v.picklist(['total_duration', 'max_memory', 'cpu'])),
      limit: v.optional(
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
  .output(v.array(RunnableStatsSchema))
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
    v.object({
      window_secs: v.optional(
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
  .output(
    v.object({
      from: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('start of the window, in epoch milliseconds'),
      ),
      to: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('end of the window, in epoch milliseconds'),
      ),
      tags: v.array(
        v.object({
          tag: v.string(),
          count: v.pipe(
            v.array(v.array(v.number())),
            v.description('[epoch ms, jobs waiting more than 3 seconds] vertices'),
          ),
          delay: v.pipe(
            v.array(v.array(v.number())),
            v.description('[epoch ms, seconds the next job has waited] vertices'),
          ),
        }),
      ),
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
    v.array(
      v.object({
        tag: v.string(),
        waiting: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('jobs due for more than 3 seconds that no worker has picked up'),
        ),
        delay: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'seconds the job the next pull would take has been waiting, absent when none is',
            ),
          ),
        ),
        running: v.pipe(v.number(), v.integer()),
        workers: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('workers that pinged in the last minute and pull this tag'),
        ),
      }),
    ),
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
  .output(v.record(v.string(), v.pipe(v.number(), v.integer())))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkersQueueRunningCounts = os
  .route({
    method: 'GET',
    path: '/workers/queue_running_counts',
    tags: ['worker'],
    summary: 'get counts of currently running jobs per tag',
    successDescription: 'queue running counts',
  })
  .output(v.record(v.string(), v.pipe(v.number(), v.integer())))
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
    v.array(
      v.object({
        timestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        operation: v.string(),
        workspace_id: v.optional(v.nullable(v.string())),
        parameters: v.optional(v.nullable(v.any())),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

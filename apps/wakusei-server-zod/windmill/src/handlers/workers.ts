import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ show_workspace_restriction: z.stringbool().exactOptional() }))
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkersGetDefaultTags = os
  .route({
    method: 'GET',
    path: '/workers/get_default_tags',
    tags: ['worker'],
    summary: 'get all instance default tags',
    successDescription: 'list of default tags',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkersIsDefaultTagsPerWorkspace = os
  .route({
    method: 'GET',
    path: '/workers/is_default_tags_per_workspace',
    tags: ['worker'],
    summary: 'is default tags per workspace',
    successDescription: 'is the default tags per workspace',
  })
  .output(z.boolean())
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
    z.object({
      enabled: z
        .boolean()
        .meta({
          description: 'whether new jobs of dev workspaces and forks are queued on suffixed tags',
        }),
      suffix: z
        .string()
        .meta({
          description:
            'the suffix of those tags, which worker groups serving dev workspaces listen with',
        }),
      skip_non_dev_forks: z
        .boolean()
        .meta({
          description:
            "whether forks of a workspace that is not a dev workspace, nor under one, run on their parent's workers instead",
        }),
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      ping_since: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(WorkerPingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkersExistsWorkersWithTags = os
  .route({
    method: 'GET',
    path: '/workers/exists_workers_with_tags',
    tags: ['worker'],
    summary: 'exists workers with tags',
    successDescription: 'map of tags to whether at least one worker with the tag exists',
  })
  .input(z.object({ tags: z.string(), workspace: z.string().exactOptional() }))
  .output(z.record(z.string(), z.boolean()))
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
    z.array(
      z.object({
        id: z.string(),
        values: z.array(z.object({ created_at: z.string(), value: z.number() })),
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
    z.object({
      window_secs: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      worker_group: z.string().exactOptional(),
      workspace: z.string().exactOptional(),
      order_by: z.enum(['total_duration', 'max_memory', 'cpu']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(RunnableStatsSchema))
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
    z.object({
      window_secs: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      from: z.int().meta({ description: 'start of the window, in epoch milliseconds' }),
      to: z.int().meta({ description: 'end of the window, in epoch milliseconds' }),
      tags: z.array(
        z.object({
          tag: z.string(),
          count: z
            .array(z.array(z.number()))
            .meta({ description: '[epoch ms, jobs waiting more than 3 seconds] vertices' }),
          delay: z
            .array(z.array(z.number()))
            .meta({ description: '[epoch ms, seconds the next job has waited] vertices' }),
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
    z.array(
      z.object({
        tag: z.string(),
        waiting: z
          .int()
          .meta({ description: 'jobs due for more than 3 seconds that no worker has picked up' }),
        delay: z
          .number()
          .meta({
            description:
              'seconds the job the next pull would take has been waiting, absent when none is',
          })
          .exactOptional(),
        running: z.int(),
        workers: z
          .int()
          .meta({ description: 'workers that pinged in the last minute and pull this tag' }),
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
  .output(z.record(z.string(), z.int()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkersQueueRunningCounts = os
  .route({
    method: 'GET',
    path: '/workers/queue_running_counts',
    tags: ['worker'],
    summary: 'get counts of currently running jobs per tag',
    successDescription: 'queue running counts',
  })
  .output(z.record(z.string(), z.int()))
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
    z.array(
      z.object({
        timestamp: z.iso.datetime({ offset: true }),
        operation: z.string(),
        workspace_id: z.string().nullable().exactOptional(),
        parameters: z.any().nullable().exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

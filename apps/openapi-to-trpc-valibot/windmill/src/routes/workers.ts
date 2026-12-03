import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RunnableStatsSchema, WorkerPingSchema } from '../components'

const t = initTRPC.create()

export const workersRouter = t.router({
  getWorkersCustomTags: t.procedure
    .input(v.partial(v.object({ show_workspace_restriction: v.boolean() })))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersGetDefaultTags: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWorkersIsDefaultTagsPerWorkspace: t.procedure.output(v.boolean()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWorkersDevWorkspaceIsolation: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersList: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          per_page: v.pipe(v.number(), v.integer()),
          ping_since: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.array(WorkerPingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersExistsWorkersWithTags: t.procedure
    .input(v.object({ tags: v.string(), workspace: v.optional(v.string()) }))
    .output(v.record(v.string(), v.boolean()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersQueueMetrics: t.procedure
    .output(
      v.array(
        v.object({
          id: v.string(),
          values: v.array(v.object({ created_at: v.string(), value: v.number() })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersRunnableStats: t.procedure
    .input(
      v.partial(
        v.object({
          window_secs: v.pipe(v.number(), v.integer()),
          worker_group: v.string(),
          workspace: v.string(),
          order_by: v.picklist(['total_duration', 'max_memory', 'cpu']),
          limit: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.array(RunnableStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersQueueMetricsSeries: t.procedure
    .input(v.partial(v.object({ window_secs: v.pipe(v.number(), v.integer()) })))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersQueueStatus: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersQueueCounts: t.procedure
    .output(v.record(v.string(), v.pipe(v.number(), v.integer())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersQueueRunningCounts: t.procedure
    .output(v.record(v.string(), v.pipe(v.number(), v.integer())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersWorkspaceFairnessEvents: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RunnableStatsSchema, WorkerPingSchema } from '../components'

const t = initTRPC.create()

export const workersRouter = t.router({
  getWorkersCustomTags: t.procedure
    .input(z.object({ show_workspace_restriction: z.boolean().exactOptional() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersGetDefaultTags: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWorkersIsDefaultTagsPerWorkspace: t.procedure.output(z.boolean()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWorkersDevWorkspaceIsolation: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersList: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        ping_since: z.int().exactOptional(),
      }),
    )
    .output(z.array(WorkerPingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersExistsWorkersWithTags: t.procedure
    .input(z.object({ tags: z.string(), workspace: z.string().exactOptional() }))
    .output(z.record(z.string(), z.boolean()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersQueueMetrics: t.procedure
    .output(
      z.array(
        z.object({
          id: z.string(),
          values: z.array(z.object({ created_at: z.string(), value: z.number() })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersRunnableStats: t.procedure
    .input(
      z.object({
        window_secs: z.int().exactOptional(),
        worker_group: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        order_by: z.enum(['total_duration', 'max_memory', 'cpu']).exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(RunnableStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersQueueMetricsSeries: t.procedure
    .input(z.object({ window_secs: z.int().exactOptional() }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersQueueStatus: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersQueueCounts: t.procedure.output(z.record(z.string(), z.int())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWorkersQueueRunningCounts: t.procedure.output(z.record(z.string(), z.int())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWorkersWorkspaceFairnessEvents: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

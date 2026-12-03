import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RunnableStatsSchema, WorkerPingSchema } from '../components'

const t = initTRPC.create()

export const workersRouter = t.router({
  getWorkersCustomTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ show_workspace_restriction: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersGetDefaultTags: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersIsDefaultTagsPerWorkspace: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersDevWorkspaceIsolation: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({
            description: 'whether new jobs of dev workspaces and forks are queued on suffixed tags',
          }),
          suffix: Schema.String.annotate({
            description:
              'the suffix of those tags, which worker groups serving dev workspaces listen with',
          }),
          skip_non_dev_forks: Schema.Boolean.annotate({
            description:
              "whether forks of a workspace that is not a dev workspace, nor under one, run on their parent's workers instead",
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ping_since: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(WorkerPingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersExistsWorkersWithTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tags: Schema.String, workspace: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Boolean)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersQueueMetrics: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.String,
            values: Schema.Array(
              Schema.Struct({ created_at: Schema.String, value: Schema.Number }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersRunnableStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          window_secs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          worker_group: Schema.optionalKey(Schema.String),
          workspace: Schema.optionalKey(Schema.String),
          order_by: Schema.optionalKey(Schema.Literals(['total_duration', 'max_memory', 'cpu'])),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RunnableStatsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersQueueMetricsSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ window_secs: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.Number.check(Schema.isInt()).annotate({
            description: 'start of the window, in epoch milliseconds',
          }),
          to: Schema.Number.check(Schema.isInt()).annotate({
            description: 'end of the window, in epoch milliseconds',
          }),
          tags: Schema.Array(
            Schema.Struct({
              tag: Schema.String,
              count: Schema.Array(Schema.Array(Schema.Number)).annotate({
                description: '[epoch ms, jobs waiting more than 3 seconds] vertices',
              }),
              delay: Schema.Array(Schema.Array(Schema.Number)).annotate({
                description: '[epoch ms, seconds the next job has waited] vertices',
              }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersQueueStatus: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            tag: Schema.String,
            waiting: Schema.Number.check(Schema.isInt()).annotate({
              description: 'jobs due for more than 3 seconds that no worker has picked up',
            }),
            delay: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'seconds the job the next pull would take has been waiting, absent when none is',
              }),
            ),
            running: Schema.Number.check(Schema.isInt()),
            workers: Schema.Number.check(Schema.isInt()).annotate({
              description: 'workers that pinged in the last minute and pull this tag',
            }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersQueueCounts: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Number.check(Schema.isInt()))),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersQueueRunningCounts: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Number.check(Schema.isInt()))),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkersWorkspaceFairnessEvents: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            timestamp: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            operation: Schema.String,
            workspace_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
            parameters: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommonBulkByScrollResponseBaseSchema,
  CommonConflictsSchema,
  CommonDurationSchema,
  CommonIdSchema,
  CommonRefreshSchema,
  CommonScriptSchema,
  CommonSlicesSchema,
  CommonStringOrStringArraySchema,
  CommonTaskIdSchema,
  CommonWaitForActiveShardsSchema,
  CoreReindexDestinationSchema,
  CoreReindexRethrottleReindexNodeSchema,
} from '../components'

const t = initTRPC.create()

export const reindexRouter = t.router({
  postReindex: t.procedure
    .input(
      v.object({
        max_docs: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Maximum number of documents to process. By default, all documents.'),
          ),
        ),
        refresh: v.optional(CommonRefreshSchema),
        requests_per_second: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          0,
        ),
        require_alias: v.optional(v.boolean()),
        scroll: v.optional(CommonDurationSchema),
        slices: v.optional(CommonSlicesSchema),
        timeout: v.optional(CommonDurationSchema),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        wait_for_completion: v.optional(v.boolean(), true),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        conflicts: v.optional(CommonConflictsSchema),
        dest: CoreReindexDestinationSchema,
        script: v.optional(CommonScriptSchema),
        size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(
      v.union([
        CommonBulkByScrollResponseBaseSchema,
        v.partial(v.object({ task: CommonTaskIdSchema })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReindexTaskIdRethrottle: t.procedure
    .input(
      v.object({
        task_id: CommonIdSchema,
        requests_per_second: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.object({ nodes: v.record(v.string(), CoreReindexRethrottleReindexNodeSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

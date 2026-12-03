import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommonExpandWildcardsSchema,
  CommonShardsOperationResponseBaseSchema,
  CommonStringOrStringArraySchema,
} from '../components'

const t = initTRPC.create()

export const forcemergeRouter = t.router({
  postForcemerge: t.procedure
    .input(
      v.object({
        allow_no_indices: v.optional(v.boolean()),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        flush: v.optional(v.boolean(), true),
        ignore_unavailable: v.optional(v.boolean()),
        max_num_segments: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        only_expunge_deletes: v.optional(v.boolean()),
        primary_only: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Specify whether the operation should only perform on primary shards. Defaults to false.',
          ),
        ),
        wait_for_completion: v.optional(v.boolean(), true),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.intersect([
        CommonShardsOperationResponseBaseSchema,
        v.partial(
          v.object({
            task: v.pipe(
              v.string(),
              v.description(
                'Task contains a task id returned when `wait_for_completion=false`,\nyou can use the `task_id` to get the status of the task at _tasks/<task_id>.',
              ),
            ),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

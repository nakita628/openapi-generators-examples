import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CommonExpandWildcardsSchema,
  CommonShardsOperationResponseBaseSchema,
  CommonStringOrStringArraySchema,
} from '../components'

const t = initTRPC.create()

export const forcemergeRouter = t.router({
  postForcemerge: t.procedure
    .input(
      z.object({
        allow_no_indices: z.boolean().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        flush: z.boolean().default(true).exactOptional(),
        ignore_unavailable: z.boolean().exactOptional(),
        max_num_segments: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        only_expunge_deletes: z.boolean().exactOptional(),
        primary_only: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Specify whether the operation should only perform on primary shards. Defaults to false.',
          })
          .exactOptional(),
        wait_for_completion: z.boolean().default(true).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonShardsOperationResponseBaseSchema,
        z.object({
          task: z
            .string()
            .meta({
              description:
                'Task contains a task id returned when `wait_for_completion=false`,\nyou can use the `task_id` to get the status of the task at _tasks/<task_id>.',
            })
            .exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

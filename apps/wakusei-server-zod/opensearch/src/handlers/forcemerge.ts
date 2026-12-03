import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonExpandWildcardsSchema,
  CommonShardsOperationResponseBaseSchema,
  CommonStringOrStringArraySchema,
} from '../components'

export const postForcemerge = os
  .route({
    method: 'POST',
    path: '/_forcemerge',
    description: 'Performs the force merge operation on one or more indexes.',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      flush: z.stringbool().default(true).exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      max_num_segments: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      only_expunge_deletes: z.stringbool().exactOptional(),
      primary_only: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Specify whether the operation should only perform on primary shards. Defaults to false.',
        })
        .exactOptional(),
      wait_for_completion: z.stringbool().default(true).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

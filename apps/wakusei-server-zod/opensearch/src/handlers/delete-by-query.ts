import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonStringOrStringArraySchema,
  CommonTaskIdSchema,
  TasksCommonTaskListResponseBaseSchema,
} from '../components'

export const postDeleteByQueryTaskIdRethrottle = os
  .route({
    method: 'POST',
    path: '/_delete_by_query/{task_id}/_rethrottle',
    description:
      'Changes the number of requests per second for a particular Delete By Query operation.',
  })
  .input(
    z.object({
      task_id: CommonTaskIdSchema,
      requests_per_second: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(TasksCommonTaskListResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonErrorCauseSchema,
  CommonIdSchema,
  CommonStringOrStringArraySchema,
  CoreUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema,
} from '../components'

export const postUpdateByQueryTaskIdRethrottle = os
  .route({
    method: 'POST',
    path: '/_update_by_query/{task_id}/_rethrottle',
    description:
      'Changes the number of requests per second for a particular Update By Query operation.',
  })
  .input(
    z.object({
      task_id: CommonIdSchema,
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
  .output(
    z.object({
      nodes: z.record(z.string(), CoreUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema),
      node_failures: z.array(CommonErrorCauseSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

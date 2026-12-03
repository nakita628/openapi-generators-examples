import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      task_id: CommonIdSchema,
      requests_per_second: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
      ),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(CommonStringOrStringArraySchema),
    }),
  )
  .output(
    v.object({
      nodes: v.record(v.string(), CoreUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema),
      node_failures: v.optional(v.array(CommonErrorCauseSchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

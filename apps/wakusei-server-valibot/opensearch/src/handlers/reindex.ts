import { os } from '@orpc/server'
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

export const postReindex = os
  .route({
    method: 'POST',
    path: '/_reindex',
    description:
      'Allows to copy documents from one index to another, optionally filtering the source\ndocuments by a query, changing the destination index settings, or fetching the\ndocuments from a remote cluster.',
  })
  .input(
    v.object({
      max_docs: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description('Maximum number of documents to process. By default, all documents.'),
        ),
      ),
      refresh: v.optional(CommonRefreshSchema),
      requests_per_second: v.optional(
        v.pipe(
          v.optional(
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
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      require_alias: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      scroll: v.optional(CommonDurationSchema),
      slices: v.optional(CommonSlicesSchema),
      timeout: v.optional(CommonDurationSchema),
      wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
      wait_for_completion: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReindexTaskIdRethrottle = os
  .route({
    method: 'POST',
    path: '/_reindex/{task_id}/_rethrottle',
    description: 'Changes the number of requests per second for a particular reindex operation.',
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
  .output(v.object({ nodes: v.record(v.string(), CoreReindexRethrottleReindexNodeSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      max_docs: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'Maximum number of documents to process. By default, all documents.' })
        .exactOptional(),
      refresh: CommonRefreshSchema.exactOptional(),
      requests_per_second: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .default(0)
        .exactOptional(),
      require_alias: z.stringbool().exactOptional(),
      scroll: CommonDurationSchema.exactOptional(),
      slices: CommonSlicesSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
      wait_for_completion: z.stringbool().default(true).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      conflicts: CommonConflictsSchema.exactOptional(),
      dest: CoreReindexDestinationSchema,
      script: CommonScriptSchema.exactOptional(),
      size: z.int32().exactOptional(),
    }),
  )
  .output(
    z.xor([
      CommonBulkByScrollResponseBaseSchema,
      z.object({ task: CommonTaskIdSchema.exactOptional() }),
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
  .output(z.object({ nodes: z.record(z.string(), CoreReindexRethrottleReindexNodeSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

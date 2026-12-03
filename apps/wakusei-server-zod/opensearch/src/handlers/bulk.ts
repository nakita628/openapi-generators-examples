import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonBatchSizeSchema,
  CommonDurationSchema,
  CommonFieldsSchema,
  CommonIndexNameSchema,
  CommonRefreshSchema,
  CommonRoutingSchema,
  CommonStringOrStringArraySchema,
  CommonWaitForActiveShardsSchema,
  CoreBulkBulkResponseSchema,
  CoreSearchSourceConfigParamSchema,
} from '../components'

export const postBulk = os
  .route({
    method: 'POST',
    path: '/_bulk',
    description: 'Allows to perform multiple index/update/delete operations in a single request.',
  })
  .input(
    z.object({
      _source: CoreSearchSourceConfigParamSchema.exactOptional(),
      _source_excludes: CommonFieldsSchema.exactOptional(),
      _source_includes: CommonFieldsSchema.exactOptional(),
      index: CommonIndexNameSchema.exactOptional(),
      pipeline: z.string().exactOptional(),
      refresh: CommonRefreshSchema.exactOptional(),
      require_alias: z.stringbool().default(false).exactOptional(),
      routing: CommonRoutingSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      type: z
        .string()
        .meta({ description: "Default document type for items which don't provide one." })
        .exactOptional(),
      wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CoreBulkBulkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBulk = os
  .route({
    method: 'PUT',
    path: '/_bulk',
    description: 'Allows to perform multiple index/update/delete operations in a single request.',
  })
  .input(
    z.object({
      _source: CoreSearchSourceConfigParamSchema.exactOptional(),
      _source_excludes: CommonFieldsSchema.exactOptional(),
      _source_includes: CommonFieldsSchema.exactOptional(),
      index: CommonIndexNameSchema.exactOptional(),
      pipeline: z.string().exactOptional(),
      refresh: CommonRefreshSchema.exactOptional(),
      require_alias: z.stringbool().default(false).exactOptional(),
      routing: CommonRoutingSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      type: z
        .string()
        .meta({ description: "Default document type for items which don't provide one." })
        .exactOptional(),
      wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CoreBulkBulkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBulkStream = os
  .route({
    method: 'POST',
    path: '/_bulk/stream',
    description:
      'Allows to perform multiple index/update/delete operations using request response streaming.',
  })
  .input(
    z.object({
      _source: CoreSearchSourceConfigParamSchema.exactOptional(),
      _source_excludes: CommonFieldsSchema.exactOptional(),
      _source_includes: CommonFieldsSchema.exactOptional(),
      batch_interval: CommonDurationSchema.exactOptional(),
      batch_size: CommonBatchSizeSchema.exactOptional(),
      pipeline: z.string().exactOptional(),
      refresh: CommonRefreshSchema.exactOptional(),
      require_alias: z.stringbool().default(false).exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      type: z
        .string()
        .meta({ description: "Default document type for items which don't provide one." })
        .exactOptional(),
      wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CoreBulkBulkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBulkStream = os
  .route({
    method: 'PUT',
    path: '/_bulk/stream',
    description:
      'Allows to perform multiple index/update/delete operations using request response streaming.',
  })
  .input(
    z.object({
      _source: CoreSearchSourceConfigParamSchema.exactOptional(),
      _source_excludes: CommonFieldsSchema.exactOptional(),
      _source_includes: CommonFieldsSchema.exactOptional(),
      batch_interval: CommonDurationSchema.exactOptional(),
      batch_size: CommonBatchSizeSchema.exactOptional(),
      pipeline: z.string().exactOptional(),
      refresh: CommonRefreshSchema.exactOptional(),
      require_alias: z.stringbool().default(false).exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      type: z
        .string()
        .meta({ description: "Default document type for items which don't provide one." })
        .exactOptional(),
      wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CoreBulkBulkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

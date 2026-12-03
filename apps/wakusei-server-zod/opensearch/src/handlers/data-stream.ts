import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonAcknowledgedResponseBaseSchema,
  CommonByteCountSchema,
  CommonDataStreamNameSchema,
  CommonDataStreamNamesSchema,
  CommonHumanReadableByteCountSchema,
  CommonIndicesSchema,
  CommonShardStatisticsSchema,
  CommonStringOrStringArraySchema,
  IndicesCommonDataStreamSchema,
  IndicesCommonDataStreamStatsSchema,
} from '../components'

export const getDataStream = os
  .route({ method: 'GET', path: '/_data_stream', description: 'Returns data streams.' })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.object({ data_streams: z.array(IndicesCommonDataStreamSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataStreamStats = os
  .route({
    method: 'GET',
    path: '/_data_stream/_stats',
    description: 'Provides statistics on operations happening in a data stream.',
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      _shards: CommonShardStatisticsSchema,
      backing_indices: z
        .int32()
        .meta({ description: 'Total number of backing indexes for the selected data streams.' }),
      data_stream_count: z.int32().meta({ description: 'Total number of selected data streams.' }),
      data_streams: z
        .array(IndicesCommonDataStreamStatsSchema)
        .meta({ description: 'Contains statistics for the selected data streams.' }),
      total_store_size: CommonHumanReadableByteCountSchema.exactOptional(),
      total_store_size_bytes: CommonByteCountSchema.meta({
        description: 'Total size, in bytes, of all shards for the selected data streams.',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataStreamName = os
  .route({ method: 'GET', path: '/_data_stream/{name}', description: 'Returns data streams.' })
  .input(
    z.object({
      name: CommonDataStreamNamesSchema,
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.object({ data_streams: z.array(IndicesCommonDataStreamSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataStreamName = os
  .route({
    method: 'PUT',
    path: '/_data_stream/{name}',
    description: 'Creates or updates a data stream.',
  })
  .input(
    z.object({
      name: CommonDataStreamNameSchema,
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDataStreamName = os
  .route({ method: 'DELETE', path: '/_data_stream/{name}', description: 'Deletes a data stream.' })
  .input(
    z.object({
      name: CommonDataStreamNamesSchema,
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataStreamNameStats = os
  .route({
    method: 'GET',
    path: '/_data_stream/{name}/_stats',
    description: 'Provides statistics on operations happening in a data stream.',
  })
  .input(
    z.object({
      name: CommonIndicesSchema,
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      _shards: CommonShardStatisticsSchema,
      backing_indices: z
        .int32()
        .meta({ description: 'Total number of backing indexes for the selected data streams.' }),
      data_stream_count: z.int32().meta({ description: 'Total number of selected data streams.' }),
      data_streams: z
        .array(IndicesCommonDataStreamStatsSchema)
        .meta({ description: 'Contains statistics for the selected data streams.' }),
      total_store_size: CommonHumanReadableByteCountSchema.exactOptional(),
      total_store_size_bytes: CommonByteCountSchema.meta({
        description: 'Total size, in bytes, of all shards for the selected data streams.',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

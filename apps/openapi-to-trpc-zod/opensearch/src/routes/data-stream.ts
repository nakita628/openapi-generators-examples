import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const dataStreamRouter = t.router({
  getDataStream: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ data_streams: z.array(IndicesCommonDataStreamSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamStats: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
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
        data_stream_count: z
          .int32()
          .meta({ description: 'Total number of selected data streams.' }),
        data_streams: z
          .array(IndicesCommonDataStreamStatsSchema)
          .meta({ description: 'Contains statistics for the selected data streams.' }),
        total_store_size: CommonHumanReadableByteCountSchema.exactOptional(),
        total_store_size_bytes: CommonByteCountSchema.meta({
          description: 'Total size, in bytes, of all shards for the selected data streams.',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamName: t.procedure
    .input(
      z.object({
        name: CommonDataStreamNamesSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ data_streams: z.array(IndicesCommonDataStreamSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataStreamName: t.procedure
    .input(
      z.object({
        name: CommonDataStreamNameSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.object({}).meta({ description: 'The data stream definition' }),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataStreamName: t.procedure
    .input(
      z.object({
        name: CommonDataStreamNamesSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamNameStats: t.procedure
    .input(
      z.object({
        name: CommonIndicesSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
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
        data_stream_count: z
          .int32()
          .meta({ description: 'Total number of selected data streams.' }),
        data_streams: z
          .array(IndicesCommonDataStreamStatsSchema)
          .meta({ description: 'Contains statistics for the selected data streams.' }),
        total_store_size: CommonHumanReadableByteCountSchema.exactOptional(),
        total_store_size_bytes: CommonByteCountSchema.meta({
          description: 'Total size, in bytes, of all shards for the selected data streams.',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

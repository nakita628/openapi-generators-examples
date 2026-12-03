import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.object({ data_streams: v.array(IndicesCommonDataStreamSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamStats: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.object({
        _shards: CommonShardStatisticsSchema,
        backing_indices: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Total number of backing indexes for the selected data streams.'),
        ),
        data_stream_count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Total number of selected data streams.'),
        ),
        data_streams: v.pipe(
          v.array(IndicesCommonDataStreamStatsSchema),
          v.description('Contains statistics for the selected data streams.'),
        ),
        total_store_size: v.optional(CommonHumanReadableByteCountSchema),
        total_store_size_bytes: v.pipe(
          CommonByteCountSchema,
          v.description('Total size, in bytes, of all shards for the selected data streams.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamName: t.procedure
    .input(
      v.object({
        name: CommonDataStreamNamesSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.object({ data_streams: v.array(IndicesCommonDataStreamSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataStreamName: t.procedure
    .input(
      v.object({
        name: CommonDataStreamNameSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.pipe(v.object({}), v.description('The data stream definition')),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataStreamName: t.procedure
    .input(
      v.object({
        name: CommonDataStreamNamesSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamNameStats: t.procedure
    .input(
      v.object({
        name: CommonIndicesSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.object({
        _shards: CommonShardStatisticsSchema,
        backing_indices: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Total number of backing indexes for the selected data streams.'),
        ),
        data_stream_count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Total number of selected data streams.'),
        ),
        data_streams: v.pipe(
          v.array(IndicesCommonDataStreamStatsSchema),
          v.description('Contains statistics for the selected data streams.'),
        ),
        total_store_size: v.optional(CommonHumanReadableByteCountSchema),
        total_store_size_bytes: v.pipe(
          CommonByteCountSchema,
          v.description('Total size, in bytes, of all shards for the selected data streams.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

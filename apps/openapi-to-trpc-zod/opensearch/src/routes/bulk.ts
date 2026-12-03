import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const bulkRouter = t.router({
  putBulk: t.procedure
    .input(
      z.object({
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        index: CommonIndexNameSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        require_alias: z.boolean().default(false).exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .string()
          .meta({ description: "Default document type for items which don't provide one." })
          .exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreBulkBulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulk: t.procedure
    .input(
      z.object({
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        index: CommonIndexNameSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        require_alias: z.boolean().default(false).exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .string()
          .meta({ description: "Default document type for items which don't provide one." })
          .exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreBulkBulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBulkStream: t.procedure
    .input(
      z.object({
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        batch_interval: CommonDurationSchema.exactOptional(),
        batch_size: CommonBatchSizeSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        require_alias: z.boolean().default(false).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .string()
          .meta({ description: "Default document type for items which don't provide one." })
          .exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreBulkBulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulkStream: t.procedure
    .input(
      z.object({
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        batch_interval: CommonDurationSchema.exactOptional(),
        batch_size: CommonBatchSizeSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        require_alias: z.boolean().default(false).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .string()
          .meta({ description: "Default document type for items which don't provide one." })
          .exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreBulkBulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

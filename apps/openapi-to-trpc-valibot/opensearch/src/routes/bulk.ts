import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        _source: v.optional(CoreSearchSourceConfigParamSchema),
        _source_excludes: v.optional(CommonFieldsSchema),
        _source_includes: v.optional(CommonFieldsSchema),
        index: v.optional(CommonIndexNameSchema),
        pipeline: v.optional(v.string()),
        refresh: v.optional(CommonRefreshSchema),
        require_alias: v.optional(v.boolean(), false),
        routing: v.optional(CommonRoutingSchema),
        timeout: v.optional(CommonDurationSchema),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description("Default document type for items which don't provide one."),
          ),
        ),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreBulkBulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulk: t.procedure
    .input(
      v.object({
        _source: v.optional(CoreSearchSourceConfigParamSchema),
        _source_excludes: v.optional(CommonFieldsSchema),
        _source_includes: v.optional(CommonFieldsSchema),
        index: v.optional(CommonIndexNameSchema),
        pipeline: v.optional(v.string()),
        refresh: v.optional(CommonRefreshSchema),
        require_alias: v.optional(v.boolean(), false),
        routing: v.optional(CommonRoutingSchema),
        timeout: v.optional(CommonDurationSchema),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description("Default document type for items which don't provide one."),
          ),
        ),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreBulkBulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBulkStream: t.procedure
    .input(
      v.object({
        _source: v.optional(CoreSearchSourceConfigParamSchema),
        _source_excludes: v.optional(CommonFieldsSchema),
        _source_includes: v.optional(CommonFieldsSchema),
        batch_interval: v.optional(CommonDurationSchema),
        batch_size: v.optional(CommonBatchSizeSchema),
        pipeline: v.optional(v.string()),
        refresh: v.optional(CommonRefreshSchema),
        require_alias: v.optional(v.boolean(), false),
        routing: v.optional(CommonStringOrStringArraySchema),
        timeout: v.optional(CommonDurationSchema),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description("Default document type for items which don't provide one."),
          ),
        ),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreBulkBulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulkStream: t.procedure
    .input(
      v.object({
        _source: v.optional(CoreSearchSourceConfigParamSchema),
        _source_excludes: v.optional(CommonFieldsSchema),
        _source_includes: v.optional(CommonFieldsSchema),
        batch_interval: v.optional(CommonDurationSchema),
        batch_size: v.optional(CommonBatchSizeSchema),
        pipeline: v.optional(v.string()),
        refresh: v.optional(CommonRefreshSchema),
        require_alias: v.optional(v.boolean(), false),
        routing: v.optional(CommonStringOrStringArraySchema),
        timeout: v.optional(CommonDurationSchema),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description("Default document type for items which don't provide one."),
          ),
        ),
        wait_for_active_shards: v.optional(CommonWaitForActiveShardsSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreBulkBulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

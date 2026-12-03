import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GlobalBulkOperationContainerSchema,
  GlobalBulkResponseItemSchema,
  GlobalBulkUpdateActionSchema,
  GlobalSearchTypesSourceConfigParamSchema,
  TypesDurationSchema,
  TypesFieldsSchema,
  TypesRefreshSchema,
  TypesRoutingSchema,
  TypesWaitForActiveShardsSchema,
} from '../components'

const t = initTRPC.create()

export const bulkRouter = t.router({
  putBulk: t.procedure
    .input(
      v.object({
        include_source_on_error: v.optional(v.boolean(), true),
        list_executed_pipelines: v.optional(v.boolean(), false),
        pipeline: v.optional(v.string()),
        refresh: v.optional(TypesRefreshSchema, 'false'),
        routing: v.optional(TypesRoutingSchema),
        _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
        _source_excludes: v.optional(TypesFieldsSchema),
        _source_includes: v.optional(TypesFieldsSchema),
        timeout: v.optional(TypesDurationSchema, '1m'),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '1'),
        require_alias: v.optional(v.boolean(), false),
        require_data_stream: v.optional(v.boolean(), false),
        body: v.array(
          v.union([GlobalBulkOperationContainerSchema, GlobalBulkUpdateActionSchema, v.object({})]),
        ),
      }),
    )
    .output(
      v.object({
        errors: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, one or more of the operations in the bulk request did not complete successfully.',
          ),
        ),
        items: v.pipe(
          v.array(v.record(v.string(), GlobalBulkResponseItemSchema)),
          v.description(
            'The result of each operation in the bulk request, in the order they were submitted.',
          ),
        ),
        took: v.pipe(
          v.number(),
          v.description(
            'The length of time, in milliseconds, it took to process the bulk request.',
          ),
        ),
        ingest_took: v.optional(v.number()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulk: t.procedure
    .input(
      v.object({
        include_source_on_error: v.optional(v.boolean(), true),
        list_executed_pipelines: v.optional(v.boolean(), false),
        pipeline: v.optional(v.string()),
        refresh: v.optional(TypesRefreshSchema, 'false'),
        routing: v.optional(TypesRoutingSchema),
        _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
        _source_excludes: v.optional(TypesFieldsSchema),
        _source_includes: v.optional(TypesFieldsSchema),
        timeout: v.optional(TypesDurationSchema, '1m'),
        wait_for_active_shards: v.optional(TypesWaitForActiveShardsSchema, '1'),
        require_alias: v.optional(v.boolean(), false),
        require_data_stream: v.optional(v.boolean(), false),
        body: v.array(
          v.union([GlobalBulkOperationContainerSchema, GlobalBulkUpdateActionSchema, v.object({})]),
        ),
      }),
    )
    .output(
      v.object({
        errors: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, one or more of the operations in the bulk request did not complete successfully.',
          ),
        ),
        items: v.pipe(
          v.array(v.record(v.string(), GlobalBulkResponseItemSchema)),
          v.description(
            'The result of each operation in the bulk request, in the order they were submitted.',
          ),
        ),
        took: v.pipe(
          v.number(),
          v.description(
            'The length of time, in milliseconds, it took to process the bulk request.',
          ),
        ),
        ingest_took: v.optional(v.number()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

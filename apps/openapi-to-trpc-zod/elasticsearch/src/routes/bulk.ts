import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        include_source_on_error: z.boolean().default(true).exactOptional(),
        list_executed_pipelines: z.boolean().default(false).exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: TypesRefreshSchema.default('false').exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        _source: GlobalSearchTypesSourceConfigParamSchema.exactOptional(),
        _source_excludes: TypesFieldsSchema.exactOptional(),
        _source_includes: TypesFieldsSchema.exactOptional(),
        timeout: TypesDurationSchema.default('1m').exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('1').exactOptional(),
        require_alias: z.boolean().default(false).exactOptional(),
        require_data_stream: z.boolean().default(false).exactOptional(),
        body: z.array(
          z.xor([GlobalBulkOperationContainerSchema, GlobalBulkUpdateActionSchema, z.object({})]),
        ),
      }),
    )
    .output(
      z.object({
        errors: z
          .boolean()
          .meta({
            description:
              'If `true`, one or more of the operations in the bulk request did not complete successfully.',
          }),
        items: z
          .array(z.record(z.string(), GlobalBulkResponseItemSchema))
          .meta({
            description:
              'The result of each operation in the bulk request, in the order they were submitted.',
          }),
        took: z
          .number()
          .meta({
            description:
              'The length of time, in milliseconds, it took to process the bulk request.',
          }),
        ingest_took: z.number().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulk: t.procedure
    .input(
      z.object({
        include_source_on_error: z.boolean().default(true).exactOptional(),
        list_executed_pipelines: z.boolean().default(false).exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: TypesRefreshSchema.default('false').exactOptional(),
        routing: TypesRoutingSchema.exactOptional(),
        _source: GlobalSearchTypesSourceConfigParamSchema.exactOptional(),
        _source_excludes: TypesFieldsSchema.exactOptional(),
        _source_includes: TypesFieldsSchema.exactOptional(),
        timeout: TypesDurationSchema.default('1m').exactOptional(),
        wait_for_active_shards: TypesWaitForActiveShardsSchema.default('1').exactOptional(),
        require_alias: z.boolean().default(false).exactOptional(),
        require_data_stream: z.boolean().default(false).exactOptional(),
        body: z.array(
          z.xor([GlobalBulkOperationContainerSchema, GlobalBulkUpdateActionSchema, z.object({})]),
        ),
      }),
    )
    .output(
      z.object({
        errors: z
          .boolean()
          .meta({
            description:
              'If `true`, one or more of the operations in the bulk request did not complete successfully.',
          }),
        items: z
          .array(z.record(z.string(), GlobalBulkResponseItemSchema))
          .meta({
            description:
              'The result of each operation in the bulk request, in the order they were submitted.',
          }),
        took: z
          .number()
          .meta({
            description:
              'The length of time, in milliseconds, it took to process the bulk request.',
          }),
        ingest_took: z.number().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

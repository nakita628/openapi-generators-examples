import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CommonDurationSchema,
  CommonExpandWildcardsSchema,
  CommonFieldsSchema,
  CommonIndicesSchema,
  CommonStringOrStringArraySchema,
  IndicesGetFieldMappingTypeFieldMappingsSchema,
  IndicesGetMappingIndexMappingRecordSchema,
} from '../components'

const t = initTRPC.create()

export const mappingRouter = t.router({
  getMapping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          index: Schema.optionalKey(CommonIndicesSchema),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, IndicesGetMappingIndexMappingRecordSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMappingFieldFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: CommonFieldsSchema,
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          include_defaults: Schema.optionalKey(Schema.Boolean),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, IndicesGetFieldMappingTypeFieldMappingsSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

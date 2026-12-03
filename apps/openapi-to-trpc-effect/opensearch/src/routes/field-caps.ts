import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CommonExpandWildcardsSchema,
  CommonFieldsSchema,
  CommonIndicesSchema,
  CommonQueryDslQueryContainerSchema,
  CommonStringOrStringArraySchema,
  CoreFieldCapsFieldCapabilitySchema,
} from '../components'

const t = initTRPC.create()

export const fieldCapsRouter = t.router({
  getFieldCaps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          fields: Schema.optionalKey(CommonFieldsSchema),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          include_unmapped: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          index_filter: Schema.optionalKey(CommonQueryDslQueryContainerSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indices: CommonIndicesSchema,
          fields: Schema.Record(
            Schema.String,
            Schema.Record(Schema.String, CoreFieldCapsFieldCapabilitySchema),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFieldCaps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          fields: Schema.optionalKey(CommonFieldsSchema),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          include_unmapped: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          index_filter: Schema.optionalKey(CommonQueryDslQueryContainerSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indices: CommonIndicesSchema,
          fields: Schema.Record(
            Schema.String,
            Schema.Record(Schema.String, CoreFieldCapsFieldCapabilitySchema),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

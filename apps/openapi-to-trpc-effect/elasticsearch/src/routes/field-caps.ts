import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  GlobalFieldCapsFieldCapabilitySchema,
  TypesExpandWildcardsSchema,
  TypesFieldsSchema,
  TypesIndicesSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesQueryDslQueryContainerSchema,
} from '../components'

const t = initTRPC.create()

export const fieldCapsRouter = t.router({
  getFieldCaps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          fields: Schema.optionalKey(TypesFieldsSchema),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_unmapped: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          filters: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          types: Schema.optionalKey(Schema.Array(Schema.String)),
          include_empty_fields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          index_filter: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description:
                'Filter indices if the provided query rewrites to `match_none` on every shard.\n\nIMPORTANT: The filtering is done on a best-effort basis, it uses index statistics and mappings to rewrite queries to `match_none` instead of fully running the request.\nFor instance a range query over a date field can rewrite to `match_none` if all documents within a shard (including deleted documents) are outside of the provided range.\nHowever, not all queries can rewrite to `match_none` so this API may return an index even if the provided filter matches no document.',
            }),
          ),
          runtime_mappings: Schema.optionalKey(
            TypesMappingRuntimeFieldsSchema.annotate({
              description:
                'Define ad-hoc runtime fields in the request similar to the way it is done in search requests.\nThese fields exist only as part of the query and take precedence over fields defined with the same name in the index mappings.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indices: TypesIndicesSchema.annotate({
            description:
              'The list of indices where this field has the same type family, or null if all indices have the same type family for the field.',
          }),
          fields: Schema.Record(
            Schema.String,
            Schema.Record(Schema.String, GlobalFieldCapsFieldCapabilitySchema),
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
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          fields: Schema.optionalKey(TypesFieldsSchema),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_unmapped: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          filters: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          types: Schema.optionalKey(Schema.Array(Schema.String)),
          include_empty_fields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          index_filter: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description:
                'Filter indices if the provided query rewrites to `match_none` on every shard.\n\nIMPORTANT: The filtering is done on a best-effort basis, it uses index statistics and mappings to rewrite queries to `match_none` instead of fully running the request.\nFor instance a range query over a date field can rewrite to `match_none` if all documents within a shard (including deleted documents) are outside of the provided range.\nHowever, not all queries can rewrite to `match_none` so this API may return an index even if the provided filter matches no document.',
            }),
          ),
          runtime_mappings: Schema.optionalKey(
            TypesMappingRuntimeFieldsSchema.annotate({
              description:
                'Define ad-hoc runtime fields in the request similar to the way it is done in search requests.\nThese fields exist only as part of the query and take precedence over fields defined with the same name in the index mappings.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indices: TypesIndicesSchema.annotate({
            description:
              'The list of indices where this field has the same type family, or null if all indices have the same type family for the field.',
          }),
          fields: Schema.Record(
            Schema.String,
            Schema.Record(Schema.String, GlobalFieldCapsFieldCapabilitySchema),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

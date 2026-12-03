import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CommonSearchTypeSchema,
  CommonStringOrStringArraySchema,
  CoreMsearchMultiSearchResultSchema,
} from '../components'

const t = initTRPC.create()

export const msearchRouter = t.router({
  getMsearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_partial_results: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          max_concurrent_searches: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max_concurrent_shard_requests: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          pre_filter_shard_size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          search_type: Schema.optionalKey(CommonSearchTypeSchema),
          typed_keys: Schema.optionalKey(Schema.Boolean),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CoreMsearchMultiSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMsearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_partial_results: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          max_concurrent_searches: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max_concurrent_shard_requests: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          pre_filter_shard_size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          search_type: Schema.optionalKey(CommonSearchTypeSchema),
          typed_keys: Schema.optionalKey(Schema.Boolean),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CoreMsearchMultiSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMsearchTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          max_concurrent_searches: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          search_type: Schema.optionalKey(CommonSearchTypeSchema),
          typed_keys: Schema.optionalKey(Schema.Boolean),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CoreMsearchMultiSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMsearchTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          max_concurrent_searches: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          search_type: Schema.optionalKey(CommonSearchTypeSchema),
          typed_keys: Schema.optionalKey(Schema.Boolean),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CoreMsearchMultiSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

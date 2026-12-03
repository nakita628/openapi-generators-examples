import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  CommonExpandWildcardsSchema,
  CommonShardsOperationResponseBaseSchema,
  CommonStringOrStringArraySchema,
  IndicesCommonIndexGetUpgradeStatusSchema,
  IndicesCommonUpgradeVersionStatusSchema,
} from '../components'

const t = initTRPC.create()

export const upgradeRouter = t.router({
  getUpgrade: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
            }),
          ),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_unavailable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
            }),
          ),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IndicesCommonIndexGetUpgradeStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUpgrade: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
            }),
          ),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_unavailable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
            }),
          ),
          only_ancient_segments: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, only ancient (an older Lucene major release) segments will be upgraded.',
            }),
          ),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Should this request wait until the operation has completed before returning.',
          }),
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
        (() => {
          const M0 = CommonShardsOperationResponseBaseSchema
          const M1 = Schema.Struct({
            upgraded_indices: Schema.optionalKey(
              Schema.Record(Schema.String, IndicesCommonUpgradeVersionStatusSchema),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

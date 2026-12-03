import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CommonExpandWildcardsSchema,
  CommonShardStatisticsSchema,
  CommonStringOrStringArraySchema,
  IndicesSegmentsIndexSegmentSchema,
} from '../components'

const t = initTRPC.create()

export const segmentsRouter = t.router({
  getSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          verbose: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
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
        Schema.Struct({
          indices: Schema.Record(Schema.String, IndicesSegmentsIndexSegmentSchema),
          _shards: CommonShardStatisticsSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

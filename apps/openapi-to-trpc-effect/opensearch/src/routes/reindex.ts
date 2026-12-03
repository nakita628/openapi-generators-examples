import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CommonBulkByScrollResponseBaseSchema,
  CommonConflictsSchema,
  CommonDurationSchema,
  CommonIdSchema,
  CommonRefreshSchema,
  CommonScriptSchema,
  CommonSlicesSchema,
  CommonStringOrStringArraySchema,
  CommonTaskIdSchema,
  CommonWaitForActiveShardsSchema,
  CoreReindexDestinationSchema,
  CoreReindexRethrottleReindexNodeSchema,
} from '../components'

const t = initTRPC.create()

export const reindexRouter = t.router({
  postReindex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_docs: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Maximum number of documents to process. By default, all documents.',
            }),
          ),
          refresh: Schema.optionalKey(CommonRefreshSchema),
          requests_per_second: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          require_alias: Schema.optionalKey(Schema.Boolean),
          scroll: Schema.optionalKey(CommonDurationSchema),
          slices: Schema.optionalKey(CommonSlicesSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          wait_for_active_shards: Schema.optionalKey(CommonWaitForActiveShardsSchema),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          conflicts: Schema.optionalKey(CommonConflictsSchema),
          dest: CoreReindexDestinationSchema,
          script: Schema.optionalKey(CommonScriptSchema),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          CommonBulkByScrollResponseBaseSchema,
          Schema.Struct({ task: Schema.optionalKey(CommonTaskIdSchema) }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReindexTaskIdRethrottle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_id: CommonIdSchema,
          requests_per_second: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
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
          nodes: Schema.Record(Schema.String, CoreReindexRethrottleReindexNodeSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

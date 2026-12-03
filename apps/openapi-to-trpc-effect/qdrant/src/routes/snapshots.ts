import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { SnapshotDescriptionSchema, UsageSchema } from '../components'

const t = initTRPC.create()

export const snapshotsRouter = t.router({
  getSnapshots: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(Schema.Array(SnapshotDescriptionSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshots: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ wait: Schema.optionalKey(Schema.Boolean) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(SnapshotDescriptionSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshotsSnapshotName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ snapshot_name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnapshotsSnapshotName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ snapshot_name: Schema.String, wait: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

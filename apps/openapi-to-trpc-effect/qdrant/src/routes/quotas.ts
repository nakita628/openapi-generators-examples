import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { QuotaStatusSchema, UsageSchema } from '../components'

const t = initTRPC.create()

export const quotasRouter = t.router({
  getQuotas: t.procedure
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
          result: Schema.optionalKey(QuotaStatusSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuotas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wait: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Whether the limits below are enforced.',
          }),
          max_resident_memory_percent: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
            ).annotate({
              description:
                'Reject memory-consuming updates once process resident memory reaches this percentage of total system memory (or of the cgroup limit, if one applies).',
            }),
          ),
          max_disk_usage_percent: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
            ).annotate({
              description:
                'Reject disk-consuming updates once the filesystem hosting the storage directory is filled to this percentage of its capacity.',
            }),
          ),
          release_margin_percent: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(100),
              ),
            ).annotate({
              description:
                'How many percentage points below its limit a resource has to fall before this node starts accepting work again.\n\nWithout a margin, a resource resting on its limit crosses it in both directions on the noise between two readings, putting the node in and out of service each time — and restarting a shard recovery with it. Raise it where usage is volatile; `0` disables the margin and releases as soon as usage is back under the limit.\n\nUnset leaves the built-in default in force, so a config written today does not pin a number that a later release may want to revise.',
            }),
          ),
        }),
      ),
    )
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
          result: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

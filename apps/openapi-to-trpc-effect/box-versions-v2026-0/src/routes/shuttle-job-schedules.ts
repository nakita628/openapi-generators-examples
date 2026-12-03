import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  ShuttleJobScheduleCreateRequestSchema,
  ShuttleJobScheduleSchema,
  ShuttleJobScheduleTriggerSchema,
  ShuttleJobSchedulesSchema,
} from '../components'

const t = initTRPC.create()

export const shuttleJobSchedulesRouter = t.router({
  getShuttleJobSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: Schema.String,
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShuttleJobSchedulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleJobSchedules: t.procedure
    .input(Schema.toStandardSchemaV1(ShuttleJobScheduleCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ShuttleJobScheduleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShuttleJobSchedulesShuttleJobScheduleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ shuttle_job_schedule_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ShuttleJobScheduleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShuttleJobSchedulesShuttleJobScheduleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shuttle_job_schedule_id: Schema.String,
          state: Schema.optionalKey(
            Schema.Literals(['enabled', 'paused']).annotate({
              description: 'Whether the schedule is active.',
              jsonSchemaExamples: ['paused'],
            }),
          ),
          run_mode: Schema.optionalKey(
            Schema.Literals(['transfer', 'simulation', 'analysis']).annotate({
              description:
                'The kind of run the schedule starts. `scan` is not a valid schedule\nrun mode.',
              jsonSchemaExamples: ['simulation'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'An optional human-readable description of the schedule.',
              jsonSchemaExamples: ['Nightly finance share replay.'],
            }),
          ),
          trigger: Schema.optionalKey(ShuttleJobScheduleTriggerSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShuttleJobScheduleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShuttleJobSchedulesShuttleJobScheduleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ shuttle_job_schedule_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

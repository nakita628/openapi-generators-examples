import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  RunIdSchema,
  RunListResponseSchema,
  RunLogSchema,
  RunStatusSchema,
  TaskListResponseSchema,
  TaskLogSchema,
} from '../components'

const t = initTRPC.create()

export const runsRouter = t.router({
  getRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.optionalKey(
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
              ),
          ),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RunListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRuns: t.procedure.output(Schema.toStandardSchemaV1(RunIdSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRunsRunId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RunLogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRunsRunIdStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RunStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRunsRunIdTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          run_id: Schema.String,
          page_size: Schema.optionalKey(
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
              ),
          ),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRunsRunIdTasksTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String, task_id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(TaskLogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRunsRunIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RunIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

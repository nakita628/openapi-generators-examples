import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  TesCancelTaskResponseSchema,
  TesCreateTaskResponseSchema,
  TesListTasksResponseSchema,
  TesStateSchema,
  TesTaskSchema,
} from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  getTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name_prefix: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(TesStateSchema),
          tag_key: Schema.optionalKey(Schema.Array(Schema.String)),
          tag_value: Schema.optionalKey(Schema.Array(Schema.String)),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          page_token: Schema.optionalKey(Schema.String),
          view: Schema.Literals(['MINIMAL', 'BASIC', 'FULL']).pipe(
            Schema.withDecodingDefault(Effect.succeed('MINIMAL')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TesListTasksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasks: t.procedure
    .input(Schema.toStandardSchemaV1(TesTaskSchema))
    .output(Schema.toStandardSchemaV1(TesCreateTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          view: Schema.Literals(['MINIMAL', 'BASIC', 'FULL']).pipe(
            Schema.withDecodingDefault(Effect.succeed('MINIMAL')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TesTaskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TesCancelTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

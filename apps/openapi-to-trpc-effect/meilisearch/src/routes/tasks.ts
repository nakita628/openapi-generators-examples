import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AllTasksSchema,
  KindSchema,
  StatusSchema,
  SummarizedTaskViewSchema,
  TaskViewSchema,
} from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  getTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          from: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          reverse: Schema.optionalKey(Schema.Boolean),
          batchUids: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          uids: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
          canceledBy: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
          types: Schema.optionalKey(Schema.Array(Schema.String)),
          statuses: Schema.optionalKey(Schema.Array(StatusSchema)),
          indexUids: Schema.optionalKey(Schema.Array(Schema.String)),
          afterEnqueuedAt: Schema.optionalKey(Schema.String),
          beforeEnqueuedAt: Schema.optionalKey(Schema.String),
          afterStartedAt: Schema.optionalKey(Schema.String),
          beforeStartedAt: Schema.optionalKey(Schema.String),
          afterFinishedAt: Schema.optionalKey(Schema.String),
          beforeFinishedAt: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AllTasksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uids: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
          batchUids: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
          canceledBy: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
          types: Schema.optionalKey(Schema.Array(KindSchema)),
          statuses: Schema.optionalKey(Schema.Array(StatusSchema)),
          indexUids: Schema.optionalKey(Schema.Array(Schema.String)),
          afterEnqueuedAt: Schema.optionalKey(Schema.String),
          beforeEnqueuedAt: Schema.optionalKey(Schema.String),
          afterStartedAt: Schema.optionalKey(Schema.String),
          beforeStartedAt: Schema.optionalKey(Schema.String),
          afterFinishedAt: Schema.optionalKey(Schema.String),
          beforeFinishedAt: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uids: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
          batchUids: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
          canceledBy: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
          types: Schema.optionalKey(Schema.Array(KindSchema)),
          statuses: Schema.optionalKey(Schema.Array(StatusSchema)),
          indexUids: Schema.optionalKey(Schema.Array(Schema.String)),
          afterEnqueuedAt: Schema.optionalKey(Schema.String),
          beforeEnqueuedAt: Schema.optionalKey(Schema.String),
          afterStartedAt: Schema.optionalKey(Schema.String),
          beforeStartedAt: Schema.optionalKey(Schema.String),
          afterFinishedAt: Schema.optionalKey(Schema.String),
          beforeFinishedAt: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskUid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taskUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(TaskViewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

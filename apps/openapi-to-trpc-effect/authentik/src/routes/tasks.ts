import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GlobalTaskStatusSchema,
  PaginatedScheduleListSchema,
  PaginatedTaskListSchema,
  ScheduleSchema,
  TaskAggregatedStatusEnumSchema,
  TaskSchema,
  TaskStatusEnumSchema,
  WorkerSchema,
} from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  getTasksSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actor_name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          paused: Schema.optionalKey(Schema.Boolean),
          rel_obj_content_type__app_label: Schema.optionalKey(Schema.String),
          rel_obj_content_type__model: Schema.optionalKey(Schema.String),
          rel_obj_id: Schema.optionalKey(Schema.String),
          rel_obj_id__isnull: Schema.optionalKey(Schema.Boolean),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedScheduleListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksSchedulesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(ScheduleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksSchedulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          rel_obj_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ),
          ),
          crontab: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'When to schedule tasks' }),
          paused: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Pause this schedule' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScheduleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTasksSchedulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          rel_obj_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ),
          ),
          crontab: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'When to schedule tasks' }),
          ),
          paused: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Pause this schedule' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScheduleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksSchedulesIdSend: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actor_name: Schema.optionalKey(Schema.String),
          aggregated_status: Schema.optionalKey(Schema.Array(TaskAggregatedStatusEnumSchema)),
          message_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          message_id__in: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          queue_name: Schema.optionalKey(Schema.String),
          rel_obj_content_type__app_label: Schema.optionalKey(Schema.String),
          rel_obj_content_type__model: Schema.optionalKey(Schema.String),
          rel_obj_id: Schema.optionalKey(Schema.String),
          rel_obj_id__isnull: Schema.optionalKey(Schema.Boolean),
          search: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(
            TaskStatusEnumSchema.annotate({ description: 'Task status\n\n' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedTaskListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTasksMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ message_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTasksMessageIdRetry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ message_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTasksStatus: t.procedure
    .output(Schema.toStandardSchemaV1(GlobalTaskStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksWorkers: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(WorkerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

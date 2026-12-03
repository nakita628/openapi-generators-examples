import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NewTaskRequestSchema } from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  getTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'assignee.email': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{assigneeEmail}}'] }),
          ),
          'target.id': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{targetId}}'] }),
          ),
          context: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{context}}'] }),
          ),
          page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{page}}'] })),
          perPage: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{desired number per page}}'] }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['open'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasks: t.procedure
    .input(Schema.toStandardSchemaV1(NewTaskRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ taskId: Schema.String.annotate({ jsonSchemaExamples: ['123456abc'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taskId: Schema.String.annotate({ jsonSchemaExamples: ['123456abc'] }),
          status: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taskId: Schema.String.annotate({ jsonSchemaExamples: ['123456abc'] }),
          text: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

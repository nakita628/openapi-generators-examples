import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TaskRunWithCursorSchema } from '../components'

const t = initTRPC.create()

export const taskRunsRouter = t.router({
  getTaskRuns: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
        rootTaskRunId: z.array(z.string()).exactOptional(),
        ownerId: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(TaskRunWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaskRuns: t.procedure
    .input(
      z.object({
        task: z
          .string()
          .regex(/\S/)
          .meta({
            description:
              'A task slug in the format workflow-slug/task-name. An optional version can be appended (workflow-slug/task-name:version). If no version is provided, the latest version is used. Cannot be blank.',
            examples: ['my-workflow-slug/my-task, my-workflow-slug/my-task:SHA123'],
          }),
        input: z
          .xor([
            z
              .array(z.any())
              .meta({ description: 'Positional arguments passed to the task function' }),
            z
              .record(z.string(), z.any())
              .meta({
                description: 'Named parameters passed to the task function as keyword arguments',
              }),
          ])
          .meta({
            description:
              'Input data for a task. Can be either an array (for positional arguments) or an object (for named parameters).',
          }),
        idempotencyKey: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              "A client-generated key that makes starting a task run safe to retry. Repeating a request with the same key within 24 hours returns the task run that the first request started instead of starting another one; the repeated request's input is ignored. Keys are scoped to a workflow. Omit the key to always start a new run.",
            examples: ['6b2f1f7a-6a0e-4f6f-9d1a-2b1d0d5f6c11'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.string(),
        taskId: z.string(),
        status: z.lazy(
          () =>
            Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
        ),
        startedAt: z.iso.datetime({ offset: true }).exactOptional(),
        completedAt: z.iso.datetime({ offset: true }).exactOptional(),
        parentTaskRunId: z.string(),
        parentTaskAttempt: z
          .int()
          .meta({
            description:
              'The 0-indexed attempt of the parent task run that spawned this task run. Omitted for root task runs and for task runs created before this field was introduced.',
          })
          .exactOptional(),
        rootTaskRunId: z.string(),
        retries: z.int(),
        attempts: z.array(
          z.object({
            taskRunId: z
              .string()
              .meta({ description: 'The ID of the task run this attempt belongs to.' })
              .exactOptional(),
            attempt: z.int().meta({ description: 'The 0-indexed attempt number.' }),
            status: z.lazy(
              () =>
                Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
            ),
            enqueuedAt: z.iso.datetime({ offset: true }).exactOptional(),
            startedAt: z.iso.datetime({ offset: true }),
            completedAt: z.iso.datetime({ offset: true }).exactOptional(),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaskRunsEvents: t.procedure
    .input(
      z.object({ taskRunIds: z.array(z.string()).meta({ examples: [['trn-1234', 'trn-5678']] }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaskRunsTaskRunId: t.procedure
    .input(z.object({ taskRunId: z.string() }))
    .output(
      z.object({
        id: z.string(),
        taskId: z.string(),
        status: z.enum([
          'pending',
          'running',
          'completed',
          'succeeded',
          'failed',
          'canceled',
          'paused',
          'suspended',
          'sleeping',
        ]),
        results: z.array(z.any()),
        error: z
          .string()
          .meta({ description: 'Error message if the task run failed.' })
          .exactOptional(),
        startedAt: z.iso.datetime({ offset: true }).exactOptional(),
        completedAt: z.iso.datetime({ offset: true }).exactOptional(),
        input: z.lazy(
          () => Paths1taskRunsPostRequestBodyContentApplication1jsonSchemaPropertiesInput,
        ),
        parentTaskRunId: z.string(),
        parentTaskAttempt: z
          .int()
          .meta({
            description:
              'The 0-indexed attempt of the parent task run that spawned this task run. Omitted for root task runs and for task runs created before this field was introduced.',
          })
          .exactOptional(),
        rootTaskRunId: z.string(),
        retries: z.int(),
        attempts: z.array(
          z.object({
            taskRunId: z
              .string()
              .meta({ description: 'The ID of the task run this attempt belongs to.' })
              .exactOptional(),
            attempt: z.int().meta({ description: 'The 0-indexed attempt number.' }),
            status: z.lazy(
              () =>
                Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
            ),
            enqueuedAt: z.iso.datetime({ offset: true }).exactOptional(),
            startedAt: z.iso.datetime({ offset: true }),
            completedAt: z.iso.datetime({ offset: true }).exactOptional(),
            error: z
              .string()
              .meta({ description: 'Error message if the task attempt failed.' })
              .exactOptional(),
            results: z
              .lazy(
                () =>
                  Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesResults,
              )
              .exactOptional(),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTaskRunsTaskRunId: t.procedure.input(z.object({ taskRunId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

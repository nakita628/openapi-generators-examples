import { os } from '@orpc/server'
import * as z from 'zod'
import { TaskRunWithCursorSchema } from '../components'

export const getTaskRuns = os
  .route({
    method: 'GET',
    path: '/task-runs',
    tags: ['Workflow Tasks'],
    summary: 'List task runs',
    description:
      'List task runs that match the provided filters. If no filters are provided, all task runs accessible by the authenticated user are returned.',
    successDescription: 'List of task runs',
  })
  .input(
    z.object({
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
      rootTaskRunId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      ownerId: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(TaskRunWithCursorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTaskRuns = os
  .route({
    method: 'POST',
    path: '/task-runs',
    tags: ['Workflow Tasks'],
    summary: 'Run task',
    description:
      'Kicks off a run of the workflow task with the provided ID, passing the provided input data.',
    successStatus: 202,
    successDescription: 'Task run created',
  })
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
        () => Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTaskRunsEvents = os
  .route({
    method: 'GET',
    path: '/task-runs/events',
    tags: ['Workflow Tasks'],
    summary: 'Stream realtime events (SSE)',
    description:
      'Establishes a unidirectional event stream. The server sends events as lines\nformatted per the SSE spec. Clients should set `Accept: text/event-stream`\nand keep the connection open.\n\nThe server sends a `task.completed` event whenever a requested task run reaches\nany terminal state (`completed`, `failed`, or `canceled`).\nThe `status` field of the payload indicates which state was reached.\n\nThe server automatically closes the stream in the following cases:\n\n- All requested task runs have reached a terminal state.\n- The stream has not sent any events for 30 minutes.\n\nFor tasks with a timeout higher than 30 minutes, waiting clients should fall back\nto polling with the [Retrieve task run](https://api-docs.render.com/reference/gettaskrun)\nendpoint.\n',
    successDescription: 'Event stream established',
  })
  .input(
    z.object({
      taskRunIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['trn-1234', 'trn-5678']] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTaskRunsTaskRunId = os
  .route({
    method: 'GET',
    path: '/task-runs/{taskRunId}',
    tags: ['Workflow Tasks'],
    summary: 'Retrieve task run',
    description: 'Retrieve the workflow task run with the provided ID.',
    successDescription: 'Task run details',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTaskRunsTaskRunId = os
  .route({
    method: 'DELETE',
    path: '/task-runs/{taskRunId}',
    tags: ['Workflow Tasks'],
    summary: 'Cancel task run',
    description: 'Cancel a running task run with the provided ID.',
    successStatus: 204,
    successDescription: 'Task run canceled',
  })
  .input(z.object({ taskRunId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

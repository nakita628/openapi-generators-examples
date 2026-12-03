import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
      rootTaskRunId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      ownerId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.array(TaskRunWithCursorSchema))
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
    v.object({
      task: v.pipe(
        v.pipe(v.string(), v.regex(/\S/)),
        v.description(
          'A task slug in the format workflow-slug/task-name. An optional version can be appended (workflow-slug/task-name:version). If no version is provided, the latest version is used. Cannot be blank.',
        ),
        v.metadata({ examples: ['my-workflow-slug/my-task, my-workflow-slug/my-task:SHA123'] }),
      ),
      input: v.pipe(
        v.union([
          v.pipe(
            v.array(v.any()),
            v.description('Positional arguments passed to the task function'),
          ),
          v.pipe(
            v.record(v.string(), v.any()),
            v.description('Named parameters passed to the task function as keyword arguments'),
          ),
        ]),
        v.description(
          'Input data for a task. Can be either an array (for positional arguments) or an object (for named parameters).',
        ),
      ),
      idempotencyKey: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            "A client-generated key that makes starting a task run safe to retry. Repeating a request with the same key within 24 hours returns the task run that the first request started instead of starting another one; the repeated request's input is ignored. Keys are scoped to a workflow. Omit the key to always start a new run.",
          ),
          v.metadata({ examples: ['6b2f1f7a-6a0e-4f6f-9d1a-2b1d0d5f6c11'] }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      id: v.string(),
      taskId: v.string(),
      status: v.lazy(
        () => Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
      ),
      startedAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      completedAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      parentTaskRunId: v.string(),
      parentTaskAttempt: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The 0-indexed attempt of the parent task run that spawned this task run. Omitted for root task runs and for task runs created before this field was introduced.',
          ),
        ),
      ),
      rootTaskRunId: v.string(),
      retries: v.pipe(v.number(), v.integer()),
      attempts: v.array(
        v.object({
          taskRunId: v.optional(
            v.pipe(v.string(), v.description('The ID of the task run this attempt belongs to.')),
          ),
          attempt: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The 0-indexed attempt number.'),
          ),
          status: v.lazy(
            () =>
              Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
          ),
          enqueuedAt: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          startedAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          completedAt: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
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
    v.object({
      taskRunIds: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['trn-1234', 'trn-5678']] }),
      ),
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
  .input(v.object({ taskRunId: v.string() }))
  .output(
    v.object({
      id: v.string(),
      taskId: v.string(),
      status: v.picklist([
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
      results: v.array(v.any()),
      error: v.optional(v.pipe(v.string(), v.description('Error message if the task run failed.'))),
      startedAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      completedAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      input: v.lazy(
        () => Paths1taskRunsPostRequestBodyContentApplication1jsonSchemaPropertiesInput,
      ),
      parentTaskRunId: v.string(),
      parentTaskAttempt: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The 0-indexed attempt of the parent task run that spawned this task run. Omitted for root task runs and for task runs created before this field was introduced.',
          ),
        ),
      ),
      rootTaskRunId: v.string(),
      retries: v.pipe(v.number(), v.integer()),
      attempts: v.array(
        v.object({
          taskRunId: v.optional(
            v.pipe(v.string(), v.description('The ID of the task run this attempt belongs to.')),
          ),
          attempt: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The 0-indexed attempt number.'),
          ),
          status: v.lazy(
            () =>
              Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
          ),
          enqueuedAt: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          startedAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          completedAt: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          error: v.optional(
            v.pipe(v.string(), v.description('Error message if the task attempt failed.')),
          ),
          results: v.optional(
            v.lazy(
              () =>
                Paths1taskRuns1TaskRunIdGetResponses200ContentApplication1jsonSchemaPropertiesResults,
            ),
          ),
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
  .input(v.object({ taskRunId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

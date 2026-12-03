import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  TesCancelTaskResponseSchema,
  TesCreateTaskResponseSchema,
  TesListTasksResponseSchema,
  TesStateSchema,
  TesTaskSchema,
} from '../components'

export const getTasks = os
  .route({
    method: 'GET',
    path: '/tasks',
    tags: ['TaskService'],
    summary: 'ListTasks',
    description:
      'List tasks tracked by the TES server. This includes queued, active and completed tasks.\nHow long completed tasks are stored by the system may be dependent on the underlying\nimplementation.',
  })
  .input(
    v.object({
      name_prefix: v.optional(v.string()),
      state: v.optional(TesStateSchema),
      tag_key: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      tag_value: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      page_token: v.optional(v.string()),
      view: v.optional(v.optional(v.picklist(['MINIMAL', 'BASIC', 'FULL']), 'MINIMAL')),
    }),
  )
  .output(TesListTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasks = os
  .route({
    method: 'POST',
    path: '/tasks',
    tags: ['TaskService'],
    summary: 'CreateTask',
    description:
      'Create a new task. The user provides a Task document, which the server\nuses as a basis and adds additional fields.',
  })
  .input(TesTaskSchema)
  .output(TesCreateTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksId = os
  .route({
    method: 'GET',
    path: '/tasks/{id}',
    tags: ['TaskService'],
    summary: 'GetTask',
    description: 'Get a single task, based on providing the exact task ID string.',
  })
  .input(
    v.object({
      id: v.string(),
      view: v.optional(v.optional(v.picklist(['MINIMAL', 'BASIC', 'FULL']), 'MINIMAL')),
    }),
  )
  .output(TesTaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksIdCancel = os
  .route({
    method: 'POST',
    path: '/tasks/{id}:cancel',
    tags: ['TaskService'],
    summary: 'CancelTask',
    description: 'Cancel a task based on providing an exact task ID.',
  })
  .input(v.object({ id: v.string() }))
  .output(TesCancelTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

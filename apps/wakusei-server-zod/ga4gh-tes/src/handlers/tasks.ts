import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      name_prefix: z.string().exactOptional(),
      state: TesStateSchema.exactOptional(),
      tag_key: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      tag_value: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      page_token: z.string().exactOptional(),
      view: z.enum(['MINIMAL', 'BASIC', 'FULL']).default('MINIMAL').exactOptional(),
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
    z.object({
      id: z.string(),
      view: z.enum(['MINIMAL', 'BASIC', 'FULL']).default('MINIMAL').exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .output(TesCancelTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
import { IDSchema, TaskSchema, TasksCollectionSchema } from '../components'

export const getTasks = os
  .route({
    method: 'GET',
    path: '/tasks',
    tags: ['Task'],
    summary: 'List Tasks',
    description: 'Returns an array of Task objects',
    successDescription: 'Tasks collection',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      filter: z
        .preprocess((val) => {
          if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
          const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : val
        }, z.object({}))
        .exactOptional(),
      sort_by: z
        .preprocess((val) => {
          if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
          const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : val
        }, z.object({}))
        .exactOptional(),
    }),
  )
  .output(TasksCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksId = os
  .route({
    method: 'GET',
    path: '/tasks/{id}',
    tags: ['Task'],
    summary: 'Show an existing Task',
    description: 'Returns a Task object',
    successDescription: 'Task info',
  })
  .input(
    z.object({
      id: z.string().regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
    }),
  )
  .output(TaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTasksId = os
  .route({
    method: 'PATCH',
    path: '/tasks/{id}',
    tags: ['Task'],
    summary: 'Update an existing Task',
    description: 'Updates a Task object',
    successStatus: 204,
    successDescription: 'Updated, no content',
  })
  .input(
    z.object({
      id: z.string().regex(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/),
      archived_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      completed_at: z.iso.datetime({ offset: true }).exactOptional(),
      input: z
        .object({})
        .meta({ examples: ['Task payload input content'], readOnly: true })
        .exactOptional(),
      output: z
        .object({})
        .meta({ examples: ['Result of Task Execution'] })
        .exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Order Service Plan'] })
        .exactOptional(),
      source_id: IDSchema.exactOptional(),
      state: z
        .enum(['pending', 'queued', 'running', 'timedout', 'completed'])
        .meta({ examples: ['running'] })
        .exactOptional(),
      status: z
        .enum(['ok', 'warn', 'unchanged', 'error'])
        .meta({ examples: ['error'] })
        .exactOptional(),
      type: z
        .string()
        .meta({ examples: ['CloudConnectorTask'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['received message starting inventory collection'] })
        .exactOptional(),
      controller_message_id: z.uuid().meta({ readOnly: true }).exactOptional(),
      child_task_id: z.uuid().meta({ readOnly: true }).exactOptional(),
      target_source_ref: z.string().exactOptional(),
      target_type: z.string().exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      owner: z
        .string()
        .meta({ examples: ['jdoe'], readOnly: true })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

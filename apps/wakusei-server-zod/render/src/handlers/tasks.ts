import { os } from '@orpc/server'
import * as z from 'zod'
import { TaskWithCursorSchema } from '../components'

export const getTasks = os
  .route({
    method: 'GET',
    path: '/tasks',
    tags: ['Workflow Tasks'],
    summary: 'List tasks',
    description:
      'List workflow tasks that match the provided filters. If no filters are provided, all task definitions accessible by the authenticated user are returned.',
    successDescription: 'List of tasks',
  })
  .input(
    z.object({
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
      taskSlug: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      workflowVersionId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      workflowId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
    }),
  )
  .output(z.array(TaskWithCursorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskId = os
  .route({
    method: 'GET',
    path: '/tasks/{taskId}',
    tags: ['Workflow Tasks'],
    summary: 'Retrieve task',
    description: 'Retrieve the workflow task with the provided ID.',
    successDescription: 'Task details',
  })
  .input(z.object({ taskId: z.string() }))
  .output(
    z.object({
      id: z.string(),
      name: z.string(),
      createdAt: z.iso.datetime({ offset: true }),
      workflowId: z.string().exactOptional(),
      workflowVersionId: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AllTasksSchema,
  KindSchema,
  StatusSchema,
  SummarizedTaskViewSchema,
  TaskViewSchema,
} from '../components'

export const getTasks = os
  .route({
    method: 'GET',
    path: '/tasks',
    tags: ['Tasks'],
    summary: 'Get all tasks',
    description:
      'Get all [tasks](https://docs.meilisearch.com/learn/advanced/asynchronous_operations.html)',
    successDescription: 'Get all tasks',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(20)
        .exactOptional(),
      from: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      reverse: z.stringbool().exactOptional(),
      batchUids: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      uids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
          ),
        )
        .exactOptional(),
      canceledBy: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
          ),
        )
        .exactOptional(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      statuses: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StatusSchema),
        )
        .exactOptional(),
      indexUids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      afterEnqueuedAt: z.string().exactOptional(),
      beforeEnqueuedAt: z.string().exactOptional(),
      afterStartedAt: z.string().exactOptional(),
      beforeStartedAt: z.string().exactOptional(),
      afterFinishedAt: z.string().exactOptional(),
      beforeFinishedAt: z.string().exactOptional(),
    }),
  )
  .output(AllTasksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTasks = os
  .route({
    method: 'DELETE',
    path: '/tasks',
    tags: ['Tasks'],
    summary: 'Delete tasks',
    description:
      'Delete [tasks](https://docs.meilisearch.com/learn/advanced/asynchronous_operations.html) on filter',
    successDescription: 'Task successfully enqueued',
  })
  .input(
    z.object({
      uids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
          ),
        )
        .exactOptional(),
      batchUids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
          ),
        )
        .exactOptional(),
      canceledBy: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
          ),
        )
        .exactOptional(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(KindSchema),
        )
        .exactOptional(),
      statuses: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StatusSchema),
        )
        .exactOptional(),
      indexUids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      afterEnqueuedAt: z.string().exactOptional(),
      beforeEnqueuedAt: z.string().exactOptional(),
      afterStartedAt: z.string().exactOptional(),
      beforeStartedAt: z.string().exactOptional(),
      afterFinishedAt: z.string().exactOptional(),
      beforeFinishedAt: z.string().exactOptional(),
    }),
  )
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksCancel = os
  .route({
    method: 'POST',
    path: '/tasks/cancel',
    tags: ['Tasks'],
    summary: 'Cancel tasks',
    description:
      'Cancel enqueued and/or processing [tasks](https://www.meilisearch.com/docs/learn/async/asynchronous_operations)',
    successDescription: 'Task successfully enqueued',
  })
  .input(
    z.object({
      uids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
          ),
        )
        .exactOptional(),
      batchUids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
          ),
        )
        .exactOptional(),
      canceledBy: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
          ),
        )
        .exactOptional(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(KindSchema),
        )
        .exactOptional(),
      statuses: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StatusSchema),
        )
        .exactOptional(),
      indexUids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      afterEnqueuedAt: z.string().exactOptional(),
      beforeEnqueuedAt: z.string().exactOptional(),
      afterStartedAt: z.string().exactOptional(),
      beforeStartedAt: z.string().exactOptional(),
      afterFinishedAt: z.string().exactOptional(),
      beforeFinishedAt: z.string().exactOptional(),
    }),
  )
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskUid = os
  .route({
    method: 'GET',
    path: '/tasks/{taskUid}',
    tags: ['Tasks'],
    summary: 'Get a task',
    description:
      'Get a [task](https://www.meilisearch.com/docs/learn/async/asynchronous_operations)',
    successDescription: 'Task successfully retrieved',
  })
  .input(z.object({ taskUid: z.string() }))
  .output(TaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

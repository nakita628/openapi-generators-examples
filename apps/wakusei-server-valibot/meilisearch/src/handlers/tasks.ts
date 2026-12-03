import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      from: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      reverse: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      batchUids: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      uids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
          ),
        ),
      ),
      canceledBy: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
          ),
        ),
      ),
      types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      statuses: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StatusSchema),
        ),
      ),
      indexUids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      afterEnqueuedAt: v.optional(v.string()),
      beforeEnqueuedAt: v.optional(v.string()),
      afterStartedAt: v.optional(v.string()),
      beforeStartedAt: v.optional(v.string()),
      afterFinishedAt: v.optional(v.string()),
      beforeFinishedAt: v.optional(v.string()),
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
    v.object({
      uids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
          ),
        ),
      ),
      batchUids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
          ),
        ),
      ),
      canceledBy: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
          ),
        ),
      ),
      types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(KindSchema),
        ),
      ),
      statuses: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StatusSchema),
        ),
      ),
      indexUids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      afterEnqueuedAt: v.optional(v.string()),
      beforeEnqueuedAt: v.optional(v.string()),
      afterStartedAt: v.optional(v.string()),
      beforeStartedAt: v.optional(v.string()),
      afterFinishedAt: v.optional(v.string()),
      beforeFinishedAt: v.optional(v.string()),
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
    v.object({
      uids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
          ),
        ),
      ),
      batchUids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
          ),
        ),
      ),
      canceledBy: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
          ),
        ),
      ),
      types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(KindSchema),
        ),
      ),
      statuses: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StatusSchema),
        ),
      ),
      indexUids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      afterEnqueuedAt: v.optional(v.string()),
      beforeEnqueuedAt: v.optional(v.string()),
      afterStartedAt: v.optional(v.string()),
      beforeStartedAt: v.optional(v.string()),
      afterFinishedAt: v.optional(v.string()),
      beforeFinishedAt: v.optional(v.string()),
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
  .input(v.object({ taskUid: v.string() }))
  .output(TaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

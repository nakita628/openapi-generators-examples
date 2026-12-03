import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'from?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'reverse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'batchUids?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'uids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).array(),
      ),
      'canceledBy?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).array(),
      ),
      'types?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'statuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StatusSchema).array(),
      ),
      'indexUids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'afterEnqueuedAt?': type('string'),
      'beforeEnqueuedAt?': type('string'),
      'afterStartedAt?': type('string'),
      'beforeStartedAt?': type('string'),
      'afterFinishedAt?': type('string'),
      'beforeFinishedAt?': type('string'),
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
    type({
      'uids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).array(),
      ),
      'batchUids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).array(),
      ),
      'canceledBy?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).array(),
      ),
      'types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(KindSchema).array(),
      ),
      'statuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StatusSchema).array(),
      ),
      'indexUids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'afterEnqueuedAt?': type('string'),
      'beforeEnqueuedAt?': type('string'),
      'afterStartedAt?': type('string'),
      'beforeStartedAt?': type('string'),
      'afterFinishedAt?': type('string'),
      'beforeFinishedAt?': type('string'),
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
    type({
      'uids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).array(),
      ),
      'batchUids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).array(),
      ),
      'canceledBy?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ).array(),
      ),
      'types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(KindSchema).array(),
      ),
      'statuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StatusSchema).array(),
      ),
      'indexUids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'afterEnqueuedAt?': type('string'),
      'beforeEnqueuedAt?': type('string'),
      'afterStartedAt?': type('string'),
      'beforeStartedAt?': type('string'),
      'afterFinishedAt?': type('string'),
      'beforeFinishedAt?': type('string'),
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
  .input(type({ taskUid: type('string') }))
  .output(TaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'

export const getTasks = os
  .route({
    method: 'GET',
    path: '/tasks',
    tags: ['Tasks'],
    summary: 'Get all tasks',
    description: 'Get all tasks',
  })
  .input(
    type({
      'uids?': type('string'),
      'indexUids?': type('string'),
      'types?': type('string'),
      'statuses?': type('string'),
      'beforeEnqueuedAt?': type('string'),
      'afterEnqueuedAt?': type('string'),
      'beforeStartedAt?': type('string'),
      'afterStartedAt?': type('string'),
      'beforeFinishedAt?': type('string'),
      'afterFinishedAt?': type('string'),
      'canceledBy?': type('string'),
      'limit?': type('string'),
      'from?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTasks = os
  .route({
    method: 'DELETE',
    path: '/tasks',
    tags: ['Tasks'],
    summary: 'Delete tasks',
    description: 'Delete tasks',
  })
  .input(
    type({
      'uids?': type('string'),
      'indexUids?': type('string'),
      'types?': type('string'),
      'statuses?': type('string'),
      'beforeEnqueuedAt?': type('string'),
      'afterEnqueuedAt?': type('string'),
      'beforeStartedAt?': type('string'),
      'afterStartedAt?': type('string'),
      'beforeFinishedAt?': type('string'),
      'afterFinishedAt?': type('string'),
      'canceledBy?': type('string'),
      'limit?': type('string'),
      'from?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasks0 = os
  .route({
    method: 'GET',
    path: '/tasks/0',
    tags: ['Tasks'],
    summary: 'Get one task',
    description: 'Get one task',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksCancel = os
  .route({
    method: 'POST',
    path: '/tasks/cancel',
    tags: ['Tasks'],
    summary: 'Cancel tasks',
    description: 'Cancel tasks',
  })
  .input(
    type({
      'uids?': type('string'),
      'indexUids?': type('string'),
      'types?': type('string'),
      'statuses?': type('string'),
      'beforeEnqueuedAt?': type('string'),
      'afterEnqueuedAt?': type('string'),
      'beforeStartedAt?': type('string'),
      'afterStartedAt?': type('string'),
      'beforeFinishedAt?': type('string'),
      'afterFinishedAt?': type('string'),
      'canceledBy?': type('string'),
      'limit?': type('string'),
      'from?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

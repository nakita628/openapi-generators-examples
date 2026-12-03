import { os } from '@orpc/server'
import * as v from 'valibot'

export const getTasks = os
  .route({
    method: 'GET',
    path: '/tasks',
    tags: ['Tasks'],
    summary: 'Get all tasks',
    description: 'Get all tasks',
  })
  .input(
    v.object({
      uids: v.optional(v.pipe(v.string(), v.metadata({ examples: ['3'] }))),
      indexUids: v.optional(v.pipe(v.string(), v.metadata({ examples: ['books'] }))),
      types: v.optional(v.pipe(v.string(), v.metadata({ examples: ['documentAdditionOrUpdate'] }))),
      statuses: v.optional(v.pipe(v.string(), v.metadata({ examples: ['failed'] }))),
      beforeEnqueuedAt: v.optional(v.string()),
      afterEnqueuedAt: v.optional(v.string()),
      beforeStartedAt: v.optional(v.string()),
      afterStartedAt: v.optional(v.string()),
      beforeFinishedAt: v.optional(v.string()),
      afterFinishedAt: v.optional(v.string()),
      canceledBy: v.optional(v.string()),
      limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2'] }))),
      from: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10'] }))),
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
    v.object({
      uids: v.optional(v.string()),
      indexUids: v.optional(v.pipe(v.string(), v.metadata({ examples: ['books'] }))),
      types: v.optional(v.pipe(v.string(), v.metadata({ examples: ['documentAdditionOrUpdate'] }))),
      statuses: v.optional(v.pipe(v.string(), v.metadata({ examples: ['failed'] }))),
      beforeEnqueuedAt: v.optional(v.string()),
      afterEnqueuedAt: v.optional(v.string()),
      beforeStartedAt: v.optional(v.string()),
      afterStartedAt: v.optional(v.string()),
      beforeFinishedAt: v.optional(v.string()),
      afterFinishedAt: v.optional(v.string()),
      canceledBy: v.optional(v.string()),
      limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2'] }))),
      from: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10'] }))),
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
    v.object({
      uids: v.optional(v.string()),
      indexUids: v.optional(v.pipe(v.string(), v.metadata({ examples: ['books'] }))),
      types: v.optional(v.pipe(v.string(), v.metadata({ examples: ['documentAdditionOrUpdate'] }))),
      statuses: v.optional(v.pipe(v.string(), v.metadata({ examples: ['failed'] }))),
      beforeEnqueuedAt: v.optional(v.string()),
      afterEnqueuedAt: v.optional(v.string()),
      beforeStartedAt: v.optional(v.string()),
      afterStartedAt: v.optional(v.string()),
      beforeFinishedAt: v.optional(v.string()),
      afterFinishedAt: v.optional(v.string()),
      canceledBy: v.optional(v.string()),
      limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2'] }))),
      from: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10'] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

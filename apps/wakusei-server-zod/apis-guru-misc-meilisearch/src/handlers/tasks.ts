import { os } from '@orpc/server'
import * as z from 'zod'

export const getTasks = os
  .route({
    method: 'GET',
    path: '/tasks',
    tags: ['Tasks'],
    summary: 'Get all tasks',
    description: 'Get all tasks',
  })
  .input(
    z.object({
      uids: z
        .string()
        .meta({ examples: ['3'] })
        .exactOptional(),
      indexUids: z
        .string()
        .meta({ examples: ['books'] })
        .exactOptional(),
      types: z
        .string()
        .meta({ examples: ['documentAdditionOrUpdate'] })
        .exactOptional(),
      statuses: z
        .string()
        .meta({ examples: ['failed'] })
        .exactOptional(),
      beforeEnqueuedAt: z.string().exactOptional(),
      afterEnqueuedAt: z.string().exactOptional(),
      beforeStartedAt: z.string().exactOptional(),
      afterStartedAt: z.string().exactOptional(),
      beforeFinishedAt: z.string().exactOptional(),
      afterFinishedAt: z.string().exactOptional(),
      canceledBy: z.string().exactOptional(),
      limit: z
        .string()
        .meta({ examples: ['2'] })
        .exactOptional(),
      from: z
        .string()
        .meta({ examples: ['10'] })
        .exactOptional(),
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
    z.object({
      uids: z.string().exactOptional(),
      indexUids: z
        .string()
        .meta({ examples: ['books'] })
        .exactOptional(),
      types: z
        .string()
        .meta({ examples: ['documentAdditionOrUpdate'] })
        .exactOptional(),
      statuses: z
        .string()
        .meta({ examples: ['failed'] })
        .exactOptional(),
      beforeEnqueuedAt: z.string().exactOptional(),
      afterEnqueuedAt: z.string().exactOptional(),
      beforeStartedAt: z.string().exactOptional(),
      afterStartedAt: z.string().exactOptional(),
      beforeFinishedAt: z.string().exactOptional(),
      afterFinishedAt: z.string().exactOptional(),
      canceledBy: z.string().exactOptional(),
      limit: z
        .string()
        .meta({ examples: ['2'] })
        .exactOptional(),
      from: z
        .string()
        .meta({ examples: ['10'] })
        .exactOptional(),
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
    z.object({
      uids: z.string().exactOptional(),
      indexUids: z
        .string()
        .meta({ examples: ['books'] })
        .exactOptional(),
      types: z
        .string()
        .meta({ examples: ['documentAdditionOrUpdate'] })
        .exactOptional(),
      statuses: z
        .string()
        .meta({ examples: ['failed'] })
        .exactOptional(),
      beforeEnqueuedAt: z.string().exactOptional(),
      afterEnqueuedAt: z.string().exactOptional(),
      beforeStartedAt: z.string().exactOptional(),
      afterStartedAt: z.string().exactOptional(),
      beforeFinishedAt: z.string().exactOptional(),
      afterFinishedAt: z.string().exactOptional(),
      canceledBy: z.string().exactOptional(),
      limit: z
        .string()
        .meta({ examples: ['2'] })
        .exactOptional(),
      from: z
        .string()
        .meta({ examples: ['10'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

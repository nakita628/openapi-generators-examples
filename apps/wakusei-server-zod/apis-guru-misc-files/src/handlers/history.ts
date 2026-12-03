import { os } from '@orpc/server'
import * as z from 'zod'
import { ActionEntitySchema } from '../components'

export const getHistory = os
  .route({
    method: 'GET',
    path: '/history',
    tags: ['history'],
    summary: 'List site full action history.',
    description: 'List site full action history.',
    successDescription: 'A list of History objects.',
  })
  .input(
    z.object({
      start_at: z.iso.datetime({ offset: true }).exactOptional(),
      end_at: z.iso.datetime({ offset: true }).exactOptional(),
      display: z.string().exactOptional(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort_by: z.object({}).exactOptional(),
      filter: z.object({}).exactOptional(),
      filter_gt: z.object({}).exactOptional(),
      filter_gteq: z.object({}).exactOptional(),
      filter_like: z.object({}).exactOptional(),
      filter_lt: z.object({}).exactOptional(),
      filter_lteq: z.object({}).exactOptional(),
    }),
  )
  .output(z.array(ActionEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHistoryFilesPath = os
  .route({
    method: 'GET',
    path: '/history/files/{path}',
    tags: ['history'],
    summary: 'List history for specific file.',
    description: 'List history for specific file.',
    successDescription: 'A list of History objects.',
  })
  .input(
    z.object({
      path: z.string(),
      start_at: z.iso.datetime({ offset: true }).exactOptional(),
      end_at: z.iso.datetime({ offset: true }).exactOptional(),
      display: z.string().exactOptional(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort_by: z.object({}).exactOptional(),
    }),
  )
  .output(z.array(ActionEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHistoryFoldersPath = os
  .route({
    method: 'GET',
    path: '/history/folders/{path}',
    tags: ['history'],
    summary: 'List history for specific folder.',
    description: 'List history for specific folder.',
    successDescription: 'A list of History objects.',
  })
  .input(
    z.object({
      path: z.string(),
      start_at: z.iso.datetime({ offset: true }).exactOptional(),
      end_at: z.iso.datetime({ offset: true }).exactOptional(),
      display: z.string().exactOptional(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort_by: z.object({}).exactOptional(),
    }),
  )
  .output(z.array(ActionEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHistoryLogin = os
  .route({
    method: 'GET',
    path: '/history/login',
    tags: ['history'],
    summary: 'List site login history.',
    description: 'List site login history.',
    successDescription: 'A list of History objects.',
  })
  .input(
    z.object({
      start_at: z.iso.datetime({ offset: true }).exactOptional(),
      end_at: z.iso.datetime({ offset: true }).exactOptional(),
      display: z.string().exactOptional(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort_by: z.object({}).exactOptional(),
    }),
  )
  .output(z.array(ActionEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHistoryUsersUserId = os
  .route({
    method: 'GET',
    path: '/history/users/{user_id}',
    tags: ['history'],
    summary: 'List history for specific user.',
    description: 'List history for specific user.',
    successDescription: 'A list of History objects.',
  })
  .input(
    z.object({
      user_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      start_at: z.iso.datetime({ offset: true }).exactOptional(),
      end_at: z.iso.datetime({ offset: true }).exactOptional(),
      display: z.string().exactOptional(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort_by: z.object({}).exactOptional(),
    }),
  )
  .output(z.array(ActionEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

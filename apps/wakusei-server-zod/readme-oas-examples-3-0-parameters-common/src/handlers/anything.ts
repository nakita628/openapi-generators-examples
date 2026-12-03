import { os } from '@orpc/server'
import * as z from 'zod'

export const getAnythingId = os
  .route({
    method: 'GET',
    path: '/anything/{id}',
    summary: '[get] Summary',
    description: '[get] Description',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingId = os
  .route({
    method: 'POST',
    path: '/anything/{id}',
    summary: '[post] Summary',
    description: '[post] Description',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnythingIdAction = os
  .route({
    method: 'GET',
    path: '/anything/{id}/{action}',
    summary: '[get] Summary',
    description: '[get] Description',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      action: z.enum(['lists', 'statistics']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnythingIdActionId = os
  .route({
    method: 'GET',
    path: '/anything/{id}/{action}/{id}',
    summary: '[get] Summary',
    description: '[get] Description',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      action: z.enum(['lists', 'statistics']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnythingIdOverride = os
  .route({ method: 'GET', path: '/anything/{id}/override' })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

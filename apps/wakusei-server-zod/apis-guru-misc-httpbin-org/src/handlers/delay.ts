import { os } from '@orpc/server'
import * as z from 'zod'

export const getDelayDelay = os
  .route({
    method: 'GET',
    path: '/delay/{delay}',
    tags: ['Dynamic data'],
    summary: 'Returns a delayed response (max of 10 seconds).',
    successDescription: 'A delayed response.',
  })
  .input(
    z.object({
      delay: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDelayDelay = os
  .route({
    method: 'POST',
    path: '/delay/{delay}',
    tags: ['Dynamic data'],
    summary: 'Returns a delayed response (max of 10 seconds).',
    successDescription: 'A delayed response.',
  })
  .input(
    z.object({
      delay: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDelayDelay = os
  .route({
    method: 'PUT',
    path: '/delay/{delay}',
    tags: ['Dynamic data'],
    summary: 'Returns a delayed response (max of 10 seconds).',
    successDescription: 'A delayed response.',
  })
  .input(
    z.object({
      delay: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDelayDelay = os
  .route({
    method: 'DELETE',
    path: '/delay/{delay}',
    tags: ['Dynamic data'],
    summary: 'Returns a delayed response (max of 10 seconds).',
    successDescription: 'A delayed response.',
  })
  .input(
    z.object({
      delay: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDelayDelay = os
  .route({
    method: 'PATCH',
    path: '/delay/{delay}',
    tags: ['Dynamic data'],
    summary: 'Returns a delayed response (max of 10 seconds).',
    successDescription: 'A delayed response.',
  })
  .input(
    z.object({
      delay: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'

export const getDelayDelay = os
  .route({
    method: 'GET',
    path: '/delay/{delay}',
    tags: ['Dynamic data'],
    summary: 'Returns a delayed response (max of 10 seconds).',
    successDescription: 'A delayed response.',
  })
  .input(
    v.object({
      delay: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      delay: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      delay: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      delay: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      delay: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

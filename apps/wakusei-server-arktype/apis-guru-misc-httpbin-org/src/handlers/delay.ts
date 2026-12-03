import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDelayDelay = os
  .route({
    method: 'GET',
    path: '/delay/{delay}',
    tags: ['Dynamic data'],
    summary: 'Returns a delayed response (max of 10 seconds).',
    successDescription: 'A delayed response.',
  })
  .input(
    type({
      delay: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      delay: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      delay: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      delay: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      delay: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

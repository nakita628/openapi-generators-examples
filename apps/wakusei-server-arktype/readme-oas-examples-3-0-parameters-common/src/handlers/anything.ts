import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAnythingId = os
  .route({
    method: 'GET',
    path: '/anything/{id}',
    summary: '[get] Summary',
    description: '[get] Description',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      action: type("'lists' | 'statistics'"),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      action: type("'lists' | 'statistics'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnythingIdOverride = os
  .route({ method: 'GET', path: '/anything/{id}/override' })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

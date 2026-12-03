import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getAnythingId: oc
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
    ),
  postAnythingId: oc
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
    ),
  getAnythingIdAction: oc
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
    ),
  getAnythingIdActionId: oc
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
    ),
  getAnythingIdOverride: oc
    .route({ method: 'GET', path: '/anything/{id}/override' })
    .input(type({ id: type('string') })),
}

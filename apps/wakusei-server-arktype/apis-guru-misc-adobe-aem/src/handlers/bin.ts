import { os } from '@orpc/server'
import { type } from 'arktype'

export const getBinQuerybuilderJson = os
  .route({ method: 'GET', path: '/bin/querybuilder.json', tags: ['sling'] })
  .input(
    type({
      path: type('string'),
      'p.limit': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      '1_property': type('string'),
      '1_property.value': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBinQuerybuilderJson = os
  .route({ method: 'POST', path: '/bin/querybuilder.json', tags: ['sling'], successStatus: 201 })
  .input(
    type({
      path: type('string'),
      'p.limit': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      '1_property': type('string'),
      '1_property.value': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

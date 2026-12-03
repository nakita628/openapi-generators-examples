import { os } from '@orpc/server'
import { type } from 'arktype'

export const getEntityV1 = os
  .route({ method: 'GET', path: '/entity/v1', summary: 'Get Entities' })
  .input(
    type({
      'entity_id?': type('string'),
      'entity_name?': type('string'),
      'entity_type?': type('string'),
      'app_token?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntityV1Relation = os
  .route({
    method: 'GET',
    path: '/entity/v1/{relation}',
    summary: 'Find the relatives of an entity',
  })
  .input(
    type({
      relation: type("'parent' | 'child' | 'sibling' | 'peer'"),
      entity_id: type('string'),
      'variable_id?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'app_token?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

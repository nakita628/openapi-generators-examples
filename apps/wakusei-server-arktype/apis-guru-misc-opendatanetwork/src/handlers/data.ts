import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDataV1Availability = os
  .route({
    method: 'GET',
    path: '/data/v1/availability/',
    summary: 'Find all available data for some entities',
  })
  .input(type({ entity_id: type('string'), 'app_token?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataV1ConstraintVariable = os
  .route({
    method: 'GET',
    path: '/data/v1/constraint/{variable}',
    summary: 'Get constraint permutations for entities',
  })
  .input(
    type({
      variable: type('string'),
      entity_id: type('string'),
      constraint: type('string'),
      'app_token?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataV1MapNew = os
  .route({ method: 'GET', path: '/data/v1/map/new', summary: 'Create a map' })
  .input(
    type({
      variable: type('string'),
      entity_id: type('string'),
      'constraint?': type('string'),
      'app_token?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataV1Values = os
  .route({ method: 'GET', path: '/data/v1/values', summary: 'Get values for variables' })
  .input(
    type({
      variable: type('string'),
      'entity_id?': type('string'),
      'forecast?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'describe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': type("'google'"),
      'app_token?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

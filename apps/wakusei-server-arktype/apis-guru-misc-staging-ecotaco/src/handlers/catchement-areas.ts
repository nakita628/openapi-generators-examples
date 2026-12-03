import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCatchementAreas = os
  .route({
    method: 'GET',
    path: '/catchement_areas',
    tags: ['Catchement Areas'],
    summary: 'List all catchement areas',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatchementAreasId = os
  .route({
    method: 'GET',
    path: '/catchement_areas/{id}',
    tags: ['Catchement Areas'],
    summary: 'Get a Catchement Area',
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

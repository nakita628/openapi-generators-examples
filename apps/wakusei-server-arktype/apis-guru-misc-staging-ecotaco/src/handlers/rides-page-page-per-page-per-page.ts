import { os } from '@orpc/server'
import { type } from 'arktype'

export const getRidesPagePagePerPagePerPage = os
  .route({
    method: 'GET',
    path: '/rides?page={page}&per_page={per_page}',
    tags: ['Rides'],
    summary: 'Get all user rides',
  })
  .input(
    type({
      page: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      per_page: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRidesPagePagePerPagePerPage = os
  .route({
    method: 'POST',
    path: '/rides?page={page}&per_page={per_page}',
    tags: ['Rides'],
    summary: 'Create a ride',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
import { AutoCompleteSearchResponseSchema, RestaurantSearchResponseSchema } from '../components'

export const getSearchAutocompleteTenant = os
  .route({
    method: 'GET',
    path: '/search/autocomplete/{tenant}',
    tags: ['Search', 'publicly-accessible'],
    summary: 'Get auto-completed search terms',
    description:
      'Provides auto-completed search terms for restaurants, cuisines and products available in a given location.',
    successDescription: 'Success',
  })
  .input(
    type({
      tenant: type('string'),
      searchTerm: type('string'),
      latlong: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ).array(),
          ).and(type('unknown[] == 2')),
        ),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(AutoCompleteSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchRestaurantsTenant = os
  .route({
    method: 'GET',
    path: '/search/restaurants/{tenant}',
    tags: ['Search', 'publicly-accessible'],
    summary: 'Search restaurants',
    description:
      'Get restaurants available in a given lat-long which match a search term.\r\nMatches can be found against the name, a cuisine or a product.',
    successDescription: 'Success',
  })
  .input(
    type({
      tenant: type('string'),
      searchTerm: type('string'),
      latlong: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ).array(),
          ).and(type('unknown[] == 2')),
        ),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(RestaurantSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

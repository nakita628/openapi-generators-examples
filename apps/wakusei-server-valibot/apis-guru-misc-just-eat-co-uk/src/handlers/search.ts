import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      tenant: v.string(),
      searchTerm: v.string(),
      latlong: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        v.length(2),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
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
    v.object({
      tenant: v.string(),
      searchTerm: v.string(),
      latlong: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        v.length(2),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
    }),
  )
  .output(RestaurantSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

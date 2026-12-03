import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      tenant: z.string(),
      searchTerm: z.string(),
      latlong: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
            )
            .length(2),
        ),
      ),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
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
    z.object({
      tenant: z.string(),
      searchTerm: z.string(),
      latlong: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
            )
            .length(2),
        ),
      ),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(RestaurantSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

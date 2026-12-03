import { os } from '@orpc/server'
import * as z from 'zod'
import { DealersResponseSchema } from '../components'

export const getDealersCar = os
  .route({
    method: 'GET',
    path: '/dealers/car',
    tags: ['Dealer API'],
    summary: 'Find car dealers around',
    description: 'The dealers API returns a list of dealers around a given point and radius.',
    successDescription: 'List of dealers for the search',
  })
  .input(
    z.object({
      api_key: z.string().exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(7000),
        )
        .exactOptional(),
      rows: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(10)
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(0)
        .exactOptional(),
      country: z
        .enum(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales'])
        .exactOptional(),
      dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
      city: z.string().exactOptional(),
      state: z.string().exactOptional(),
      listing_count_range: z.string().exactOptional(),
      inventory_url: z.string().exactOptional(),
      zip: z.string().exactOptional(),
      sort_by: z.string().exactOptional(),
      sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
      provider: z.stringbool().default(false).exactOptional(),
      facets: z.string().exactOptional(),
      range_facets: z.string().exactOptional(),
    }),
  )
  .output(DealersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDealersCarUk = os
  .route({
    method: 'GET',
    path: '/dealers/car/uk',
    tags: ['Dealer API'],
    summary: 'Find car dealers around',
    description: 'The dealers API returns a list of dealers around a given point and radius.',
    successDescription: 'List of dealers for the search',
  })
  .input(
    z.object({
      api_key: z.string().exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(7000),
        )
        .exactOptional(),
      rows: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(10)
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(0)
        .exactOptional(),
      country: z
        .enum(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales'])
        .exactOptional(),
      dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
      city: z.string().exactOptional(),
      county: z.string().exactOptional(),
      listing_count_range: z.string().exactOptional(),
      inventory_url: z.string().exactOptional(),
      postal_code: z.string().exactOptional(),
      sort_by: z.string().exactOptional(),
      sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
      provider: z.stringbool().default(false).exactOptional(),
      facets: z.string().exactOptional(),
      range_facets: z.string().exactOptional(),
    }),
  )
  .output(DealersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDealersHeavyEquipment = os
  .route({
    method: 'GET',
    path: '/dealers/heavy-equipment',
    tags: ['Dealer API'],
    summary: 'Find car dealers around',
    description: 'The dealers API returns a list of dealers around a given point and radius.',
    successDescription: 'List of dealers for the search',
  })
  .input(
    z.object({
      api_key: z.string().exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(7000),
        )
        .exactOptional(),
      rows: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(10)
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(0)
        .exactOptional(),
      country: z
        .enum(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales'])
        .exactOptional(),
      dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
      city: z.string().exactOptional(),
      state: z.string().exactOptional(),
      listing_count_range: z.string().exactOptional(),
      inventory_url: z.string().exactOptional(),
      zip: z.string().exactOptional(),
      sort_by: z.string().exactOptional(),
      sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
      provider: z.stringbool().default(false).exactOptional(),
      facets: z.string().exactOptional(),
      range_facets: z.string().exactOptional(),
    }),
  )
  .output(DealersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDealersMotorcycle = os
  .route({
    method: 'GET',
    path: '/dealers/motorcycle',
    tags: ['Dealer API'],
    summary: 'Find car dealers around',
    description: 'The dealers API returns a list of dealers around a given point and radius.',
    successDescription: 'List of dealers for the search',
  })
  .input(
    z.object({
      api_key: z.string().exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(7000),
        )
        .exactOptional(),
      rows: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(10)
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(0)
        .exactOptional(),
      country: z
        .enum(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales'])
        .exactOptional(),
      dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
      city: z.string().exactOptional(),
      state: z.string().exactOptional(),
      listing_count_range: z.string().exactOptional(),
      inventory_url: z.string().exactOptional(),
      zip: z.string().exactOptional(),
      sort_by: z.string().exactOptional(),
      sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
      provider: z.stringbool().default(false).exactOptional(),
      facets: z.string().exactOptional(),
      range_facets: z.string().exactOptional(),
    }),
  )
  .output(DealersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDealersRv = os
  .route({
    method: 'GET',
    path: '/dealers/rv',
    tags: ['Dealer API'],
    summary: 'Find car dealers around',
    description: 'The dealers API returns a list of dealers around a given point and radius.',
    successDescription: 'List of dealers for the search',
  })
  .input(
    z.object({
      api_key: z.string().exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(7000),
        )
        .exactOptional(),
      rows: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(10)
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(0)
        .exactOptional(),
      country: z
        .enum(['US', 'CA', 'us', 'ca', 'uk', 'england', 'scotland', 'northan ireland', 'wales'])
        .exactOptional(),
      dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
      city: z.string().exactOptional(),
      state: z.string().exactOptional(),
      listing_count_range: z.string().exactOptional(),
      inventory_url: z.string().exactOptional(),
      zip: z.string().exactOptional(),
      sort_by: z.string().exactOptional(),
      sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
      provider: z.stringbool().default(false).exactOptional(),
      facets: z.string().exactOptional(),
      range_facets: z.string().exactOptional(),
    }),
  )
  .output(DealersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
import { HistoricalListingSchema } from '../components'

export const getHistoryCarUkVrm = os
  .route({
    method: 'GET',
    path: '/history/car/uk/{vrm}',
    tags: ['Cars History API'],
    summary: 'Get a cars online listing history',
    description:
      'The history API returns online listing history for a car identified by its VRM. History listings are sorted in the descending order of the listing date / last seen date',
    successDescription: 'Online listing history for the given vrm',
  })
  .input(
    z.object({
      vrm: z.string(),
      api_key: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      include_duplicates: z.stringbool().exactOptional(),
      sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
    }),
  )
  .output(z.array(HistoricalListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHistoryCarVin = os
  .route({
    method: 'GET',
    path: '/history/car/{vin}',
    tags: ['Cars History API'],
    summary: 'Get a cars online listing history',
    description:
      'The history API returns online listing history for a car identified by its VIN. History listings are sorted in the descending order of the listing date / last seen date',
    successDescription: 'Online listing history for the given vin',
  })
  .input(
    z.object({
      vin: z.string().min(10),
      api_key: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      include_duplicates: z.stringbool().exactOptional(),
      sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
    }),
  )
  .output(z.array(HistoricalListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

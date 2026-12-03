import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      vrm: v.string(),
      api_key: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      include_duplicates: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
    }),
  )
  .output(v.array(HistoricalListingSchema))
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
    v.object({
      vin: v.pipe(v.string(), v.minCodePoints(10)),
      api_key: v.optional(v.string()),
      fields: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      include_duplicates: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
    }),
  )
  .output(v.array(HistoricalListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
import { PriceEstimateSchema, ProductSchema } from '../components'

export const getEstimatesPrice = os
  .route({
    method: 'GET',
    path: '/estimates/price',
    tags: ['Estimates'],
    summary: 'Price Estimates',
    description:
      'The Price Estimates endpoint returns an estimated price range for each product offered at a given location. The price estimate is provided as a formatted string with the full price range and the localized currency symbol.<br><br>The response also includes low and high estimates, and the [ISO 4217](http://en.wikipedia.org/wiki/ISO_4217) currency code for situations requiring currency conversion. When surge is active for a particular product, its surge_multiplier will be greater than 1, but the price estimate already factors in this multiplier.',
    successDescription: 'An array of price estimates by product',
  })
  .input(
    z.object({
      start_latitude: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      start_longitude: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      end_latitude: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      end_longitude: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(z.array(PriceEstimateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEstimatesTime = os
  .route({
    method: 'GET',
    path: '/estimates/time',
    tags: ['Estimates'],
    summary: 'Time Estimates',
    description:
      'The Time Estimates endpoint returns ETAs for all products offered at a given location, with the responses expressed as integers in seconds. We recommend that this endpoint be called every minute to provide the most accurate, up-to-date ETAs.',
    successDescription: 'An array of products',
  })
  .input(
    z.object({
      start_latitude: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      start_longitude: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      customer_uuid: z.uuid().exactOptional(),
      product_id: z.string().exactOptional(),
    }),
  )
  .output(z.array(ProductSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

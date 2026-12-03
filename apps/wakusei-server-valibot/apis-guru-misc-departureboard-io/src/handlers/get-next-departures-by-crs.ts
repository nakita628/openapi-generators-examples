import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetNextDeparturesByCRSCRS = os
  .route({
    method: 'GET',
    path: '/getNextDeparturesByCRS/{CRS}',
    tags: ['Fastest and Next Departures'],
    summary:
      'getNextDeparturesByCRS is used to get the next service running between two stations. Multiple destinations can be specified. This will typically return a single train service, but will also return a replacement bus or ferry service if in place. This will return the next departures for each of the filterList stations specified. It may not return the fastest next service. To get the fastest next service use the getFastestDeparturesByCRS endpoint.',
    successDescription: '**OK**: The API Request was successful and returned data.',
  })
  .input(
    v.object({
      CRS: v.pipe(v.string(), v.codePoints(3)),
      apiKey: v.string(),
      filterList: v.string(),
      timeOffset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -239, maximum: 119 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-239),
              v.maxValue(119),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      timeWindow: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '120',
          ),
          v.metadata({ default: 120 }),
        ),
      ),
      serviceDetails: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetArrivalsAndDeparturesByCRSCRS = os
  .route({
    method: 'GET',
    path: '/getArrivalsAndDeparturesByCRS/{CRS}',
    tags: ['Departures & Arrivals'],
    summary:
      'getArrivalsAndDeparturesByCRS is used to get a list of services arriving to and departing from a UK train station by the CRS (Computer Reservation System) code. This will typically return a list of train services, but will also return any replacement bus or ferry services that are in place.',
    successDescription: '**OK**: The API Request was successful and returned data.',
  })
  .input(
    v.object({
      CRS: v.pipe(v.string(), v.codePoints(3)),
      apiKey: v.string(),
      numServices: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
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
      filterStation: v.optional(v.string()),
      filterType: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

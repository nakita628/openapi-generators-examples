import { os } from '@orpc/server'
import * as v from 'valibot'
import { DispatchLocationSchema, ForecastItemSchema, MarketDataSchema } from '../components'

export const getGsiBestHour = os
  .route({
    method: 'GET',
    path: '/gsi/bestHour',
    tags: ['GreenPowerIndex (GrünstromIndex)', 'SmartHome'],
    summary: 'Get best hour (with most regional green energy) in a given timeframe.',
    description:
      'Simple Wrapper around the GreenPowerIndex for easy integration into almost any SmartHome system that allows access to a JSON/REST Service This endpoint is designed to indicate if a device should be turned on or off. (Switch state).\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      zip: v.optional(v.string()),
      key: v.optional(v.string()),
      timeframe: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      hours: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.pipe(v.boolean(), v.description('true if device should be turned on now. false if not.')),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGsiDispatch = os
  .route({
    method: 'GET',
    path: '/gsi/dispatch',
    tags: ['GreenPowerIndex (GrünstromIndex)', 'Dispatch (Green Energy Distribution API)'],
    summary: 'Dispatch (Green Energy Distribution Schedule)',
    description:
      'Dispatch of green energy has two aspects to consider:\n  - Availability of gerneration facility (depends on weather and installed capacity)\n  - Demand of energy\nUsing the green power index (GrünstromIndex) we have received a tool to automate distribution of energy in order to prevent redispatch situations. Doing this alows to opimize resource usage (tactical) and leverage data for investment planning (strategic).\n',
    successDescription: 'Success',
  })
  .input(v.object({ zip: v.optional(v.string()), key: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        avg_distance_km: v.pipe(
          v.number(),
          v.description(
            'Averaged geospatial distance in kilometers between energy generation and usage at requested location.',
          ),
        ),
        dispatch_from: v.pipe(
          v.array(DispatchLocationSchema),
          v.description('List of current sources of green energy (into requested location)'),
        ),
        dispatch_target: v.pipe(
          v.array(DispatchLocationSchema),
          v.description('List of current targets of green energy (out of requested location)'),
        ),
        postmix: v.pipe(
          v.object({}),
          v.description('Green Energy Mix after dispatch of given city'),
        ),
        premix: v.pipe(
          v.object({}),
          v.description('Green Energy Mix prior to dispatch of given city'),
        ),
        timeframe: v.pipe(
          v.partial(
            v.object({
              end: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Ending time of window evaluated for this request/dispatches.'),
              ),
              start: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Starting time of window evaluated in order to get dispatches'),
              ),
            }),
          ),
          v.description('Evaluated timeframe for this request'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGsiMarketdata = os
  .route({
    method: 'GET',
    path: '/gsi/marketdata',
    tags: ['GreenPowerIndex (GrünstromIndex)'],
    summary: 'Marketdata',
    description:
      'Compatible to awattar (https://api.awattar.de/v1/marketdata) API interface but data comes from GreenPowerIndex instead of EPEXSpot.\n',
    successDescription: 'Success',
  })
  .input(v.object({ zip: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        data: v.pipe(
          v.array(MarketDataSchema),
          v.description('Energyprice for the upcomming hours'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGsiPrediction = os
  .route({
    method: 'GET',
    path: '/gsi/prediction',
    tags: ['GreenPowerIndex (GrünstromIndex)'],
    summary: 'Prediction',
    description:
      'Retrieval the GreenPowerIndex (GrünstromIndex) for a given city (by zipcode) in Germany.\n',
    successDescription: 'Success',
  })
  .input(v.object({ zip: v.optional(v.string()), key: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        forecast: v.pipe(
          v.array(ForecastItemSchema),
          v.description('Prediction for the upcomming hours'),
        ),
        location: v.pipe(
          v.partial(
            v.object({
              city: v.pipe(v.string(), v.description('Pretty Print city name')),
              zip: v.pipe(v.string(), v.description('Zipcode (Postleitzahl)')),
            }),
          ),
          v.description('Standarized location info sourced for prediction'),
        ),
        matrix: v.pipe(
          v.partial(
            v.object({
              h0: v.pipe(
                v.partial(
                  v.object({
                    avg_1: v.pipe(v.string(), v.description('device should run in 1 hour')),
                    avg_2: v.pipe(v.string(), v.description('device should run in 2 hours')),
                    avg_3: v.pipe(v.string(), v.description('device should run in 3 hour')),
                  }),
                ),
                v.description('Indicates number of hours a device should run'),
              ),
            }),
          ),
          v.description('Device switching recommendation.'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

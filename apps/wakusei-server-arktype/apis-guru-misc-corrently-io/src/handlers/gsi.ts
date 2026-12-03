import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'zip?': type('string'),
      'key?': type('string'),
      'timeframe?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'hours?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type('boolean').describe('true if device should be turned on now. false if not.'))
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
  .input(type({ 'zip?': type('string'), 'key?': type('string') }))
  .output(
    type({
      'avg_distance_km?': type('number').describe(
        'Averaged geospatial distance in kilometers between energy generation and usage at requested location.',
      ),
      'dispatch_from?': type(DispatchLocationSchema)
        .array()
        .describe('List of current sources of green energy (into requested location)'),
      'dispatch_target?': type(DispatchLocationSchema)
        .array()
        .describe('List of current targets of green energy (out of requested location)'),
      'postmix?': type({}).describe('Green Energy Mix after dispatch of given city'),
      'premix?': type({}).describe('Green Energy Mix prior to dispatch of given city'),
      'timeframe?': type({
        'end?': type('number.integer').describe(
          'Ending time of window evaluated for this request/dispatches.',
        ),
        'start?': type('number.integer').describe(
          'Starting time of window evaluated in order to get dispatches',
        ),
      }).describe('Evaluated timeframe for this request'),
    }),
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
  .input(type({ 'zip?': type('string') }))
  .output(
    type({
      'data?': type(MarketDataSchema).array().describe('Energyprice for the upcomming hours'),
    }),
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
  .input(type({ 'zip?': type('string'), 'key?': type('string') }))
  .output(
    type({
      'forecast?': type(ForecastItemSchema).array().describe('Prediction for the upcomming hours'),
      'location?': type({
        'city?': type('string').describe('Pretty Print city name'),
        'zip?': type('string').describe('Zipcode (Postleitzahl)'),
      }).describe('Standarized location info sourced for prediction'),
      'matrix?': type({
        'h0?': type({
          'avg_1?': type('string').describe('device should run in 1 hour'),
          'avg_2?': type('string').describe('device should run in 2 hours'),
          'avg_3?': type('string').describe('device should run in 3 hour'),
        }).describe('Indicates number of hours a device should run'),
      }).describe('Device switching recommendation.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DispatchLocationSchema, ForecastItemSchema, MarketDataSchema } from '../components'

const t = initTRPC.create()

export const gsiRouter = t.router({
  getGsiBestHour: t.procedure
    .input(
      v.partial(
        v.object({
          zip: v.string(),
          key: v.string(),
          timeframe: v.pipe(v.number(), v.integer()),
          hours: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.pipe(v.boolean(), v.description('true if device should be turned on now. false if not.')),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGsiDispatch: t.procedure
    .input(v.partial(v.object({ zip: v.string(), key: v.string() })))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGsiMarketdata: t.procedure
    .input(v.partial(v.object({ zip: v.string() })))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGsiPrediction: t.procedure
    .input(v.partial(v.object({ zip: v.string(), key: v.string() })))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

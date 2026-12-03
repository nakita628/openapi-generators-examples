import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DispatchLocationSchema, ForecastItemSchema, MarketDataSchema } from '../components'

const t = initTRPC.create()

export const gsiRouter = t.router({
  getGsiBestHour: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          zip: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          timeframe: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          hours: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Boolean.annotate({
          description: 'true if device should be turned on now. false if not.',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGsiDispatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          zip: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          avg_distance_km: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Averaged geospatial distance in kilometers between energy generation and usage at requested location.',
            }),
          ),
          dispatch_from: Schema.optionalKey(
            Schema.Array(DispatchLocationSchema).annotate({
              description: 'List of current sources of green energy (into requested location)',
            }),
          ),
          dispatch_target: Schema.optionalKey(
            Schema.Array(DispatchLocationSchema).annotate({
              description: 'List of current targets of green energy (out of requested location)',
            }),
          ),
          postmix: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Green Energy Mix after dispatch of given city',
            }),
          ),
          premix: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Green Energy Mix prior to dispatch of given city',
            }),
          ),
          timeframe: Schema.optionalKey(
            Schema.Struct({
              end: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Ending time of window evaluated for this request/dispatches.',
                }),
              ),
              start: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Starting time of window evaluated in order to get dispatches',
                }),
              ),
            }).annotate({ description: 'Evaluated timeframe for this request' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGsiMarketdata: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ zip: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(MarketDataSchema).annotate({
              description: 'Energyprice for the upcomming hours',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGsiPrediction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          zip: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forecast: Schema.optionalKey(
            Schema.Array(ForecastItemSchema).annotate({
              description: 'Prediction for the upcomming hours',
            }),
          ),
          location: Schema.optionalKey(
            Schema.Struct({
              city: Schema.optionalKey(
                Schema.String.annotate({ description: 'Pretty Print city name' }),
              ),
              zip: Schema.optionalKey(
                Schema.String.annotate({ description: 'Zipcode (Postleitzahl)' }),
              ),
            }).annotate({ description: 'Standarized location info sourced for prediction' }),
          ),
          matrix: Schema.optionalKey(
            Schema.Struct({
              h0: Schema.optionalKey(
                Schema.Struct({
                  avg_1: Schema.optionalKey(
                    Schema.String.annotate({ description: 'device should run in 1 hour' }),
                  ),
                  avg_2: Schema.optionalKey(
                    Schema.String.annotate({ description: 'device should run in 2 hours' }),
                  ),
                  avg_3: Schema.optionalKey(
                    Schema.String.annotate({ description: 'device should run in 3 hour' }),
                  ),
                }).annotate({ description: 'Indicates number of hours a device should run' }),
              ),
            }).annotate({ description: 'Device switching recommendation.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

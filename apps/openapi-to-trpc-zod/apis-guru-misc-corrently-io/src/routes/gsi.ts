import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DispatchLocationSchema, ForecastItemSchema, MarketDataSchema } from '../components'

const t = initTRPC.create()

export const gsiRouter = t.router({
  getGsiBestHour: t.procedure
    .input(
      z.object({
        zip: z.string().exactOptional(),
        key: z.string().exactOptional(),
        timeframe: z.int().exactOptional(),
        hours: z.int().exactOptional(),
      }),
    )
    .output(
      z.boolean().meta({ description: 'true if device should be turned on now. false if not.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGsiDispatch: t.procedure
    .input(z.object({ zip: z.string().exactOptional(), key: z.string().exactOptional() }))
    .output(
      z.object({
        avg_distance_km: z
          .number()
          .meta({
            description:
              'Averaged geospatial distance in kilometers between energy generation and usage at requested location.',
          })
          .exactOptional(),
        dispatch_from: z
          .array(DispatchLocationSchema)
          .meta({
            description: 'List of current sources of green energy (into requested location)',
          })
          .exactOptional(),
        dispatch_target: z
          .array(DispatchLocationSchema)
          .meta({
            description: 'List of current targets of green energy (out of requested location)',
          })
          .exactOptional(),
        postmix: z
          .object({})
          .meta({ description: 'Green Energy Mix after dispatch of given city' })
          .exactOptional(),
        premix: z
          .object({})
          .meta({ description: 'Green Energy Mix prior to dispatch of given city' })
          .exactOptional(),
        timeframe: z
          .object({
            end: z
              .int()
              .meta({ description: 'Ending time of window evaluated for this request/dispatches.' })
              .exactOptional(),
            start: z
              .int()
              .meta({ description: 'Starting time of window evaluated in order to get dispatches' })
              .exactOptional(),
          })
          .meta({ description: 'Evaluated timeframe for this request' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGsiMarketdata: t.procedure
    .input(z.object({ zip: z.string().exactOptional() }))
    .output(
      z.object({
        data: z
          .array(MarketDataSchema)
          .meta({ description: 'Energyprice for the upcomming hours' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGsiPrediction: t.procedure
    .input(z.object({ zip: z.string().exactOptional(), key: z.string().exactOptional() }))
    .output(
      z.object({
        forecast: z
          .array(ForecastItemSchema)
          .meta({ description: 'Prediction for the upcomming hours' })
          .exactOptional(),
        location: z
          .object({
            city: z.string().meta({ description: 'Pretty Print city name' }).exactOptional(),
            zip: z.string().meta({ description: 'Zipcode (Postleitzahl)' }).exactOptional(),
          })
          .meta({ description: 'Standarized location info sourced for prediction' })
          .exactOptional(),
        matrix: z
          .object({
            h0: z
              .object({
                avg_1: z
                  .string()
                  .meta({ description: 'device should run in 1 hour' })
                  .exactOptional(),
                avg_2: z
                  .string()
                  .meta({ description: 'device should run in 2 hours' })
                  .exactOptional(),
                avg_3: z
                  .string()
                  .meta({ description: 'device should run in 3 hour' })
                  .exactOptional(),
              })
              .meta({ description: 'Indicates number of hours a device should run' })
              .exactOptional(),
          })
          .meta({ description: 'Device switching recommendation.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

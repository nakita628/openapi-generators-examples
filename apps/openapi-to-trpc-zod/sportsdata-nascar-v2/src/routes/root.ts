import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DriverRaceProjectionSchema,
  DriverSchema,
  RaceResultSchema,
  RaceSchema,
  SeriesSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getFormatDriverRaceProjectionsRaceid: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), raceid: z.string() }))
    .output(z.array(DriverRaceProjectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatDriverDriverid: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), driverid: z.string() }))
    .output(DriverSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatDrivers: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(DriverSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatRaceresultRaceid: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), raceid: z.string() }))
    .output(RaceResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatRacesSeason: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), season: z.string() }))
    .output(z.array(RaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatSeries: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(SeriesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

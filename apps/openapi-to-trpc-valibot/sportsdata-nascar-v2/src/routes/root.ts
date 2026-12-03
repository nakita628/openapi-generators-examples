import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), raceid: v.string() }))
    .output(v.array(DriverRaceProjectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatDriverDriverid: t.procedure
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), driverid: v.string() }),
    )
    .output(DriverSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatDrivers: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(DriverSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatRaceresultRaceid: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), raceid: v.string() }))
    .output(RaceResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatRacesSeason: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), season: v.string() }))
    .output(v.array(RaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatSeries: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(SeriesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AirportResponseSchema } from '../components'

const t = initTRPC.create()

export const referencesRouter = t.router({
  getReferencesAircraftAircraftCode: t.procedure
    .input(
      v.object({
        aircraftCode: v.optional(v.string(), '33P'),
        limit: v.optional(v.string(), '20'),
        offset: v.optional(v.string(), '0'),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReferencesAirlinesAirlineCode: t.procedure
    .input(
      v.object({
        airlineCode: v.optional(v.string(), 'LH'),
        limit: v.optional(v.string(), '20'),
        offset: v.optional(v.string(), '0'),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReferencesAirportsNearestLatitudeLongitude: t.procedure
    .input(
      v.object({
        latitude: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        longitude: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        lang: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReferencesAirportsAirportCode: t.procedure
    .input(
      v.object({
        airportCode: v.optional(v.string(), 'TXL'),
        lang: v.optional(v.string()),
        limit: v.optional(v.string(), '20'),
        offset: v.optional(v.string(), '0'),
        LHoperated: v.optional(v.boolean()),
      }),
    )
    .output(AirportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReferencesCitiesCityCode: t.procedure
    .input(
      v.object({
        cityCode: v.optional(v.string(), 'BER'),
        lang: v.optional(v.string()),
        limit: v.optional(v.string(), '20'),
        offset: v.optional(v.string(), '0'),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReferencesCountriesCountryCode: t.procedure
    .input(
      v.object({
        countryCode: v.optional(v.string(), 'DK'),
        lang: v.optional(v.string()),
        limit: v.optional(v.string(), '20'),
        offset: v.optional(v.string(), '0'),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

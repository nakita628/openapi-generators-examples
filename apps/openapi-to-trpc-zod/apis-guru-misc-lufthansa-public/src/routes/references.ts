import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AirportResponseSchema } from '../components'

const t = initTRPC.create()

export const referencesRouter = t.router({
  getReferencesAircraftAircraftCode: t.procedure
    .input(
      z.object({
        aircraftCode: z.string().default('33P'),
        limit: z.string().default('20').exactOptional(),
        offset: z.string().default('0').exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReferencesAirlinesAirlineCode: t.procedure
    .input(
      z.object({
        airlineCode: z.string().default('LH'),
        limit: z.string().default('20').exactOptional(),
        offset: z.string().default('0').exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReferencesAirportsNearestLatitudeLongitude: t.procedure
    .input(
      z.object({ latitude: z.int32(), longitude: z.int32(), lang: z.string().exactOptional() }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReferencesAirportsAirportCode: t.procedure
    .input(
      z.object({
        airportCode: z.string().default('TXL'),
        lang: z.string().exactOptional(),
        limit: z.string().default('20').exactOptional(),
        offset: z.string().default('0').exactOptional(),
        LHoperated: z.boolean().exactOptional(),
      }),
    )
    .output(AirportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReferencesCitiesCityCode: t.procedure
    .input(
      z.object({
        cityCode: z.string().default('BER'),
        lang: z.string().exactOptional(),
        limit: z.string().default('20').exactOptional(),
        offset: z.string().default('0').exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReferencesCountriesCountryCode: t.procedure
    .input(
      z.object({
        countryCode: z.string().default('DK'),
        lang: z.string().exactOptional(),
        limit: z.string().default('20').exactOptional(),
        offset: z.string().default('0').exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

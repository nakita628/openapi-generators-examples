import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const operationsRouter = t.router({
  getOperationsFlightstatusArrivalsAirportCodeFromDateTime: t.procedure
    .input(
      z.object({
        airportCode: z.string(),
        fromDateTime: z.string(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOperationsFlightstatusDeparturesAirportCodeFromDateTime: t.procedure
    .input(
      z.object({
        airportCode: z.string(),
        fromDateTime: z.string(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOperationsFlightstatusRouteOriginDestinationDate: t.procedure
    .input(
      z.object({
        origin: z.string(),
        destination: z.string(),
        date: z.string(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOperationsFlightstatusFlightNumberDate: t.procedure
    .input(
      z.object({
        flightNumber: z.string(),
        date: z.string(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOperationsSchedulesOriginDestinationFromDateTime: t.procedure
    .input(
      z.object({
        origin: z.string(),
        destination: z.string(),
        fromDateTime: z.string(),
        directFlights: z.boolean().exactOptional(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const operationsRouter = t.router({
  getOperationsFlightstatusArrivalsAirportCodeFromDateTime: t.procedure
    .input(
      v.object({
        airportCode: v.string(),
        fromDateTime: v.string(),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOperationsFlightstatusDeparturesAirportCodeFromDateTime: t.procedure
    .input(
      v.object({
        airportCode: v.string(),
        fromDateTime: v.string(),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOperationsFlightstatusRouteOriginDestinationDate: t.procedure
    .input(
      v.object({
        origin: v.string(),
        destination: v.string(),
        date: v.string(),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOperationsFlightstatusFlightNumberDate: t.procedure
    .input(
      v.object({
        flightNumber: v.string(),
        date: v.string(),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOperationsSchedulesOriginDestinationFromDateTime: t.procedure
    .input(
      v.object({
        origin: v.string(),
        destination: v.string(),
        fromDateTime: v.string(),
        directFlights: v.optional(v.boolean()),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

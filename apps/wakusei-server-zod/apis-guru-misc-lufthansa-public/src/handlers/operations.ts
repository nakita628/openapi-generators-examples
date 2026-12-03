import { os } from '@orpc/server'
import * as z from 'zod'

export const getOperationsFlightstatusArrivalsAirportCodeFromDateTime = os
  .route({
    method: 'GET',
    path: '/operations/flightstatus/arrivals/{airportCode}/{fromDateTime}',
    tags: ['Operations'],
    summary: 'Flight Status at Arrival Airport',
    description:
      'Status of all arrivals at a given airport up to 4 hours from the provided date time.',
  })
  .input(
    z.object({
      airportCode: z.string(),
      fromDateTime: z.string(),
      limit: z.string().exactOptional(),
      offset: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOperationsFlightstatusDeparturesAirportCodeFromDateTime = os
  .route({
    method: 'GET',
    path: '/operations/flightstatus/departures/{airportCode}/{fromDateTime}',
    tags: ['Operations'],
    summary: 'Flight Status at Departure Airport',
    description:
      'Status of all departures from a given airport up to 4 hours from the provided date time.',
  })
  .input(
    z.object({
      airportCode: z.string(),
      fromDateTime: z.string(),
      limit: z.string().exactOptional(),
      offset: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOperationsFlightstatusRouteOriginDestinationDate = os
  .route({
    method: 'GET',
    path: '/operations/flightstatus/route/{origin}/{destination}/{date}',
    tags: ['Operations'],
    summary: 'Flight Status by Route',
    description: 'Status of flights between a given origin and destination on a given date.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOperationsFlightstatusFlightNumberDate = os
  .route({
    method: 'GET',
    path: '/operations/flightstatus/{flightNumber}/{date}',
    tags: ['Operations'],
    summary: 'Flight Status',
    description: 'Status of a particular flight (boarding, delayed, etc.).',
  })
  .input(
    z.object({
      flightNumber: z.string(),
      date: z.string(),
      limit: z.string().exactOptional(),
      offset: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOperationsSchedulesOriginDestinationFromDateTime = os
  .route({
    method: 'GET',
    path: '/operations/schedules/{origin}/{destination}/{fromDateTime}',
    tags: ['Operations'],
    summary: 'Flight Schedules',
    description: 'Scheduled flights between given airports on a given date.',
  })
  .input(
    z.object({
      origin: z.string(),
      destination: z.string(),
      fromDateTime: z.string(),
      directFlights: z.stringbool().exactOptional(),
      limit: z.string().exactOptional(),
      offset: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      airportCode: v.string(),
      fromDateTime: v.string(),
      limit: v.optional(v.string()),
      offset: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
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
    v.object({
      airportCode: v.string(),
      fromDateTime: v.string(),
      limit: v.optional(v.string()),
      offset: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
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
    v.object({
      origin: v.string(),
      destination: v.string(),
      date: v.string(),
      limit: v.optional(v.string()),
      offset: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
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
    v.object({
      flightNumber: v.string(),
      date: v.string(),
      limit: v.optional(v.string()),
      offset: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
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
    v.object({
      origin: v.string(),
      destination: v.string(),
      fromDateTime: v.string(),
      directFlights: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(v.string()),
      offset: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

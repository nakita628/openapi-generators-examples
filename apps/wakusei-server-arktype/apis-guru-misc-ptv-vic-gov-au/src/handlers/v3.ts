import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  V3DeparturesResponseSchema,
  V3DirectionsResponseSchema,
  V3DisruptionModesResponseSchema,
  V3DisruptionResponseSchema,
  V3DisruptionsResponseSchema,
  V3FareEstimateResponseSchema,
  V3OutletGeolocationResponseSchema,
  V3OutletResponseSchema,
  V3RouteResponseSchema,
  V3RouteTypesResponseSchema,
  V3RunResponseSchema,
  V3RunsResponseSchema,
  V3SearchResultSchema,
  V3StopResponseSchema,
  V3StoppingPatternSchema,
  V3StopsByDistanceResponseSchema,
  V3StopsOnRouteResponseSchema,
} from '../components'

export const getV3DeparturesRouteTypeRouteTypeStopStopId = os
  .route({
    method: 'GET',
    path: '/v3/departures/route_type/{route_type}/stop/{stop_id}',
    tags: ['Departures'],
    summary: 'View departures for all routes from a stop',
    successDescription:
      'Service departures from the specified stop for all routes of the specified route type; departures are timetabled and real-time (if applicable).',
  })
  .input(
    type({
      route_type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3 | 4'),
      stop_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'platform_numbers?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'direction_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'gtfs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'date_utc?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'include_cancelled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'look_backwards?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'All' | 'Stop' | 'Route' | 'Run' | 'Direction' | 'Disruption' | 'VehicleDescriptor' | 'VehiclePosition' | 'None'",
        ).array(),
      ),
      'include_geopath?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'token?': type('string'),
      'devid?': type('string'),
      'signature?': type('string'),
    }),
  )
  .output(V3DeparturesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3DeparturesRouteTypeRouteTypeStopStopIdRouteRouteId = os
  .route({
    method: 'GET',
    path: '/v3/departures/route_type/{route_type}/stop/{stop_id}/route/{route_id}',
    tags: ['Departures'],
    summary: 'View departures for a specific route from a stop',
    successDescription:
      'Service departures from the specified stop for the specified route (and route type); departures are timetabled and real-time (if applicable).',
  })
  .input(
    type({
      route_type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3 | 4'),
      stop_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      route_id: type('string'),
      'direction_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'gtfs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'date_utc?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'include_cancelled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'look_backwards?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'All' | 'Stop' | 'Route' | 'Run' | 'Direction' | 'Disruption' | 'VehicleDescriptor' | 'VehiclePosition' | 'None'",
        ).array(),
      ),
      'include_geopath?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'token?': type('string'),
      'devid?': type('string'),
      'signature?': type('string'),
    }),
  )
  .output(V3DeparturesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3DirectionsRouteRouteId = os
  .route({
    method: 'GET',
    path: '/v3/directions/route/{route_id}',
    tags: ['Directions'],
    summary: 'View directions that a route travels in',
    successDescription: 'The directions that a specified route travels in.',
  })
  .input(
    type({
      route_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'token?': type('string'),
      'devid?': type('string'),
      'signature?': type('string'),
    }),
  )
  .output(V3DirectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3DirectionsDirectionId = os
  .route({
    method: 'GET',
    path: '/v3/directions/{direction_id}',
    tags: ['Directions'],
    summary: 'View all routes for a direction of travel',
    successDescription: 'All routes that travel in the specified direction.',
  })
  .input(
    type({
      direction_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'token?': type('string'),
      'devid?': type('string'),
      'signature?': type('string'),
    }),
  )
  .output(V3DirectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3DirectionsDirectionIdRouteTypeRouteType = os
  .route({
    method: 'GET',
    path: '/v3/directions/{direction_id}/route_type/{route_type}',
    tags: ['Directions'],
    summary: 'View all routes of a particular type for a direction of travel',
    successDescription:
      'All routes of the specified route type that travel in the specified direction.',
  })
  .input(
    type({
      direction_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      route_type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3 | 4'),
      'token?': type('string'),
      'devid?': type('string'),
      'signature?': type('string'),
    }),
  )
  .output(V3DirectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3Disruptions = os
  .route({
    method: 'GET',
    path: '/v3/disruptions',
    tags: ['Disruptions'],
    summary: 'View all disruptions for all route types',
    successDescription: 'All disruption information for all route types.',
  })
  .input(
    type({
      'route_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('0 | 1 | 2 | 3 | 4'),
        ).array(),
      ),
      'disruption_modes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .pipe(type.enumerated(1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 100)),
        ).array(),
      ),
      'disruption_status?': type("'current' | 'planned'"),
      'token?': type('string'),
      'devid?': type('string'),
      'signature?': type('string'),
    }),
  )
  .output(V3DisruptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3DisruptionsModes = os
  .route({
    method: 'GET',
    path: '/v3/disruptions/modes',
    tags: ['Disruptions'],
    summary: 'Get all disruption modes',
    successDescription: 'Disruption specific modes',
  })
  .input(type({ 'token?': type('string'), 'devid?': type('string'), 'signature?': type('string') }))
  .output(V3DisruptionModesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3DisruptionsRouteRouteId = os
  .route({
    method: 'GET',
    path: '/v3/disruptions/route/{route_id}',
    tags: ['Disruptions'],
    summary: 'View all disruptions for a particular route',
    successDescription: 'All disruption information (if any exists) for the specified route.',
  })
  .input(
    type({
      route_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'disruption_status?': type("'current' | 'planned'"),
      'token?': type('string'),
      'devid?': type('string'),
      'signature?': type('string'),
    }),
  )
  .output(V3DisruptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3DisruptionsRouteRouteIdStopStopId = os
  .route({
    method: 'GET',
    path: '/v3/disruptions/route/{route_id}/stop/{stop_id}',
    tags: ['Disruptions'],
    summary: 'View all disruptions for a particular route and stop',
    successDescription:
      'All disruption information (if any exists) for the specified route and stop.',
  })
  .input(
    type({
      route_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      stop_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'disruption_status?': type("'current' | 'planned'"),
      'token?': type('string'),
      'devid?': type('string'),
      'signature?': type('string'),
    }),
  )
  .output(V3DisruptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3DisruptionsStopStopId = os
  .route({
    method: 'GET',
    path: '/v3/disruptions/stop/{stop_id}',
    tags: ['Disruptions'],
    summary: 'View all disruptions for a particular stop',
    successDescription: 'All disruption information (if any exists) for the specified stop.',
  })
  .input(
    type({
      stop_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'disruption_status?': type("'current' | 'planned'"),
      'token?': type('string'),
      'devid?': type('string'),
      'signature?': type('string'),
    }),
  )
  .output(V3DisruptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3DisruptionsDisruptionId = os
  .route({
    method: 'GET',
    path: '/v3/disruptions/{disruption_id}',
    tags: ['Disruptions'],
    summary: 'View a specific disruption',
    successDescription: 'Disruption information for the specified disruption ID.',
  })
  .input(
    type({
      disruption_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'token?': type('string'),
      'devid?': type('string'),
      'signature?': type('string'),
    }),
  )
  .output(V3DisruptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3FareEstimateMinZoneMinZoneMaxZoneMaxZone = os
  .route({
    method: 'GET',
    path: '/v3/fare_estimate/min_zone/{minZone}/max_zone/{maxZone}',
    tags: ['FareEstimate'],
    summary: 'Estimate a fare by zone',
    successDescription: 'Resultant set fare estimates',
  })
  .input(
    type({
      minZone: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      maxZone: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'journey_touch_on_utc?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'journey_touch_off_utc?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'is_journey_in_free_tram_zone?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'travelled_route_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('0 | 1 | 2 | 3 | 4'),
        ).array(),
      ),
      'token?': type('string'),
      'devid?': type('string'),
      'signature?': type('string'),
    }),
  )
  .output(V3FareEstimateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3Outlets = os
  .route({
    method: 'GET',
    path: '/v3/outlets',
    tags: ['Outlets'],
    summary: 'List all ticket outlets',
    successDescription: 'Ticket outlets.',
  })
  .input(
    type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'token?': type('string'),
      'devid?': type('string'),
      'signature?': type('string'),
    }),
  )
  .output(V3OutletResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3OutletsLocationLatitudeLongitude = os
  .route({
    method: 'GET',
    path: '/v3/outlets/location/{latitude},{longitude}',
    tags: ['Outlets'],
    summary: 'List ticket outlets near a specific location',
    successDescription: 'Ticket outlets near the specified location.',
  })
  .input(
    type({
      latitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      longitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'max_distance?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'token?': type('string'),
      'devid?': type('string'),
      'signature?': type('string'),
    }),
  )
  .output(V3OutletGeolocationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3PatternRunRunRefRouteTypeRouteType = os
  .route({
    method: 'GET',
    path: '/v3/pattern/run/{run_ref}/route_type/{route_type}',
    tags: ['Patterns'],
    summary: 'View the stopping pattern for a specific trip/service run',
    successDescription:
      'The stopping pattern of the specified run_ref and route type. (NOTE: the departure sequence field should be used to sort departures in chronological order, however it is not always N+1 or N-1 of the previous or following departure. e.g 100, 200, 250, 300 instead of 1, 2, 3, 4)',
  })
  .input(
    type({
      run_ref: type('string'),
      route_type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3 | 4'),
      expand: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'All' | 'Stop' | 'Route' | 'Run' | 'Direction' | 'Disruption' | 'VehicleDescriptor' | 'VehiclePosition' | 'None'",
        ).array(),
      ),
      'stop_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'date_utc?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'include_skipped_stops?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'include_geopath?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'token?': type('string'),
      'devid?': type('string'),
      'signature?': type('string'),
    }),
  )
  .output(V3StoppingPatternSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3RouteTypes = os
  .route({
    method: 'GET',
    path: '/v3/route_types',
    tags: ['RouteTypes'],
    summary: 'View all route types and their names',
    successDescription: 'All route types (i.e. identifiers of transport modes) and their names.',
  })
  .input(type({ 'token?': type('string'), 'devid?': type('string'), 'signature?': type('string') }))
  .output(V3RouteTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3Routes = os
  .route({
    method: 'GET',
    path: '/v3/routes',
    tags: ['Routes'],
    summary: 'View route names and numbers for all routes',
    successDescription: 'Route names and numbers for all routes of all route types.',
  })
  .input(
    type({
      'route_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('0 | 1 | 2 | 3 | 4'),
        ).array(),
      ),
      'route_name?': type('string'),
      'token?': type('string'),
      'devid?': type('string'),
      'signature?': type('string'),
    }),
  )
  .output(V3RouteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3RoutesRouteId = os
  .route({
    method: 'GET',
    path: '/v3/routes/{route_id}',
    tags: ['Routes'],
    summary: 'View route name and number for specific route ID',
    successDescription: 'The route name and number for the specified route ID.',
  })
  .input(
    type({
      route_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'include_geopath?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'geopath_utc?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'token?': type('string'),
      'devid?': type('string'),
      'signature?': type('string'),
    }),
  )
  .output(V3RouteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3RunsRouteRouteId = os
  .route({
    method: 'GET',
    path: '/v3/runs/route/{route_id}',
    tags: ['Runs'],
    summary: 'View all trip/service runs for a specific route ID',
    successDescription: 'All trip/service run details for the specified route ID.',
  })
  .input(
    type({
      route_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'All' | 'VehicleDescriptor' | 'VehiclePosition' | 'None'").array(),
      ),
      'date_utc?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'token?': type('string'),
      'devid?': type('string'),
      'signature?': type('string'),
    }),
  )
  .output(V3RunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3RunsRouteRouteIdRouteTypeRouteType = os
  .route({
    method: 'GET',
    path: '/v3/runs/route/{route_id}/route_type/{route_type}',
    tags: ['Runs'],
    summary: 'View all trip/service runs for a specific route ID and route type',
    successDescription: 'All trip/service run details for the specified route ID and route type.',
  })
  .input(
    type({
      route_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      route_type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3 | 4'),
      expand: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'All' | 'VehicleDescriptor' | 'VehiclePosition' | 'None'").array(),
      ),
      'date_utc?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'token?': type('string'),
      'devid?': type('string'),
      'signature?': type('string'),
    }),
  )
  .output(V3RunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3RunsRunRef = os
  .route({
    method: 'GET',
    path: '/v3/runs/{run_ref}',
    tags: ['Runs'],
    summary: 'View all trip/service runs for a specific run_ref',
    successDescription: 'All trip/service run details for the specified run_ref.',
  })
  .input(
    type({
      run_ref: type('string'),
      expand: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'All' | 'VehicleDescriptor' | 'VehiclePosition' | 'None'").array(),
      ),
      'date_utc?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'include_geopath?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'token?': type('string'),
      'devid?': type('string'),
      'signature?': type('string'),
    }),
  )
  .output(V3RunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3RunsRunRefRouteTypeRouteType = os
  .route({
    method: 'GET',
    path: '/v3/runs/{run_ref}/route_type/{route_type}',
    tags: ['Runs'],
    summary: 'View the trip/service run for a specific run_ref and route type',
    successDescription: 'The trip/service run details for the run_ref and route type specified.',
  })
  .input(
    type({
      run_ref: type('string'),
      route_type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3 | 4'),
      expand: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'All' | 'VehicleDescriptor' | 'VehiclePosition' | 'None'").array(),
      ),
      'date_utc?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'include_geopath?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'token?': type('string'),
      'devid?': type('string'),
      'signature?': type('string'),
    }),
  )
  .output(V3RunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3SearchSearchTerm = os
  .route({
    method: 'GET',
    path: '/v3/search/{search_term}',
    tags: ['Search'],
    summary: 'View stops, routes and myki ticket outlets that match the search term',
    successDescription:
      'Stops, routes and myki ticket outlets that contain the search term (note: stops and routes are ordered by route_type by default).',
  })
  .input(
    type({
      search_term: type('string'),
      'route_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('0 | 1 | 2 | 3 | 4'),
        ).array(),
      ),
      'latitude?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'longitude?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'max_distance?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'include_addresses?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_outlets?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'match_stop_by_suburb?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'match_route_by_suburb?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'match_stop_by_gtfs_stop_id?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'token?': type('string'),
      'devid?': type('string'),
      'signature?': type('string'),
    }),
  )
  .output(V3SearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3StopsLocationLatitudeLongitude = os
  .route({
    method: 'GET',
    path: '/v3/stops/location/{latitude},{longitude}',
    tags: ['Stops'],
    summary: 'View all stops near a specific location',
    successDescription: 'All stops near the specified location.',
  })
  .input(
    type({
      latitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      longitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'route_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('0 | 1 | 2 | 3 | 4'),
        ).array(),
      ),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max_distance?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'stop_disruptions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'token?': type('string'),
      'devid?': type('string'),
      'signature?': type('string'),
    }),
  )
  .output(V3StopsByDistanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3StopsRouteRouteIdRouteTypeRouteType = os
  .route({
    method: 'GET',
    path: '/v3/stops/route/{route_id}/route_type/{route_type}',
    tags: ['Stops'],
    summary: 'View all stops on a specific route',
    successDescription: 'All stops on the specified route.',
  })
  .input(
    type({
      route_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      route_type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3 | 4'),
      'direction_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'stop_disruptions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_geopath?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'geopath_utc?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'token?': type('string'),
      'devid?': type('string'),
      'signature?': type('string'),
    }),
  )
  .output(V3StopsOnRouteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3StopsStopIdRouteTypeRouteType = os
  .route({
    method: 'GET',
    path: '/v3/stops/{stop_id}/route_type/{route_type}',
    tags: ['Stops'],
    summary: 'View facilities at a specific stop (Metro and V/Line stations only)',
    successDescription:
      'Stop location, amenity and accessibility facility information for the specified stop (metropolitan and V/Line stations only).',
  })
  .input(
    type({
      stop_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      route_type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3 | 4'),
      'stop_location?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stop_amenities?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stop_accessibility?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stop_contact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stop_ticket?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'gtfs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stop_staffing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stop_disruptions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'token?': type('string'),
      'devid?': type('string'),
      'signature?': type('string'),
    }),
  )
  .output(V3StopResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
} from './components'

export const contract = {
  getV3DeparturesRouteTypeRouteTypeStopStopId: oc
    .route({
      method: 'GET',
      path: '/v3/departures/route_type/{route_type}/stop/{stop_id}',
      tags: ['Departures'],
      summary: 'View departures for all routes from a stop',
      successDescription:
        'Service departures from the specified stop for all routes of the specified route type; departures are timetabled and real-time (if applicable).',
    })
    .input(
      v.object({
        route_type: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
        stop_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        platform_numbers: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
        ),
        direction_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        gtfs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        date_utc: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        include_cancelled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        look_backwards: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'All',
                'Stop',
                'Route',
                'Run',
                'Direction',
                'Disruption',
                'VehicleDescriptor',
                'VehiclePosition',
                'None',
              ]),
            ),
          ),
        ),
        include_geopath: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3DeparturesResponseSchema),
  getV3DeparturesRouteTypeRouteTypeStopStopIdRouteRouteId: oc
    .route({
      method: 'GET',
      path: '/v3/departures/route_type/{route_type}/stop/{stop_id}/route/{route_id}',
      tags: ['Departures'],
      summary: 'View departures for a specific route from a stop',
      successDescription:
        'Service departures from the specified stop for the specified route (and route type); departures are timetabled and real-time (if applicable).',
    })
    .input(
      v.object({
        route_type: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
        stop_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        route_id: v.string(),
        direction_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        gtfs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        date_utc: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        include_cancelled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        look_backwards: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'All',
                'Stop',
                'Route',
                'Run',
                'Direction',
                'Disruption',
                'VehicleDescriptor',
                'VehiclePosition',
                'None',
              ]),
            ),
          ),
        ),
        include_geopath: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3DeparturesResponseSchema),
  getV3DirectionsRouteRouteId: oc
    .route({
      method: 'GET',
      path: '/v3/directions/route/{route_id}',
      tags: ['Directions'],
      summary: 'View directions that a route travels in',
      successDescription: 'The directions that a specified route travels in.',
    })
    .input(
      v.object({
        route_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3DirectionsResponseSchema),
  getV3DirectionsDirectionId: oc
    .route({
      method: 'GET',
      path: '/v3/directions/{direction_id}',
      tags: ['Directions'],
      summary: 'View all routes for a direction of travel',
      successDescription: 'All routes that travel in the specified direction.',
    })
    .input(
      v.object({
        direction_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3DirectionsResponseSchema),
  getV3DirectionsDirectionIdRouteTypeRouteType: oc
    .route({
      method: 'GET',
      path: '/v3/directions/{direction_id}/route_type/{route_type}',
      tags: ['Directions'],
      summary: 'View all routes of a particular type for a direction of travel',
      successDescription:
        'All routes of the specified route type that travel in the specified direction.',
    })
    .input(
      v.object({
        direction_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        route_type: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3DirectionsResponseSchema),
  getV3Disruptions: oc
    .route({
      method: 'GET',
      path: '/v3/disruptions',
      tags: ['Disruptions'],
      summary: 'View all disruptions for all route types',
      successDescription: 'All disruption information for all route types.',
    })
    .input(
      v.object({
        route_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
              ),
            ),
          ),
        ),
        disruption_modes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 100],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(1),
                  v.literal(2),
                  v.literal(3),
                  v.literal(4),
                  v.literal(5),
                  v.literal(7),
                  v.literal(8),
                  v.literal(9),
                  v.literal(10),
                  v.literal(11),
                  v.literal(12),
                  v.literal(13),
                  v.literal(14),
                  v.literal(100),
                ]),
              ),
            ),
          ),
        ),
        disruption_status: v.optional(v.picklist(['current', 'planned'])),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3DisruptionsResponseSchema),
  getV3DisruptionsModes: oc
    .route({
      method: 'GET',
      path: '/v3/disruptions/modes',
      tags: ['Disruptions'],
      summary: 'Get all disruption modes',
      successDescription: 'Disruption specific modes',
    })
    .input(
      v.object({
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3DisruptionModesResponseSchema),
  getV3DisruptionsRouteRouteId: oc
    .route({
      method: 'GET',
      path: '/v3/disruptions/route/{route_id}',
      tags: ['Disruptions'],
      summary: 'View all disruptions for a particular route',
      successDescription: 'All disruption information (if any exists) for the specified route.',
    })
    .input(
      v.object({
        route_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        disruption_status: v.optional(v.picklist(['current', 'planned'])),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3DisruptionsResponseSchema),
  getV3DisruptionsRouteRouteIdStopStopId: oc
    .route({
      method: 'GET',
      path: '/v3/disruptions/route/{route_id}/stop/{stop_id}',
      tags: ['Disruptions'],
      summary: 'View all disruptions for a particular route and stop',
      successDescription:
        'All disruption information (if any exists) for the specified route and stop.',
    })
    .input(
      v.object({
        route_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        stop_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        disruption_status: v.optional(v.picklist(['current', 'planned'])),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3DisruptionsResponseSchema),
  getV3DisruptionsStopStopId: oc
    .route({
      method: 'GET',
      path: '/v3/disruptions/stop/{stop_id}',
      tags: ['Disruptions'],
      summary: 'View all disruptions for a particular stop',
      successDescription: 'All disruption information (if any exists) for the specified stop.',
    })
    .input(
      v.object({
        stop_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        disruption_status: v.optional(v.picklist(['current', 'planned'])),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3DisruptionsResponseSchema),
  getV3DisruptionsDisruptionId: oc
    .route({
      method: 'GET',
      path: '/v3/disruptions/{disruption_id}',
      tags: ['Disruptions'],
      summary: 'View a specific disruption',
      successDescription: 'Disruption information for the specified disruption ID.',
    })
    .input(
      v.object({
        disruption_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3DisruptionResponseSchema),
  getV3FareEstimateMinZoneMinZoneMaxZoneMaxZone: oc
    .route({
      method: 'GET',
      path: '/v3/fare_estimate/min_zone/{minZone}/max_zone/{maxZone}',
      tags: ['FareEstimate'],
      summary: 'Estimate a fare by zone',
      successDescription: 'Resultant set fare estimates',
    })
    .input(
      v.object({
        minZone: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        maxZone: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        journey_touch_on_utc: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        journey_touch_off_utc: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        is_journey_in_free_tram_zone: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        travelled_route_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
              ),
            ),
          ),
        ),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3FareEstimateResponseSchema),
  getV3Outlets: oc
    .route({
      method: 'GET',
      path: '/v3/outlets',
      tags: ['Outlets'],
      summary: 'List all ticket outlets',
      successDescription: 'Ticket outlets.',
    })
    .input(
      v.object({
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3OutletResponseSchema),
  getV3OutletsLocationLatitudeLongitude: oc
    .route({
      method: 'GET',
      path: '/v3/outlets/location/{latitude},{longitude}',
      tags: ['Outlets'],
      summary: 'List ticket outlets near a specific location',
      successDescription: 'Ticket outlets near the specified location.',
    })
    .input(
      v.object({
        latitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        longitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        max_distance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3OutletGeolocationResponseSchema),
  getV3PatternRunRunRefRouteTypeRouteType: oc
    .route({
      method: 'GET',
      path: '/v3/pattern/run/{run_ref}/route_type/{route_type}',
      tags: ['Patterns'],
      summary: 'View the stopping pattern for a specific trip/service run',
      successDescription:
        'The stopping pattern of the specified run_ref and route type. (NOTE: the departure sequence field should be used to sort departures in chronological order, however it is not always N+1 or N-1 of the previous or following departure. e.g 100, 200, 250, 300 instead of 1, 2, 3, 4)',
    })
    .input(
      v.object({
        run_ref: v.string(),
        route_type: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
        expand: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'All',
              'Stop',
              'Route',
              'Run',
              'Direction',
              'Disruption',
              'VehicleDescriptor',
              'VehiclePosition',
              'None',
            ]),
          ),
        ),
        stop_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        date_utc: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        include_skipped_stops: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_geopath: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3StoppingPatternSchema),
  getV3RouteTypes: oc
    .route({
      method: 'GET',
      path: '/v3/route_types',
      tags: ['RouteTypes'],
      summary: 'View all route types and their names',
      successDescription: 'All route types (i.e. identifiers of transport modes) and their names.',
    })
    .input(
      v.object({
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3RouteTypesResponseSchema),
  getV3Routes: oc
    .route({
      method: 'GET',
      path: '/v3/routes',
      tags: ['Routes'],
      summary: 'View route names and numbers for all routes',
      successDescription: 'Route names and numbers for all routes of all route types.',
    })
    .input(
      v.object({
        route_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
              ),
            ),
          ),
        ),
        route_name: v.optional(v.string()),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3RouteResponseSchema),
  getV3RoutesRouteId: oc
    .route({
      method: 'GET',
      path: '/v3/routes/{route_id}',
      tags: ['Routes'],
      summary: 'View route name and number for specific route ID',
      successDescription: 'The route name and number for the specified route ID.',
    })
    .input(
      v.object({
        route_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        include_geopath: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        geopath_utc: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3RouteResponseSchema),
  getV3RunsRouteRouteId: oc
    .route({
      method: 'GET',
      path: '/v3/runs/route/{route_id}',
      tags: ['Runs'],
      summary: 'View all trip/service runs for a specific route ID',
      successDescription: 'All trip/service run details for the specified route ID.',
    })
    .input(
      v.object({
        route_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
          ),
        ),
        date_utc: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3RunsResponseSchema),
  getV3RunsRouteRouteIdRouteTypeRouteType: oc
    .route({
      method: 'GET',
      path: '/v3/runs/route/{route_id}/route_type/{route_type}',
      tags: ['Runs'],
      summary: 'View all trip/service runs for a specific route ID and route type',
      successDescription: 'All trip/service run details for the specified route ID and route type.',
    })
    .input(
      v.object({
        route_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        route_type: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
        expand: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
        ),
        date_utc: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3RunsResponseSchema),
  getV3RunsRunRef: oc
    .route({
      method: 'GET',
      path: '/v3/runs/{run_ref}',
      tags: ['Runs'],
      summary: 'View all trip/service runs for a specific run_ref',
      successDescription: 'All trip/service run details for the specified run_ref.',
    })
    .input(
      v.object({
        run_ref: v.string(),
        expand: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
        ),
        date_utc: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        include_geopath: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3RunsResponseSchema),
  getV3RunsRunRefRouteTypeRouteType: oc
    .route({
      method: 'GET',
      path: '/v3/runs/{run_ref}/route_type/{route_type}',
      tags: ['Runs'],
      summary: 'View the trip/service run for a specific run_ref and route type',
      successDescription: 'The trip/service run details for the run_ref and route type specified.',
    })
    .input(
      v.object({
        run_ref: v.string(),
        route_type: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
        expand: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
        ),
        date_utc: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        include_geopath: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3RunResponseSchema),
  getV3SearchSearchTerm: oc
    .route({
      method: 'GET',
      path: '/v3/search/{search_term}',
      tags: ['Search'],
      summary: 'View stops, routes and myki ticket outlets that match the search term',
      successDescription:
        'Stops, routes and myki ticket outlets that contain the search term (note: stops and routes are ordered by route_type by default).',
    })
    .input(
      v.object({
        search_term: v.string(),
        route_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
              ),
            ),
          ),
        ),
        latitude: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        longitude: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        max_distance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        include_addresses: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_outlets: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        match_stop_by_suburb: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        match_route_by_suburb: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        match_stop_by_gtfs_stop_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3SearchResultSchema),
  getV3StopsLocationLatitudeLongitude: oc
    .route({
      method: 'GET',
      path: '/v3/stops/location/{latitude},{longitude}',
      tags: ['Stops'],
      summary: 'View all stops near a specific location',
      successDescription: 'All stops near the specified location.',
    })
    .input(
      v.object({
        latitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        longitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        route_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
              ),
            ),
          ),
        ),
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max_distance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        stop_disruptions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3StopsByDistanceResponseSchema),
  getV3StopsRouteRouteIdRouteTypeRouteType: oc
    .route({
      method: 'GET',
      path: '/v3/stops/route/{route_id}/route_type/{route_type}',
      tags: ['Stops'],
      summary: 'View all stops on a specific route',
      successDescription: 'All stops on the specified route.',
    })
    .input(
      v.object({
        route_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        route_type: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
        direction_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        stop_disruptions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_geopath: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        geopath_utc: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3StopsOnRouteResponseSchema),
  getV3StopsStopIdRouteTypeRouteType: oc
    .route({
      method: 'GET',
      path: '/v3/stops/{stop_id}/route_type/{route_type}',
      tags: ['Stops'],
      summary: 'View facilities at a specific stop (Metro and V/Line stations only)',
      successDescription:
        'Stop location, amenity and accessibility facility information for the specified stop (metropolitan and V/Line stations only).',
    })
    .input(
      v.object({
        stop_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        route_type: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
        stop_location: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        stop_amenities: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        stop_accessibility: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        stop_contact: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        stop_ticket: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        gtfs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        stop_staffing: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        stop_disruptions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3StopResponseSchema),
}

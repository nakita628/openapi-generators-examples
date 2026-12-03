import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        route_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        ),
        stop_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        platform_numbers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        direction_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        gtfs: z.stringbool().exactOptional(),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        include_cancelled: z.stringbool().exactOptional(),
        look_backwards: z.stringbool().exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        include_geopath: z.stringbool().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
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
      z.object({
        route_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        ),
        stop_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        route_id: z.string(),
        direction_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        gtfs: z.stringbool().exactOptional(),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        include_cancelled: z.stringbool().exactOptional(),
        look_backwards: z.stringbool().exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        include_geopath: z.stringbool().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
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
      z.object({
        route_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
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
      z.object({
        direction_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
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
      z.object({
        direction_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        route_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        ),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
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
      z.object({
        route_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
              ),
            ),
          )
          .exactOptional(),
        disruption_modes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([
                  z.literal(1),
                  z.literal(2),
                  z.literal(3),
                  z.literal(4),
                  z.literal(5),
                  z.literal(7),
                  z.literal(8),
                  z.literal(9),
                  z.literal(10),
                  z.literal(11),
                  z.literal(12),
                  z.literal(13),
                  z.literal(14),
                  z.literal(100),
                ]),
              ),
            ),
          )
          .exactOptional(),
        disruption_status: z.enum(['current', 'planned']).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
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
      z.object({
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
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
      z.object({
        route_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        disruption_status: z.enum(['current', 'planned']).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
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
      z.object({
        route_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        stop_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        disruption_status: z.enum(['current', 'planned']).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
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
      z.object({
        stop_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        disruption_status: z.enum(['current', 'planned']).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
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
      z.object({
        disruption_id: z.coerce.bigint().pipe(z.int64()),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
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
      z.object({
        minZone: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        maxZone: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        journey_touch_on_utc: z.iso.datetime({ offset: true }).exactOptional(),
        journey_touch_off_utc: z.iso.datetime({ offset: true }).exactOptional(),
        is_journey_in_free_tram_zone: z.stringbool().exactOptional(),
        travelled_route_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
              ),
            ),
          )
          .exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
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
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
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
      z.object({
        latitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        longitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        max_distance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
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
      z.object({
        run_ref: z.string(),
        route_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        ),
        expand: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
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
        stop_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        include_skipped_stops: z.stringbool().exactOptional(),
        include_geopath: z.stringbool().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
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
      z.object({
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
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
      z.object({
        route_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
              ),
            ),
          )
          .exactOptional(),
        route_name: z.string().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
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
      z.object({
        route_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        include_geopath: z.stringbool().exactOptional(),
        geopath_utc: z.iso.datetime({ offset: true }).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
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
      z.object({
        route_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
          )
          .exactOptional(),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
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
      z.object({
        route_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        route_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        ),
        expand: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
        ),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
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
      z.object({
        run_ref: z.string(),
        expand: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
        ),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        include_geopath: z.stringbool().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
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
      z.object({
        run_ref: z.string(),
        route_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        ),
        expand: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
        ),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        include_geopath: z.stringbool().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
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
      z.object({
        search_term: z.string(),
        route_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
              ),
            ),
          )
          .exactOptional(),
        latitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        longitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max_distance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        include_addresses: z.stringbool().exactOptional(),
        include_outlets: z.stringbool().exactOptional(),
        match_stop_by_suburb: z.stringbool().exactOptional(),
        match_route_by_suburb: z.stringbool().exactOptional(),
        match_stop_by_gtfs_stop_id: z.stringbool().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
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
      z.object({
        latitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        longitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        route_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
              ),
            ),
          )
          .exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max_distance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        stop_disruptions: z.stringbool().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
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
      z.object({
        route_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        route_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        ),
        direction_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        stop_disruptions: z.stringbool().exactOptional(),
        include_geopath: z.stringbool().exactOptional(),
        geopath_utc: z.iso.datetime({ offset: true }).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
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
      z.object({
        stop_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        route_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        ),
        stop_location: z.stringbool().exactOptional(),
        stop_amenities: z.stringbool().exactOptional(),
        stop_accessibility: z.stringbool().exactOptional(),
        stop_contact: z.stringbool().exactOptional(),
        stop_ticket: z.stringbool().exactOptional(),
        gtfs: z.stringbool().exactOptional(),
        stop_staffing: z.stringbool().exactOptional(),
        stop_disruptions: z.stringbool().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    )
    .output(V3StopResponseSchema),
}

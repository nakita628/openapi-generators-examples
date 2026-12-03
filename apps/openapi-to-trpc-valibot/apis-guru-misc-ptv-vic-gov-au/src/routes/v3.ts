import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3DeparturesRouteTypeRouteTypeStopStopId: t.procedure
    .input(
      v.object({
        route_type: v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        stop_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        platform_numbers: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        direction_id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        gtfs: v.optional(v.boolean()),
        date_utc: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        max_results: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        include_cancelled: v.optional(v.boolean()),
        look_backwards: v.optional(v.boolean()),
        expand: v.optional(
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
        include_geopath: v.optional(v.boolean()),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3DeparturesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DeparturesRouteTypeRouteTypeStopStopIdRouteRouteId: t.procedure
    .input(
      v.object({
        route_type: v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        stop_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        route_id: v.string(),
        direction_id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        gtfs: v.optional(v.boolean()),
        date_utc: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        max_results: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        include_cancelled: v.optional(v.boolean()),
        look_backwards: v.optional(v.boolean()),
        expand: v.optional(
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
        include_geopath: v.optional(v.boolean()),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3DeparturesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DirectionsRouteRouteId: t.procedure
    .input(
      v.object({
        route_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3DirectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DirectionsDirectionId: t.procedure
    .input(
      v.object({
        direction_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3DirectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DirectionsDirectionIdRouteTypeRouteType: t.procedure
    .input(
      v.object({
        direction_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        route_type: v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3DirectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Disruptions: t.procedure
    .input(
      v.partial(
        v.object({
          route_types: v.array(
            v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
          ),
          disruption_modes: v.array(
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
          disruption_status: v.picklist(['current', 'planned']),
          token: v.string(),
          devid: v.string(),
          signature: v.string(),
        }),
      ),
    )
    .output(V3DisruptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DisruptionsModes: t.procedure
    .input(v.partial(v.object({ token: v.string(), devid: v.string(), signature: v.string() })))
    .output(V3DisruptionModesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DisruptionsRouteRouteId: t.procedure
    .input(
      v.object({
        route_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        disruption_status: v.optional(v.picklist(['current', 'planned'])),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3DisruptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DisruptionsRouteRouteIdStopStopId: t.procedure
    .input(
      v.object({
        route_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        stop_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        disruption_status: v.optional(v.picklist(['current', 'planned'])),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3DisruptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DisruptionsStopStopId: t.procedure
    .input(
      v.object({
        stop_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        disruption_status: v.optional(v.picklist(['current', 'planned'])),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3DisruptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DisruptionsDisruptionId: t.procedure
    .input(
      v.object({
        disruption_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3DisruptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3FareEstimateMinZoneMinZoneMaxZoneMaxZone: t.procedure
    .input(
      v.object({
        minZone: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        maxZone: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
        is_journey_in_free_tram_zone: v.optional(v.boolean()),
        travelled_route_types: v.optional(
          v.array(v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)])),
        ),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3FareEstimateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Outlets: t.procedure
    .input(
      v.partial(
        v.object({
          max_results: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          token: v.string(),
          devid: v.string(),
          signature: v.string(),
        }),
      ),
    )
    .output(V3OutletResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3OutletsLocationLatitudeLongitude: t.procedure
    .input(
      v.object({
        latitude: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        longitude: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        max_distance: v.optional(v.number()),
        max_results: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3OutletGeolocationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PatternRunRunRefRouteTypeRouteType: t.procedure
    .input(
      v.object({
        run_ref: v.string(),
        route_type: v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        expand: v.array(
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
        stop_id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        date_utc: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        include_skipped_stops: v.optional(v.boolean()),
        include_geopath: v.optional(v.boolean()),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3StoppingPatternSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3RouteTypes: t.procedure
    .input(v.partial(v.object({ token: v.string(), devid: v.string(), signature: v.string() })))
    .output(V3RouteTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Routes: t.procedure
    .input(
      v.partial(
        v.object({
          route_types: v.array(
            v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
          ),
          route_name: v.string(),
          token: v.string(),
          devid: v.string(),
          signature: v.string(),
        }),
      ),
    )
    .output(V3RouteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3RoutesRouteId: t.procedure
    .input(
      v.object({
        route_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        include_geopath: v.optional(v.boolean()),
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
    .output(V3RouteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3RunsRouteRouteId: t.procedure
    .input(
      v.object({
        route_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        expand: v.optional(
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
    .output(V3RunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3RunsRouteRouteIdRouteTypeRouteType: t.procedure
    .input(
      v.object({
        route_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        route_type: v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        expand: v.array(v.picklist(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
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
    .output(V3RunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3RunsRunRef: t.procedure
    .input(
      v.object({
        run_ref: v.string(),
        expand: v.array(v.picklist(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
        date_utc: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        include_geopath: v.optional(v.boolean()),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3RunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3RunsRunRefRouteTypeRouteType: t.procedure
    .input(
      v.object({
        run_ref: v.string(),
        route_type: v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        expand: v.array(v.picklist(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
        date_utc: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        include_geopath: v.optional(v.boolean()),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3RunResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchSearchTerm: t.procedure
    .input(
      v.object({
        search_term: v.string(),
        route_types: v.optional(
          v.array(v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)])),
        ),
        latitude: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        longitude: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        max_distance: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        include_addresses: v.optional(v.boolean()),
        include_outlets: v.optional(v.boolean()),
        match_stop_by_suburb: v.optional(v.boolean()),
        match_route_by_suburb: v.optional(v.boolean()),
        match_stop_by_gtfs_stop_id: v.optional(v.boolean()),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3SearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3StopsLocationLatitudeLongitude: t.procedure
    .input(
      v.object({
        latitude: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        longitude: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        route_types: v.optional(
          v.array(v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)])),
        ),
        max_results: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max_distance: v.optional(v.number()),
        stop_disruptions: v.optional(v.boolean()),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3StopsByDistanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3StopsRouteRouteIdRouteTypeRouteType: t.procedure
    .input(
      v.object({
        route_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        route_type: v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        direction_id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        stop_disruptions: v.optional(v.boolean()),
        include_geopath: v.optional(v.boolean()),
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
    .output(V3StopsOnRouteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3StopsStopIdRouteTypeRouteType: t.procedure
    .input(
      v.object({
        stop_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        route_type: v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        stop_location: v.optional(v.boolean()),
        stop_amenities: v.optional(v.boolean()),
        stop_accessibility: v.optional(v.boolean()),
        stop_contact: v.optional(v.boolean()),
        stop_ticket: v.optional(v.boolean()),
        gtfs: v.optional(v.boolean()),
        stop_staffing: v.optional(v.boolean()),
        stop_disruptions: v.optional(v.boolean()),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
      }),
    )
    .output(V3StopResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

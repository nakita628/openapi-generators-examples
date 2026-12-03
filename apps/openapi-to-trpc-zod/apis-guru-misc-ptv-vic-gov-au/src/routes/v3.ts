import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3DeparturesRouteTypeRouteTypeStopStopId: t.procedure
    .input(
      z.object({
        route_type: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        stop_id: z.int32(),
        platform_numbers: z.array(z.int32()).exactOptional(),
        direction_id: z.int32().exactOptional(),
        gtfs: z.boolean().exactOptional(),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        max_results: z.int32().exactOptional(),
        include_cancelled: z.boolean().exactOptional(),
        look_backwards: z.boolean().exactOptional(),
        expand: z
          .array(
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
          )
          .exactOptional(),
        include_geopath: z.boolean().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    )
    .output(V3DeparturesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DeparturesRouteTypeRouteTypeStopStopIdRouteRouteId: t.procedure
    .input(
      z.object({
        route_type: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        stop_id: z.int32(),
        route_id: z.string(),
        direction_id: z.int32().exactOptional(),
        gtfs: z.boolean().exactOptional(),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        max_results: z.int32().exactOptional(),
        include_cancelled: z.boolean().exactOptional(),
        look_backwards: z.boolean().exactOptional(),
        expand: z
          .array(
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
          )
          .exactOptional(),
        include_geopath: z.boolean().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    )
    .output(V3DeparturesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DirectionsRouteRouteId: t.procedure
    .input(
      z.object({
        route_id: z.int32(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    )
    .output(V3DirectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DirectionsDirectionId: t.procedure
    .input(
      z.object({
        direction_id: z.int32(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    )
    .output(V3DirectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DirectionsDirectionIdRouteTypeRouteType: t.procedure
    .input(
      z.object({
        direction_id: z.int32(),
        route_type: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    )
    .output(V3DirectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Disruptions: t.procedure
    .input(
      z.object({
        route_types: z
          .array(z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]))
          .exactOptional(),
        disruption_modes: z
          .array(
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
          )
          .exactOptional(),
        disruption_status: z.enum(['current', 'planned']).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    )
    .output(V3DisruptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DisruptionsModes: t.procedure
    .input(
      z.object({
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    )
    .output(V3DisruptionModesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DisruptionsRouteRouteId: t.procedure
    .input(
      z.object({
        route_id: z.int32(),
        disruption_status: z.enum(['current', 'planned']).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    )
    .output(V3DisruptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DisruptionsRouteRouteIdStopStopId: t.procedure
    .input(
      z.object({
        route_id: z.int32(),
        stop_id: z.int32(),
        disruption_status: z.enum(['current', 'planned']).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    )
    .output(V3DisruptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DisruptionsStopStopId: t.procedure
    .input(
      z.object({
        stop_id: z.int32(),
        disruption_status: z.enum(['current', 'planned']).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    )
    .output(V3DisruptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DisruptionsDisruptionId: t.procedure
    .input(
      z.object({
        disruption_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    )
    .output(V3DisruptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3FareEstimateMinZoneMinZoneMaxZoneMaxZone: t.procedure
    .input(
      z.object({
        minZone: z.int32(),
        maxZone: z.int32(),
        journey_touch_on_utc: z.iso.datetime({ offset: true }).exactOptional(),
        journey_touch_off_utc: z.iso.datetime({ offset: true }).exactOptional(),
        is_journey_in_free_tram_zone: z.boolean().exactOptional(),
        travelled_route_types: z
          .array(z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]))
          .exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    )
    .output(V3FareEstimateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Outlets: t.procedure
    .input(
      z.object({
        max_results: z.int32().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    )
    .output(V3OutletResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3OutletsLocationLatitudeLongitude: t.procedure
    .input(
      z.object({
        latitude: z.float32(),
        longitude: z.float32(),
        max_distance: z.number().exactOptional(),
        max_results: z.int32().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    )
    .output(V3OutletGeolocationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PatternRunRunRefRouteTypeRouteType: t.procedure
    .input(
      z.object({
        run_ref: z.string(),
        route_type: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        expand: z.array(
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
        stop_id: z.int32().exactOptional(),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        include_skipped_stops: z.boolean().exactOptional(),
        include_geopath: z.boolean().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    )
    .output(V3StoppingPatternSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3RouteTypes: t.procedure
    .input(
      z.object({
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    )
    .output(V3RouteTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Routes: t.procedure
    .input(
      z.object({
        route_types: z
          .array(z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]))
          .exactOptional(),
        route_name: z.string().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    )
    .output(V3RouteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3RoutesRouteId: t.procedure
    .input(
      z.object({
        route_id: z.int32(),
        include_geopath: z.boolean().exactOptional(),
        geopath_utc: z.iso.datetime({ offset: true }).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    )
    .output(V3RouteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3RunsRouteRouteId: t.procedure
    .input(
      z.object({
        route_id: z.int32(),
        expand: z
          .array(z.enum(['All', 'VehicleDescriptor', 'VehiclePosition', 'None']))
          .exactOptional(),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    )
    .output(V3RunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3RunsRouteRouteIdRouteTypeRouteType: t.procedure
    .input(
      z.object({
        route_id: z.int32(),
        route_type: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        expand: z.array(z.enum(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    )
    .output(V3RunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3RunsRunRef: t.procedure
    .input(
      z.object({
        run_ref: z.string(),
        expand: z.array(z.enum(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        include_geopath: z.boolean().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    )
    .output(V3RunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3RunsRunRefRouteTypeRouteType: t.procedure
    .input(
      z.object({
        run_ref: z.string(),
        route_type: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        expand: z.array(z.enum(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        include_geopath: z.boolean().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    )
    .output(V3RunResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchSearchTerm: t.procedure
    .input(
      z.object({
        search_term: z.string(),
        route_types: z
          .array(z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]))
          .exactOptional(),
        latitude: z.float32().exactOptional(),
        longitude: z.float32().exactOptional(),
        max_distance: z.float32().exactOptional(),
        include_addresses: z.boolean().exactOptional(),
        include_outlets: z.boolean().exactOptional(),
        match_stop_by_suburb: z.boolean().exactOptional(),
        match_route_by_suburb: z.boolean().exactOptional(),
        match_stop_by_gtfs_stop_id: z.boolean().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    )
    .output(V3SearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3StopsLocationLatitudeLongitude: t.procedure
    .input(
      z.object({
        latitude: z.float32(),
        longitude: z.float32(),
        route_types: z
          .array(z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]))
          .exactOptional(),
        max_results: z.int32().exactOptional(),
        max_distance: z.number().exactOptional(),
        stop_disruptions: z.boolean().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    )
    .output(V3StopsByDistanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3StopsRouteRouteIdRouteTypeRouteType: t.procedure
    .input(
      z.object({
        route_id: z.int32(),
        route_type: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        direction_id: z.int32().exactOptional(),
        stop_disruptions: z.boolean().exactOptional(),
        include_geopath: z.boolean().exactOptional(),
        geopath_utc: z.iso.datetime({ offset: true }).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    )
    .output(V3StopsOnRouteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3StopsStopIdRouteTypeRouteType: t.procedure
    .input(
      z.object({
        stop_id: z.int32(),
        route_type: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        stop_location: z.boolean().exactOptional(),
        stop_amenities: z.boolean().exactOptional(),
        stop_accessibility: z.boolean().exactOptional(),
        stop_contact: z.boolean().exactOptional(),
        stop_ticket: z.boolean().exactOptional(),
        gtfs: z.boolean().exactOptional(),
        stop_staffing: z.boolean().exactOptional(),
        stop_disruptions: z.boolean().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    )
    .output(V3StopResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

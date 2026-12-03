import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          route_type: Schema.Literals([0, 1, 2, 3, 4]),
          stop_id: Schema.Number.check(Schema.isInt32()),
          platform_numbers: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          direction_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          gtfs: Schema.optionalKey(Schema.Boolean),
          date_utc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          max_results: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          include_cancelled: Schema.optionalKey(Schema.Boolean),
          look_backwards: Schema.optionalKey(Schema.Boolean),
          expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          include_geopath: Schema.optionalKey(Schema.Boolean),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V3DeparturesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DeparturesRouteTypeRouteTypeStopStopIdRouteRouteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          route_type: Schema.Literals([0, 1, 2, 3, 4]),
          stop_id: Schema.Number.check(Schema.isInt32()),
          route_id: Schema.String,
          direction_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          gtfs: Schema.optionalKey(Schema.Boolean),
          date_utc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          max_results: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          include_cancelled: Schema.optionalKey(Schema.Boolean),
          look_backwards: Schema.optionalKey(Schema.Boolean),
          expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          include_geopath: Schema.optionalKey(Schema.Boolean),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V3DeparturesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DirectionsRouteRouteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          route_id: Schema.Number.check(Schema.isInt32()),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V3DirectionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DirectionsDirectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction_id: Schema.Number.check(Schema.isInt32()),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V3DirectionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DirectionsDirectionIdRouteTypeRouteType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction_id: Schema.Number.check(Schema.isInt32()),
          route_type: Schema.Literals([0, 1, 2, 3, 4]),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V3DirectionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Disruptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          route_types: Schema.optionalKey(Schema.Array(Schema.Literals([0, 1, 2, 3, 4]))),
          disruption_modes: Schema.optionalKey(
            Schema.Array(Schema.Literals([1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 100])),
          ),
          disruption_status: Schema.optionalKey(Schema.Literals(['current', 'planned'])),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V3DisruptionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DisruptionsModes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V3DisruptionModesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DisruptionsRouteRouteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          route_id: Schema.Number.check(Schema.isInt32()),
          disruption_status: Schema.optionalKey(Schema.Literals(['current', 'planned'])),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V3DisruptionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DisruptionsRouteRouteIdStopStopId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          route_id: Schema.Number.check(Schema.isInt32()),
          stop_id: Schema.Number.check(Schema.isInt32()),
          disruption_status: Schema.optionalKey(Schema.Literals(['current', 'planned'])),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V3DisruptionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DisruptionsStopStopId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stop_id: Schema.Number.check(Schema.isInt32()),
          disruption_status: Schema.optionalKey(Schema.Literals(['current', 'planned'])),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V3DisruptionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3DisruptionsDisruptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          disruption_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V3DisruptionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3FareEstimateMinZoneMinZoneMaxZoneMaxZone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          minZone: Schema.Number.check(Schema.isInt32()),
          maxZone: Schema.Number.check(Schema.isInt32()),
          journey_touch_on_utc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          journey_touch_off_utc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          is_journey_in_free_tram_zone: Schema.optionalKey(Schema.Boolean),
          travelled_route_types: Schema.optionalKey(Schema.Array(Schema.Literals([0, 1, 2, 3, 4]))),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V3FareEstimateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Outlets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V3OutletResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3OutletsLocationLatitudeLongitude: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          latitude: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
          longitude: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
          max_distance: Schema.optionalKey(Schema.Number),
          max_results: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V3OutletGeolocationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PatternRunRunRefRouteTypeRouteType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          run_ref: Schema.String,
          route_type: Schema.Literals([0, 1, 2, 3, 4]),
          expand: Schema.Array(
            Schema.Literals([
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
          stop_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          date_utc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          include_skipped_stops: Schema.optionalKey(Schema.Boolean),
          include_geopath: Schema.optionalKey(Schema.Boolean),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V3StoppingPatternSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3RouteTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V3RouteTypesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Routes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          route_types: Schema.optionalKey(Schema.Array(Schema.Literals([0, 1, 2, 3, 4]))),
          route_name: Schema.optionalKey(Schema.String),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V3RouteResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3RoutesRouteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          route_id: Schema.Number.check(Schema.isInt32()),
          include_geopath: Schema.optionalKey(Schema.Boolean),
          geopath_utc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V3RouteResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3RunsRouteRouteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          route_id: Schema.Number.check(Schema.isInt32()),
          expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
          ),
          date_utc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V3RunsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3RunsRouteRouteIdRouteTypeRouteType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          route_id: Schema.Number.check(Schema.isInt32()),
          route_type: Schema.Literals([0, 1, 2, 3, 4]),
          expand: Schema.Array(
            Schema.Literals(['All', 'VehicleDescriptor', 'VehiclePosition', 'None']),
          ),
          date_utc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V3RunsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3RunsRunRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          run_ref: Schema.String,
          expand: Schema.Array(
            Schema.Literals(['All', 'VehicleDescriptor', 'VehiclePosition', 'None']),
          ),
          date_utc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          include_geopath: Schema.optionalKey(Schema.Boolean),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V3RunsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3RunsRunRefRouteTypeRouteType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          run_ref: Schema.String,
          route_type: Schema.Literals([0, 1, 2, 3, 4]),
          expand: Schema.Array(
            Schema.Literals(['All', 'VehicleDescriptor', 'VehiclePosition', 'None']),
          ),
          date_utc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          include_geopath: Schema.optionalKey(Schema.Boolean),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V3RunResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SearchSearchTerm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search_term: Schema.String,
          route_types: Schema.optionalKey(Schema.Array(Schema.Literals([0, 1, 2, 3, 4]))),
          latitude: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          longitude: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          max_distance: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          include_addresses: Schema.optionalKey(Schema.Boolean),
          include_outlets: Schema.optionalKey(Schema.Boolean),
          match_stop_by_suburb: Schema.optionalKey(Schema.Boolean),
          match_route_by_suburb: Schema.optionalKey(Schema.Boolean),
          match_stop_by_gtfs_stop_id: Schema.optionalKey(Schema.Boolean),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V3SearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3StopsLocationLatitudeLongitude: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          latitude: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
          longitude: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
          route_types: Schema.optionalKey(Schema.Array(Schema.Literals([0, 1, 2, 3, 4]))),
          max_results: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          max_distance: Schema.optionalKey(Schema.Number),
          stop_disruptions: Schema.optionalKey(Schema.Boolean),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V3StopsByDistanceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3StopsRouteRouteIdRouteTypeRouteType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          route_id: Schema.Number.check(Schema.isInt32()),
          route_type: Schema.Literals([0, 1, 2, 3, 4]),
          direction_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          stop_disruptions: Schema.optionalKey(Schema.Boolean),
          include_geopath: Schema.optionalKey(Schema.Boolean),
          geopath_utc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V3StopsOnRouteResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3StopsStopIdRouteTypeRouteType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stop_id: Schema.Number.check(Schema.isInt32()),
          route_type: Schema.Literals([0, 1, 2, 3, 4]),
          stop_location: Schema.optionalKey(Schema.Boolean),
          stop_amenities: Schema.optionalKey(Schema.Boolean),
          stop_accessibility: Schema.optionalKey(Schema.Boolean),
          stop_contact: Schema.optionalKey(Schema.Boolean),
          stop_ticket: Schema.optionalKey(Schema.Boolean),
          gtfs: Schema.optionalKey(Schema.Boolean),
          stop_staffing: Schema.optionalKey(Schema.Boolean),
          stop_disruptions: Schema.optionalKey(Schema.Boolean),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V3StopResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

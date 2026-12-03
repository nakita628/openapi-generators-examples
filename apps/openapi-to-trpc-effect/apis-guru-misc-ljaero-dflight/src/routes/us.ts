import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AerodromeDistanceResponseSchema,
  AerodromePolyResponseSchema,
  AerodromeRouteResponseSchema,
  AerodromesByDistanceSchema,
  AerodromesByPolygonSchema,
  AerodromesByRouteSchema,
  AirspaceByDistanceSchema,
  AirspaceByPolygonSchema,
  AirspaceByRouteSchema,
  AirspaceDistanceResponseSchema,
  AirspacePolyResponseSchema,
  AirspaceRouteResponseSchema,
  NOTAMsByDistanceSchema,
  NOTAMsByPolygonSchema,
  NOTAMsByRouteSchema,
  NOTAMsDistanceResponseSchema,
  NOTAMsPolyResponseSchema,
  NOTAMsRouteResponseSchema,
  ObstacleDistanceResponseSchema,
  ObstaclePolyResponseSchema,
  ObstacleRouteResponseSchema,
  ObstaclesByDistanceSchema,
  ObstaclesByPolygonSchema,
  ObstaclesByRouteSchema,
  SSAByDistanceSchema,
  SSAByPolygonSchema,
  SSAByRouteSchema,
  SSADistanceResponseSchema,
  SSAPolyResponseSchema,
  SSARouteResponseSchema,
  UOAsByDistanceSchema,
  UOAsByPolygonSchema,
  UOAsByRouteSchema,
  UOAsDistanceResponseSchema,
  UOAsPolyResponseSchema,
  UOAsRouteResponseSchema,
  VenueDistanceResponseSchema,
  VenuePolyResponseSchema,
  VenueRouteResponseSchema,
  VenuesByDistanceSchema,
  VenuesByPolygonSchema,
  VenuesByRouteSchema,
  WxByDistanceSchema,
  WxByPolygonSchema,
  WxByRouteSchema,
  WxDistanceResponseSchema,
  WxPolyResponseSchema,
  WxRouteResponseSchema,
} from '../components'

const t = initTRPC.create()

export const usRouter = t.router({
  postUsV1AerodromesDistanceQuery: t.procedure
    .input(Schema.toStandardSchemaV1(AerodromesByDistanceSchema))
    .output(Schema.toStandardSchemaV1(AerodromeDistanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1AerodromesPolygonQuery: t.procedure
    .input(Schema.toStandardSchemaV1(AerodromesByPolygonSchema))
    .output(Schema.toStandardSchemaV1(AerodromePolyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1AerodromesRouteQuery: t.procedure
    .input(Schema.toStandardSchemaV1(AerodromesByRouteSchema))
    .output(Schema.toStandardSchemaV1(AerodromeRouteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1AirspaceDistanceQuery: t.procedure
    .input(Schema.toStandardSchemaV1(AirspaceByDistanceSchema))
    .output(Schema.toStandardSchemaV1(AirspaceDistanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1AirspacePolygonQuery: t.procedure
    .input(Schema.toStandardSchemaV1(AirspaceByPolygonSchema))
    .output(Schema.toStandardSchemaV1(AirspacePolyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1AirspaceRouteQuery: t.procedure
    .input(Schema.toStandardSchemaV1(AirspaceByRouteSchema))
    .output(Schema.toStandardSchemaV1(AirspaceRouteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1ObstaclesDistanceQuery: t.procedure
    .input(Schema.toStandardSchemaV1(ObstaclesByDistanceSchema))
    .output(Schema.toStandardSchemaV1(ObstacleDistanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1ObstaclesPolygonQuery: t.procedure
    .input(Schema.toStandardSchemaV1(ObstaclesByPolygonSchema))
    .output(Schema.toStandardSchemaV1(ObstaclePolyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1ObstaclesRouteQuery: t.procedure
    .input(Schema.toStandardSchemaV1(ObstaclesByRouteSchema))
    .output(Schema.toStandardSchemaV1(ObstacleRouteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1RestrictionsDistanceQuery: t.procedure
    .input(Schema.toStandardSchemaV1(NOTAMsByDistanceSchema))
    .output(Schema.toStandardSchemaV1(NOTAMsDistanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1RestrictionsPolygonQuery: t.procedure
    .input(Schema.toStandardSchemaV1(NOTAMsByPolygonSchema))
    .output(Schema.toStandardSchemaV1(NOTAMsPolyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1RestrictionsRouteQuery: t.procedure
    .input(Schema.toStandardSchemaV1(NOTAMsByRouteSchema))
    .output(Schema.toStandardSchemaV1(NOTAMsRouteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1SsaDistanceQuery: t.procedure
    .input(Schema.toStandardSchemaV1(SSAByDistanceSchema))
    .output(Schema.toStandardSchemaV1(SSADistanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1SsaPolygonQuery: t.procedure
    .input(Schema.toStandardSchemaV1(SSAByPolygonSchema))
    .output(Schema.toStandardSchemaV1(SSAPolyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1SsaRouteQuery: t.procedure
    .input(Schema.toStandardSchemaV1(SSAByRouteSchema))
    .output(Schema.toStandardSchemaV1(SSARouteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1UoaDistanceQuery: t.procedure
    .input(Schema.toStandardSchemaV1(UOAsByDistanceSchema))
    .output(Schema.toStandardSchemaV1(UOAsDistanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1UoaPolygonQuery: t.procedure
    .input(Schema.toStandardSchemaV1(UOAsByPolygonSchema))
    .output(Schema.toStandardSchemaV1(UOAsPolyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1UoaRouteQuery: t.procedure
    .input(Schema.toStandardSchemaV1(UOAsByRouteSchema))
    .output(Schema.toStandardSchemaV1(UOAsRouteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1VenuesDistanceQuery: t.procedure
    .input(Schema.toStandardSchemaV1(VenuesByDistanceSchema))
    .output(Schema.toStandardSchemaV1(VenueDistanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1VenuesPolygonQuery: t.procedure
    .input(Schema.toStandardSchemaV1(VenuesByPolygonSchema))
    .output(Schema.toStandardSchemaV1(VenuePolyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1VenuesRouteQuery: t.procedure
    .input(Schema.toStandardSchemaV1(VenuesByRouteSchema))
    .output(Schema.toStandardSchemaV1(VenueRouteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1WxForecastDistanceQuery: t.procedure
    .input(Schema.toStandardSchemaV1(WxByDistanceSchema))
    .output(Schema.toStandardSchemaV1(WxDistanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1WxForecastPolygonQuery: t.procedure
    .input(Schema.toStandardSchemaV1(WxByPolygonSchema))
    .output(Schema.toStandardSchemaV1(WxPolyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1WxForecastRouteQuery: t.procedure
    .input(Schema.toStandardSchemaV1(WxByRouteSchema))
    .output(Schema.toStandardSchemaV1(WxRouteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

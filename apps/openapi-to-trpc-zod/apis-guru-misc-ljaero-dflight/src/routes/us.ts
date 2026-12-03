import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(AerodromesByDistanceSchema)
    .output(AerodromeDistanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1AerodromesPolygonQuery: t.procedure
    .input(AerodromesByPolygonSchema)
    .output(AerodromePolyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1AerodromesRouteQuery: t.procedure
    .input(AerodromesByRouteSchema)
    .output(AerodromeRouteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1AirspaceDistanceQuery: t.procedure
    .input(AirspaceByDistanceSchema)
    .output(AirspaceDistanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1AirspacePolygonQuery: t.procedure
    .input(AirspaceByPolygonSchema)
    .output(AirspacePolyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1AirspaceRouteQuery: t.procedure
    .input(AirspaceByRouteSchema)
    .output(AirspaceRouteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1ObstaclesDistanceQuery: t.procedure
    .input(ObstaclesByDistanceSchema)
    .output(ObstacleDistanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1ObstaclesPolygonQuery: t.procedure
    .input(ObstaclesByPolygonSchema)
    .output(ObstaclePolyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1ObstaclesRouteQuery: t.procedure
    .input(ObstaclesByRouteSchema)
    .output(ObstacleRouteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1RestrictionsDistanceQuery: t.procedure
    .input(NOTAMsByDistanceSchema)
    .output(NOTAMsDistanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1RestrictionsPolygonQuery: t.procedure
    .input(NOTAMsByPolygonSchema)
    .output(NOTAMsPolyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1RestrictionsRouteQuery: t.procedure
    .input(NOTAMsByRouteSchema)
    .output(NOTAMsRouteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1SsaDistanceQuery: t.procedure
    .input(SSAByDistanceSchema)
    .output(SSADistanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1SsaPolygonQuery: t.procedure
    .input(SSAByPolygonSchema)
    .output(SSAPolyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1SsaRouteQuery: t.procedure
    .input(SSAByRouteSchema)
    .output(SSARouteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1UoaDistanceQuery: t.procedure
    .input(UOAsByDistanceSchema)
    .output(UOAsDistanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1UoaPolygonQuery: t.procedure
    .input(UOAsByPolygonSchema)
    .output(UOAsPolyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1UoaRouteQuery: t.procedure
    .input(UOAsByRouteSchema)
    .output(UOAsRouteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1VenuesDistanceQuery: t.procedure
    .input(VenuesByDistanceSchema)
    .output(VenueDistanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1VenuesPolygonQuery: t.procedure
    .input(VenuesByPolygonSchema)
    .output(VenuePolyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1VenuesRouteQuery: t.procedure
    .input(VenuesByRouteSchema)
    .output(VenueRouteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1WxForecastDistanceQuery: t.procedure
    .input(WxByDistanceSchema)
    .output(WxDistanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1WxForecastPolygonQuery: t.procedure
    .input(WxByPolygonSchema)
    .output(WxPolyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsV1WxForecastRouteQuery: t.procedure
    .input(WxByRouteSchema)
    .output(WxRouteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

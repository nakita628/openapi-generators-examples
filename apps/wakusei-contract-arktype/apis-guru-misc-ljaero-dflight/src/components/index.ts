import { type } from 'arktype'

export const AerodromeDistanceResponseSchema = type({ found: type({}) })

export type AerodromeDistanceResponseSchema = typeof AerodromeDistanceResponseSchema.infer

export const AerodromePolyResponseSchema = type({ found: type({}) })

export type AerodromePolyResponseSchema = typeof AerodromePolyResponseSchema.infer

export const AerodromeRouteResponseSchema = type({ found: type({}) })

export type AerodromeRouteResponseSchema = typeof AerodromeRouteResponseSchema.infer

export const AerodromesByDistanceSchema = type({
  distance: 'number | number.integer',
  latitude: 'number | number.integer',
  longitude: 'number | number.integer',
}).describe('Geometry-defining arguments for point/distance requests')

export type AerodromesByDistanceSchema = typeof AerodromesByDistanceSchema.infer

export const AerodromesByPolygonSchema = type({ poly: type({}) }).describe(
  'Geometry-defining arguments for polygon requests',
)

export type AerodromesByPolygonSchema = typeof AerodromesByPolygonSchema.infer

export const AerodromesByRouteSchema = type({ route: type({}) }).describe(
  'Geometry-defining arguments for along-route requests',
)

export type AerodromesByRouteSchema = typeof AerodromesByRouteSchema.infer

export const AirspaceByDistanceSchema = type({
  asptypes: 'string[]',
  distance: 'number | number.integer',
  latitude: 'number | number.integer',
  longitude: 'number | number.integer',
}).describe('Geometry-defining arguments for point/distance requests')

export type AirspaceByDistanceSchema = typeof AirspaceByDistanceSchema.infer

export const AirspaceByPolygonSchema = type({ asptypes: 'string[]', poly: type({}) }).describe(
  'Geometry-defining arguments for polygon requests',
)

export type AirspaceByPolygonSchema = typeof AirspaceByPolygonSchema.infer

export const AirspaceByRouteSchema = type({ asptypes: 'string[]', route: type({}) }).describe(
  'Geometry-defining arguments for along-route requests',
)

export type AirspaceByRouteSchema = typeof AirspaceByRouteSchema.infer

export const AirspaceDistanceResponseSchema = type({ found: type(type({})).array() })

export type AirspaceDistanceResponseSchema = typeof AirspaceDistanceResponseSchema.infer

export const AirspacePolyResponseSchema = type({ found: type(type({})).array() })

export type AirspacePolyResponseSchema = typeof AirspacePolyResponseSchema.infer

export const AirspaceRouteResponseSchema = type({ found: type(type({})).array() })

export type AirspaceRouteResponseSchema = typeof AirspaceRouteResponseSchema.infer

export const ValidationErrorSchema = type({
  loc: type('string | number.integer').array(),
  msg: 'string',
  type: 'string',
})

export type ValidationErrorSchema = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type HTTPValidationErrorSchema = typeof HTTPValidationErrorSchema.infer

export const NOTAMsByDistanceSchema = type({
  distance: 'number | number.integer',
  latitude: 'number | number.integer',
  longitude: 'number | number.integer',
}).describe('Geometry-defining arguments for point/distance requests')

export type NOTAMsByDistanceSchema = typeof NOTAMsByDistanceSchema.infer

export const NOTAMsByPolygonSchema = type({ poly: type({}) }).describe(
  'Geometry-defining arguments for polygon requests',
)

export type NOTAMsByPolygonSchema = typeof NOTAMsByPolygonSchema.infer

export const NOTAMsByRouteSchema = type({ route: type({}) }).describe(
  'Geometry-defining arguments for along-route requests',
)

export type NOTAMsByRouteSchema = typeof NOTAMsByRouteSchema.infer

export const NOTAMsDistanceResponseSchema = type({ found: type({}) })

export type NOTAMsDistanceResponseSchema = typeof NOTAMsDistanceResponseSchema.infer

export const NOTAMsPolyResponseSchema = type({ found: type({}) })

export type NOTAMsPolyResponseSchema = typeof NOTAMsPolyResponseSchema.infer

export const NOTAMsRouteResponseSchema = type({ found: type({}) })

export type NOTAMsRouteResponseSchema = typeof NOTAMsRouteResponseSchema.infer

export const ObstacleDistanceResponseSchema = type({ found: type({}) })

export type ObstacleDistanceResponseSchema = typeof ObstacleDistanceResponseSchema.infer

export const ObstaclePolyResponseSchema = type({ found: type({}) })

export type ObstaclePolyResponseSchema = typeof ObstaclePolyResponseSchema.infer

export const ObstacleRouteResponseSchema = type({ found: type({}) })

export type ObstacleRouteResponseSchema = typeof ObstacleRouteResponseSchema.infer

export const ObstaclesByDistanceSchema = type({
  distance: 'number | number.integer',
  latitude: 'number | number.integer',
  longitude: 'number | number.integer',
}).describe('Geometry-defining arguments for point/distance requests')

export type ObstaclesByDistanceSchema = typeof ObstaclesByDistanceSchema.infer

export const ObstaclesByPolygonSchema = type({ poly: type({}) }).describe(
  'Geometry-defining arguments for polygon requests',
)

export type ObstaclesByPolygonSchema = typeof ObstaclesByPolygonSchema.infer

export const ObstaclesByRouteSchema = type({ route: type({}) }).describe(
  'Geometry-defining arguments for along-route requests',
)

export type ObstaclesByRouteSchema = typeof ObstaclesByRouteSchema.infer

export const SSAByDistanceSchema = type({
  distance: 'number | number.integer',
  latitude: 'number | number.integer',
  longitude: 'number | number.integer',
}).describe('Geometry-defining arguments for point/distance requests')

export type SSAByDistanceSchema = typeof SSAByDistanceSchema.infer

export const SSAByPolygonSchema = type({ poly: type({}) }).describe(
  'Geometry-defining arguments for polygon requests',
)

export type SSAByPolygonSchema = typeof SSAByPolygonSchema.infer

export const SSAByRouteSchema = type({ route: type({}) }).describe(
  'Geometry-defining arguments for along-route requests',
)

export type SSAByRouteSchema = typeof SSAByRouteSchema.infer

export const SSADistanceResponseSchema = type({ found: type({}) })

export type SSADistanceResponseSchema = typeof SSADistanceResponseSchema.infer

export const SSAPolyResponseSchema = type({ found: type({}) })

export type SSAPolyResponseSchema = typeof SSAPolyResponseSchema.infer

export const SSARouteResponseSchema = type({ found: type({}) })

export type SSARouteResponseSchema = typeof SSARouteResponseSchema.infer

export const UOAsByDistanceSchema = type({
  distance: 'number | number.integer',
  latitude: 'number | number.integer',
  longitude: 'number | number.integer',
}).describe('Geometry-defining arguments for point/distance requests')

export type UOAsByDistanceSchema = typeof UOAsByDistanceSchema.infer

export const UOAsByPolygonSchema = type({ poly: type({}) }).describe(
  'Geometry-defining arguments for polygon requests',
)

export type UOAsByPolygonSchema = typeof UOAsByPolygonSchema.infer

export const UOAsByRouteSchema = type({ route: type({}) }).describe(
  'Geometry-defining arguments for along-route requests',
)

export type UOAsByRouteSchema = typeof UOAsByRouteSchema.infer

export const UOAsDistanceResponseSchema = type({ found: type({}) })

export type UOAsDistanceResponseSchema = typeof UOAsDistanceResponseSchema.infer

export const UOAsPolyResponseSchema = type({ found: type({}) })

export type UOAsPolyResponseSchema = typeof UOAsPolyResponseSchema.infer

export const UOAsRouteResponseSchema = type({ found: type({}) })

export type UOAsRouteResponseSchema = typeof UOAsRouteResponseSchema.infer

export const VenueDistanceResponseSchema = type({ found: type({}) })

export type VenueDistanceResponseSchema = typeof VenueDistanceResponseSchema.infer

export const VenuePolyResponseSchema = type({ found: type({}) })

export type VenuePolyResponseSchema = typeof VenuePolyResponseSchema.infer

export const VenueRouteResponseSchema = type({ found: type({}) })

export type VenueRouteResponseSchema = typeof VenueRouteResponseSchema.infer

export const VenuesByDistanceSchema = type({
  distance: 'number | number.integer',
  latitude: 'number | number.integer',
  longitude: 'number | number.integer',
}).describe('Geometry-defining arguments for point/distance requests')

export type VenuesByDistanceSchema = typeof VenuesByDistanceSchema.infer

export const VenuesByPolygonSchema = type({ poly: type({}) }).describe(
  'Geometry-defining arguments for polygon requests',
)

export type VenuesByPolygonSchema = typeof VenuesByPolygonSchema.infer

export const VenuesByRouteSchema = type({ route: type({}) }).describe(
  'Geometry-defining arguments for along-route requests',
)

export type VenuesByRouteSchema = typeof VenuesByRouteSchema.infer

export const WxByDistanceSchema = type({
  distance: 'number | number.integer',
  hours: 'number.integer',
  latitude: 'number | number.integer',
  longitude: 'number | number.integer',
  wxtypes: 'string[]',
}).describe('Geometry-defining arguments for point/distance requests')

export type WxByDistanceSchema = typeof WxByDistanceSchema.infer

export const WxByPolygonSchema = type({
  hours: 'number.integer',
  poly: type({}),
  wxtypes: 'string[]',
}).describe('Geometry-defining arguments for polygon requests')

export type WxByPolygonSchema = typeof WxByPolygonSchema.infer

export const WxByRouteSchema = type({
  hours: 'number.integer',
  route: type({}),
  wxtypes: 'string[]',
}).describe('Geometry-defining arguments for along-route requests')

export type WxByRouteSchema = typeof WxByRouteSchema.infer

export const WxDistanceResponseSchema = type({ found: type({}) })

export type WxDistanceResponseSchema = typeof WxDistanceResponseSchema.infer

export const WxPolyResponseSchema = type({ found: type({}) })

export type WxPolyResponseSchema = typeof WxPolyResponseSchema.infer

export const WxRouteResponseSchema = type({ found: type({}) })

export type WxRouteResponseSchema = typeof WxRouteResponseSchema.infer

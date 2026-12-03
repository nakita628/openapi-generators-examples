import { os } from '@orpc/server'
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

export const postUsV1AerodromesDistanceQuery = os
  .route({
    method: 'POST',
    path: '/us/v1/aerodromes/distance-query',
    tags: ['Aerodromes'],
    summary: 'Retrieve aerodromes within given distance of location.',
    description:
      'Retrieve aerodromes within given distance of a point. Request body parameters are:\n* latitude:  WGS84 latitude coordinate of your selected point, in decimal degrees\n* longitude:  WGS84 longitude coordinate of your selected point, in decimal degrees\n* distance:  distance in meters (max allowed value is 25000)\n\nSuccessful requests return a GeoJSON FeatureCollection, with a separate Feature for each\nAerodrome found. All Features will include properties for the facility name, ident,\ntype, and operational status.',
    successDescription: 'A GeoJSON FeatureCollection, one Feature for each aerodrome found.',
  })
  .input(AerodromesByDistanceSchema)
  .output(AerodromeDistanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsV1AerodromesPolygonQuery = os
  .route({
    method: 'POST',
    path: '/us/v1/aerodromes/polygon-query',
    tags: ['Aerodromes'],
    summary: 'Retrieve aerodromes located within given area.',
    description:
      'Retrieve aerodromes located within given area. Request body parameters are:\n* poly:  [GeoJSON Polygon](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the area. Max allowed area is 1000 km^2.\n\nSuccessful requests return a GeoJSON FeatureCollection, with a separate Feature for each\nAerodrome found. All Features will include properties for the facility name, ident,\ntype, and operational status.',
    successDescription: 'A GeoJSON FeatureCollection, one Feature for each aerodrome found.',
  })
  .input(AerodromesByPolygonSchema)
  .output(AerodromePolyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsV1AerodromesRouteQuery = os
  .route({
    method: 'POST',
    path: '/us/v1/aerodromes/route-query',
    tags: ['Aerodromes'],
    summary: 'Retrieve aerodromes found along a route.',
    description:
      'Retrieve aerodromes found along a route. Request body parameters are:\n* route: [GeoJSON Linestring](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the route. Max allowed length is 50 km.\n\nSuccessful requests return a GeoJSON FeatureCollection, with a separate Feature for each\nAerodrome found. All Features will include properties for the facility name, ident,\ntype, and operational status.',
    successDescription: 'A GeoJSON FeatureCollection, one Feature for each aerodrome found.',
  })
  .input(AerodromesByRouteSchema)
  .output(AerodromeRouteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsV1AirspaceDistanceQuery = os
  .route({
    method: 'POST',
    path: '/us/v1/airspace/distance-query',
    tags: ['Airspace'],
    summary: 'Retrieve all requested types of airspace located within given distance of location.',
    description:
      "Retrieve selected types of airspace existing within given distance from a point. Request body parameters are:\n* latitude:  WGS84 latitude coordinate of your selected point, in decimal degrees\n* longitude:  WGS84 longitude coordinate of your selected point, in decimal degrees\n* distance:  distance in meters (max allowed value is 25000)\n* asptypes:  list of one or more airspace types you wish to retrieve. Allowed values are 'CAS', 'SUA', 'MAA', and 'MTR'.\n\nSuccessful requests return a list of GeoJSON FeatureCollections, one for each Airspace type indicated in the request. Within each feature collection, there will be a separate Feature for each Airspace instance found. All Features will include a property indicating the *airspace_type*. Additional properties for each *airspace_type* are as follows:\n* CAS (Controlled Airspace)\n    - *name*\n    - *cas_class*: B, C, D, or E2\n    - *floor*: integer value in ft MSL\n    - *ceiling*: integer value in ft MSL\n    - *lannc*: true/false indicating whether or not authorization for this airspace may be obtained via LAANC\n* SUA (Special Use Airspace)\n    - *name*\n    - *sua_type*: AA = Alert Area, MOA = Military Operations Area, NSA = National Security Area, PA = Prohibited Area, RA = Restricted Area, WA = Warning Area\n    - *floor*: lower limit of the airspace\n    - *floor_uom*: unit of measure used for the numeric floor value: FT (feet) or FL (flight level)\n    - *floor_ref*: reference level used for the numeric floor value: AGL, MSL, or STD (standard atmosphere, used for flight level values)\n    - *ceiling*: upper limit of the airspace\n    - *ceiling_uom*: unit of measure used for the numeric floor value: FT (feet) or FL (flight level)\n    - *ceiling_ref*: reference level used for the numeric ceiling value: AGL, MSL, or STD (standard atmosphere, used for flight level values)\n* MAA (Miscellaneous Activity Area)\n    - *name*\n    - *maa_type*: one of the following - ULTRALIGHT, PARACHUTE JUMP AREA, AEROBATIC PRACTICE, GLIDER, HANG GLIDER, SPACE LAUNCH ACTIVITY\n    - *use_times*: textual description of days/times when activity in the area should be expected\n* MTR (Military Training Route)\n    - *name*\n    - *use_times*: textual description of days/times when MTR is active/hot\n    - *terrain_following*: boolean value indicating whether terrain following activity occurs on the route\n    - *max_extent_nm*: maximum distance that aircraft can deviate from route centerline",
    successDescription:
      'A list of GeoJSON FeatureCollections, one for each Airspace type requested.',
  })
  .input(AirspaceByDistanceSchema)
  .output(AirspaceDistanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsV1AirspacePolygonQuery = os
  .route({
    method: 'POST',
    path: '/us/v1/airspace/polygon-query',
    tags: ['Airspace'],
    summary: 'Retrieve all requested types of airspace located within given GeoJSON Polygon.',
    description:
      "Retrieve selected types of airspace located within given area. Request body parameters are:\n* poly:  [GeoJSON Polygon](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the area. Max allowed area is 1000 km^2.\n* asptypes:  list of one or more airspace types you wish to retrieve. Allowed values are 'CAS', 'SUA', 'MAA', and 'MTR'.\n\nSuccessful requests return a list of GeoJSON FeatureCollections, one for each Airspace type indicated in the request. Within each feature collection, there will be a separate Feature for each Airspace instance found. All Features will include a property indicating the *airspace_type*. Additional properties for each *airspace_type* are as follows:\n* CAS (Controlled Airspace)\n    - *name*\n    - *cas_class*: B, C, D, or E2\n    - *floor*: integer value in ft MSL\n    - *ceiling*: integer value in ft MSL\n    - *lannc*: true/false indicating whether or not authorization for this airspace may be obtained via LAANC\n* SUA (Special Use Airspace)\n    - *name*\n    - *sua_type*: AA = Alert Area, MOA = Military Operations Area, NSA = National Security Area, PA = Prohibited Area, RA = Restricted Area, WA = Warning Area\n    - *floor*: lower limit of the airspace\n    - *floor_uom*: unit of measure used for the numeric floor value: FT (feet) or FL (flight level)\n    - *floor_ref*: reference level used for the numeric floor value: AGL, MSL, or STD (standard atmosphere, used for flight level values)\n    - *ceiling*: upper limit of the airspace\n    - *ceiling_uom*: unit of measure used for the numeric floor value: FT (feet) or FL (flight level)\n    - *ceiling_ref*: reference level used for the numeric ceiling value: AGL, MSL, or STD (standard atmosphere, used for flight level values)\n* MAA (Miscellaneous Activity Area)\n    - *name*\n    - *maa_type*: one of the following - ULTRALIGHT, PARACHUTE JUMP AREA, AEROBATIC PRACTICE, GLIDER, HANG GLIDER, SPACE LAUNCH ACTIVITY\n    - *use_times*: textual description of days/times when activity in the area should be expected\n* MTR (Military Training Route)\n    - *name*\n    - *use_times*: textual description of days/times when MTR is active/hot\n    - *terrain_following*: boolean value indicating whether terrain following activity occurs on the route\n    - *max_extent_nm*: maximum distance that aircraft can deviate from route centerline",
    successDescription:
      'A list of GeoJSON FeatureCollections, one for each Airspace type requested.',
  })
  .input(AirspaceByPolygonSchema)
  .output(AirspacePolyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsV1AirspaceRouteQuery = os
  .route({
    method: 'POST',
    path: '/us/v1/airspace/route-query',
    tags: ['Airspace'],
    summary: 'Retrieve all requested types of airspace traversed by route.',
    description:
      "Retrieve selected types of airspace traversed by route. Request body parameters are:\n* route:  [GeoJSON Linestring](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the route. Max allowed length is 50 km.\n* asptypes:  list of one or more airspace types you wish to retrieve. Allowed values are 'CAS', 'SUA', 'MAA', and 'MTR'.\n\nSuccessful requests return a list of GeoJSON FeatureCollections, one for each Airspace type indicated in the request. Within each feature collection, there will be a separate Feature for each Airspace instance found. All Features will include a property indicating the *airspace_type*. Additional properties for each *airspace_type* are as follows:\n* CAS (Controlled Airspace)\n    - *name*\n    - *cas_class*: B, C, D, or E2\n    - *floor*: integer value in ft MSL\n    - *ceiling*: integer value in ft MSL\n    - *lannc*: true/false indicating whether or not authorization for this airspace may be obtained via LAANC\n* SUA (Special Use Airspace)\n    - *name*\n    - *sua_type*: AA = Alert Area, MOA = Military Operations Area, NSA = National Security Area, PA = Prohibited Area, RA = Restricted Area, WA = Warning Area\n    - *floor*: lower limit of the airspace\n    - *floor_uom*: unit of measure used for the numeric floor value: FT (feet) or FL (flight level)\n    - *floor_ref*: reference level used for the numeric floor value: AGL, MSL, or STD (standard atmosphere, used for flight level values)\n    - *ceiling*: upper limit of the airspace\n    - *ceiling_uom*: unit of measure used for the numeric floor value: FT (feet) or FL (flight level)\n    - *ceiling_ref*: reference level used for the numeric ceiling value: AGL, MSL, or STD (standard atmosphere, used for flight level values)\n* MAA (Miscellaneous Activity Area)\n    - *name*\n    - *maa_type*: one of the following - ULTRALIGHT, PARACHUTE JUMP AREA, AEROBATIC PRACTICE, GLIDER, HANG GLIDER, SPACE LAUNCH ACTIVITY\n    - *use_times*: textual description of days/times when activity in the area should be expected\n* MTR (Military Training Route)\n    - *name*\n    - *use_times*: textual description of days/times when MTR is active/hot\n    - *terrain_following*: boolean value indicating whether terrain following activity occurs on the route\n    - *max_extent_nm*: maximum distance that aircraft can deviate from route centerline",
    successDescription:
      'A list of GeoJSON FeatureCollections, one for each Airspace type requested.',
  })
  .input(AirspaceByRouteSchema)
  .output(AirspaceRouteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsV1ObstaclesDistanceQuery = os
  .route({
    method: 'POST',
    path: '/us/v1/obstacles/distance-query',
    tags: ['Surface Obstacles'],
    summary: 'Retrieve obstacles within given distance of location.',
    description:
      'Retrieve obstacles within given distance of a point. Request body parameters are:\n* latitude:  WGS84 latitude coordinate of your selected point, in decimal degrees\n* longitude:  WGS84 longitude coordinate of your selected point, in decimal degrees\n* distance:  distance in meters (max allowed value is 25000)',
    successDescription: 'A GeoJSON FeatureCollection, one Feature for each obstacle found.',
  })
  .input(ObstaclesByDistanceSchema)
  .output(ObstacleDistanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsV1ObstaclesPolygonQuery = os
  .route({
    method: 'POST',
    path: '/us/v1/obstacles/polygon-query',
    tags: ['Surface Obstacles'],
    summary: 'Retrieve obstacles located within given area.',
    description:
      'Retrieve obstacles located within given area. Request body parameters are:\n* poly:  [GeoJSON Polygon](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the area. Max allowed area is 1000 km^2.',
    successDescription: 'A GeoJSON FeatureCollection, one Feature for each obstacle found.',
  })
  .input(ObstaclesByPolygonSchema)
  .output(ObstaclePolyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsV1ObstaclesRouteQuery = os
  .route({
    method: 'POST',
    path: '/us/v1/obstacles/route-query',
    tags: ['Surface Obstacles'],
    summary: 'Retrieve obstacles found along a route.',
    description:
      'Retrieve obstacles found along a route. Request body parameters are:\n* route: [GeoJSON Linestring](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the route. Max allowed length is 50 km.',
    successDescription: 'A GeoJSON FeatureCollection, one Feature for each obstacle found.',
  })
  .input(ObstaclesByRouteSchema)
  .output(ObstacleRouteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsV1RestrictionsDistanceQuery = os
  .route({
    method: 'POST',
    path: '/us/v1/restrictions/distance-query',
    tags: ['Flight Restrictions'],
    summary: 'Retrieve flight restrictions applicable within given distance of location.',
    description:
      'Retrieve Flight Restrictions applicable within given distance of a point. Request body parameters are:\n* latitude:  WGS84 latitude coordinate of your selected point, in decimal degrees\n* longitude:  WGS84 longitude coordinate of your selected point, in decimal degrees\n* distance:  distance in meters (max allowed value is 25000)',
    successDescription: 'A GeoJSON FeatureCollection, one Feature for each restriction.',
  })
  .input(NOTAMsByDistanceSchema)
  .output(NOTAMsDistanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsV1RestrictionsPolygonQuery = os
  .route({
    method: 'POST',
    path: '/us/v1/restrictions/polygon-query',
    tags: ['Flight Restrictions'],
    summary: 'Retrieve flight restrictions applicable within given area.',
    description:
      'Retrieve Flight Restrictions located within given area. Request body parameters are:\n* poly:  [GeoJSON Polygon](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the area. Max allowed area is 1000 km^2.',
    successDescription: 'A GeoJSON FeatureCollection, one Feature for each restriction.',
  })
  .input(NOTAMsByPolygonSchema)
  .output(NOTAMsPolyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsV1RestrictionsRouteQuery = os
  .route({
    method: 'POST',
    path: '/us/v1/restrictions/route-query',
    tags: ['Flight Restrictions'],
    summary: 'Retrieve flight restrictions applicable along route.',
    description:
      'Retrieve Flight Restrictions applicable along your route. Request body parameters are:\n* route:  [GeoJSON Linestring](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the route. Max allowed length is 50 km.',
    successDescription: 'A GeoJSON FeatureCollection, one Feature for each restriction.',
  })
  .input(NOTAMsByRouteSchema)
  .output(NOTAMsRouteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsV1SsaDistanceQuery = os
  .route({
    method: 'POST',
    path: '/us/v1/ssa/distance-query',
    tags: ['Special Security Areas'],
    summary: 'Retrieve all special security areas located within given distance of location.',
    description:
      'Retrieve special security areas existing within given distance from a point. Request body parameters are:\n* latitude:  WGS84 latitude coordinate of your selected point, in decimal degrees\n* longitude:  WGS84 longitude coordinate of your selected point, in decimal degrees\n* distance:  distance in meters (max allowed value is 25000)',
    successDescription: 'A GeoJSON FeatureCollection, one Feature for each area found.',
  })
  .input(SSAByDistanceSchema)
  .output(SSADistanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsV1SsaPolygonQuery = os
  .route({
    method: 'POST',
    path: '/us/v1/ssa/polygon-query',
    tags: ['Special Security Areas'],
    summary: 'Retrieve all special security areas located within given GeoJSON Polygon.',
    description:
      'Retrieve all special security areas located within given area. Request body parameters are:\n* poly:  [GeoJSON Polygon](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the area. Max allowed area is 1000 km^2.',
    successDescription: 'A GeoJSON FeatureCollection, one Feature for each area found.',
  })
  .input(SSAByPolygonSchema)
  .output(SSAPolyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsV1SsaRouteQuery = os
  .route({
    method: 'POST',
    path: '/us/v1/ssa/route-query',
    tags: ['Special Security Areas'],
    summary: 'Retrieve all special security areas traversed by route.',
    description:
      'Retrieve all special security areas intersected by route. Request body parameters are:\n* route: [GeoJSON Linestring](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the route. Max allowed length is 50 km.',
    successDescription: 'A GeoJSON FeatureCollection, one Feature for each area found.',
  })
  .input(SSAByRouteSchema)
  .output(SSARouteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsV1UoaDistanceQuery = os
  .route({
    method: 'POST',
    path: '/us/v1/uoa/distance-query',
    tags: ['UAS Operating Areas'],
    summary: 'Retrieve UAS Operating Areas (UOAs) found within given distance of location.',
    description:
      'Retrieve UAS Operating Areas (UOAs) found within given distance of a point. Request body parameters are:\n* latitude:  WGS84 latitude coordinate of your selected point, in decimal degrees\n* longitude:  WGS84 longitude coordinate of your selected point, in decimal degrees\n* distance:  distance in meters (max allowed value is 25000)',
    successDescription: 'A GeoJSON FeatureCollection, one Feature for each UOA.',
  })
  .input(UOAsByDistanceSchema)
  .output(UOAsDistanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsV1UoaPolygonQuery = os
  .route({
    method: 'POST',
    path: '/us/v1/uoa/polygon-query',
    tags: ['UAS Operating Areas'],
    summary: 'Retrieve UAS Operating Areas (UOAs) found within given area.',
    description:
      'Retrieve UAS Operating Areas (UOAs) found within given area. Request body parameters are:\n* poly:  [GeoJSON Polygon](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the area. Max allowed area is 1000 km^2.',
    successDescription: 'A GeoJSON FeatureCollection, one Feature for each UOA.',
  })
  .input(UOAsByPolygonSchema)
  .output(UOAsPolyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsV1UoaRouteQuery = os
  .route({
    method: 'POST',
    path: '/us/v1/uoa/route-query',
    tags: ['UAS Operating Areas'],
    summary: 'Retrieve UAS Operating Areas (UOAs) found along route.',
    description:
      'Retrieve UAS Operating Areas (UOAs) found along your route. Request body parameters are:\n* route:  [GeoJSON Linestring](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the route. Max allowed length is 50 km.',
    successDescription: 'A GeoJSON FeatureCollection, one Feature for each UOA.',
  })
  .input(UOAsByRouteSchema)
  .output(UOAsRouteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsV1VenuesDistanceQuery = os
  .route({
    method: 'POST',
    path: '/us/v1/venues/distance-query',
    tags: ['Restricted Public Venues'],
    summary: 'Retrieve all restricted public venues located within given distance of location.',
    description:
      'Retrieve venues existing within given distance from a point. Request body parameters are:\n* latitude:  WGS84 latitude coordinate of your selected point, in decimal degrees\n* longitude:  WGS84 longitude coordinate of your selected point, in decimal degrees\n* distance:  distance in meters (max allowed value is 25000)',
    successDescription: 'A GeoJSON FeatureCollection, one Feature for each venue found.',
  })
  .input(VenuesByDistanceSchema)
  .output(VenueDistanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsV1VenuesPolygonQuery = os
  .route({
    method: 'POST',
    path: '/us/v1/venues/polygon-query',
    tags: ['Restricted Public Venues'],
    summary: 'Retrieve all restricted public venues located within given GeoJSON Polygon.',
    description:
      'Retrieve all restricted public venues located within given area. Request body parameters are:\n* poly:  [GeoJSON Polygon](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the area. Max allowed area is 1000 km^2.',
    successDescription: 'A GeoJSON FeatureCollection, one Feature for each venue found.',
  })
  .input(VenuesByPolygonSchema)
  .output(VenuePolyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsV1VenuesRouteQuery = os
  .route({
    method: 'POST',
    path: '/us/v1/venues/route-query',
    tags: ['Restricted Public Venues'],
    summary: 'Retrieve all restricted public venues traversed by route.',
    description:
      'Retrieve all restricted public venues intersected by route. Request body parameters are:\n* route: [GeoJSON Linestring](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the route. Max allowed length is 50 km.',
    successDescription: 'A GeoJSON FeatureCollection, one Feature for each venue found.',
  })
  .input(VenuesByRouteSchema)
  .output(VenueRouteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsV1WxForecastDistanceQuery = os
  .route({
    method: 'POST',
    path: '/us/v1/wx-forecast/distance-query',
    tags: ['Weather'],
    summary:
      'Retrieve forecast values within given distance of location for all requested weather elements and time periods.',
    description:
      'Retrieve forecast values for selected weather elements and time period. Request body parameters are:\n* latitude:  WGS84 latitude coordinate of your selected point, in decimal degrees\n* longitude:  WGS84 longitude coordinate of your selected point, in decimal degrees\n* distance:  distance in meters (max allowed value is 25000)\n* wxtypes:  list of one or more weather forecast elements you wish to retrieve. Allowed values are "CIG", "DEWPT", "SKY", "TEMP", "VIS", "WINDDIR", "WINDGUST", "WINDSPEED".\n* hours:  number of hourly forecasts to return (1-24). For current hour only you should enter value of 1. To also retrieve values for each of the next n hours, enter n.\n\n\nThe response will consist of a GeoJSON FeatureCollection with one Feature for each forecast location found within requested area,\nproperties of which will include an ordered list of forecast values for each requested weather element, for each requested hour. Units for each element are as follows:\n* CIG: meters AGL\n* DEWPT: degrees Celsius\n* SKY: % cloud cover\n* TEMP: degrees Celsius\n* VIS: meters\n* WINDDIR: degrees true\n* WINDGUST: meters/sec\n* WINDSPEED: meters/sec',
    successDescription:
      'A GeoJSON FeatureCollection with one Feature for each forecast location found within requested area.',
  })
  .input(WxByDistanceSchema)
  .output(WxDistanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsV1WxForecastPolygonQuery = os
  .route({
    method: 'POST',
    path: '/us/v1/wx-forecast/polygon-query',
    tags: ['Weather'],
    summary:
      'Retrieve forecast values within given GeoJSON polygon for all requested weather elements and time periods.',
    description:
      'Retrieve forecast values located within given area for requested weather elements and time period. Request body parameters are:\n* poly:  [GeoJSON Polygon](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the area. Max allowed area is 1000 km^2.\n* wxtypes:  list of one or more weather forecast elements you wish to retrieve. Allowed values are "CIG", "DEWPT", "SKY", "TEMP", "VIS", "WINDDIR", "WINDGUST", "WINDSPEED".\n* hours:  number of hourly forecasts to return (1-24). For current hour only you should enter value of 1. To also retrieve values for each of the next n hours, enter n.\n\n\nThe response will consist of a GeoJSON FeatureCollection with one Feature for each forecast location found within requested area,\nproperties of which will include an ordered list of forecast values for each requested weather element, for each requested hour. Units for each element are as follows:\n* CIG: meters AGL\n* DEWPT: degrees Celsius\n* SKY: % cloud cover\n* TEMP: degrees Celsius\n* VIS: meters\n* WINDDIR: degrees true\n* WINDGUST: meters/sec\n* WINDSPEED: meters/sec',
    successDescription:
      'A GeoJSON FeatureCollection with one Feature for each forecast location found within requested area.',
  })
  .input(WxByPolygonSchema)
  .output(WxPolyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsV1WxForecastRouteQuery = os
  .route({
    method: 'POST',
    path: '/us/v1/wx-forecast/route-query',
    tags: ['Weather'],
    summary:
      'Retrieve forecast values along a route for all requested weather elements and time periods.',
    description:
      'Retrieve forecast values along route for requested weather elements and time period. Request body parameters are:\n* route:  [GeoJSON Linestring](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the route. Max allowed length is 50 km.\n* wxtypes:  list of one or more weather forecast elements you wish to retrieve. Allowed values are "CIG", "DEWPT", "SKY", "TEMP", "VIS", "WINDDIR", "WINDGUST", "WINDSPEED".\n* hours:  number of hourly forecasts to return (1-24). For current hour only you should enter value of 1. To also retrieve values for each of the next n hours, enter n.\n\n\nThe response will consist of a GeoJSON FeatureCollection with one Feature for each forecast location found within requested area,\nproperties of which will include an ordered list of forecast values for each requested weather element, for each requested hour. Units for each element are as follows:\n* CIG: meters AGL\n* DEWPT: degrees Celsius\n* SKY: % cloud cover\n* TEMP: degrees Celsius\n* VIS: meters\n* WINDDIR: degrees true\n* WINDGUST: meters/sec\n* WINDSPEED: meters/sec',
    successDescription:
      'A GeoJSON FeatureCollection with one Feature for each forecast location found within requested area.',
  })
  .input(WxByRouteSchema)
  .output(WxRouteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

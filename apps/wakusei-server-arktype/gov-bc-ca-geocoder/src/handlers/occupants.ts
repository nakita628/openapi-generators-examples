import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOccupantsAddressesOutputFormat = os
  .route({
    method: 'GET',
    path: '/occupants/addresses.{outputFormat}',
    tags: ['occupants'],
    summary: 'Geocode an address and identify site occupants',
    description:
      'Represents the set of occupants whose addresses best match a given query address. Every occupant has an associated site which has a standardized address and a coordinate location on the Earth.',
    successDescription:
      'A list of matching occupants, sites, and their physical locations. Response document will contain one <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#about-query-representation" target="_blank">About Query Representation</a> and one <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a> plus <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#occupant-representation" target="_blank">Occupant Representation</a> for each matching occupant.',
  })
  .input(
    type({
      outputFormat: type("'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'"),
      'addressString?': type('string'),
      'tags?': type('string'),
      'locationDescriptor?': type(
        "'any' | 'accessPoint' | 'frontDoorPoint' | 'parcelPoint' | 'rooftopPoint' | 'routingPoint'",
      ),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'interpolation?': type("'adaptive' | 'linear' | 'none'"),
      'echo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'brief?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'autoComplete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'setBack?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'minScore?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'matchPrecision?': type('string'),
      'matchPrecisionNot?': type('string'),
      'siteName?': type('string'),
      'unitDesignator?': type(
        "'APT' | 'BLDG' | 'BSMT' | 'FLR' | 'LOBBY' | 'LWR' | 'PAD' | 'PH' | 'REAR' | 'RM' | 'SIDE' | 'SITE' | 'SUITE' | 'TH' | 'UNIT' | 'UPPR'",
      ),
      'unitNumber?': type('string'),
      'unitNumberSuffix?': type('string'),
      'civicNumber?': type('string'),
      'civicNumberSuffix?': type('string'),
      'streetName?': type('string'),
      'streetType?': type('string'),
      'streetDirection?': type(
        "'N' | 'S' | 'E' | 'W' | 'O' | 'NE' | 'NO' | 'NW' | 'SE' | 'SO' | 'SW'",
      ),
      'streetQualifier?': type('string'),
      'localityName?': type('string'),
      'provinceCode?': type('string'),
      'localities?': type('string'),
      'notLocalities?': type('string'),
      'bbox?': type('string'),
      'centre?': type('string'),
      'maxDistance?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'extrapolate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'parcelPoint?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOccupantsNearOutputFormat = os
  .route({
    method: 'GET',
    path: '/occupants/near.{outputFormat}',
    tags: ['occupants'],
    summary: 'Find occupants of sites near to a geographic point',
    description: 'Represents occupants near a given point in order of closest to farthest',
    successDescription:
      'A list of selected occupants that are near a given point in order of closest to farther. Each occupant is returned as a <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a> plus a <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#occupant-representation" target="_blank">Occupant Representation</a>',
  })
  .input(
    type({
      outputFormat: type("'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'"),
      point: type('string'),
      'tags?': type('string'),
      'maxDistance?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'locationDescriptor?': type(
        "'any' | 'accessPoint' | 'frontDoorPoint' | 'parcelPoint' | 'rooftopPoint' | 'routingPoint'",
      ),
      'brief?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'setBack?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOccupantsNearestOutputFormat = os
  .route({
    method: 'GET',
    path: '/occupants/nearest.{outputFormat}',
    tags: ['occupants'],
    summary: 'Find occupants of the site nearest to a geographic point',
    description: 'Represents the closest occupant to a given point',
    successDescription:
      'The nearest occupant in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a> plus <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#occupant-representation" target="_blank">Occupant Representation</a>',
  })
  .input(
    type({
      outputFormat: type("'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'"),
      point: type('string'),
      'maxDistance?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tags?': type('string'),
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'locationDescriptor?': type(
        "'any' | 'accessPoint' | 'frontDoorPoint' | 'parcelPoint' | 'rooftopPoint' | 'routingPoint'",
      ),
      'brief?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'setBack?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOccupantsWithinOutputFormat = os
  .route({
    method: 'GET',
    path: '/occupants/within.{outputFormat}',
    tags: ['occupants'],
    summary: 'Find occupants of sites in a geographic area',
    description: 'Represents all occupants within a given area',
    successDescription:
      'A list of selected occupants within the given area. Each occupant is returned in a <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a> plus <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#occupant-representation" target="_blank">Occupant Representation</a>',
  })
  .input(
    type({
      outputFormat: type("'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'"),
      bbox: type('string'),
      'tags?': type('string'),
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'locationDescriptor?': type(
        "'any' | 'accessPoint' | 'frontDoorPoint' | 'parcelPoint' | 'rooftopPoint' | 'routingPoint'",
      ),
      'brief?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'setBack?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOccupantsOccupantIDOutputFormat = os
  .route({
    method: 'GET',
    path: '/occupants/{occupantID}.{outputFormat}',
    tags: ['occupants'],
    summary: 'Get an occupant (of a site) by its unique ID',
    description: 'Represents an individual occupant',
    successDescription:
      'The occupant with the requested occupantID in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a> plus <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#occupant-representation" target="_blank">Occupant Representation</a>',
  })
  .input(
    type({
      occupantID: type('string'),
      outputFormat: type("'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'"),
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'locationDescriptor?': type(
        "'any' | 'accessPoint' | 'frontDoorPoint' | 'parcelPoint' | 'rooftopPoint' | 'routingPoint'",
      ),
      'brief?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'setBack?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

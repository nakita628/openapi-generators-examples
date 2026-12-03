import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getAddressesOutputFormat: oc
    .route({
      method: 'GET',
      path: '/addresses.{outputFormat}',
      tags: ['sites', 'intersections'],
      summary: 'Geocode an address',
      description:
        'Represents the set of geocoded and standardized sites and intersections whose address best matches a given query address.',
      successDescription:
        'A list of matching sites or intersections and their physical locations. See <a href=\'https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#resource-representations-in-http-responses\' target="_blank">addresses response</a>',
    })
    .input(
      type({
        outputFormat: type("'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'"),
        'addressString?': type('string'),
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
    ),
  getIntersectionsNearOutputFormat: oc
    .route({
      method: 'GET',
      path: '/intersections/near.{outputFormat}',
      tags: ['intersections'],
      summary: 'Find intersections near to a geographic point',
      description: 'Represents intersections near a given point',
      successDescription:
        'A list of selected intersections near a given point. Each intersection is in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#intersection-address-representation" target="_blank">Intersection Address Representation</a>',
    })
    .input(
      type({
        outputFormat: type("'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'"),
        point: type('string'),
        'maxDistance?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        outputSRS: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'minDegree?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'maxDegree?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getIntersectionsNearestOutputFormat: oc
    .route({
      method: 'GET',
      path: '/intersections/nearest.{outputFormat}',
      tags: ['intersections'],
      summary: 'Find nearest intersection to a geographic point',
      description: 'Represents the closest intersection to a given point',
      successDescription:
        'The nearest intersection in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#intersection-address-representation" target="_blank">Intersection Address Representation</a>',
    })
    .input(
      type({
        outputFormat: type("'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'"),
        point: type('string'),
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
        'minDegree?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'maxDegree?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getIntersectionsWithinOutputFormat: oc
    .route({
      method: 'GET',
      path: '/intersections/within.{outputFormat}',
      tags: ['intersections'],
      summary: 'Find intersections in a geographic area',
      description: 'Represents all intersections within a given area',
      successDescription:
        'A list of selected intersections within the given area. Each intersection is in Each intersection is in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#intersection-address-representation" target="_blank">Intersection Address Representation</a>',
    })
    .input(
      type({
        outputFormat: type("'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'"),
        bbox: type('string'),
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
        'minDegree?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'maxDegree?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getIntersectionsIntersectionIDOutputFormat: oc
    .route({
      method: 'GET',
      path: '/intersections/{intersectionID}.{outputFormat}',
      tags: ['intersections'],
      summary: 'Get an intersection by its unique ID',
      description: 'Represents a individual intersection',
      successDescription:
        'The Intersection with the requested intersectionID in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#intersection-address-representation" target="_blank">Intersection Address Representation</a>',
    })
    .input(
      type({
        intersectionID: type('string'),
        outputFormat: type("'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'"),
        'outputSRS?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
      }),
    ),
  getOccupantsAddressesOutputFormat: oc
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
    ),
  getOccupantsNearOutputFormat: oc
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
    ),
  getOccupantsNearestOutputFormat: oc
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
    ),
  getOccupantsWithinOutputFormat: oc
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
    ),
  getOccupantsOccupantIDOutputFormat: oc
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
    ),
  getParcelsPidsSiteIDOutputFormat: oc
    .route({
      method: 'GET',
      path: '/parcels/pids/{siteID}.{outputFormat}',
      tags: ['parcels'],
      summary: 'Get a comma-separated string of all pids for a given site',
      description: 'Represents all parcel identifiers associated with an individual site',
      successDescription:
        'A comma-separated string containing all the parcel identifiers associated with the requested siteID',
    })
    .input(
      type({
        siteID: type('string'),
        outputFormat: type("'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'"),
      }),
    ),
  getSitesNearOutputFormat: oc
    .route({
      method: 'GET',
      path: '/sites/near.{outputFormat}',
      tags: ['sites'],
      summary: 'Find sites near to a geographic point',
      description: 'Represents sites near a given point in the order of closest to farthest',
      successDescription:
        'A list of selected sites that are near a given point in order of closest to farther. Each site in the response document is structured as a <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a>',
    })
    .input(
      type({
        outputFormat: type("'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'"),
        point: type('string'),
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
        'setBack?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'brief?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'excludeUnits?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'onlyCivic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getSitesNearestOutputFormat: oc
    .route({
      method: 'GET',
      path: '/sites/nearest.{outputFormat}',
      tags: ['sites'],
      summary: 'Find the site nearest to a geographic point',
      description: 'Represents the site nearest a given point',
      successDescription:
        'The nearest site in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a>',
    })
    .input(
      type({
        outputFormat: type("'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'"),
        point: type('string'),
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
        'locationDescriptor?': type(
          "'any' | 'accessPoint' | 'frontDoorPoint' | 'parcelPoint' | 'rooftopPoint' | 'routingPoint'",
        ),
        'setBack?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'brief?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'excludeUnits?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'onlyCivic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getSitesWithinOutputFormat: oc
    .route({
      method: 'GET',
      path: '/sites/within.{outputFormat}',
      tags: ['sites'],
      summary: 'Find sites in a geographic area',
      description: 'Represents sites within a given area',
      successDescription:
        'A list of selected sites within a given area. Each site in the response document is structured as a <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a>',
    })
    .input(
      type({
        outputFormat: type("'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'"),
        bbox: type('string'),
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
        'setBack?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'brief?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'excludeUnits?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'onlyCivic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getSitesSiteIDOutputFormat: oc
    .route({
      method: 'GET',
      path: '/sites/{siteID}.{outputFormat}',
      tags: ['sites'],
      summary: 'Get a site by its unique ID',
      description: 'Represents an individual site',
      successDescription:
        'The site with the requested siteID in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a>',
    })
    .input(
      type({
        siteID: type('string'),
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
    ),
  getSitesSiteIDSubsitesOutputFormat: oc
    .route({
      method: 'GET',
      path: '/sites/{siteID}/subsites.{outputFormat}',
      tags: ['sites'],
      summary: 'Represents all subsites of a given site',
      description: 'Represents all subsites of a given site',
      successDescription:
        'Returns all subsites of a given site in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a>',
    })
    .input(
      type({
        siteID: type('string'),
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
    ),
}

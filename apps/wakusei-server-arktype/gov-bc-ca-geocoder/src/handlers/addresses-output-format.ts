import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAddressesOutputFormat = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

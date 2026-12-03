import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
      v.object({
        outputFormat: v.optional(
          v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
          'json',
        ),
        addressString: v.optional(v.string()),
        locationDescriptor: v.optional(
          v.optional(
            v.picklist([
              'any',
              'accessPoint',
              'frontDoorPoint',
              'parcelPoint',
              'rooftopPoint',
              'routingPoint',
            ]),
            'any',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        interpolation: v.optional(
          v.optional(v.picklist(['adaptive', 'linear', 'none']), 'adaptive'),
        ),
        echo: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        brief: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        autoComplete: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        setBack: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        minScore: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        matchPrecision: v.optional(v.string()),
        matchPrecisionNot: v.optional(v.string()),
        siteName: v.optional(v.string()),
        unitDesignator: v.optional(
          v.picklist([
            'APT',
            'BLDG',
            'BSMT',
            'FLR',
            'LOBBY',
            'LWR',
            'PAD',
            'PH',
            'REAR',
            'RM',
            'SIDE',
            'SITE',
            'SUITE',
            'TH',
            'UNIT',
            'UPPR',
          ]),
        ),
        unitNumber: v.optional(v.string()),
        unitNumberSuffix: v.optional(v.string()),
        civicNumber: v.optional(v.string()),
        civicNumberSuffix: v.optional(v.string()),
        streetName: v.optional(v.string()),
        streetType: v.optional(v.string()),
        streetDirection: v.optional(
          v.picklist(['N', 'S', 'E', 'W', 'O', 'NE', 'NO', 'NW', 'SE', 'SO', 'SW']),
        ),
        streetQualifier: v.optional(v.string()),
        localityName: v.optional(v.string()),
        provinceCode: v.optional(v.optional(v.string(), 'BC')),
        localities: v.optional(v.string()),
        notLocalities: v.optional(v.string()),
        bbox: v.optional(v.string()),
        centre: v.optional(v.string()),
        maxDistance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        extrapolate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        parcelPoint: v.optional(v.string()),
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
      v.object({
        outputFormat: v.optional(
          v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
          'json',
        ),
        point: v.string(),
        maxDistance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        outputSRS: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(4326),
                v.literal(4269),
                v.literal(3005),
                v.literal(26907),
                v.literal(26908),
                v.literal(26909),
                v.literal(26910),
                v.literal(26911),
              ]),
            ),
            '4326',
          ),
          v.metadata({ default: 4326 }),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        minDegree: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '2',
            ),
            v.metadata({ default: 2 }),
          ),
        ),
        maxDegree: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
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
      v.object({
        outputFormat: v.optional(
          v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
          'json',
        ),
        point: v.string(),
        maxDistance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        minDegree: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '2',
            ),
            v.metadata({ default: 2 }),
          ),
        ),
        maxDegree: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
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
      v.object({
        outputFormat: v.optional(
          v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
          'json',
        ),
        bbox: v.string(),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '200',
            ),
            v.metadata({ default: 200 }),
          ),
        ),
        minDegree: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '2',
            ),
            v.metadata({ default: 2 }),
          ),
        ),
        maxDegree: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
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
      v.object({
        intersectionID: v.string(),
        outputFormat: v.optional(
          v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
          'json',
        ),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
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
      v.object({
        outputFormat: v.optional(
          v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
          'json',
        ),
        addressString: v.optional(v.string()),
        tags: v.optional(v.string()),
        locationDescriptor: v.optional(
          v.optional(
            v.picklist([
              'any',
              'accessPoint',
              'frontDoorPoint',
              'parcelPoint',
              'rooftopPoint',
              'routingPoint',
            ]),
            'any',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        interpolation: v.optional(
          v.optional(v.picklist(['adaptive', 'linear', 'none']), 'adaptive'),
        ),
        echo: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        brief: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        autoComplete: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        setBack: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        minScore: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        matchPrecision: v.optional(v.optional(v.string(), 'OCCUPANT')),
        matchPrecisionNot: v.optional(v.string()),
        siteName: v.optional(v.string()),
        unitDesignator: v.optional(
          v.picklist([
            'APT',
            'BLDG',
            'BSMT',
            'FLR',
            'LOBBY',
            'LWR',
            'PAD',
            'PH',
            'REAR',
            'RM',
            'SIDE',
            'SITE',
            'SUITE',
            'TH',
            'UNIT',
            'UPPR',
          ]),
        ),
        unitNumber: v.optional(v.string()),
        unitNumberSuffix: v.optional(v.string()),
        civicNumber: v.optional(v.string()),
        civicNumberSuffix: v.optional(v.string()),
        streetName: v.optional(v.string()),
        streetType: v.optional(v.string()),
        streetDirection: v.optional(
          v.picklist(['N', 'S', 'E', 'W', 'O', 'NE', 'NO', 'NW', 'SE', 'SO', 'SW']),
        ),
        streetQualifier: v.optional(v.string()),
        localityName: v.optional(v.string()),
        provinceCode: v.optional(v.optional(v.string(), 'BC')),
        localities: v.optional(v.string()),
        notLocalities: v.optional(v.string()),
        bbox: v.optional(v.string()),
        centre: v.optional(v.string()),
        maxDistance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        extrapolate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        parcelPoint: v.optional(v.string()),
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
      v.object({
        outputFormat: v.optional(
          v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
          'json',
        ),
        point: v.string(),
        tags: v.optional(v.string()),
        maxDistance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        locationDescriptor: v.optional(
          v.optional(
            v.picklist([
              'any',
              'accessPoint',
              'frontDoorPoint',
              'parcelPoint',
              'rooftopPoint',
              'routingPoint',
            ]),
            'any',
          ),
        ),
        brief: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        setBack: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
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
      v.object({
        outputFormat: v.optional(
          v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
          'json',
        ),
        point: v.string(),
        maxDistance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        tags: v.optional(v.string()),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        locationDescriptor: v.optional(
          v.optional(
            v.picklist([
              'any',
              'accessPoint',
              'frontDoorPoint',
              'parcelPoint',
              'rooftopPoint',
              'routingPoint',
            ]),
            'any',
          ),
        ),
        brief: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        setBack: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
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
      v.object({
        outputFormat: v.optional(
          v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
          'json',
        ),
        bbox: v.string(),
        tags: v.optional(v.string()),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '200',
            ),
            v.metadata({ default: 200 }),
          ),
        ),
        locationDescriptor: v.optional(
          v.optional(
            v.picklist([
              'any',
              'accessPoint',
              'frontDoorPoint',
              'parcelPoint',
              'rooftopPoint',
              'routingPoint',
            ]),
            'any',
          ),
        ),
        brief: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        setBack: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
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
      v.object({
        occupantID: v.string(),
        outputFormat: v.optional(
          v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
          'json',
        ),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        locationDescriptor: v.optional(
          v.optional(
            v.picklist([
              'any',
              'accessPoint',
              'frontDoorPoint',
              'parcelPoint',
              'rooftopPoint',
              'routingPoint',
            ]),
            'any',
          ),
        ),
        brief: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        setBack: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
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
      v.object({
        siteID: v.string(),
        outputFormat: v.optional(
          v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
          'json',
        ),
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
      v.object({
        outputFormat: v.optional(
          v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
          'json',
        ),
        point: v.string(),
        maxDistance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        locationDescriptor: v.optional(
          v.optional(
            v.picklist([
              'any',
              'accessPoint',
              'frontDoorPoint',
              'parcelPoint',
              'rooftopPoint',
              'routingPoint',
            ]),
            'any',
          ),
        ),
        setBack: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        brief: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        excludeUnits: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        onlyCivic: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        outputFormat: v.optional(
          v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
          'json',
        ),
        point: v.string(),
        maxDistance: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        locationDescriptor: v.optional(
          v.optional(
            v.picklist([
              'any',
              'accessPoint',
              'frontDoorPoint',
              'parcelPoint',
              'rooftopPoint',
              'routingPoint',
            ]),
            'any',
          ),
        ),
        setBack: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        brief: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        excludeUnits: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        onlyCivic: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        outputFormat: v.optional(
          v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
          'json',
        ),
        bbox: v.string(),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        locationDescriptor: v.optional(
          v.optional(
            v.picklist([
              'any',
              'accessPoint',
              'frontDoorPoint',
              'parcelPoint',
              'rooftopPoint',
              'routingPoint',
            ]),
            'any',
          ),
        ),
        setBack: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        brief: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        excludeUnits: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        onlyCivic: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        siteID: v.string(),
        outputFormat: v.optional(
          v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
          'json',
        ),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        locationDescriptor: v.optional(
          v.optional(
            v.picklist([
              'any',
              'accessPoint',
              'frontDoorPoint',
              'parcelPoint',
              'rooftopPoint',
              'routingPoint',
            ]),
            'any',
          ),
        ),
        brief: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        setBack: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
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
      v.object({
        siteID: v.string(),
        outputFormat: v.optional(
          v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
          'json',
        ),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        locationDescriptor: v.optional(
          v.optional(
            v.picklist([
              'any',
              'accessPoint',
              'frontDoorPoint',
              'parcelPoint',
              'rooftopPoint',
              'routingPoint',
            ]),
            'any',
          ),
        ),
        brief: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        setBack: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    ),
}

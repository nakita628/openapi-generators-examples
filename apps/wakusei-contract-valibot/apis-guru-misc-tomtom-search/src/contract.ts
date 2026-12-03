import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getSearchVersionNumberAdditionalDataExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/additionalData.{ext}',
      tags: ['Additional Data'],
      summary: 'Additional Data',
      successDescription:
        'OK: additional data were retrieved and the body of the response contains requested data.',
    })
    .input(
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        ext: v.literal('json'),
        geometries: v.string(),
        geometriesZoom: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              enum: [
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
              ],
            }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(0),
              v.literal(1),
              v.literal(2),
              v.literal(3),
              v.literal(4),
              v.literal(5),
              v.literal(6),
              v.literal(7),
              v.literal(8),
              v.literal(9),
              v.literal(10),
              v.literal(11),
              v.literal(12),
              v.literal(13),
              v.literal(14),
              v.literal(15),
              v.literal(16),
              v.literal(17),
              v.literal(18),
              v.literal(19),
              v.literal(20),
              v.literal(21),
              v.literal(22),
            ]),
          ),
        ),
      }),
    ),
  getSearchVersionNumberCSCategoryExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/cS/{category}.{ext}',
      tags: ['Search'],
      summary: 'Low Bandwith Category Search',
      deprecated: true,
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        category: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        typeahead: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        ofs: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 1900 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(1900),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        countrySet: v.optional(v.string()),
        lat: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        lon: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        radius: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        topLeft: v.optional(v.string()),
        btmRight: v.optional(v.string()),
        language: v.optional(v.string()),
        idxSet: v.optional(v.string()),
        view: v.optional(v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified')),
      }),
    ),
  getSearchVersionNumberCategorySearchQueryExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/categorySearch/{query}.{ext}',
      tags: ['Search'],
      summary: 'Category Search',
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        query: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        typeahead: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        ofs: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 1900 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(1900),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        countrySet: v.optional(v.string()),
        lat: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        lon: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        radius: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        topLeft: v.optional(v.string()),
        btmRight: v.optional(v.string()),
        language: v.optional(v.string()),
        extendedPostalCodesFor: v.optional(v.string()),
        view: v.optional(v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified')),
      }),
    ),
  getSearchVersionNumberGeocodeQueryExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/geocode/{query}.{ext}',
      tags: ['Geocoding'],
      summary: 'Geocode',
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        query: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        storeResult: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        typeahead: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        ofs: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 1900 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(1900),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        countrySet: v.optional(v.string()),
        lat: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        lon: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        radius: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        topLeft: v.optional(v.string()),
        btmRight: v.optional(v.string()),
        language: v.optional(v.string()),
        extendedPostalCodesFor: v.optional(v.string()),
        view: v.optional(v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified')),
      }),
    ),
  getSearchVersionNumberGeometryFilterExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/geometryFilter.{ext}',
      tags: ['Filters'],
      summary: 'Geometry Filter',
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        geometryList: v.string(),
        poiList: v.string(),
      }),
    ),
  postSearchVersionNumberGeometryFilterExt: oc
    .route({
      method: 'POST',
      path: '/search/{versionNumber}/geometryFilter.{ext}',
      tags: ['Filters'],
      summary: 'Geometry Filter',
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        geometryList: v.optional(
          v.array(
            v.partial(
              v.object({
                position: v.string(),
                radius: v.pipe(v.number(), v.integer()),
                type: v.string(),
                vertices: v.array(v.string()),
              }),
            ),
          ),
        ),
        poiList: v.optional(
          v.array(
            v.partial(
              v.object({
                address: v.partial(v.object({ freeformAddress: v.string() })),
                poi: v.partial(v.object({ name: v.string() })),
                position: v.partial(
                  v.object({
                    lat: v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    lon: v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                  }),
                ),
              }),
            ),
          ),
        ),
      }),
    ),
  getSearchVersionNumberGeometrySearchQueryExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/geometrySearch/{query}.{ext}',
      tags: ['Search'],
      summary: 'Geometry Search',
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        query: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        geometryList: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        language: v.optional(v.string()),
        extendedPostalCodesFor: v.optional(v.string()),
        idxSet: v.optional(v.string()),
      }),
    ),
  postSearchVersionNumberGeometrySearchQueryExt: oc
    .route({
      method: 'POST',
      path: '/search/{versionNumber}/geometrySearch/{query}.{ext}',
      tags: ['Search'],
      summary: 'Geometry Search',
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        query: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        language: v.optional(v.string()),
        extendedPostalCodesFor: v.optional(v.string()),
        idxSet: v.optional(v.string()),
        geometryList: v.optional(
          v.array(
            v.partial(
              v.object({
                position: v.string(),
                radius: v.pipe(v.number(), v.integer()),
                type: v.string(),
                vertices: v.array(v.string()),
              }),
            ),
          ),
        ),
      }),
    ),
  getSearchVersionNumberNearbySearchExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/nearbySearch/.{ext}',
      tags: ['Search'],
      summary: 'Nearby Search',
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        lat: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        lon: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        ofs: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 1900 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(1900),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        countrySet: v.optional(v.string()),
        radius: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 50000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(50000),
              ),
              '10000',
            ),
            v.metadata({ default: 10000 }),
          ),
        ),
        topLeft: v.optional(v.string()),
        btmRight: v.optional(v.string()),
        language: v.optional(v.string()),
        extendedPostalCodesFor: v.optional(v.string()),
        minFuzzyLevel: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(4),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        maxFuzzyLevel: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(4),
              ),
              '2',
            ),
            v.metadata({ default: 2 }),
          ),
        ),
        idxSet: v.optional(v.string()),
        view: v.optional(v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified')),
      }),
    ),
  getSearchVersionNumberPoiSearchQueryExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/poiSearch/{query}.{ext}',
      tags: ['Search'],
      summary: 'Points of Interest Search',
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        query: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        typeahead: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        ofs: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 1900 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(1900),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        countrySet: v.optional(v.string()),
        lat: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        lon: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        radius: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        topLeft: v.optional(v.string()),
        btmRight: v.optional(v.string()),
        language: v.optional(v.string()),
        extendedPostalCodesFor: v.optional(v.string()),
        view: v.optional(v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified')),
      }),
    ),
  getSearchVersionNumberReverseGeocodeCrossStreetPositionExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/reverseGeocode/crossStreet/{position}.{ext}',
      tags: ['Reverse Geocoding'],
      summary: 'Cross Street lookup',
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        position: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        spatialKeys: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        heading: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        radius: v.optional(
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
              '10000',
            ),
            v.metadata({ default: 10000 }),
          ),
        ),
        language: v.optional(v.string()),
      }),
    ),
  getSearchVersionNumberReverseGeocodePositionExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/reverseGeocode/{position}.{ext}',
      tags: ['Reverse Geocoding'],
      summary: 'Reverse Geocode',
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        position: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        spatialKeys: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        returnSpeedLimit: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        heading: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        radius: v.optional(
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
              '10000',
            ),
            v.metadata({ default: 10000 }),
          ),
        ),
        number: v.optional(v.string()),
        returnRoadUse: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        roadUse: v.optional(v.string()),
        callback: v.optional(v.optional(v.string(), 'cb')),
      }),
    ),
  getSearchVersionNumberRoutedFilterPositionHeadingExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/routedFilter/{position}/{heading}.{ext}',
      tags: ['Filters'],
      summary: 'Routed Filter',
      deprecated: true,
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        position: v.string(),
        heading: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        poiList: v.string(),
        routingTimeout: v.optional(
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
              '4000',
            ),
            v.metadata({ default: 4000 }),
          ),
        ),
      }),
    ),
  postSearchVersionNumberRoutedFilterPositionHeadingExt: oc
    .route({
      method: 'POST',
      path: '/search/{versionNumber}/routedFilter/{position}/{heading}.{ext}',
      tags: ['Filters'],
      summary: 'Routed Filter',
      deprecated: true,
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        position: v.string(),
        heading: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        routingTimeout: v.optional(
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
              '4000',
            ),
            v.metadata({ default: 4000 }),
          ),
        ),
        poiList: v.optional(
          v.array(
            v.partial(
              v.object({
                address: v.partial(v.object({ freeformAddress: v.string() })),
                poi: v.partial(v.object({ name: v.string() })),
                position: v.partial(
                  v.object({
                    lat: v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    lon: v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                  }),
                ),
              }),
            ),
          ),
        ),
      }),
    ),
  getSearchVersionNumberRoutedSearchQueryPositionHeadingExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/routedSearch/{query}/{position}/{heading}.{ext}',
      tags: ['Search'],
      summary: 'Routed Search',
      deprecated: true,
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        query: v.string(),
        position: v.string(),
        heading: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        typeahead: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        multiplier: v.optional(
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
        routingTimeout: v.optional(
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
              '4000',
            ),
            v.metadata({ default: 4000 }),
          ),
        ),
        language: v.optional(v.string()),
        extendedPostalCodesFor: v.optional(v.string()),
        idxSet: v.optional(v.string()),
      }),
    ),
  getSearchVersionNumberSQueryExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/s/{query}.{ext}',
      tags: ['Search'],
      summary: 'Low bandwith Search',
      deprecated: true,
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        query: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        typeahead: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        ofs: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 1900 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(1900),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        countrySet: v.optional(v.string()),
        lat: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        lon: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        radius: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        topLeft: v.optional(v.string()),
        btmRight: v.optional(v.string()),
        language: v.optional(v.string()),
        idxSet: v.optional(v.string()),
        view: v.optional(v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified')),
      }),
    ),
  getSearchVersionNumberSearchQueryExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/search/{query}.{ext}',
      tags: ['Search'],
      summary: 'Fuzzy Search',
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        query: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        typeahead: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        ofs: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 1900 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(1900),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        countrySet: v.optional(v.string()),
        lat: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        lon: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        radius: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        topLeft: v.optional(v.string()),
        btmRight: v.optional(v.string()),
        language: v.optional(v.string()),
        extendedPostalCodesFor: v.optional(v.string()),
        minFuzzyLevel: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(4),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        maxFuzzyLevel: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(4),
              ),
              '2',
            ),
            v.metadata({ default: 2 }),
          ),
        ),
        idxSet: v.optional(v.string()),
        view: v.optional(v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified')),
      }),
    ),
  postSearchVersionNumberSearchAlongRouteQueryExt: oc
    .route({
      method: 'POST',
      path: '/search/{versionNumber}/searchAlongRoute/{query}.{ext}',
      tags: ['Search'],
      summary: 'Along Route Search',
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        query: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        maxDetourTime: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 3600 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(3600),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        route: v.optional(
          v.partial(
            v.object({
              points: v.array(
                v.partial(
                  v.object({
                    lat: v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    lon: v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                  }),
                ),
              ),
            }),
          ),
        ),
      }),
    ),
  getSearchVersionNumberStructuredGeocodeExt: oc
    .route({
      method: 'GET',
      path: '/search/{versionNumber}/structuredGeocode.{ext}',
      tags: ['Geocoding'],
      summary: 'Structured Geocode',
      successDescription: 'OK: the search successfully returned zero or more results.',
    })
    .input(
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [2] }),
          v.transform((input) => Number(input)),
          v.literal(2),
        ),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        countryCode: v.string(),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        ofs: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 1900 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(1900),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        streetNumber: v.optional(v.string()),
        streetName: v.optional(v.string()),
        crossStreet: v.optional(v.string()),
        municipality: v.optional(v.string()),
        municipalitySubdivision: v.optional(v.string()),
        countryTertiarySubdivision: v.optional(v.string()),
        countrySecondarySubdivision: v.optional(v.string()),
        countrySubdivision: v.optional(v.string()),
        postalCode: v.optional(v.string()),
        language: v.optional(v.string()),
        extendedPostalCodesFor: v.optional(v.string()),
      }),
    ),
}

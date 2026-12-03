import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchVersionNumberAdditionalDataExt: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(2),
        ext: v.literal('json'),
        geometries: v.string(),
        geometriesZoom: v.optional(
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberCSCategoryExt: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(2),
        category: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        typeahead: v.optional(v.boolean(), false),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 10),
        ofs: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(1900)), 0),
        countrySet: v.optional(v.string()),
        lat: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        lon: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        radius: v.optional(v.pipe(v.number(), v.integer())),
        topLeft: v.optional(v.string()),
        btmRight: v.optional(v.string()),
        language: v.optional(v.string()),
        idxSet: v.optional(v.string()),
        view: v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberCategorySearchQueryExt: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(2),
        query: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        typeahead: v.optional(v.boolean(), false),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 10),
        ofs: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(1900)), 0),
        countrySet: v.optional(v.string()),
        lat: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        lon: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        radius: v.optional(v.pipe(v.number(), v.integer())),
        topLeft: v.optional(v.string()),
        btmRight: v.optional(v.string()),
        language: v.optional(v.string()),
        extendedPostalCodesFor: v.optional(v.string()),
        view: v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberGeocodeQueryExt: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(2),
        query: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        storeResult: v.optional(v.boolean(), false),
        typeahead: v.optional(v.boolean(), false),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 10),
        ofs: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(1900)), 0),
        countrySet: v.optional(v.string()),
        lat: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        lon: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        radius: v.optional(v.pipe(v.number(), v.integer())),
        topLeft: v.optional(v.string()),
        btmRight: v.optional(v.string()),
        language: v.optional(v.string()),
        extendedPostalCodesFor: v.optional(v.string()),
        view: v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberGeometryFilterExt: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(2),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        geometryList: v.string(),
        poiList: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchVersionNumberGeometryFilterExt: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(2),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberGeometrySearchQueryExt: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(2),
        query: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        geometryList: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 10),
        language: v.optional(v.string()),
        extendedPostalCodesFor: v.optional(v.string()),
        idxSet: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchVersionNumberGeometrySearchQueryExt: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(2),
        query: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 10),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberNearbySearchExt: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(2),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 10),
        ofs: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(1900)), 0),
        countrySet: v.optional(v.string()),
        radius: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50000)), 10000),
        topLeft: v.optional(v.string()),
        btmRight: v.optional(v.string()),
        language: v.optional(v.string()),
        extendedPostalCodesFor: v.optional(v.string()),
        minFuzzyLevel: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4)), 1),
        maxFuzzyLevel: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4)), 2),
        idxSet: v.optional(v.string()),
        view: v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberPoiSearchQueryExt: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(2),
        query: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        typeahead: v.optional(v.boolean(), false),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 10),
        ofs: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(1900)), 0),
        countrySet: v.optional(v.string()),
        lat: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        lon: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        radius: v.optional(v.pipe(v.number(), v.integer())),
        topLeft: v.optional(v.string()),
        btmRight: v.optional(v.string()),
        language: v.optional(v.string()),
        extendedPostalCodesFor: v.optional(v.string()),
        view: v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberReverseGeocodeCrossStreetPositionExt: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(2),
        position: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 1),
        spatialKeys: v.optional(v.boolean(), false),
        heading: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        radius: v.optional(v.pipe(v.number(), v.integer()), 10000),
        language: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberReverseGeocodePositionExt: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(2),
        position: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        spatialKeys: v.optional(v.boolean(), false),
        returnSpeedLimit: v.optional(v.boolean(), false),
        heading: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        radius: v.optional(v.pipe(v.number(), v.integer()), 10000),
        number: v.optional(v.string()),
        returnRoadUse: v.optional(v.boolean(), false),
        roadUse: v.optional(v.string()),
        callback: v.optional(v.string(), 'cb'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberRoutedFilterPositionHeadingExt: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(2),
        position: v.string(),
        heading: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        poiList: v.string(),
        routingTimeout: v.optional(v.pipe(v.number(), v.integer()), 4000),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchVersionNumberRoutedFilterPositionHeadingExt: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(2),
        position: v.string(),
        heading: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        routingTimeout: v.optional(v.pipe(v.number(), v.integer()), 4000),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberRoutedSearchQueryPositionHeadingExt: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(2),
        query: v.string(),
        position: v.string(),
        heading: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        typeahead: v.optional(v.boolean(), false),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 10),
        multiplier: v.optional(v.pipe(v.number(), v.integer()), 2),
        routingTimeout: v.optional(v.pipe(v.number(), v.integer()), 4000),
        language: v.optional(v.string()),
        extendedPostalCodesFor: v.optional(v.string()),
        idxSet: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberSQueryExt: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(2),
        query: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        typeahead: v.optional(v.boolean(), false),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 10),
        ofs: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(1900)), 0),
        countrySet: v.optional(v.string()),
        lat: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        lon: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        radius: v.optional(v.pipe(v.number(), v.integer())),
        topLeft: v.optional(v.string()),
        btmRight: v.optional(v.string()),
        language: v.optional(v.string()),
        idxSet: v.optional(v.string()),
        view: v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberSearchQueryExt: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(2),
        query: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        typeahead: v.optional(v.boolean(), false),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 10),
        ofs: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(1900)), 0),
        countrySet: v.optional(v.string()),
        lat: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        lon: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        radius: v.optional(v.pipe(v.number(), v.integer())),
        topLeft: v.optional(v.string()),
        btmRight: v.optional(v.string()),
        language: v.optional(v.string()),
        extendedPostalCodesFor: v.optional(v.string()),
        minFuzzyLevel: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4)), 1),
        maxFuzzyLevel: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4)), 2),
        idxSet: v.optional(v.string()),
        view: v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchVersionNumberSearchAlongRouteQueryExt: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(2),
        query: v.string(),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        maxDetourTime: v.pipe(v.number(), v.integer(), v.maxValue(3600)),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 10),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberStructuredGeocodeExt: t.procedure
    .input(
      v.object({
        versionNumber: v.literal(2),
        ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
        countryCode: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 10),
        ofs: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(1900)), 0),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

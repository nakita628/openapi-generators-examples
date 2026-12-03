import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchVersionNumberAdditionalDataExt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(2),
          ext: Schema.Literal('json'),
          geometries: Schema.String,
          geometriesZoom: Schema.optionalKey(
            Schema.Literals([
              0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
            ]),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberCSCategoryExt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(2),
          category: Schema.String,
          ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
          typeahead: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          ofs: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(1900)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          countrySet: Schema.optionalKey(Schema.String),
          lat: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          lon: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          radius: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          topLeft: Schema.optionalKey(Schema.String),
          btmRight: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          idxSet: Schema.optionalKey(Schema.String),
          view: Schema.Literals(['Unified', 'IN', 'PK', 'IL', 'MA']).pipe(
            Schema.withDecodingDefault(Effect.succeed('Unified')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberCategorySearchQueryExt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(2),
          query: Schema.String,
          ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
          typeahead: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          ofs: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(1900)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          countrySet: Schema.optionalKey(Schema.String),
          lat: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          lon: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          radius: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          topLeft: Schema.optionalKey(Schema.String),
          btmRight: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          extendedPostalCodesFor: Schema.optionalKey(Schema.String),
          view: Schema.Literals(['Unified', 'IN', 'PK', 'IL', 'MA']).pipe(
            Schema.withDecodingDefault(Effect.succeed('Unified')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberGeocodeQueryExt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(2),
          query: Schema.String,
          ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
          storeResult: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          typeahead: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          ofs: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(1900)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          countrySet: Schema.optionalKey(Schema.String),
          lat: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          lon: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          radius: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          topLeft: Schema.optionalKey(Schema.String),
          btmRight: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          extendedPostalCodesFor: Schema.optionalKey(Schema.String),
          view: Schema.Literals(['Unified', 'IN', 'PK', 'IL', 'MA']).pipe(
            Schema.withDecodingDefault(Effect.succeed('Unified')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberGeometryFilterExt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(2),
          ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
          geometryList: Schema.String,
          poiList: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchVersionNumberGeometryFilterExt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(2),
          ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
          geometryList: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                position: Schema.optionalKey(Schema.String),
                radius: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                type: Schema.optionalKey(Schema.String),
                vertices: Schema.optionalKey(Schema.Array(Schema.String)),
              }),
            ),
          ),
          poiList: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                address: Schema.optionalKey(
                  Schema.Struct({ freeformAddress: Schema.optionalKey(Schema.String) }),
                ),
                poi: Schema.optionalKey(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
                position: Schema.optionalKey(
                  Schema.Struct({
                    lat: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ),
                    ),
                    lon: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ),
                    ),
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberGeometrySearchQueryExt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(2),
          query: Schema.String,
          ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
          geometryList: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          language: Schema.optionalKey(Schema.String),
          extendedPostalCodesFor: Schema.optionalKey(Schema.String),
          idxSet: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchVersionNumberGeometrySearchQueryExt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(2),
          query: Schema.String,
          ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          language: Schema.optionalKey(Schema.String),
          extendedPostalCodesFor: Schema.optionalKey(Schema.String),
          idxSet: Schema.optionalKey(Schema.String),
          geometryList: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                position: Schema.optionalKey(Schema.String),
                radius: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                type: Schema.optionalKey(Schema.String),
                vertices: Schema.optionalKey(Schema.Array(Schema.String)),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberNearbySearchExt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(2),
          ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
          lat: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
          lon: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          ofs: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(1900)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          countrySet: Schema.optionalKey(Schema.String),
          radius: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50000)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10000)),
          ),
          topLeft: Schema.optionalKey(Schema.String),
          btmRight: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          extendedPostalCodesFor: Schema.optionalKey(Schema.String),
          minFuzzyLevel: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(4),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          maxFuzzyLevel: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(4),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(2))),
          idxSet: Schema.optionalKey(Schema.String),
          view: Schema.Literals(['Unified', 'IN', 'PK', 'IL', 'MA']).pipe(
            Schema.withDecodingDefault(Effect.succeed('Unified')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberPoiSearchQueryExt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(2),
          query: Schema.String,
          ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
          typeahead: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          ofs: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(1900)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          countrySet: Schema.optionalKey(Schema.String),
          lat: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          lon: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          radius: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          topLeft: Schema.optionalKey(Schema.String),
          btmRight: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          extendedPostalCodesFor: Schema.optionalKey(Schema.String),
          view: Schema.Literals(['Unified', 'IN', 'PK', 'IL', 'MA']).pipe(
            Schema.withDecodingDefault(Effect.succeed('Unified')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberReverseGeocodeCrossStreetPositionExt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(2),
          position: Schema.String,
          ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          spatialKeys: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          heading: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          radius: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10000)),
          ),
          language: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberReverseGeocodePositionExt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(2),
          position: Schema.String,
          ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
          spatialKeys: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          returnSpeedLimit: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          heading: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          radius: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10000)),
          ),
          number: Schema.optionalKey(Schema.String),
          returnRoadUse: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          roadUse: Schema.optionalKey(Schema.String),
          callback: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('cb'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberRoutedFilterPositionHeadingExt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(2),
          position: Schema.String,
          heading: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
          ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
          poiList: Schema.String,
          routingTimeout: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(4000)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchVersionNumberRoutedFilterPositionHeadingExt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(2),
          position: Schema.String,
          heading: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
          ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
          routingTimeout: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(4000)),
          ),
          poiList: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                address: Schema.optionalKey(
                  Schema.Struct({ freeformAddress: Schema.optionalKey(Schema.String) }),
                ),
                poi: Schema.optionalKey(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
                position: Schema.optionalKey(
                  Schema.Struct({
                    lat: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ),
                    ),
                    lon: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ),
                    ),
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberRoutedSearchQueryPositionHeadingExt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(2),
          query: Schema.String,
          position: Schema.String,
          heading: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
          ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
          typeahead: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          multiplier: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(2)),
          ),
          routingTimeout: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(4000)),
          ),
          language: Schema.optionalKey(Schema.String),
          extendedPostalCodesFor: Schema.optionalKey(Schema.String),
          idxSet: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberSQueryExt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(2),
          query: Schema.String,
          ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
          typeahead: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          ofs: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(1900)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          countrySet: Schema.optionalKey(Schema.String),
          lat: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          lon: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          radius: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          topLeft: Schema.optionalKey(Schema.String),
          btmRight: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          idxSet: Schema.optionalKey(Schema.String),
          view: Schema.Literals(['Unified', 'IN', 'PK', 'IL', 'MA']).pipe(
            Schema.withDecodingDefault(Effect.succeed('Unified')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberSearchQueryExt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(2),
          query: Schema.String,
          ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
          typeahead: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          ofs: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(1900)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          countrySet: Schema.optionalKey(Schema.String),
          lat: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          lon: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          radius: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          topLeft: Schema.optionalKey(Schema.String),
          btmRight: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          extendedPostalCodesFor: Schema.optionalKey(Schema.String),
          minFuzzyLevel: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(4),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          maxFuzzyLevel: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(4),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(2))),
          idxSet: Schema.optionalKey(Schema.String),
          view: Schema.Literals(['Unified', 'IN', 'PK', 'IL', 'MA']).pipe(
            Schema.withDecodingDefault(Effect.succeed('Unified')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchVersionNumberSearchAlongRouteQueryExt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(2),
          query: Schema.String,
          ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
          maxDetourTime: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(3600)),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          route: Schema.optionalKey(
            Schema.Struct({
              points: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    lat: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ),
                    ),
                    lon: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberStructuredGeocodeExt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.Literal(2),
          ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
          countryCode: Schema.String,
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          ofs: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(1900)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          streetNumber: Schema.optionalKey(Schema.String),
          streetName: Schema.optionalKey(Schema.String),
          crossStreet: Schema.optionalKey(Schema.String),
          municipality: Schema.optionalKey(Schema.String),
          municipalitySubdivision: Schema.optionalKey(Schema.String),
          countryTertiarySubdivision: Schema.optionalKey(Schema.String),
          countrySecondarySubdivision: Schema.optionalKey(Schema.String),
          countrySubdivision: Schema.optionalKey(Schema.String),
          postalCode: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          extendedPostalCodesFor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

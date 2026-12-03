import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchVersionNumberAdditionalDataExt: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(2),
        ext: z.literal('json'),
        geometries: z.string(),
        geometriesZoom: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
            z.literal(8),
            z.literal(9),
            z.literal(10),
            z.literal(11),
            z.literal(12),
            z.literal(13),
            z.literal(14),
            z.literal(15),
            z.literal(16),
            z.literal(17),
            z.literal(18),
            z.literal(19),
            z.literal(20),
            z.literal(21),
            z.literal(22),
          ])
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberCSCategoryExt: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(2),
        category: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        typeahead: z.boolean().default(false).exactOptional(),
        limit: z.int().max(100).default(10).exactOptional(),
        ofs: z.int().max(1900).default(0).exactOptional(),
        countrySet: z.string().exactOptional(),
        lat: z.float32().exactOptional(),
        lon: z.float32().exactOptional(),
        radius: z.int().exactOptional(),
        topLeft: z.string().exactOptional(),
        btmRight: z.string().exactOptional(),
        language: z.string().exactOptional(),
        idxSet: z.string().exactOptional(),
        view: z.enum(['Unified', 'IN', 'PK', 'IL', 'MA']).default('Unified').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberCategorySearchQueryExt: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(2),
        query: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        typeahead: z.boolean().default(false).exactOptional(),
        limit: z.int().max(100).default(10).exactOptional(),
        ofs: z.int().max(1900).default(0).exactOptional(),
        countrySet: z.string().exactOptional(),
        lat: z.float32().exactOptional(),
        lon: z.float32().exactOptional(),
        radius: z.int().exactOptional(),
        topLeft: z.string().exactOptional(),
        btmRight: z.string().exactOptional(),
        language: z.string().exactOptional(),
        extendedPostalCodesFor: z.string().exactOptional(),
        view: z.enum(['Unified', 'IN', 'PK', 'IL', 'MA']).default('Unified').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberGeocodeQueryExt: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(2),
        query: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        storeResult: z.boolean().default(false).exactOptional(),
        typeahead: z.boolean().default(false).exactOptional(),
        limit: z.int().max(100).default(10).exactOptional(),
        ofs: z.int().max(1900).default(0).exactOptional(),
        countrySet: z.string().exactOptional(),
        lat: z.float32().exactOptional(),
        lon: z.float32().exactOptional(),
        radius: z.int().exactOptional(),
        topLeft: z.string().exactOptional(),
        btmRight: z.string().exactOptional(),
        language: z.string().exactOptional(),
        extendedPostalCodesFor: z.string().exactOptional(),
        view: z.enum(['Unified', 'IN', 'PK', 'IL', 'MA']).default('Unified').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberGeometryFilterExt: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(2),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        geometryList: z.string(),
        poiList: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchVersionNumberGeometryFilterExt: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(2),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        geometryList: z
          .array(
            z.object({
              position: z.string().exactOptional(),
              radius: z.int().exactOptional(),
              type: z.string().exactOptional(),
              vertices: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
        poiList: z
          .array(
            z.object({
              address: z.object({ freeformAddress: z.string().exactOptional() }).exactOptional(),
              poi: z.object({ name: z.string().exactOptional() }).exactOptional(),
              position: z
                .object({ lat: z.float32().exactOptional(), lon: z.float32().exactOptional() })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberGeometrySearchQueryExt: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(2),
        query: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        geometryList: z.string().exactOptional(),
        limit: z.int().max(100).default(10).exactOptional(),
        language: z.string().exactOptional(),
        extendedPostalCodesFor: z.string().exactOptional(),
        idxSet: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchVersionNumberGeometrySearchQueryExt: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(2),
        query: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        limit: z.int().max(100).default(10).exactOptional(),
        language: z.string().exactOptional(),
        extendedPostalCodesFor: z.string().exactOptional(),
        idxSet: z.string().exactOptional(),
        geometryList: z
          .array(
            z.object({
              position: z.string().exactOptional(),
              radius: z.int().exactOptional(),
              type: z.string().exactOptional(),
              vertices: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberNearbySearchExt: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(2),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        lat: z.float32(),
        lon: z.float32(),
        limit: z.int().max(100).default(10).exactOptional(),
        ofs: z.int().max(1900).default(0).exactOptional(),
        countrySet: z.string().exactOptional(),
        radius: z.int().max(50000).default(10000).exactOptional(),
        topLeft: z.string().exactOptional(),
        btmRight: z.string().exactOptional(),
        language: z.string().exactOptional(),
        extendedPostalCodesFor: z.string().exactOptional(),
        minFuzzyLevel: z.int().min(1).max(4).default(1).exactOptional(),
        maxFuzzyLevel: z.int().min(1).max(4).default(2).exactOptional(),
        idxSet: z.string().exactOptional(),
        view: z.enum(['Unified', 'IN', 'PK', 'IL', 'MA']).default('Unified').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberPoiSearchQueryExt: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(2),
        query: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        typeahead: z.boolean().default(false).exactOptional(),
        limit: z.int().max(100).default(10).exactOptional(),
        ofs: z.int().max(1900).default(0).exactOptional(),
        countrySet: z.string().exactOptional(),
        lat: z.float32().exactOptional(),
        lon: z.float32().exactOptional(),
        radius: z.int().exactOptional(),
        topLeft: z.string().exactOptional(),
        btmRight: z.string().exactOptional(),
        language: z.string().exactOptional(),
        extendedPostalCodesFor: z.string().exactOptional(),
        view: z.enum(['Unified', 'IN', 'PK', 'IL', 'MA']).default('Unified').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberReverseGeocodeCrossStreetPositionExt: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(2),
        position: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        limit: z.int().min(0).max(100).default(1).exactOptional(),
        spatialKeys: z.boolean().default(false).exactOptional(),
        heading: z.float32().exactOptional(),
        radius: z.int().default(10000).exactOptional(),
        language: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberReverseGeocodePositionExt: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(2),
        position: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        spatialKeys: z.boolean().default(false).exactOptional(),
        returnSpeedLimit: z.boolean().default(false).exactOptional(),
        heading: z.float32().exactOptional(),
        radius: z.int().default(10000).exactOptional(),
        number: z.string().exactOptional(),
        returnRoadUse: z.boolean().default(false).exactOptional(),
        roadUse: z.string().exactOptional(),
        callback: z.string().default('cb').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberRoutedFilterPositionHeadingExt: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(2),
        position: z.string(),
        heading: z.float32(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        poiList: z.string(),
        routingTimeout: z.int().default(4000).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchVersionNumberRoutedFilterPositionHeadingExt: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(2),
        position: z.string(),
        heading: z.float32(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        routingTimeout: z.int().default(4000).exactOptional(),
        poiList: z
          .array(
            z.object({
              address: z.object({ freeformAddress: z.string().exactOptional() }).exactOptional(),
              poi: z.object({ name: z.string().exactOptional() }).exactOptional(),
              position: z
                .object({ lat: z.float32().exactOptional(), lon: z.float32().exactOptional() })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberRoutedSearchQueryPositionHeadingExt: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(2),
        query: z.string(),
        position: z.string(),
        heading: z.float32(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        typeahead: z.boolean().default(false).exactOptional(),
        limit: z.int().max(100).default(10).exactOptional(),
        multiplier: z.int().default(2).exactOptional(),
        routingTimeout: z.int().default(4000).exactOptional(),
        language: z.string().exactOptional(),
        extendedPostalCodesFor: z.string().exactOptional(),
        idxSet: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberSQueryExt: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(2),
        query: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        typeahead: z.boolean().default(false).exactOptional(),
        limit: z.int().max(100).default(10).exactOptional(),
        ofs: z.int().max(1900).default(0).exactOptional(),
        countrySet: z.string().exactOptional(),
        lat: z.float32().exactOptional(),
        lon: z.float32().exactOptional(),
        radius: z.int().exactOptional(),
        topLeft: z.string().exactOptional(),
        btmRight: z.string().exactOptional(),
        language: z.string().exactOptional(),
        idxSet: z.string().exactOptional(),
        view: z.enum(['Unified', 'IN', 'PK', 'IL', 'MA']).default('Unified').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberSearchQueryExt: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(2),
        query: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        typeahead: z.boolean().default(false).exactOptional(),
        limit: z.int().max(100).default(10).exactOptional(),
        ofs: z.int().max(1900).default(0).exactOptional(),
        countrySet: z.string().exactOptional(),
        lat: z.float32().exactOptional(),
        lon: z.float32().exactOptional(),
        radius: z.int().exactOptional(),
        topLeft: z.string().exactOptional(),
        btmRight: z.string().exactOptional(),
        language: z.string().exactOptional(),
        extendedPostalCodesFor: z.string().exactOptional(),
        minFuzzyLevel: z.int().min(1).max(4).default(1).exactOptional(),
        maxFuzzyLevel: z.int().min(1).max(4).default(2).exactOptional(),
        idxSet: z.string().exactOptional(),
        view: z.enum(['Unified', 'IN', 'PK', 'IL', 'MA']).default('Unified').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchVersionNumberSearchAlongRouteQueryExt: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(2),
        query: z.string(),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        maxDetourTime: z.int().max(3600),
        limit: z.int().max(100).default(10).exactOptional(),
        route: z
          .object({
            points: z
              .array(
                z.object({ lat: z.float32().exactOptional(), lon: z.float32().exactOptional() }),
              )
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberStructuredGeocodeExt: t.procedure
    .input(
      z.object({
        versionNumber: z.literal(2),
        ext: z.enum(['json', 'jsonp', 'js', 'xml']),
        countryCode: z.string(),
        limit: z.int().max(100).default(10).exactOptional(),
        ofs: z.int().max(1900).default(0).exactOptional(),
        streetNumber: z.string().exactOptional(),
        streetName: z.string().exactOptional(),
        crossStreet: z.string().exactOptional(),
        municipality: z.string().exactOptional(),
        municipalitySubdivision: z.string().exactOptional(),
        countryTertiarySubdivision: z.string().exactOptional(),
        countrySecondarySubdivision: z.string().exactOptional(),
        countrySubdivision: z.string().exactOptional(),
        postalCode: z.string().exactOptional(),
        language: z.string().exactOptional(),
        extendedPostalCodesFor: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

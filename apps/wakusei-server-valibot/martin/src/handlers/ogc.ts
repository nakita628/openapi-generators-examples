import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CollectionSchema,
  CollectionsSchema,
  ConformanceSchema,
  LandingPageSchema,
  StylesSchema,
  TileMatrixSetSchema,
  TileMatrixSetsSchema,
  TileSetSchema,
  TileSetsSchema,
} from '../components'

export const getOgc = os
  .route({
    method: 'GET',
    path: '/ogc',
    tags: ['crate::srv::ogcapi'],
    summary: 'The OGC API landing page, at `/ogc` and `/ogc/`.',
    successDescription: 'OGC API landing page',
  })
  .output(LandingPageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOgcApi = os
  .route({
    method: 'GET',
    path: '/ogc/api',
    tags: ['crate::srv::ogcapi'],
    summary:
      "The OGC API part of Martin's `OpenAPI` 3.1 definition, as JSON or, for clients preferring HTML, as a page showing it.",
    successDescription:
      'OpenAPI 3.1 definition of the OGC API paths this server answers, or an HTML page showing it',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOgcCollections = os
  .route({
    method: 'GET',
    path: '/ogc/collections',
    tags: ['crate::srv::ogcapi'],
    summary: 'Every tile source on a tile matrix set with an OGC definition, as a collection.',
    successDescription: 'Every tile source on a tile matrix set with an OGC definition',
  })
  .output(CollectionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOgcCollectionsCollectionId = os
  .route({
    method: 'GET',
    path: '/ogc/collections/{collection_id}',
    tags: ['crate::srv::ogcapi'],
    summary: 'One collection.',
    successDescription: 'Collection',
  })
  .input(v.object({ collection_id: v.string() }))
  .output(CollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOgcCollectionsCollectionIdMap = os
  .route({
    method: 'GET',
    path: '/ogc/collections/{collection_id}/map',
    tags: ['crate::srv::ogcapi'],
    summary: 'A raster collection rendered as a map.',
    successDescription: 'Map of the collection',
  })
  .input(
    v.object({
      collection_id: v.string(),
      width: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ format: 'int32', minimum: 0, type: ['integer', 'null'] }),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
          ),
        ),
      ),
      height: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ format: 'int32', minimum: 0, type: ['integer', 'null'] }),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
          ),
        ),
      ),
      bbox: v.optional(v.nullable(v.string())),
      'bbox-crs': v.optional(v.nullable(v.string())),
      center: v.optional(v.nullable(v.string())),
      'center-crs': v.optional(v.nullable(v.string())),
      'scale-denominator': v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ format: 'double', type: ['number', 'null'] }),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', format: 'double' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOgcCollectionsCollectionIdTiles = os
  .route({
    method: 'GET',
    path: '/ogc/collections/{collection_id}/tiles',
    tags: ['crate::srv::ogcapi'],
    summary: 'The tilesets of one collection, one per tile matrix set it is served on.',
    successDescription: 'Tilesets of the collection',
  })
  .input(v.object({ collection_id: v.string() }))
  .output(TileSetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOgcCollectionsCollectionIdTilesTileMatrixSetId = os
  .route({
    method: 'GET',
    path: '/ogc/collections/{collection_id}/tiles/{tile_matrix_set_id}',
    tags: ['crate::srv::ogcapi'],
    summary: 'The metadata of one tileset, with the template of its tile URLs.',
    successDescription: 'Tileset metadata with the tile URL template',
  })
  .input(v.object({ collection_id: v.string(), tile_matrix_set_id: v.string() }))
  .output(TileSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileCol = os
  .route({
    method: 'GET',
    path: '/ogc/collections/{collection_id}/tiles/{tile_matrix_set_id}/{tile_matrix}/{tile_row}/{tile_col}',
    tags: ['crate::srv::ogcapi'],
    summary:
      'One tile of a collection, answered as the `/{source_ids}/{z}/{x}/{y}` route answers it.',
    successDescription: 'Encoded vector or raster tile',
  })
  .input(
    v.object({
      collection_id: v.string(),
      tile_matrix_set_id: v.string(),
      tile_matrix: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      tile_row: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      tile_col: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOgcConformance = os
  .route({
    method: 'GET',
    path: '/ogc/conformance',
    tags: ['crate::srv::ogcapi'],
    summary: 'The conformance classes the OGC API implements.',
    successDescription: 'Conformance classes the OGC API implements',
  })
  .output(ConformanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOgcMap = os
  .route({
    method: 'GET',
    path: '/ogc/map',
    tags: ['crate::srv::ogcapi'],
    summary:
      'The collections of the dataset drawn as one map, in the order `collections` names them.',
    successDescription: 'Map of the dataset',
  })
  .input(
    v.object({
      width: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ format: 'int32', minimum: 0, type: ['integer', 'null'] }),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
          ),
        ),
      ),
      height: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ format: 'int32', minimum: 0, type: ['integer', 'null'] }),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
          ),
        ),
      ),
      bbox: v.optional(v.nullable(v.string())),
      'bbox-crs': v.optional(v.nullable(v.string())),
      center: v.optional(v.nullable(v.string())),
      'center-crs': v.optional(v.nullable(v.string())),
      'scale-denominator': v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ format: 'double', type: ['number', 'null'] }),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', format: 'double' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
        ),
      ),
      collections: v.optional(v.nullable(v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOgcMapTiles = os
  .route({
    method: 'GET',
    path: '/ogc/map/tiles',
    tags: ['crate::srv::ogcapi'],
    summary: 'The map tilesets of all collections drawn together.',
    successDescription: 'Map tilesets of all collections drawn together',
  })
  .output(TileSetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOgcMapTilesTileMatrixSetId = os
  .route({
    method: 'GET',
    path: '/ogc/map/tiles/{tile_matrix_set_id}',
    tags: ['crate::srv::ogcapi'],
    summary: 'The map tileset of all collections drawn together, on `WebMercatorQuad`.',
    successDescription: 'Map tileset metadata with the tile URL template',
  })
  .input(v.object({ tile_matrix_set_id: v.string() }))
  .output(TileSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileCol = os
  .route({
    method: 'GET',
    path: '/ogc/map/tiles/{tile_matrix_set_id}/{tile_matrix}/{tile_row}/{tile_col}',
    tags: ['crate::srv::ogcapi'],
    summary: 'A map tile of all collections drawn together.',
    successDescription: 'Map tile of all collections drawn together',
  })
  .input(
    v.object({
      tile_matrix_set_id: v.string(),
      tile_matrix: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      tile_row: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      tile_col: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOgcStyles = os
  .route({
    method: 'GET',
    path: '/ogc/styles',
    tags: ['crate::srv::ogcapi'],
    summary: 'Every style Martin serves.',
    successDescription: 'Every style Martin serves',
  })
  .output(StylesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOgcStylesStyleId = os
  .route({
    method: 'GET',
    path: '/ogc/styles/{style_id}',
    tags: ['crate::srv'],
    description: 'Alias of `/style/{style_id}`, as OGC API - Styles.',
    successDescription: 'MapLibre Style Spec JSON document',
  })
  .input(v.object({ style_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOgcStylesStyleIdMap = os
  .route({
    method: 'GET',
    path: '/ogc/styles/{style_id}/map',
    tags: ['crate::srv::ogcapi'],
    summary: 'A style rendered as a map.',
    successDescription: 'Map of the style',
  })
  .input(
    v.object({
      style_id: v.string(),
      width: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ format: 'int32', minimum: 0, type: ['integer', 'null'] }),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
          ),
        ),
      ),
      height: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ format: 'int32', minimum: 0, type: ['integer', 'null'] }),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
          ),
        ),
      ),
      bbox: v.optional(v.nullable(v.string())),
      'bbox-crs': v.optional(v.nullable(v.string())),
      center: v.optional(v.nullable(v.string())),
      'center-crs': v.optional(v.nullable(v.string())),
      'scale-denominator': v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ format: 'double', type: ['number', 'null'] }),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', format: 'double' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOgcStylesStyleIdMapTiles = os
  .route({
    method: 'GET',
    path: '/ogc/styles/{style_id}/map/tiles',
    tags: ['crate::srv::ogcapi'],
    summary: 'The map tilesets of a style.',
    successDescription: 'Map tilesets of the style',
  })
  .input(v.object({ style_id: v.string() }))
  .output(TileSetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOgcStylesStyleIdMapTilesTileMatrixSetId = os
  .route({
    method: 'GET',
    path: '/ogc/styles/{style_id}/map/tiles/{tile_matrix_set_id}',
    tags: ['crate::srv::ogcapi'],
    summary: 'The map tileset of a style on `WebMercatorQuad`.',
    successDescription: 'Map tileset metadata with the tile URL template',
  })
  .input(v.object({ style_id: v.string(), tile_matrix_set_id: v.string() }))
  .output(TileSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileCol = os
  .route({
    method: 'GET',
    path: '/ogc/styles/{style_id}/map/tiles/{tile_matrix_set_id}/{tile_matrix}/{tile_row}/{tile_col}',
    tags: ['crate::srv::ogcapi'],
    summary: 'A map tile of a style.',
    successDescription: 'Map tile of the style',
  })
  .input(
    v.object({
      style_id: v.string(),
      tile_matrix_set_id: v.string(),
      tile_matrix: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      tile_row: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      tile_col: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOgcTileMatrixSets = os
  .route({
    method: 'GET',
    path: '/ogc/tileMatrixSets',
    tags: ['crate::srv::ogcapi'],
    summary: 'The tile matrix sets of the served sources.',
    successDescription: 'Tile matrix sets of the served sources',
  })
  .output(TileMatrixSetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOgcTileMatrixSetsTileMatrixSetId = os
  .route({
    method: 'GET',
    path: '/ogc/tileMatrixSets/{tile_matrix_set_id}',
    tags: ['crate::srv::ogcapi'],
    summary: 'The definition of one tile matrix set.',
    successDescription: 'Tile matrix set definition',
  })
  .input(v.object({ tile_matrix_set_id: v.string() }))
  .output(TileMatrixSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

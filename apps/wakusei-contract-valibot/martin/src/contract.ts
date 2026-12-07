import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  CatalogSchema,
  CollectionSchema,
  CollectionsSchema,
  ConformanceSchema,
  FeatureCollectionTagSchema,
  LandingPageSchema,
  StaticOverlayFeatureSchema,
  StylesSchema,
  TileMatrixSetSchema,
  TileMatrixSetsSchema,
  TileSetSchema,
  TileSetsSchema,
} from './components'

export const contract = {
  getSourceIds: oc
    .route({
      method: 'GET',
      path: '/{source_ids}',
      tags: ['crate::srv'],
      successDescription: 'TileJSON 3.0.0 metadata for the requested source(s)',
    })
    .input(v.object({ source_ids: v.string() })),
  getSourceIdsZXY: oc
    .route({
      method: 'GET',
      path: '/{source_ids}/{z}/{x}/{y}',
      tags: ['crate::srv'],
      successDescription: 'Encoded vector or raster tile',
    })
    .input(
      v.object({
        source_ids: v.string(),
        z: v.pipe(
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
        x: v.pipe(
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
        y: v.pipe(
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
    ),
  deleteCacheSourceId: oc
    .route({
      method: 'DELETE',
      path: '/cache/{source_id}',
      tags: ['crate::srv'],
      successDescription: "The source's cached tiles are gone, or tile cacheing is disabled.",
    })
    .input(v.object({ source_id: v.string() })),
  getCatalog: oc
    .route({
      method: 'GET',
      path: '/catalog',
      tags: ['crate::srv'],
      successDescription: 'Catalog of all configured sources',
    })
    .output(CatalogSchema),
  getFontFontstackStartEnd: oc
    .route({
      method: 'GET',
      path: '/font/{fontstack}/{start}-{end}',
      tags: ['crate::srv'],
      successDescription: 'Glyph PBF range',
    })
    .input(
      v.object({
        fontstack: v.string(),
        start: v.pipe(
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
        end: v.pipe(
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
    ),
  getHealth: oc.route({
    method: 'GET',
    path: '/health',
    tags: ['crate::srv'],
    summary: 'Return 200 OK if healthy. Used for readiness and liveness probes.',
    successDescription: 'Service healthy',
  }),
  getOgc: oc
    .route({
      method: 'GET',
      path: '/ogc',
      tags: ['crate::srv::ogcapi'],
      summary: 'The OGC API landing page, at `/ogc` and `/ogc/`.',
      successDescription: 'OGC API landing page',
    })
    .output(LandingPageSchema),
  getOgcApi: oc.route({
    method: 'GET',
    path: '/ogc/api',
    tags: ['crate::srv::ogcapi'],
    summary:
      "The OGC API part of Martin's `OpenAPI` 3.1 definition, as JSON or, for clients preferring HTML, as a page showing it.",
    successDescription:
      'OpenAPI 3.1 definition of the OGC API paths this server answers, or an HTML page showing it',
  }),
  getOgcCollections: oc
    .route({
      method: 'GET',
      path: '/ogc/collections',
      tags: ['crate::srv::ogcapi'],
      summary: 'Every tile source on a tile matrix set with an OGC definition, as a collection.',
      successDescription: 'Every tile source on a tile matrix set with an OGC definition',
    })
    .output(CollectionsSchema),
  getOgcCollectionsCollectionId: oc
    .route({
      method: 'GET',
      path: '/ogc/collections/{collection_id}',
      tags: ['crate::srv::ogcapi'],
      summary: 'One collection.',
      successDescription: 'Collection',
    })
    .input(v.object({ collection_id: v.string() }))
    .output(CollectionSchema),
  getOgcCollectionsCollectionIdMap: oc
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
    ),
  getOgcCollectionsCollectionIdTiles: oc
    .route({
      method: 'GET',
      path: '/ogc/collections/{collection_id}/tiles',
      tags: ['crate::srv::ogcapi'],
      summary: 'The tilesets of one collection, one per tile matrix set it is served on.',
      successDescription: 'Tilesets of the collection',
    })
    .input(v.object({ collection_id: v.string() }))
    .output(TileSetsSchema),
  getOgcCollectionsCollectionIdTilesTileMatrixSetId: oc
    .route({
      method: 'GET',
      path: '/ogc/collections/{collection_id}/tiles/{tile_matrix_set_id}',
      tags: ['crate::srv::ogcapi'],
      summary: 'The metadata of one tileset, with the template of its tile URLs.',
      successDescription: 'Tileset metadata with the tile URL template',
    })
    .input(v.object({ collection_id: v.string(), tile_matrix_set_id: v.string() }))
    .output(TileSetSchema),
  getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileCol: oc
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
    ),
  getOgcConformance: oc
    .route({
      method: 'GET',
      path: '/ogc/conformance',
      tags: ['crate::srv::ogcapi'],
      summary: 'The conformance classes the OGC API implements.',
      successDescription: 'Conformance classes the OGC API implements',
    })
    .output(ConformanceSchema),
  getOgcMap: oc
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
    ),
  getOgcMapTiles: oc
    .route({
      method: 'GET',
      path: '/ogc/map/tiles',
      tags: ['crate::srv::ogcapi'],
      summary: 'The map tilesets of all collections drawn together.',
      successDescription: 'Map tilesets of all collections drawn together',
    })
    .output(TileSetsSchema),
  getOgcMapTilesTileMatrixSetId: oc
    .route({
      method: 'GET',
      path: '/ogc/map/tiles/{tile_matrix_set_id}',
      tags: ['crate::srv::ogcapi'],
      summary: 'The map tileset of all collections drawn together, on `WebMercatorQuad`.',
      successDescription: 'Map tileset metadata with the tile URL template',
    })
    .input(v.object({ tile_matrix_set_id: v.string() }))
    .output(TileSetSchema),
  getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileCol: oc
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
    ),
  getOgcStyles: oc
    .route({
      method: 'GET',
      path: '/ogc/styles',
      tags: ['crate::srv::ogcapi'],
      summary: 'Every style Martin serves.',
      successDescription: 'Every style Martin serves',
    })
    .output(StylesSchema),
  getOgcStylesStyleId: oc
    .route({
      method: 'GET',
      path: '/ogc/styles/{style_id}',
      tags: ['crate::srv'],
      description: 'Alias of `/style/{style_id}`, as OGC API - Styles.',
      successDescription: 'MapLibre Style Spec JSON document',
    })
    .input(v.object({ style_id: v.string() })),
  getOgcStylesStyleIdMap: oc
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
    ),
  getOgcStylesStyleIdMapTiles: oc
    .route({
      method: 'GET',
      path: '/ogc/styles/{style_id}/map/tiles',
      tags: ['crate::srv::ogcapi'],
      summary: 'The map tilesets of a style.',
      successDescription: 'Map tilesets of the style',
    })
    .input(v.object({ style_id: v.string() }))
    .output(TileSetsSchema),
  getOgcStylesStyleIdMapTilesTileMatrixSetId: oc
    .route({
      method: 'GET',
      path: '/ogc/styles/{style_id}/map/tiles/{tile_matrix_set_id}',
      tags: ['crate::srv::ogcapi'],
      summary: 'The map tileset of a style on `WebMercatorQuad`.',
      successDescription: 'Map tileset metadata with the tile URL template',
    })
    .input(v.object({ style_id: v.string(), tile_matrix_set_id: v.string() }))
    .output(TileSetSchema),
  getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileCol: oc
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
    ),
  getOgcTileMatrixSets: oc
    .route({
      method: 'GET',
      path: '/ogc/tileMatrixSets',
      tags: ['crate::srv::ogcapi'],
      summary: 'The tile matrix sets of the served sources.',
      successDescription: 'Tile matrix sets of the served sources',
    })
    .output(TileMatrixSetsSchema),
  getOgcTileMatrixSetsTileMatrixSetId: oc
    .route({
      method: 'GET',
      path: '/ogc/tileMatrixSets/{tile_matrix_set_id}',
      tags: ['crate::srv::ogcapi'],
      summary: 'The definition of one tile matrix set.',
      successDescription: 'Tile matrix set definition',
    })
    .input(v.object({ tile_matrix_set_id: v.string() }))
    .output(TileMatrixSetSchema),
  getSdfSpriteSourceIdsJson: oc
    .route({
      method: 'GET',
      path: '/sdf_sprite/{source_ids}.json',
      tags: ['crate::srv'],
      successDescription: 'SDF sprite index JSON',
    })
    .input(v.object({ source_ids: v.string() })),
  getSdfSpriteSourceIdsPng: oc
    .route({
      method: 'GET',
      path: '/sdf_sprite/{source_ids}.png',
      tags: ['crate::srv'],
      successDescription: 'Combined signed-distance-field sprite image',
    })
    .input(v.object({ source_ids: v.string() })),
  getSpriteSourceIdsJson: oc
    .route({
      method: 'GET',
      path: '/sprite/{source_ids}.json',
      tags: ['crate::srv'],
      successDescription: 'Sprite index JSON',
    })
    .input(v.object({ source_ids: v.string() })),
  getSpriteSourceIdsPng: oc
    .route({
      method: 'GET',
      path: '/sprite/{source_ids}.png',
      tags: ['crate::srv'],
      successDescription: 'Combined sprite image',
    })
    .input(v.object({ source_ids: v.string() })),
  getStyleStyleId: oc
    .route({
      method: 'GET',
      path: '/style/{style_id}',
      tags: ['crate::srv'],
      successDescription: 'MapLibre Style Spec JSON document',
    })
    .input(v.object({ style_id: v.string() })),
  getStyleStyleIdZXYFormat: oc
    .route({
      method: 'GET',
      path: '/style/{style_id}/{z}/{x}/{y}.{format}',
      tags: ['crate::srv'],
      description:
        'Append `@{n}x` to `{y}` (`/style/{style_id}/{z}/{x}/{y}@2x.png`) to draw the tile at `n` times the pixels.',
      successDescription: 'Server-side rendered style tile (PNG/JPEG/WebP)',
    })
    .input(
      v.object({
        style_id: v.string(),
        z: v.pipe(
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
        x: v.pipe(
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
        y: v.pipe(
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
        format: v.pipe(
          v.picklist(['png', 'jpg', 'webp']),
          v.description('Image format requested in the URL.'),
        ),
      }),
    ),
  getStyleStyleIdStaticCameraSizeFormat: oc
    .route({
      method: 'GET',
      path: '/style/{style_id}/static/{camera}/{size}.{format}',
      tags: ['crate::srv'],
      summary: 'Render a static map image at an arbitrary camera into `{size}.{format}`.',
      successDescription: 'Rendered static map image',
    })
    .input(
      v.object({
        style_id: v.string(),
        camera: v.string(),
        size: v.string(),
        format: v.pipe(
          v.picklist(['png', 'jpg', 'webp']),
          v.description('Image format requested in the URL.'),
        ),
      }),
    ),
  postStyleStyleIdStaticCameraSizeFormat: oc
    .route({
      method: 'POST',
      path: '/style/{style_id}/static/{camera}/{size}.{format}',
      tags: ['crate::srv'],
      summary:
        'Render a static map image with optional vector overlays.\nSee [our documentation](https://maplibre.org/martin/sources-styles/) for\nthe supported overlay body -- a `GeoJSON` `FeatureCollection` with style\nproperties on each feature.',
      description: 'An empty or missing body renders the base map alone.',
      successDescription: 'Rendered static map image',
    })
    .input(
      v.object({
        style_id: v.string(),
        camera: v.string(),
        size: v.string(),
        format: v.pipe(
          v.picklist(['png', 'jpg', 'webp']),
          v.description('Image format requested in the URL.'),
        ),
        features: v.pipe(
          v.array(StaticOverlayFeatureSchema),
          v.description('Features to overlay on the rendered base map, in draw order.'),
        ),
        type: FeatureCollectionTagSchema,
      }),
    ),
}

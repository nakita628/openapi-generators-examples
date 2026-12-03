import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type({ source_ids: type('string') })),
  getSourceIdsZXY: oc
    .route({
      method: 'GET',
      path: '/{source_ids}/{z}/{x}/{y}',
      tags: ['crate::srv'],
      successDescription: 'Encoded vector or raster tile',
    })
    .input(
      type({
        source_ids: type('string'),
        z: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        x: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        y: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      }),
    ),
  deleteCacheSourceId: oc
    .route({
      method: 'DELETE',
      path: '/cache/{source_id}',
      tags: ['crate::srv'],
      successDescription: "The source's cached tiles are gone, or tile cacheing is disabled.",
    })
    .input(type({ source_id: type('string') })),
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
      type({
        fontstack: type('string'),
        start: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        end: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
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
    .input(type({ collection_id: type('string') }))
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
      type({
        collection_id: type('string'),
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
              ),
          ).or('null'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
              ),
          ).or('null'),
        ),
        'bbox?': type('string | null'),
        'bbox-crs?': type('string | null'),
        'center?': type('string | null'),
        'center-crs?': type('string | null'),
        'scale-denominator?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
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
    .input(type({ collection_id: type('string') }))
    .output(TileSetsSchema),
  getOgcCollectionsCollectionIdTilesTileMatrixSetId: oc
    .route({
      method: 'GET',
      path: '/ogc/collections/{collection_id}/tiles/{tile_matrix_set_id}',
      tags: ['crate::srv::ogcapi'],
      summary: 'The metadata of one tileset, with the template of its tile URLs.',
      successDescription: 'Tileset metadata with the tile URL template',
    })
    .input(type({ collection_id: type('string'), tile_matrix_set_id: type('string') }))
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
      type({
        collection_id: type('string'),
        tile_matrix_set_id: type('string'),
        tile_matrix: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        tile_row: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        tile_col: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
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
      type({
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
              ),
          ).or('null'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
              ),
          ).or('null'),
        ),
        'bbox?': type('string | null'),
        'bbox-crs?': type('string | null'),
        'center?': type('string | null'),
        'center-crs?': type('string | null'),
        'scale-denominator?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'collections?': type('string | null'),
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
    .input(type({ tile_matrix_set_id: type('string') }))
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
      type({
        tile_matrix_set_id: type('string'),
        tile_matrix: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        tile_row: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        tile_col: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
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
    .input(type({ style_id: type('string') })),
  getOgcStylesStyleIdMap: oc
    .route({
      method: 'GET',
      path: '/ogc/styles/{style_id}/map',
      tags: ['crate::srv::ogcapi'],
      summary: 'A style rendered as a map.',
      successDescription: 'Map of the style',
    })
    .input(
      type({
        style_id: type('string'),
        'width?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
              ),
          ).or('null'),
        ),
        'height?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
              ),
          ).or('null'),
        ),
        'bbox?': type('string | null'),
        'bbox-crs?': type('string | null'),
        'center?': type('string | null'),
        'center-crs?': type('string | null'),
        'scale-denominator?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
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
    .input(type({ style_id: type('string') }))
    .output(TileSetsSchema),
  getOgcStylesStyleIdMapTilesTileMatrixSetId: oc
    .route({
      method: 'GET',
      path: '/ogc/styles/{style_id}/map/tiles/{tile_matrix_set_id}',
      tags: ['crate::srv::ogcapi'],
      summary: 'The map tileset of a style on `WebMercatorQuad`.',
      successDescription: 'Map tileset metadata with the tile URL template',
    })
    .input(type({ style_id: type('string'), tile_matrix_set_id: type('string') }))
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
      type({
        style_id: type('string'),
        tile_matrix_set_id: type('string'),
        tile_matrix: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        tile_row: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        tile_col: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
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
    .input(type({ tile_matrix_set_id: type('string') }))
    .output(TileMatrixSetSchema),
  getSdfSpriteSourceIdsJson: oc
    .route({
      method: 'GET',
      path: '/sdf_sprite/{source_ids}.json',
      tags: ['crate::srv'],
      successDescription: 'SDF sprite index JSON',
    })
    .input(type({ source_ids: type('string') })),
  getSdfSpriteSourceIdsPng: oc
    .route({
      method: 'GET',
      path: '/sdf_sprite/{source_ids}.png',
      tags: ['crate::srv'],
      successDescription: 'Combined signed-distance-field sprite image',
    })
    .input(type({ source_ids: type('string') })),
  getSpriteSourceIdsJson: oc
    .route({
      method: 'GET',
      path: '/sprite/{source_ids}.json',
      tags: ['crate::srv'],
      successDescription: 'Sprite index JSON',
    })
    .input(type({ source_ids: type('string') })),
  getSpriteSourceIdsPng: oc
    .route({
      method: 'GET',
      path: '/sprite/{source_ids}.png',
      tags: ['crate::srv'],
      successDescription: 'Combined sprite image',
    })
    .input(type({ source_ids: type('string') })),
  getStyleStyleId: oc
    .route({
      method: 'GET',
      path: '/style/{style_id}',
      tags: ['crate::srv'],
      successDescription: 'MapLibre Style Spec JSON document',
    })
    .input(type({ style_id: type('string') })),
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
      type({
        style_id: type('string'),
        z: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        x: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        y: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        format: type("'png' | 'jpg' | 'webp'").describe('Image format requested in the URL.'),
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
      type({
        style_id: type('string'),
        camera: type('string'),
        size: type('string'),
        format: type("'png' | 'jpg' | 'webp'").describe('Image format requested in the URL.'),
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
      type({
        style_id: type('string'),
        camera: type('string'),
        size: type('string'),
        format: type("'png' | 'jpg' | 'webp'").describe('Image format requested in the URL.'),
        features: type(StaticOverlayFeatureSchema)
          .array()
          .describe('Features to overlay on the rendered base map, in draw order.'),
        type: FeatureCollectionTagSchema,
      }),
    ),
}

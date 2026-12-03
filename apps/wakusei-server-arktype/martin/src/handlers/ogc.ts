import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ collection_id: type('string') }))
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
  .input(type({ collection_id: type('string') }))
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
  .input(type({ collection_id: type('string'), tile_matrix_set_id: type('string') }))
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
  .input(type({ tile_matrix_set_id: type('string') }))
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
  .input(type({ style_id: type('string') }))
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
  .input(type({ style_id: type('string') }))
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
  .input(type({ style_id: type('string'), tile_matrix_set_id: type('string') }))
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
  .input(type({ tile_matrix_set_id: type('string') }))
  .output(TileMatrixSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

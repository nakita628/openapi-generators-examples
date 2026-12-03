import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const ogcRouter = t.router({
  getOgc: t.procedure.output(LandingPageSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOgcApi: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOgcCollections: t.procedure.output(CollectionsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOgcCollectionsCollectionId: t.procedure
    .input(v.object({ collection_id: v.string() }))
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcCollectionsCollectionIdMap: t.procedure
    .input(
      v.object({
        collection_id: v.string(),
        width: v.optional(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
          ),
        ),
        height: v.optional(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
          ),
        ),
        bbox: v.optional(v.nullable(v.string())),
        'bbox-crs': v.optional(v.nullable(v.string())),
        center: v.optional(v.nullable(v.string())),
        'center-crs': v.optional(v.nullable(v.string())),
        'scale-denominator': v.optional(v.nullable(v.number())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcCollectionsCollectionIdTiles: t.procedure
    .input(v.object({ collection_id: v.string() }))
    .output(TileSetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcCollectionsCollectionIdTilesTileMatrixSetId: t.procedure
    .input(v.object({ collection_id: v.string(), tile_matrix_set_id: v.string() }))
    .output(TileSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileCol: t.procedure
    .input(
      v.object({
        collection_id: v.string(),
        tile_matrix_set_id: v.string(),
        tile_matrix: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        tile_row: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        tile_col: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcConformance: t.procedure.output(ConformanceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOgcMap: t.procedure
    .input(
      v.partial(
        v.object({
          width: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
          ),
          height: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
          ),
          bbox: v.nullable(v.string()),
          'bbox-crs': v.nullable(v.string()),
          center: v.nullable(v.string()),
          'center-crs': v.nullable(v.string()),
          'scale-denominator': v.nullable(v.number()),
          collections: v.nullable(v.string()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcMapTiles: t.procedure.output(TileSetsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOgcMapTilesTileMatrixSetId: t.procedure
    .input(v.object({ tile_matrix_set_id: v.string() }))
    .output(TileSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileCol: t.procedure
    .input(
      v.object({
        tile_matrix_set_id: v.string(),
        tile_matrix: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        tile_row: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        tile_col: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcStyles: t.procedure.output(StylesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOgcStylesStyleId: t.procedure.input(v.object({ style_id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOgcStylesStyleIdMap: t.procedure
    .input(
      v.object({
        style_id: v.string(),
        width: v.optional(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
          ),
        ),
        height: v.optional(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
          ),
        ),
        bbox: v.optional(v.nullable(v.string())),
        'bbox-crs': v.optional(v.nullable(v.string())),
        center: v.optional(v.nullable(v.string())),
        'center-crs': v.optional(v.nullable(v.string())),
        'scale-denominator': v.optional(v.nullable(v.number())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcStylesStyleIdMapTiles: t.procedure
    .input(v.object({ style_id: v.string() }))
    .output(TileSetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcStylesStyleIdMapTilesTileMatrixSetId: t.procedure
    .input(v.object({ style_id: v.string(), tile_matrix_set_id: v.string() }))
    .output(TileSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileCol: t.procedure
    .input(
      v.object({
        style_id: v.string(),
        tile_matrix_set_id: v.string(),
        tile_matrix: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        tile_row: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        tile_col: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcTileMatrixSets: t.procedure.output(TileMatrixSetsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOgcTileMatrixSetsTileMatrixSetId: t.procedure
    .input(v.object({ tile_matrix_set_id: v.string() }))
    .output(TileMatrixSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

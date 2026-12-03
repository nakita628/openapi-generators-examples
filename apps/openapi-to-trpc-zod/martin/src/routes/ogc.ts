import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ collection_id: z.string() }))
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcCollectionsCollectionIdMap: t.procedure
    .input(
      z.object({
        collection_id: z.string(),
        width: z.int32().min(0).nullable().exactOptional(),
        height: z.int32().min(0).nullable().exactOptional(),
        bbox: z.string().nullable().exactOptional(),
        'bbox-crs': z.string().nullable().exactOptional(),
        center: z.string().nullable().exactOptional(),
        'center-crs': z.string().nullable().exactOptional(),
        'scale-denominator': z.number().nullable().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcCollectionsCollectionIdTiles: t.procedure
    .input(z.object({ collection_id: z.string() }))
    .output(TileSetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcCollectionsCollectionIdTilesTileMatrixSetId: t.procedure
    .input(z.object({ collection_id: z.string(), tile_matrix_set_id: z.string() }))
    .output(TileSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileCol: t.procedure
    .input(
      z.object({
        collection_id: z.string(),
        tile_matrix_set_id: z.string(),
        tile_matrix: z.int32().min(0),
        tile_row: z.int32().min(0),
        tile_col: z.int32().min(0),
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
      z.object({
        width: z.int32().min(0).nullable().exactOptional(),
        height: z.int32().min(0).nullable().exactOptional(),
        bbox: z.string().nullable().exactOptional(),
        'bbox-crs': z.string().nullable().exactOptional(),
        center: z.string().nullable().exactOptional(),
        'center-crs': z.string().nullable().exactOptional(),
        'scale-denominator': z.number().nullable().exactOptional(),
        collections: z.string().nullable().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcMapTiles: t.procedure.output(TileSetsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOgcMapTilesTileMatrixSetId: t.procedure
    .input(z.object({ tile_matrix_set_id: z.string() }))
    .output(TileSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileCol: t.procedure
    .input(
      z.object({
        tile_matrix_set_id: z.string(),
        tile_matrix: z.int32().min(0),
        tile_row: z.int32().min(0),
        tile_col: z.int32().min(0),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcStyles: t.procedure.output(StylesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOgcStylesStyleId: t.procedure.input(z.object({ style_id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOgcStylesStyleIdMap: t.procedure
    .input(
      z.object({
        style_id: z.string(),
        width: z.int32().min(0).nullable().exactOptional(),
        height: z.int32().min(0).nullable().exactOptional(),
        bbox: z.string().nullable().exactOptional(),
        'bbox-crs': z.string().nullable().exactOptional(),
        center: z.string().nullable().exactOptional(),
        'center-crs': z.string().nullable().exactOptional(),
        'scale-denominator': z.number().nullable().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcStylesStyleIdMapTiles: t.procedure
    .input(z.object({ style_id: z.string() }))
    .output(TileSetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcStylesStyleIdMapTilesTileMatrixSetId: t.procedure
    .input(z.object({ style_id: z.string(), tile_matrix_set_id: z.string() }))
    .output(TileSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileCol: t.procedure
    .input(
      z.object({
        style_id: z.string(),
        tile_matrix_set_id: z.string(),
        tile_matrix: z.int32().min(0),
        tile_row: z.int32().min(0),
        tile_col: z.int32().min(0),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcTileMatrixSets: t.procedure.output(TileMatrixSetsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOgcTileMatrixSetsTileMatrixSetId: t.procedure
    .input(z.object({ tile_matrix_set_id: z.string() }))
    .output(TileMatrixSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

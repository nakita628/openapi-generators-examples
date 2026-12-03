import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
  getOgc: t.procedure.output(Schema.toStandardSchemaV1(LandingPageSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOgcApi: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOgcCollections: t.procedure.output(Schema.toStandardSchemaV1(CollectionsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOgcCollectionsCollectionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcCollectionsCollectionIdMap: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_id: Schema.String,
          width: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))),
          ),
          height: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))),
          ),
          bbox: Schema.optionalKey(Schema.NullOr(Schema.String)),
          'bbox-crs': Schema.optionalKey(Schema.NullOr(Schema.String)),
          center: Schema.optionalKey(Schema.NullOr(Schema.String)),
          'center-crs': Schema.optionalKey(Schema.NullOr(Schema.String)),
          'scale-denominator': Schema.optionalKey(Schema.NullOr(Schema.Number)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcCollectionsCollectionIdTiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TileSetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcCollectionsCollectionIdTilesTileMatrixSetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ collection_id: Schema.String, tile_matrix_set_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TileSetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileCol: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_id: Schema.String,
          tile_matrix_set_id: Schema.String,
          tile_matrix: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          tile_row: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          tile_col: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcConformance: t.procedure.output(Schema.toStandardSchemaV1(ConformanceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOgcMap: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          width: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))),
          ),
          height: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))),
          ),
          bbox: Schema.optionalKey(Schema.NullOr(Schema.String)),
          'bbox-crs': Schema.optionalKey(Schema.NullOr(Schema.String)),
          center: Schema.optionalKey(Schema.NullOr(Schema.String)),
          'center-crs': Schema.optionalKey(Schema.NullOr(Schema.String)),
          'scale-denominator': Schema.optionalKey(Schema.NullOr(Schema.Number)),
          collections: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcMapTiles: t.procedure.output(Schema.toStandardSchemaV1(TileSetsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOgcMapTilesTileMatrixSetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tile_matrix_set_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TileSetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileCol: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tile_matrix_set_id: Schema.String,
          tile_matrix: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          tile_row: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          tile_col: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcStyles: t.procedure.output(Schema.toStandardSchemaV1(StylesSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOgcStylesStyleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcStylesStyleIdMap: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          style_id: Schema.String,
          width: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))),
          ),
          height: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))),
          ),
          bbox: Schema.optionalKey(Schema.NullOr(Schema.String)),
          'bbox-crs': Schema.optionalKey(Schema.NullOr(Schema.String)),
          center: Schema.optionalKey(Schema.NullOr(Schema.String)),
          'center-crs': Schema.optionalKey(Schema.NullOr(Schema.String)),
          'scale-denominator': Schema.optionalKey(Schema.NullOr(Schema.Number)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcStylesStyleIdMapTiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TileSetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcStylesStyleIdMapTilesTileMatrixSetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ style_id: Schema.String, tile_matrix_set_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TileSetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileCol: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          style_id: Schema.String,
          tile_matrix_set_id: Schema.String,
          tile_matrix: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          tile_row: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          tile_col: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcTileMatrixSets: t.procedure
    .output(Schema.toStandardSchemaV1(TileMatrixSetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcTileMatrixSetsTileMatrixSetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tile_matrix_set_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TileMatrixSetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

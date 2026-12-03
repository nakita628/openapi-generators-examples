import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  BaseItemDtoQueryResultSchema,
  BaseItemDtoSchema,
  BaseItemKindSchema,
  ImageFormatSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
  ItemSortBySchema,
  MediaTypeSchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const ArtistsRouter = t.router({
  getArtists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          minCommunityRating: Schema.optionalKey(Schema.Number),
          startIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          searchTerm: Schema.optionalKey(Schema.String),
          parentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          fields: Schema.optionalKey(Schema.Array(ItemFieldsSchema)),
          excludeItemTypes: Schema.optionalKey(Schema.Array(BaseItemKindSchema)),
          includeItemTypes: Schema.optionalKey(Schema.Array(BaseItemKindSchema)),
          filters: Schema.optionalKey(Schema.Array(ItemFilterSchema)),
          isFavorite: Schema.optionalKey(Schema.Boolean),
          mediaTypes: Schema.optionalKey(Schema.Array(MediaTypeSchema)),
          genres: Schema.optionalKey(Schema.Array(Schema.String)),
          genreIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          officialRatings: Schema.optionalKey(Schema.Array(Schema.String)),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
          years: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          enableUserData: Schema.optionalKey(Schema.Boolean),
          imageTypeLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          enableImageTypes: Schema.optionalKey(Schema.Array(ImageTypeSchema)),
          person: Schema.optionalKey(Schema.String),
          personIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          personTypes: Schema.optionalKey(Schema.Array(Schema.String)),
          studios: Schema.optionalKey(Schema.Array(Schema.String)),
          studioIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          nameStartsWithOrGreater: Schema.optionalKey(Schema.String),
          nameStartsWith: Schema.optionalKey(Schema.String),
          nameLessThan: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(Schema.Array(ItemSortBySchema)),
          sortOrder: Schema.optionalKey(Schema.Array(SortOrderSchema)),
          enableImages: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          enableTotalRecordCount: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArtistsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArtistsAlbumArtists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          minCommunityRating: Schema.optionalKey(Schema.Number),
          startIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          searchTerm: Schema.optionalKey(Schema.String),
          parentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          fields: Schema.optionalKey(Schema.Array(ItemFieldsSchema)),
          excludeItemTypes: Schema.optionalKey(Schema.Array(BaseItemKindSchema)),
          includeItemTypes: Schema.optionalKey(Schema.Array(BaseItemKindSchema)),
          filters: Schema.optionalKey(Schema.Array(ItemFilterSchema)),
          isFavorite: Schema.optionalKey(Schema.Boolean),
          mediaTypes: Schema.optionalKey(Schema.Array(MediaTypeSchema)),
          genres: Schema.optionalKey(Schema.Array(Schema.String)),
          genreIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          officialRatings: Schema.optionalKey(Schema.Array(Schema.String)),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
          years: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          enableUserData: Schema.optionalKey(Schema.Boolean),
          imageTypeLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          enableImageTypes: Schema.optionalKey(Schema.Array(ImageTypeSchema)),
          person: Schema.optionalKey(Schema.String),
          personIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          personTypes: Schema.optionalKey(Schema.Array(Schema.String)),
          studios: Schema.optionalKey(Schema.Array(Schema.String)),
          studioIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          nameStartsWithOrGreater: Schema.optionalKey(Schema.String),
          nameStartsWith: Schema.optionalKey(Schema.String),
          nameLessThan: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(Schema.Array(ItemSortBySchema)),
          sortOrder: Schema.optionalKey(Schema.Array(SortOrderSchema)),
          enableImages: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          enableTotalRecordCount: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArtistsNameImagesImageTypeImageIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          imageType: ImageTypeSchema.annotate({ description: 'Enum ImageType.' }),
          tag: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(ImageFormatSchema),
          maxWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          percentPlayed: Schema.optionalKey(Schema.Number),
          unplayedCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          quality: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fillWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fillHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          blur: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          backgroundColor: Schema.optionalKey(Schema.String),
          foregroundLayer: Schema.optionalKey(Schema.String),
          imageIndex: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headArtistsNameImagesImageTypeImageIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          imageType: ImageTypeSchema.annotate({ description: 'Enum ImageType.' }),
          tag: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(ImageFormatSchema),
          maxWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          percentPlayed: Schema.optionalKey(Schema.Number),
          unplayedCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          quality: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fillWidth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fillHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          blur: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          backgroundColor: Schema.optionalKey(Schema.String),
          foregroundLayer: Schema.optionalKey(Schema.String),
          imageIndex: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArtistsItemIdInstantMix: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fields: Schema.optionalKey(Schema.Array(ItemFieldsSchema)),
          enableImages: Schema.optionalKey(Schema.Boolean),
          enableUserData: Schema.optionalKey(Schema.Boolean),
          imageTypeLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          enableImageTypes: Schema.optionalKey(Schema.Array(ImageTypeSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArtistsItemIdSimilar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          excludeArtistIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          fields: Schema.optionalKey(Schema.Array(ItemFieldsSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

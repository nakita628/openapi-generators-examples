import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  BaseItemDtoQueryResultSchema,
  BaseItemDtoSchema,
  ImageFormatSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
} from '../components'

const t = initTRPC.create()

export const ArtistsRouter = t.router({
  getArtists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          minCommunityRating: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Optional filter by minimum community rating.',
            }),
          ),
          startIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of records to return.',
            }),
          ),
          searchTerm: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Optional. Search term.' }),
          ),
          parentId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Specify this to localize the search to a specific item or folder. Omit to use the root.',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ItemFieldsSchema)).annotate({
              description:
                'Optional. Specify additional fields of information to return in the output.',
            }),
          ),
          excludeItemTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered out based on item type. This allows multiple, comma delimited.',
            }),
          ),
          includeItemTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
            }),
          ),
          filters: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ItemFilterSchema)).annotate({
              description: 'Optional. Specify additional filters to apply.',
            }),
          ),
          isFavorite: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that are marked as favorite, or not.',
            }),
          ),
          mediaTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Optional filter by MediaType. Allows multiple, comma delimited.',
            }),
          ),
          genres: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
            }),
          ),
          genreIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description:
                'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimited.',
            }),
          ),
          officialRatings: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimited.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimited.',
            }),
          ),
          years: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
              description:
                'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimited.',
            }),
          ),
          enableUserData: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional, include user data.' }),
          ),
          imageTypeLimit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional, the max number of images to return, per image type.',
            }),
          ),
          enableImageTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ImageTypeSchema)).annotate({
              description: 'Optional. The image types to include in the output.',
            }),
          ),
          person: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. If specified, results will be filtered to include only those containing the specified person.',
            }),
          ),
          personIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description:
                'Optional. If specified, results will be filtered to include only those containing the specified person ids.',
            }),
          ),
          personTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
            }),
          ),
          studios: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimited.',
            }),
          ),
          studioIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description:
                'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
            }),
          ),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'User id.',
            }),
          ),
          nameStartsWithOrGreater: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional filter by items whose name is sorted equally or greater than a given input string.',
            }),
          ),
          nameStartsWith: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional filter by items whose name is sorted equally than a given input string.',
            }),
          ),
          nameLessThan: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional filter by items whose name is equally or lesser than a given input string.',
            }),
          ),
          enableImages: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
            .annotate({ description: 'Optional, include image information in output.' }),
          enableTotalRecordCount: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Total record count.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArtistsAlbumArtists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          minCommunityRating: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Optional filter by minimum community rating.',
            }),
          ),
          startIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of records to return.',
            }),
          ),
          searchTerm: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Optional. Search term.' }),
          ),
          parentId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Specify this to localize the search to a specific item or folder. Omit to use the root.',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ItemFieldsSchema)).annotate({
              description:
                'Optional. Specify additional fields of information to return in the output.',
            }),
          ),
          excludeItemTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered out based on item type. This allows multiple, comma delimited.',
            }),
          ),
          includeItemTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
            }),
          ),
          filters: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ItemFilterSchema)).annotate({
              description: 'Optional. Specify additional filters to apply.',
            }),
          ),
          isFavorite: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that are marked as favorite, or not.',
            }),
          ),
          mediaTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Optional filter by MediaType. Allows multiple, comma delimited.',
            }),
          ),
          genres: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
            }),
          ),
          genreIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description:
                'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimited.',
            }),
          ),
          officialRatings: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimited.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimited.',
            }),
          ),
          years: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
              description:
                'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimited.',
            }),
          ),
          enableUserData: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional, include user data.' }),
          ),
          imageTypeLimit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional, the max number of images to return, per image type.',
            }),
          ),
          enableImageTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ImageTypeSchema)).annotate({
              description: 'Optional. The image types to include in the output.',
            }),
          ),
          person: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. If specified, results will be filtered to include only those containing the specified person.',
            }),
          ),
          personIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description:
                'Optional. If specified, results will be filtered to include only those containing the specified person ids.',
            }),
          ),
          personTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
            }),
          ),
          studios: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimited.',
            }),
          ),
          studioIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description:
                'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
            }),
          ),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'User id.',
            }),
          ),
          nameStartsWithOrGreater: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional filter by items whose name is sorted equally or greater than a given input string.',
            }),
          ),
          nameStartsWith: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional filter by items whose name is sorted equally than a given input string.',
            }),
          ),
          nameLessThan: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional filter by items whose name is equally or lesser than a given input string.',
            }),
          ),
          enableImages: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
            .annotate({ description: 'Optional, include image information in output.' }),
          enableTotalRecordCount: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Total record count.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArtistsIdInstantMix: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. Filter by user id, and attach user data.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of records to return.',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ItemFieldsSchema)).annotate({
              description:
                'Optional. Specify additional fields of information to return in the output.',
            }),
          ),
          enableImages: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Include image information in output.',
            }),
          ),
          enableUserData: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. Include user data.' }),
          ),
          imageTypeLimit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The max number of images to return, per image type.',
            }),
          ),
          enableImageTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ImageTypeSchema)).annotate({
              description: 'Optional. The image types to include in the output.',
            }),
          ),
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
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The item id.' }),
          excludeArtistIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description: 'Exclude artist ids.',
            }),
          ),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. Filter by user id, and attach user data.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of records to return.',
            }),
          ),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ItemFieldsSchema)).annotate({
              description:
                'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
            }),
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
          name: Schema.String.annotate({ description: 'Studio name.' }),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. Filter by user id, and attach user data.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArtistsNameImagesImageTypeImageIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Artist name.' }),
          imageType: ImageTypeSchema,
          tag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Supply the cache tag from the item object to receive strong caching headers.',
            }),
          ),
          format: Schema.optionalKey(ImageFormatSchema),
          maxWidth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The maximum image width to return.',
            }),
          ),
          maxHeight: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The maximum image height to return.',
            }),
          ),
          percentPlayed: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Optional. Percent to render for the percent played overlay.',
            }),
          ),
          unplayedCount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Unplayed count overlay to render.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The fixed image width to return.',
            }),
          ),
          height: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The fixed image height to return.',
            }),
          ),
          quality: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            }),
          ),
          cropWhitespace: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            }),
          ),
          addPlayedIndicator: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Add a played indicator.',
            }),
          ),
          blur: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Blur image.',
            }),
          ),
          backgroundColor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Apply a background color for transparent images.',
            }),
          ),
          foregroundLayer: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Apply a foreground layer on top of the image.',
            }),
          ),
          imageIndex: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Image index.',
          }),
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
          name: Schema.String.annotate({ description: 'Artist name.' }),
          imageType: ImageTypeSchema,
          tag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Supply the cache tag from the item object to receive strong caching headers.',
            }),
          ),
          format: Schema.optionalKey(ImageFormatSchema),
          maxWidth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The maximum image width to return.',
            }),
          ),
          maxHeight: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The maximum image height to return.',
            }),
          ),
          percentPlayed: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Optional. Percent to render for the percent played overlay.',
            }),
          ),
          unplayedCount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Unplayed count overlay to render.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The fixed image width to return.',
            }),
          ),
          height: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The fixed image height to return.',
            }),
          ),
          quality: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            }),
          ),
          cropWhitespace: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            }),
          ),
          addPlayedIndicator: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Add a played indicator.',
            }),
          ),
          blur: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Blur image.',
            }),
          ),
          backgroundColor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Apply a background color for transparent images.',
            }),
          ),
          foregroundLayer: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Apply a foreground layer on top of the image.',
            }),
          ),
          imageIndex: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Image index.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

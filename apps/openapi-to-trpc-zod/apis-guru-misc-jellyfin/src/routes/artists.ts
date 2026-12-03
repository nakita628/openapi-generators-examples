import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        minCommunityRating: z
          .number()
          .nullable()
          .meta({ description: 'Optional filter by minimum community rating.' })
          .exactOptional(),
        startIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          })
          .exactOptional(),
        limit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' })
          .exactOptional(),
        searchTerm: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Search term.' })
          .exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Specify this to localize the search to a specific item or folder. Omit to use the root.',
          })
          .exactOptional(),
        fields: z
          .array(ItemFieldsSchema)
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          })
          .exactOptional(),
        excludeItemTypes: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered out based on item type. This allows multiple, comma delimited.',
          })
          .exactOptional(),
        includeItemTypes: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
          })
          .exactOptional(),
        filters: z
          .array(ItemFilterSchema)
          .nullable()
          .meta({ description: 'Optional. Specify additional filters to apply.' })
          .exactOptional(),
        isFavorite: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional filter by items that are marked as favorite, or not.' })
          .exactOptional(),
        mediaTypes: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Optional filter by MediaType. Allows multiple, comma delimited.' })
          .exactOptional(),
        genres: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
          })
          .exactOptional(),
        genreIds: z
          .array(z.uuid())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimited.',
          })
          .exactOptional(),
        officialRatings: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimited.',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimited.',
          })
          .exactOptional(),
        years: z
          .array(z.int32())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimited.',
          })
          .exactOptional(),
        enableUserData: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional, include user data.' })
          .exactOptional(),
        imageTypeLimit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional, the max number of images to return, per image type.' })
          .exactOptional(),
        enableImageTypes: z
          .array(ImageTypeSchema)
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' })
          .exactOptional(),
        person: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified person.',
          })
          .exactOptional(),
        personIds: z
          .array(z.uuid())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified person ids.',
          })
          .exactOptional(),
        personTypes: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
          })
          .exactOptional(),
        studios: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimited.',
          })
          .exactOptional(),
        studioIds: z
          .array(z.uuid())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
          })
          .exactOptional(),
        userId: z.uuid().nullable().meta({ description: 'User id.' }).exactOptional(),
        nameStartsWithOrGreater: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is sorted equally or greater than a given input string.',
          })
          .exactOptional(),
        nameStartsWith: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is sorted equally than a given input string.',
          })
          .exactOptional(),
        nameLessThan: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is equally or lesser than a given input string.',
          })
          .exactOptional(),
        enableImages: z
          .boolean()
          .nullable()
          .default(true)
          .meta({ description: 'Optional, include image information in output.' })
          .exactOptional(),
        enableTotalRecordCount: z
          .boolean()
          .default(true)
          .meta({ description: 'Total record count.' })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArtistsAlbumArtists: t.procedure
    .input(
      z.object({
        minCommunityRating: z
          .number()
          .nullable()
          .meta({ description: 'Optional filter by minimum community rating.' })
          .exactOptional(),
        startIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          })
          .exactOptional(),
        limit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' })
          .exactOptional(),
        searchTerm: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Search term.' })
          .exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Specify this to localize the search to a specific item or folder. Omit to use the root.',
          })
          .exactOptional(),
        fields: z
          .array(ItemFieldsSchema)
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          })
          .exactOptional(),
        excludeItemTypes: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered out based on item type. This allows multiple, comma delimited.',
          })
          .exactOptional(),
        includeItemTypes: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
          })
          .exactOptional(),
        filters: z
          .array(ItemFilterSchema)
          .nullable()
          .meta({ description: 'Optional. Specify additional filters to apply.' })
          .exactOptional(),
        isFavorite: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional filter by items that are marked as favorite, or not.' })
          .exactOptional(),
        mediaTypes: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Optional filter by MediaType. Allows multiple, comma delimited.' })
          .exactOptional(),
        genres: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
          })
          .exactOptional(),
        genreIds: z
          .array(z.uuid())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimited.',
          })
          .exactOptional(),
        officialRatings: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimited.',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimited.',
          })
          .exactOptional(),
        years: z
          .array(z.int32())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimited.',
          })
          .exactOptional(),
        enableUserData: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional, include user data.' })
          .exactOptional(),
        imageTypeLimit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional, the max number of images to return, per image type.' })
          .exactOptional(),
        enableImageTypes: z
          .array(ImageTypeSchema)
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' })
          .exactOptional(),
        person: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified person.',
          })
          .exactOptional(),
        personIds: z
          .array(z.uuid())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified person ids.',
          })
          .exactOptional(),
        personTypes: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
          })
          .exactOptional(),
        studios: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimited.',
          })
          .exactOptional(),
        studioIds: z
          .array(z.uuid())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
          })
          .exactOptional(),
        userId: z.uuid().nullable().meta({ description: 'User id.' }).exactOptional(),
        nameStartsWithOrGreater: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is sorted equally or greater than a given input string.',
          })
          .exactOptional(),
        nameStartsWith: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is sorted equally than a given input string.',
          })
          .exactOptional(),
        nameLessThan: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional filter by items whose name is equally or lesser than a given input string.',
          })
          .exactOptional(),
        enableImages: z
          .boolean()
          .nullable()
          .default(true)
          .meta({ description: 'Optional, include image information in output.' })
          .exactOptional(),
        enableTotalRecordCount: z
          .boolean()
          .default(true)
          .meta({ description: 'Total record count.' })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArtistsIdInstantMix: t.procedure
    .input(
      z.object({
        id: z.uuid().meta({ description: 'The item id.' }),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
        limit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' })
          .exactOptional(),
        fields: z
          .array(ItemFieldsSchema)
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          })
          .exactOptional(),
        enableImages: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Include image information in output.' })
          .exactOptional(),
        enableUserData: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Include user data.' })
          .exactOptional(),
        imageTypeLimit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The max number of images to return, per image type.' })
          .exactOptional(),
        enableImageTypes: z
          .array(ImageTypeSchema)
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArtistsItemIdSimilar: t.procedure
    .input(
      z.object({
        itemId: z.uuid().meta({ description: 'The item id.' }),
        excludeArtistIds: z
          .array(z.uuid())
          .nullable()
          .meta({ description: 'Exclude artist ids.' })
          .exactOptional(),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
        limit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' })
          .exactOptional(),
        fields: z
          .array(ItemFieldsSchema)
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
          })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArtistsName: t.procedure
    .input(
      z.object({
        name: z.string().meta({ description: 'Studio name.' }),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArtistsNameImagesImageTypeImageIndex: t.procedure
    .input(
      z.object({
        name: z.string().meta({ description: 'Artist name.' }),
        imageType: ImageTypeSchema,
        tag: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          })
          .exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .int32()
          .nullable()
          .meta({ description: 'The maximum image width to return.' })
          .exactOptional(),
        maxHeight: z
          .int32()
          .nullable()
          .meta({ description: 'The maximum image height to return.' })
          .exactOptional(),
        percentPlayed: z
          .number()
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' })
          .exactOptional(),
        unplayedCount: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' })
          .exactOptional(),
        width: z
          .int32()
          .nullable()
          .meta({ description: 'The fixed image width to return.' })
          .exactOptional(),
        height: z
          .int32()
          .nullable()
          .meta({ description: 'The fixed image height to return.' })
          .exactOptional(),
        quality: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          })
          .exactOptional(),
        cropWhitespace: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          })
          .exactOptional(),
        addPlayedIndicator: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Add a played indicator.' })
          .exactOptional(),
        blur: z.int32().nullable().meta({ description: 'Optional. Blur image.' }).exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
        imageIndex: z.int32().meta({ description: 'Image index.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headArtistsNameImagesImageTypeImageIndex: t.procedure
    .input(
      z.object({
        name: z.string().meta({ description: 'Artist name.' }),
        imageType: ImageTypeSchema,
        tag: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          })
          .exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .int32()
          .nullable()
          .meta({ description: 'The maximum image width to return.' })
          .exactOptional(),
        maxHeight: z
          .int32()
          .nullable()
          .meta({ description: 'The maximum image height to return.' })
          .exactOptional(),
        percentPlayed: z
          .number()
          .nullable()
          .meta({ description: 'Optional. Percent to render for the percent played overlay.' })
          .exactOptional(),
        unplayedCount: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. Unplayed count overlay to render.' })
          .exactOptional(),
        width: z
          .int32()
          .nullable()
          .meta({ description: 'The fixed image width to return.' })
          .exactOptional(),
        height: z
          .int32()
          .nullable()
          .meta({ description: 'The fixed image height to return.' })
          .exactOptional(),
        quality: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          })
          .exactOptional(),
        cropWhitespace: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          })
          .exactOptional(),
        addPlayedIndicator: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Add a played indicator.' })
          .exactOptional(),
        blur: z.int32().nullable().meta({ description: 'Optional. Blur image.' }).exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
        imageIndex: z.int32().meta({ description: 'Image index.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

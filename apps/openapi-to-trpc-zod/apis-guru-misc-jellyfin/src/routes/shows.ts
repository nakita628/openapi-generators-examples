import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BaseItemDtoQueryResultSchema, ImageTypeSchema, ItemFieldsSchema } from '../components'

const t = initTRPC.create()

export const ShowsRouter = t.router({
  getShowsNextUp: t.procedure
    .input(
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'The user id of the user to get the next up episodes for.' })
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
        fields: z
          .array(ItemFieldsSchema)
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          })
          .exactOptional(),
        seriesId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by series id.' })
          .exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Optional. Specify this to localize the search to a specific item or folder. Omit to use the root.',
          })
          .exactOptional(),
        enableImges: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Include image information in output.' })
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
        enableUserData: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Include user data.' })
          .exactOptional(),
        enableTotalRecordCount: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to enable the total records count. Defaults to true.' })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsUpcoming: t.procedure
    .input(
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'The user id of the user to get the upcoming episodes for.' })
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
        fields: z
          .array(ItemFieldsSchema)
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          })
          .exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Optional. Specify this to localize the search to a specific item or folder. Omit to use the root.',
          })
          .exactOptional(),
        enableImges: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Include image information in output.' })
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
        enableUserData: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Include user data.' })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsItemIdSimilar: t.procedure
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
  getShowsSeriesIdEpisodes: t.procedure
    .input(
      z.object({
        seriesId: z.uuid().meta({ description: 'The series id.' }),
        userId: z.uuid().nullable().meta({ description: 'The user id.' }).exactOptional(),
        fields: z
          .array(ItemFieldsSchema)
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
          })
          .exactOptional(),
        season: z
          .int32()
          .nullable()
          .meta({ description: 'Optional filter by season number.' })
          .exactOptional(),
        seasonId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by season id.' })
          .exactOptional(),
        isMissing: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter by items that are missing episodes or not.' })
          .exactOptional(),
        adjacentTo: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Return items that are siblings of a supplied item.' })
          .exactOptional(),
        startItemId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Skip through the list until a given item is found.' })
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
        enableImages: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional, include image information in output.' })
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
        enableUserData: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Include user data.' })
          .exactOptional(),
        sortBy: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
          })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsSeriesIdSeasons: t.procedure
    .input(
      z.object({
        seriesId: z.uuid().meta({ description: 'The series id.' }),
        userId: z.uuid().nullable().meta({ description: 'The user id.' }).exactOptional(),
        fields: z
          .array(ItemFieldsSchema)
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
          })
          .exactOptional(),
        isSpecialSeason: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter by special season.' })
          .exactOptional(),
        isMissing: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Filter by items that are missing episodes or not.' })
          .exactOptional(),
        adjacentTo: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Return items that are siblings of a supplied item.' })
          .exactOptional(),
        enableImages: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Include image information in output.' })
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
        enableUserData: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Include user data.' })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

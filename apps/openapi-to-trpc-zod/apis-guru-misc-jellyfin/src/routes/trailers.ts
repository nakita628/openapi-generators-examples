import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
  LocationTypeSchema,
  SeriesStatusSchema,
  VideoTypeSchema,
} from '../components'

const t = initTRPC.create()

export const TrailersRouter = t.router({
  getTrailers: t.procedure
    .input(
      z.object({
        userId: z.uuid().nullable().meta({ description: 'The user id.' }).exactOptional(),
        maxOfficialRating: z
          .string()
          .nullable()
          .meta({
            description: 'Optional filter by maximum official rating (PG, PG-13, TV-MA, etc).',
          })
          .exactOptional(),
        hasThemeSong: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional filter by items with theme songs.' })
          .exactOptional(),
        hasThemeVideo: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional filter by items with theme videos.' })
          .exactOptional(),
        hasSubtitles: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional filter by items with subtitles.' })
          .exactOptional(),
        hasSpecialFeature: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional filter by items with special features.' })
          .exactOptional(),
        hasTrailer: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional filter by items with trailers.' })
          .exactOptional(),
        adjacentTo: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Return items that are siblings of a supplied item.' })
          .exactOptional(),
        parentIndexNumber: z
          .int32()
          .nullable()
          .meta({ description: 'Optional filter by parent index number.' })
          .exactOptional(),
        hasParentalRating: z
          .boolean()
          .nullable()
          .meta({
            description: 'Optional filter by items that have or do not have a parental rating.',
          })
          .exactOptional(),
        isHd: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional filter by items that are HD or not.' })
          .exactOptional(),
        is4K: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional filter by items that are 4K or not.' })
          .exactOptional(),
        locationTypes: z
          .array(LocationTypeSchema)
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on LocationType. This allows multiple, comma delimited.',
          })
          .exactOptional(),
        excludeLocationTypes: z
          .array(LocationTypeSchema)
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on the LocationType. This allows multiple, comma delimited.',
          })
          .exactOptional(),
        isMissing: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional filter by items that are missing episodes or not.' })
          .exactOptional(),
        isUnaired: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional filter by items that are unaired episodes or not.' })
          .exactOptional(),
        minCommunityRating: z
          .number()
          .nullable()
          .meta({ description: 'Optional filter by minimum community rating.' })
          .exactOptional(),
        minCriticRating: z
          .number()
          .nullable()
          .meta({ description: 'Optional filter by minimum critic rating.' })
          .exactOptional(),
        minPremiereDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The minimum premiere date. Format = ISO.' })
          .exactOptional(),
        minDateLastSaved: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The minimum last saved date. Format = ISO.' })
          .exactOptional(),
        minDateLastSavedForUser: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Optional. The minimum last saved date for the current user. Format = ISO.',
          })
          .exactOptional(),
        maxPremiereDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The maximum premiere date. Format = ISO.' })
          .exactOptional(),
        hasOverview: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional filter by items that have an overview or not.' })
          .exactOptional(),
        hasImdbId: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional filter by items that have an imdb id or not.' })
          .exactOptional(),
        hasTmdbId: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional filter by items that have a tmdb id or not.' })
          .exactOptional(),
        hasTvdbId: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional filter by items that have a tvdb id or not.' })
          .exactOptional(),
        excludeItemIds: z
          .array(z.uuid())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered by excluding item ids. This allows multiple, comma delimited.',
          })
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
        recursive: z
          .boolean()
          .nullable()
          .meta({
            description:
              'When searching within folders, this determines whether or not the search will be recursive. true/false.',
          })
          .exactOptional(),
        searchTerm: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter based on a search term.' })
          .exactOptional(),
        sortOrder: z
          .string()
          .nullable()
          .meta({ description: 'Sort Order - Ascending,Descending.' })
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
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
          })
          .exactOptional(),
        excludeItemTypes: z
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
          .meta({
            description:
              'Optional. Specify additional filters to apply. This allows multiple, comma delimited. Options: IsFolder, IsNotFolder, IsUnplayed, IsPlayed, IsFavorite, IsResumable, Likes, Dislikes.',
          })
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
        imageTypes: z
          .array(ImageTypeSchema)
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on those containing image types. This allows multiple, comma delimited.',
          })
          .exactOptional(),
        sortBy: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
          })
          .exactOptional(),
        isPlayed: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional filter by items that are played, or not.' })
          .exactOptional(),
        genres: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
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
              'Optional. If specified, results will be filtered to include only those containing the specified person id.',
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
        artists: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on artists. This allows multiple, pipe delimited.',
          })
          .exactOptional(),
        excludeArtistIds: z
          .array(z.uuid())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on artist id. This allows multiple, pipe delimited.',
          })
          .exactOptional(),
        artistIds: z
          .array(z.uuid())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified artist id.',
          })
          .exactOptional(),
        albumArtistIds: z
          .array(z.uuid())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified album artist id.',
          })
          .exactOptional(),
        contributingArtistIds: z
          .array(z.uuid())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered to include only those containing the specified contributing artist id.',
          })
          .exactOptional(),
        albums: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on album. This allows multiple, pipe delimited.',
          })
          .exactOptional(),
        albumIds: z
          .array(z.uuid())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on album id. This allows multiple, pipe delimited.',
          })
          .exactOptional(),
        ids: z
          .array(z.uuid())
          .nullable()
          .meta({
            description:
              "Optional. If specific items are needed, specify a list of item id's to retrieve. This allows multiple, comma delimited.",
          })
          .exactOptional(),
        videoTypes: z
          .array(VideoTypeSchema)
          .nullable()
          .meta({
            description:
              'Optional filter by VideoType (videofile, dvd, bluray, iso). Allows multiple, comma delimited.',
          })
          .exactOptional(),
        minOfficialRating: z
          .string()
          .nullable()
          .meta({
            description: 'Optional filter by minimum official rating (PG, PG-13, TV-MA, etc).',
          })
          .exactOptional(),
        isLocked: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional filter by items that are locked.' })
          .exactOptional(),
        isPlaceHolder: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional filter by items that are placeholders.' })
          .exactOptional(),
        hasOfficialRating: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional filter by items that have official ratings.' })
          .exactOptional(),
        collapseBoxSetItems: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether or not to hide items behind their boxsets.' })
          .exactOptional(),
        minWidth: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. Filter by the minimum width of the item.' })
          .exactOptional(),
        minHeight: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. Filter by the minimum height of the item.' })
          .exactOptional(),
        maxWidth: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. Filter by the maximum width of the item.' })
          .exactOptional(),
        maxHeight: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. Filter by the maximum height of the item.' })
          .exactOptional(),
        is3D: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional filter by items that are 3D, or not.' })
          .exactOptional(),
        seriesStatus: z
          .array(SeriesStatusSchema)
          .nullable()
          .meta({
            description: 'Optional filter by Series Status. Allows multiple, comma delimited.',
          })
          .exactOptional(),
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
        studioIds: z
          .array(z.uuid())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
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
        enableTotalRecordCount: z
          .boolean()
          .default(true)
          .meta({ description: 'Optional. Enable the total record count.' })
          .exactOptional(),
        enableImages: z
          .boolean()
          .nullable()
          .default(true)
          .meta({ description: 'Optional, include image information in output.' })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrailersItemIdSimilar: t.procedure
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
})

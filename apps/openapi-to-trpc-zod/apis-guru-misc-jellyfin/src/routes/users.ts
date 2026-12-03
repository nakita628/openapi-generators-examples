import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccessScheduleSchema,
  AuthenticateUserByNameSchema,
  AuthenticationResultSchema,
  BaseItemDtoQueryResultSchema,
  BaseItemDtoSchema,
  CreateUserByNameSchema,
  ForgotPasswordDtoSchema,
  ForgotPasswordResultSchema,
  ImageFormatSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
  LocationTypeSchema,
  PinRedeemResultSchema,
  PlayMethodSchema,
  QuickConnectDtoSchema,
  RepeatModeSchema,
  SeriesStatusSchema,
  SpecialViewOptionDtoSchema,
  SubtitlePlaybackModeSchema,
  SyncPlayUserAccessTypeSchema,
  UnratedItemSchema,
  UserConfigurationSchema,
  UserDtoSchema,
  UserItemDataDtoSchema,
  UserPolicySchema,
  VideoTypeSchema,
} from '../components'

const t = initTRPC.create()

export const UsersRouter = t.router({
  getUsers: t.procedure
    .input(
      z.object({
        isHidden: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional filter by IsHidden=true or false.' })
          .exactOptional(),
        isDisabled: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional filter by IsDisabled=true or false.' })
          .exactOptional(),
      }),
    )
    .output(z.array(UserDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersAuthenticateByName: t.procedure
    .input(AuthenticateUserByNameSchema)
    .output(AuthenticationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersAuthenticateWithQuickConnect: t.procedure
    .input(QuickConnectDtoSchema)
    .output(AuthenticationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersForgotPassword: t.procedure
    .input(ForgotPasswordDtoSchema)
    .output(ForgotPasswordResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersForgotPasswordPin: t.procedure
    .input(z.string().nullable().meta({ description: 'The pin.' }))
    .output(PinRedeemResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMe: t.procedure.output(UserDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersNew: t.procedure
    .input(CreateUserByNameSchema)
    .output(UserDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersPublic: t.procedure.output(z.array(UserDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersUserId: t.procedure
    .input(z.object({ userId: z.uuid().meta({ description: 'The user id.' }) }))
    .output(UserDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserId: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'The user id.' }),
        Configuration: UserConfigurationSchema.exactOptional(),
        EnableAutoLogin: z
          .boolean()
          .nullable()
          .meta({ description: 'Gets or sets whether async login is enabled or not.' })
          .exactOptional(),
        HasConfiguredEasyPassword: z
          .boolean()
          .meta({
            description:
              'Gets or sets a value indicating whether this instance has configured easy password.',
          })
          .exactOptional(),
        HasConfiguredPassword: z
          .boolean()
          .meta({
            description:
              'Gets or sets a value indicating whether this instance has configured password.',
          })
          .exactOptional(),
        HasPassword: z
          .boolean()
          .meta({
            description: 'Gets or sets a value indicating whether this instance has password.',
          })
          .exactOptional(),
        Id: z.uuid().meta({ description: 'Gets or sets the id.' }).exactOptional(),
        LastActivityDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Gets or sets the last activity date.' })
          .exactOptional(),
        LastLoginDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Gets or sets the last login date.' })
          .exactOptional(),
        Name: z.string().nullable().meta({ description: 'Gets or sets the name.' }).exactOptional(),
        Policy: UserPolicySchema.exactOptional(),
        PrimaryImageAspectRatio: z
          .number()
          .nullable()
          .meta({ description: 'Gets or sets the primary image aspect ratio.' })
          .exactOptional(),
        PrimaryImageTag: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the primary image tag.' })
          .exactOptional(),
        ServerId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the server identifier.' })
          .exactOptional(),
        ServerName: z
          .string()
          .nullable()
          .meta({
            description:
              'Gets or sets the name of the server.\r\nThis is not used by the server and is for client-side usage only.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure
    .input(z.object({ userId: z.uuid().meta({ description: 'The user id.' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdAuthenticate: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'The user id.' }),
        pw: z.string().meta({ description: 'The password as plain text.' }),
        password: z
          .string()
          .nullable()
          .meta({ description: 'The password sha1-hash.' })
          .exactOptional(),
      }),
    )
    .output(AuthenticationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdConfiguration: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'The user id.' }),
        AudioLanguagePreference: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the audio language preference.' })
          .exactOptional(),
        DisplayCollectionsView: z.boolean().exactOptional(),
        DisplayMissingEpisodes: z.boolean().exactOptional(),
        EnableLocalPassword: z.boolean().exactOptional(),
        EnableNextEpisodeAutoPlay: z.boolean().exactOptional(),
        GroupedFolders: z.array(z.string()).nullable().exactOptional(),
        HidePlayedInLatest: z.boolean().exactOptional(),
        LatestItemsExcludes: z.array(z.string()).nullable().exactOptional(),
        MyMediaExcludes: z.array(z.string()).nullable().exactOptional(),
        OrderedViews: z.array(z.string()).nullable().exactOptional(),
        PlayDefaultAudioTrack: z
          .boolean()
          .meta({
            description: 'Gets or sets a value indicating whether [play default audio track].',
          })
          .exactOptional(),
        RememberAudioSelections: z.boolean().exactOptional(),
        RememberSubtitleSelections: z.boolean().exactOptional(),
        SubtitleLanguagePreference: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the subtitle language preference.' })
          .exactOptional(),
        SubtitleMode: SubtitlePlaybackModeSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdEasyPassword: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'The user id.' }),
        NewPassword: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the new sha1-hashed password.' })
          .exactOptional(),
        NewPw: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the new password.' })
          .exactOptional(),
        ResetPassword: z
          .boolean()
          .meta({ description: 'Gets or sets a value indicating whether to reset the password.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdFavoriteItemsItemId: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
      }),
    )
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdFavoriteItemsItemId: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
      }),
    )
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdGroupingOptions: t.procedure
    .input(z.object({ userId: z.uuid().meta({ description: 'User id.' }) }))
    .output(z.array(SpecialViewOptionDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdImagesImageType: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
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
        imageIndex: z.int32().nullable().meta({ description: 'Image index.' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdImagesImageType: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'User Id.' }),
        imageType: ImageTypeSchema,
        index: z.int32().nullable().meta({ description: '(Unused) Image index.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdImagesImageType: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'User Id.' }),
        imageType: ImageTypeSchema,
        index: z.int32().nullable().meta({ description: '(Unused) Image index.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headUsersUserIdImagesImageType: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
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
        imageIndex: z.int32().nullable().meta({ description: 'Image index.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdImagesImageTypeImageIndex: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        imageType: ImageTypeSchema,
        imageIndex: z.int32().meta({ description: 'Image index.' }),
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headUsersUserIdImagesImageTypeImageIndex: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        imageType: ImageTypeSchema,
        imageIndex: z.int32().meta({ description: 'Image index.' }),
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdImagesImageTypeIndex: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'User Id.' }),
        imageType: ImageTypeSchema,
        index: z.int32().meta({ description: '(Unused) Image index.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdImagesImageTypeIndex: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'User Id.' }),
        imageType: ImageTypeSchema,
        index: z.int32().meta({ description: '(Unused) Image index.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItems: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'The user id supplied as query parameter.' }),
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
              'Optional. If specified, results will be filtered based on LocationType. This allows multiple, comma delimeted.',
          })
          .exactOptional(),
        excludeLocationTypes: z
          .array(LocationTypeSchema)
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on the LocationType. This allows multiple, comma delimeted.',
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
              'Optional. If specified, results will be filtered by exxcluding item ids. This allows multiple, comma delimeted.',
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
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimeted. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
          })
          .exactOptional(),
        excludeItemTypes: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimeted.',
          })
          .exactOptional(),
        includeItemTypes: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimeted.',
          })
          .exactOptional(),
        filters: z
          .array(ItemFilterSchema)
          .nullable()
          .meta({
            description:
              'Optional. Specify additional filters to apply. This allows multiple, comma delimeted. Options: IsFolder, IsNotFolder, IsUnplayed, IsPlayed, IsFavorite, IsResumable, Likes, Dislikes.',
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
              'Optional. Specify one or more sort orders, comma delimeted. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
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
              'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimeted.',
          })
          .exactOptional(),
        officialRatings: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimeted.',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimeted.',
          })
          .exactOptional(),
        years: z
          .array(z.int32())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimeted.',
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
              'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimeted.',
          })
          .exactOptional(),
        artists: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on artists. This allows multiple, pipe delimeted.',
          })
          .exactOptional(),
        excludeArtistIds: z
          .array(z.uuid())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on artist id. This allows multiple, pipe delimeted.',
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
              'Optional. If specified, results will be filtered based on album. This allows multiple, pipe delimeted.',
          })
          .exactOptional(),
        albumIds: z
          .array(z.uuid())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on album id. This allows multiple, pipe delimeted.',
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
              'Optional filter by VideoType (videofile, dvd, bluray, iso). Allows multiple, comma delimeted.',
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
            description: 'Optional filter by Series Status. Allows multiple, comma delimeted.',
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
              'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimeted.',
          })
          .exactOptional(),
        genreIds: z
          .array(z.uuid())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimeted.',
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
  getUsersUserIdItemsLatest: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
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
        includeItemTypes: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
          })
          .exactOptional(),
        isPlayed: z
          .boolean()
          .nullable()
          .meta({ description: 'Filter by items that are played, or not.' })
          .exactOptional(),
        enableImages: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. include image information in output.' })
          .exactOptional(),
        imageTypeLimit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. the max number of images to return, per image type.' })
          .exactOptional(),
        enableImageTypes: z
          .array(ImageTypeSchema)
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' })
          .exactOptional(),
        enableUserData: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. include user data.' })
          .exactOptional(),
        limit: z.int32().default(20).meta({ description: 'Return item limit.' }).exactOptional(),
        groupItems: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether or not to group items into a parent container.' })
          .exactOptional(),
      }),
    )
    .output(z.array(BaseItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItemsResume: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'The user id.' }),
        startIndex: z.int32().nullable().meta({ description: 'The start index.' }).exactOptional(),
        limit: z.int32().nullable().meta({ description: 'The item limit.' }).exactOptional(),
        searchTerm: z.string().nullable().meta({ description: 'The search term.' }).exactOptional(),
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
        mediaTypes: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Optional. Filter by MediaType. Allows multiple, comma delimited.' })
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
        excludeItemTypes: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
          })
          .exactOptional(),
        includeItemTypes: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimited.',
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
          .meta({ description: 'Optional. Include image information in output.' })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItemsRoot: t.procedure
    .input(z.object({ userId: z.uuid().meta({ description: 'User id.' }) }))
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItemsItemId: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
      }),
    )
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItemsItemIdIntros: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItemsItemIdLocalTrailers: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
      }),
    )
    .output(z.array(BaseItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdItemsItemIdRating: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
        likes: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether this M:Jellyfin.Api.Controllers.UserLibraryController.UpdateUserItemRating(System.Guid,System.Guid,System.Nullable{System.Boolean}) is likes.',
          })
          .exactOptional(),
      }),
    )
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdItemsItemIdRating: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
      }),
    )
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItemsItemIdSpecialFeatures: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
      }),
    )
    .output(z.array(BaseItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPassword: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'The user id.' }),
        CurrentPassword: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the current sha1-hashed password.' })
          .exactOptional(),
        CurrentPw: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the current plain text password.' })
          .exactOptional(),
        NewPw: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the new plain text password.' })
          .exactOptional(),
        ResetPassword: z
          .boolean()
          .meta({ description: 'Gets or sets a value indicating whether to reset the password.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPlayedItemsItemId: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
        datePlayed: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The date the item was played.' })
          .exactOptional(),
      }),
    )
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdPlayedItemsItemId: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
      }),
    )
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPlayingItemsItemId: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The id of the MediaSource.' })
          .exactOptional(),
        audioStreamIndex: z
          .int32()
          .nullable()
          .meta({ description: 'The audio stream index.' })
          .exactOptional(),
        subtitleStreamIndex: z
          .int32()
          .nullable()
          .meta({ description: 'The subtitle stream index.' })
          .exactOptional(),
        playMethod: PlayMethodSchema.exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        canSeek: z
          .boolean()
          .default(false)
          .meta({ description: 'Indicates if the client can seek.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdPlayingItemsItemId: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The id of the MediaSource.' })
          .exactOptional(),
        nextMediaType: z
          .string()
          .nullable()
          .meta({ description: 'The next media type that will play.' })
          .exactOptional(),
        positionTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({
            description:
              'Optional. The position, in ticks, where playback stopped. 1 tick = 10000 ms.',
          })
          .exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPlayingItemsItemIdProgress: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        itemId: z.uuid().meta({ description: 'Item id.' }),
        mediaSourceId: z
          .string()
          .nullable()
          .meta({ description: 'The id of the MediaSource.' })
          .exactOptional(),
        positionTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'Optional. The current position, in ticks. 1 tick = 10000 ms.' })
          .exactOptional(),
        audioStreamIndex: z
          .int32()
          .nullable()
          .meta({ description: 'The audio stream index.' })
          .exactOptional(),
        subtitleStreamIndex: z
          .int32()
          .nullable()
          .meta({ description: 'The subtitle stream index.' })
          .exactOptional(),
        volumeLevel: z.int32().nullable().meta({ description: 'Scale of 0-100.' }).exactOptional(),
        playMethod: PlayMethodSchema.exactOptional(),
        liveStreamId: z
          .string()
          .nullable()
          .meta({ description: 'The live stream id.' })
          .exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        repeatMode: RepeatModeSchema.exactOptional(),
        isPaused: z
          .boolean()
          .default(false)
          .meta({ description: 'Indicates if the player is paused.' })
          .exactOptional(),
        isMuted: z
          .boolean()
          .default(false)
          .meta({ description: 'Indicates if the player is muted.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPolicy: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'The user id.' }),
        AccessSchedules: z.array(AccessScheduleSchema).nullable().exactOptional(),
        AuthenticationProviderId: z.string().nullable().exactOptional(),
        BlockUnratedItems: z.array(UnratedItemSchema).nullable().exactOptional(),
        BlockedChannels: z.array(z.uuid()).nullable().exactOptional(),
        BlockedMediaFolders: z.array(z.uuid()).nullable().exactOptional(),
        BlockedTags: z.array(z.string()).nullable().exactOptional(),
        EnableAllChannels: z.boolean().exactOptional(),
        EnableAllDevices: z.boolean().exactOptional(),
        EnableAllFolders: z.boolean().exactOptional(),
        EnableAudioPlaybackTranscoding: z.boolean().exactOptional(),
        EnableContentDeletion: z.boolean().exactOptional(),
        EnableContentDeletionFromFolders: z.array(z.string()).nullable().exactOptional(),
        EnableContentDownloading: z.boolean().exactOptional(),
        EnableLiveTvAccess: z.boolean().exactOptional(),
        EnableLiveTvManagement: z.boolean().exactOptional(),
        EnableMediaConversion: z.boolean().exactOptional(),
        EnableMediaPlayback: z.boolean().exactOptional(),
        EnablePlaybackRemuxing: z.boolean().exactOptional(),
        EnablePublicSharing: z.boolean().exactOptional(),
        EnableRemoteAccess: z.boolean().exactOptional(),
        EnableRemoteControlOfOtherUsers: z.boolean().exactOptional(),
        EnableSharedDeviceControl: z.boolean().exactOptional(),
        EnableSyncTranscoding: z
          .boolean()
          .meta({ description: 'Gets or sets a value indicating whether [enable synchronize].' })
          .exactOptional(),
        EnableUserPreferenceAccess: z.boolean().exactOptional(),
        EnableVideoPlaybackTranscoding: z.boolean().exactOptional(),
        EnabledChannels: z.array(z.uuid()).nullable().exactOptional(),
        EnabledDevices: z.array(z.string()).nullable().exactOptional(),
        EnabledFolders: z.array(z.uuid()).nullable().exactOptional(),
        ForceRemoteSourceTranscoding: z.boolean().exactOptional(),
        InvalidLoginAttemptCount: z.int32().exactOptional(),
        IsAdministrator: z
          .boolean()
          .meta({
            description: 'Gets or sets a value indicating whether this instance is administrator.',
          })
          .exactOptional(),
        IsDisabled: z
          .boolean()
          .meta({
            description: 'Gets or sets a value indicating whether this instance is disabled.',
          })
          .exactOptional(),
        IsHidden: z
          .boolean()
          .meta({ description: 'Gets or sets a value indicating whether this instance is hidden.' })
          .exactOptional(),
        LoginAttemptsBeforeLockout: z.int32().exactOptional(),
        MaxActiveSessions: z.int32().exactOptional(),
        MaxParentalRating: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the max parental rating.' })
          .exactOptional(),
        PasswordResetProviderId: z.string().nullable().exactOptional(),
        RemoteClientBitrateLimit: z.int32().exactOptional(),
        SyncPlayAccess: SyncPlayUserAccessTypeSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdSuggestions: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'The user id.' }),
        mediaType: z
          .array(z.string())
          .nullable()
          .meta({ description: 'The media types.' })
          .exactOptional(),
        type: z.array(z.string()).nullable().meta({ description: 'The type.' }).exactOptional(),
        startIndex: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The start index.' })
          .exactOptional(),
        limit: z.int32().nullable().meta({ description: 'Optional. The limit.' }).exactOptional(),
        enableTotalRecordCount: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to enable the total record count.' })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdViews: t.procedure
    .input(
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        includeExternalContent: z
          .boolean()
          .nullable()
          .meta({
            description: 'Whether or not to include external views such as channels or live tv.',
          })
          .exactOptional(),
        presetViews: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Preset views.' })
          .exactOptional(),
        includeHidden: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether or not to include hidden content.' })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

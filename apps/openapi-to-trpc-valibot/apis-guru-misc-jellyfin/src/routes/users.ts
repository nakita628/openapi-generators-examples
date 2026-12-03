import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          isHidden: v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by IsHidden=true or false.'),
          ),
          isDisabled: v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by IsDisabled=true or false.'),
          ),
        }),
      ),
    )
    .output(v.array(UserDtoSchema))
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
    .input(v.pipe(v.nullable(v.string()), v.description('The pin.')))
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
  getUsersPublic: t.procedure.output(v.array(UserDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersUserId: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The user id.'),
        ),
      }),
    )
    .output(UserDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserId: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The user id.'),
        ),
        Configuration: v.optional(UserConfigurationSchema),
        EnableAutoLogin: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Gets or sets whether async login is enabled or not.'),
          ),
        ),
        HasConfiguredEasyPassword: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Gets or sets a value indicating whether this instance has configured easy password.',
            ),
          ),
        ),
        HasConfiguredPassword: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Gets or sets a value indicating whether this instance has configured password.',
            ),
          ),
        ),
        HasPassword: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Gets or sets a value indicating whether this instance has password.'),
          ),
        ),
        Id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Gets or sets the id.'),
          ),
        ),
        LastActivityDate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Gets or sets the last activity date.'),
          ),
        ),
        LastLoginDate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Gets or sets the last login date.'),
          ),
        ),
        Name: v.optional(v.pipe(v.nullable(v.string()), v.description('Gets or sets the name.'))),
        Policy: v.optional(UserPolicySchema),
        PrimaryImageAspectRatio: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Gets or sets the primary image aspect ratio.'),
          ),
        ),
        PrimaryImageTag: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the primary image tag.')),
        ),
        ServerId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the server identifier.')),
        ),
        ServerName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Gets or sets the name of the server.\r\nThis is not used by the server and is for client-side usage only.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The user id.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdAuthenticate: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The user id.'),
        ),
        pw: v.pipe(v.string(), v.description('The password as plain text.')),
        password: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The password sha1-hash.')),
        ),
      }),
    )
    .output(AuthenticationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdConfiguration: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The user id.'),
        ),
        AudioLanguagePreference: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Gets or sets the audio language preference.'),
          ),
        ),
        DisplayCollectionsView: v.optional(v.boolean()),
        DisplayMissingEpisodes: v.optional(v.boolean()),
        EnableLocalPassword: v.optional(v.boolean()),
        EnableNextEpisodeAutoPlay: v.optional(v.boolean()),
        GroupedFolders: v.optional(v.nullable(v.array(v.string()))),
        HidePlayedInLatest: v.optional(v.boolean()),
        LatestItemsExcludes: v.optional(v.nullable(v.array(v.string()))),
        MyMediaExcludes: v.optional(v.nullable(v.array(v.string()))),
        OrderedViews: v.optional(v.nullable(v.array(v.string()))),
        PlayDefaultAudioTrack: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Gets or sets a value indicating whether [play default audio track].'),
          ),
        ),
        RememberAudioSelections: v.optional(v.boolean()),
        RememberSubtitleSelections: v.optional(v.boolean()),
        SubtitleLanguagePreference: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Gets or sets the subtitle language preference.'),
          ),
        ),
        SubtitleMode: v.optional(SubtitlePlaybackModeSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdEasyPassword: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The user id.'),
        ),
        NewPassword: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Gets or sets the new sha1-hashed password.'),
          ),
        ),
        NewPw: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Gets or sets the new password.')),
        ),
        ResetPassword: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Gets or sets a value indicating whether to reset the password.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdFavoriteItemsItemId: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User id.'),
        ),
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item id.'),
        ),
      }),
    )
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdFavoriteItemsItemId: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User id.'),
        ),
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item id.'),
        ),
      }),
    )
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdGroupingOptions: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User id.'),
        ),
      }),
    )
    .output(v.array(SpecialViewOptionDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdImagesImageType: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User id.'),
        ),
        imageType: ImageTypeSchema,
        tag: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
            ),
          ),
        ),
        format: v.optional(ImageFormatSchema),
        maxWidth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum image width to return.'),
          ),
        ),
        maxHeight: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum image height to return.'),
          ),
        ),
        percentPlayed: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Optional. Percent to render for the percent played overlay.'),
          ),
        ),
        unplayedCount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Unplayed count overlay to render.'),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The fixed image width to return.'),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The fixed image height to return.'),
          ),
        ),
        quality: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            ),
          ),
        ),
        cropWhitespace: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            ),
          ),
        ),
        addPlayedIndicator: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Add a played indicator.')),
        ),
        blur: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Blur image.'),
          ),
        ),
        backgroundColor: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Apply a background color for transparent images.'),
          ),
        ),
        foregroundLayer: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Apply a foreground layer on top of the image.'),
          ),
        ),
        imageIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Image index.'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdImagesImageType: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User Id.'),
        ),
        imageType: ImageTypeSchema,
        index: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('(Unused) Image index.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdImagesImageType: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User Id.'),
        ),
        imageType: ImageTypeSchema,
        index: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('(Unused) Image index.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headUsersUserIdImagesImageType: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User id.'),
        ),
        imageType: ImageTypeSchema,
        tag: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
            ),
          ),
        ),
        format: v.optional(ImageFormatSchema),
        maxWidth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum image width to return.'),
          ),
        ),
        maxHeight: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum image height to return.'),
          ),
        ),
        percentPlayed: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Optional. Percent to render for the percent played overlay.'),
          ),
        ),
        unplayedCount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Unplayed count overlay to render.'),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The fixed image width to return.'),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The fixed image height to return.'),
          ),
        ),
        quality: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            ),
          ),
        ),
        cropWhitespace: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            ),
          ),
        ),
        addPlayedIndicator: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Add a played indicator.')),
        ),
        blur: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Blur image.'),
          ),
        ),
        backgroundColor: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Apply a background color for transparent images.'),
          ),
        ),
        foregroundLayer: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Apply a foreground layer on top of the image.'),
          ),
        ),
        imageIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Image index.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdImagesImageTypeImageIndex: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User id.'),
        ),
        imageType: ImageTypeSchema,
        imageIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Image index.'),
        ),
        tag: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
            ),
          ),
        ),
        format: v.optional(ImageFormatSchema),
        maxWidth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum image width to return.'),
          ),
        ),
        maxHeight: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum image height to return.'),
          ),
        ),
        percentPlayed: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Optional. Percent to render for the percent played overlay.'),
          ),
        ),
        unplayedCount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Unplayed count overlay to render.'),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The fixed image width to return.'),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The fixed image height to return.'),
          ),
        ),
        quality: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            ),
          ),
        ),
        cropWhitespace: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            ),
          ),
        ),
        addPlayedIndicator: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Add a played indicator.')),
        ),
        blur: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Blur image.'),
          ),
        ),
        backgroundColor: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Apply a background color for transparent images.'),
          ),
        ),
        foregroundLayer: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Apply a foreground layer on top of the image.'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headUsersUserIdImagesImageTypeImageIndex: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User id.'),
        ),
        imageType: ImageTypeSchema,
        imageIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Image index.'),
        ),
        tag: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
            ),
          ),
        ),
        format: v.optional(ImageFormatSchema),
        maxWidth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum image width to return.'),
          ),
        ),
        maxHeight: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The maximum image height to return.'),
          ),
        ),
        percentPlayed: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Optional. Percent to render for the percent played overlay.'),
          ),
        ),
        unplayedCount: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Unplayed count overlay to render.'),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The fixed image width to return.'),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The fixed image height to return.'),
          ),
        ),
        quality: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            ),
          ),
        ),
        cropWhitespace: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            ),
          ),
        ),
        addPlayedIndicator: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Add a played indicator.')),
        ),
        blur: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Blur image.'),
          ),
        ),
        backgroundColor: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Apply a background color for transparent images.'),
          ),
        ),
        foregroundLayer: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Apply a foreground layer on top of the image.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdImagesImageTypeIndex: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User Id.'),
        ),
        imageType: ImageTypeSchema,
        index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('(Unused) Image index.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdImagesImageTypeIndex: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User Id.'),
        ),
        imageType: ImageTypeSchema,
        index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('(Unused) Image index.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItems: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The user id supplied as query parameter.'),
        ),
        maxOfficialRating: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional filter by maximum official rating (PG, PG-13, TV-MA, etc).'),
          ),
        ),
        hasThemeSong: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items with theme songs.'),
          ),
        ),
        hasThemeVideo: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items with theme videos.'),
          ),
        ),
        hasSubtitles: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items with subtitles.'),
          ),
        ),
        hasSpecialFeature: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items with special features.'),
          ),
        ),
        hasTrailer: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional filter by items with trailers.')),
        ),
        adjacentTo: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Return items that are siblings of a supplied item.'),
          ),
        ),
        parentIndexNumber: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional filter by parent index number.'),
          ),
        ),
        hasParentalRating: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that have or do not have a parental rating.'),
          ),
        ),
        isHd: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that are HD or not.'),
          ),
        ),
        is4K: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that are 4K or not.'),
          ),
        ),
        locationTypes: v.optional(
          v.pipe(
            v.nullable(v.array(LocationTypeSchema)),
            v.description(
              'Optional. If specified, results will be filtered based on LocationType. This allows multiple, comma delimeted.',
            ),
          ),
        ),
        excludeLocationTypes: v.optional(
          v.pipe(
            v.nullable(v.array(LocationTypeSchema)),
            v.description(
              'Optional. If specified, results will be filtered based on the LocationType. This allows multiple, comma delimeted.',
            ),
          ),
        ),
        isMissing: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that are missing episodes or not.'),
          ),
        ),
        isUnaired: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that are unaired episodes or not.'),
          ),
        ),
        minCommunityRating: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Optional filter by minimum community rating.'),
          ),
        ),
        minCriticRating: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('Optional filter by minimum critic rating.'),
          ),
        ),
        minPremiereDate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Optional. The minimum premiere date. Format = ISO.'),
          ),
        ),
        minDateLastSaved: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Optional. The minimum last saved date. Format = ISO.'),
          ),
        ),
        minDateLastSavedForUser: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Optional. The minimum last saved date for the current user. Format = ISO.',
            ),
          ),
        ),
        maxPremiereDate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Optional. The maximum premiere date. Format = ISO.'),
          ),
        ),
        hasOverview: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that have an overview or not.'),
          ),
        ),
        hasImdbId: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that have an imdb id or not.'),
          ),
        ),
        hasTmdbId: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that have a tmdb id or not.'),
          ),
        ),
        hasTvdbId: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that have a tvdb id or not.'),
          ),
        ),
        excludeItemIds: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description(
              'Optional. If specified, results will be filtered by exxcluding item ids. This allows multiple, comma delimeted.',
            ),
          ),
        ),
        startIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The maximum number of records to return.'),
          ),
        ),
        recursive: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'When searching within folders, this determines whether or not the search will be recursive. true/false.',
            ),
          ),
        ),
        searchTerm: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional. Filter based on a search term.')),
        ),
        sortOrder: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Sort Order - Ascending,Descending.')),
        ),
        parentId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Specify this to localize the search to a specific item or folder. Omit to use the root.',
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(ItemFieldsSchema)),
            v.description(
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimeted. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
            ),
          ),
        ),
        excludeItemTypes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimeted.',
            ),
          ),
        ),
        includeItemTypes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimeted.',
            ),
          ),
        ),
        filters: v.optional(
          v.pipe(
            v.nullable(v.array(ItemFilterSchema)),
            v.description(
              'Optional. Specify additional filters to apply. This allows multiple, comma delimeted. Options: IsFolder, IsNotFolder, IsUnplayed, IsPlayed, IsFavorite, IsResumable, Likes, Dislikes.',
            ),
          ),
        ),
        isFavorite: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that are marked as favorite, or not.'),
          ),
        ),
        mediaTypes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('Optional filter by MediaType. Allows multiple, comma delimited.'),
          ),
        ),
        imageTypes: v.optional(
          v.pipe(
            v.nullable(v.array(ImageTypeSchema)),
            v.description(
              'Optional. If specified, results will be filtered based on those containing image types. This allows multiple, comma delimited.',
            ),
          ),
        ),
        sortBy: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Specify one or more sort orders, comma delimeted. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
            ),
          ),
        ),
        isPlayed: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that are played, or not.'),
          ),
        ),
        genres: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimeted.',
            ),
          ),
        ),
        officialRatings: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimeted.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimeted.',
            ),
          ),
        ),
        years: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            ),
            v.description(
              'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimeted.',
            ),
          ),
        ),
        enableUserData: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional, include user data.')),
        ),
        imageTypeLimit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional, the max number of images to return, per image type.'),
          ),
        ),
        enableImageTypes: v.optional(
          v.pipe(
            v.nullable(v.array(ImageTypeSchema)),
            v.description('Optional. The image types to include in the output.'),
          ),
        ),
        person: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. If specified, results will be filtered to include only those containing the specified person.',
            ),
          ),
        ),
        personIds: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description(
              'Optional. If specified, results will be filtered to include only those containing the specified person id.',
            ),
          ),
        ),
        personTypes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
            ),
          ),
        ),
        studios: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimeted.',
            ),
          ),
        ),
        artists: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Optional. If specified, results will be filtered based on artists. This allows multiple, pipe delimeted.',
            ),
          ),
        ),
        excludeArtistIds: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description(
              'Optional. If specified, results will be filtered based on artist id. This allows multiple, pipe delimeted.',
            ),
          ),
        ),
        artistIds: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description(
              'Optional. If specified, results will be filtered to include only those containing the specified artist id.',
            ),
          ),
        ),
        albumArtistIds: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description(
              'Optional. If specified, results will be filtered to include only those containing the specified album artist id.',
            ),
          ),
        ),
        contributingArtistIds: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description(
              'Optional. If specified, results will be filtered to include only those containing the specified contributing artist id.',
            ),
          ),
        ),
        albums: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Optional. If specified, results will be filtered based on album. This allows multiple, pipe delimeted.',
            ),
          ),
        ),
        albumIds: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description(
              'Optional. If specified, results will be filtered based on album id. This allows multiple, pipe delimeted.',
            ),
          ),
        ),
        ids: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description(
              "Optional. If specific items are needed, specify a list of item id's to retrieve. This allows multiple, comma delimited.",
            ),
          ),
        ),
        videoTypes: v.optional(
          v.pipe(
            v.nullable(v.array(VideoTypeSchema)),
            v.description(
              'Optional filter by VideoType (videofile, dvd, bluray, iso). Allows multiple, comma delimeted.',
            ),
          ),
        ),
        minOfficialRating: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional filter by minimum official rating (PG, PG-13, TV-MA, etc).'),
          ),
        ),
        isLocked: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that are locked.'),
          ),
        ),
        isPlaceHolder: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that are placeholders.'),
          ),
        ),
        hasOfficialRating: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that have official ratings.'),
          ),
        ),
        collapseBoxSetItems: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether or not to hide items behind their boxsets.'),
          ),
        ),
        minWidth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Filter by the minimum width of the item.'),
          ),
        ),
        minHeight: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Filter by the minimum height of the item.'),
          ),
        ),
        maxWidth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Filter by the maximum width of the item.'),
          ),
        ),
        maxHeight: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Filter by the maximum height of the item.'),
          ),
        ),
        is3D: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional filter by items that are 3D, or not.'),
          ),
        ),
        seriesStatus: v.optional(
          v.pipe(
            v.nullable(v.array(SeriesStatusSchema)),
            v.description('Optional filter by Series Status. Allows multiple, comma delimeted.'),
          ),
        ),
        nameStartsWithOrGreater: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional filter by items whose name is sorted equally or greater than a given input string.',
            ),
          ),
        ),
        nameStartsWith: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional filter by items whose name is sorted equally than a given input string.',
            ),
          ),
        ),
        nameLessThan: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional filter by items whose name is equally or lesser than a given input string.',
            ),
          ),
        ),
        studioIds: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description(
              'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimeted.',
            ),
          ),
        ),
        genreIds: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.description(
              'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimeted.',
            ),
          ),
        ),
        enableTotalRecordCount: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Optional. Enable the total record count.'),
        ),
        enableImages: v.pipe(
          v.optional(v.nullable(v.boolean()), true),
          v.description('Optional, include image information in output.'),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItemsLatest: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User id.'),
        ),
        parentId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Specify this to localize the search to a specific item or folder. Omit to use the root.',
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(ItemFieldsSchema)),
            v.description(
              'Optional. Specify additional fields of information to return in the output.',
            ),
          ),
        ),
        includeItemTypes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
            ),
          ),
        ),
        isPlayed: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Filter by items that are played, or not.'),
          ),
        ),
        enableImages: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Optional. include image information in output.'),
          ),
        ),
        imageTypeLimit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. the max number of images to return, per image type.'),
          ),
        ),
        enableImageTypes: v.optional(
          v.pipe(
            v.nullable(v.array(ImageTypeSchema)),
            v.description('Optional. The image types to include in the output.'),
          ),
        ),
        enableUserData: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. include user data.')),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            20,
          ),
          v.description('Return item limit.'),
        ),
        groupItems: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether or not to group items into a parent container.'),
        ),
      }),
    )
    .output(v.array(BaseItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItemsResume: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The user id.'),
        ),
        startIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The start index.'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The item limit.'),
          ),
        ),
        searchTerm: v.optional(v.pipe(v.nullable(v.string()), v.description('The search term.'))),
        parentId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Specify this to localize the search to a specific item or folder. Omit to use the root.',
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(ItemFieldsSchema)),
            v.description(
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
            ),
          ),
        ),
        mediaTypes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('Optional. Filter by MediaType. Allows multiple, comma delimited.'),
          ),
        ),
        enableUserData: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Optional. Include user data.')),
        ),
        imageTypeLimit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The max number of images to return, per image type.'),
          ),
        ),
        enableImageTypes: v.optional(
          v.pipe(
            v.nullable(v.array(ImageTypeSchema)),
            v.description('Optional. The image types to include in the output.'),
          ),
        ),
        excludeItemTypes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
            ),
          ),
        ),
        includeItemTypes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimited.',
            ),
          ),
        ),
        enableTotalRecordCount: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Optional. Enable the total record count.'),
        ),
        enableImages: v.pipe(
          v.optional(v.nullable(v.boolean()), true),
          v.description('Optional. Include image information in output.'),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItemsRoot: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User id.'),
        ),
      }),
    )
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItemsItemId: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User id.'),
        ),
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item id.'),
        ),
      }),
    )
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItemsItemIdIntros: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User id.'),
        ),
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item id.'),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItemsItemIdLocalTrailers: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User id.'),
        ),
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item id.'),
        ),
      }),
    )
    .output(v.array(BaseItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdItemsItemIdRating: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User id.'),
        ),
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item id.'),
        ),
        likes: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether this M:Jellyfin.Api.Controllers.UserLibraryController.UpdateUserItemRating(System.Guid,System.Guid,System.Nullable{System.Boolean}) is likes.',
            ),
          ),
        ),
      }),
    )
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdItemsItemIdRating: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User id.'),
        ),
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item id.'),
        ),
      }),
    )
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItemsItemIdSpecialFeatures: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User id.'),
        ),
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item id.'),
        ),
      }),
    )
    .output(v.array(BaseItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPassword: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The user id.'),
        ),
        CurrentPassword: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Gets or sets the current sha1-hashed password.'),
          ),
        ),
        CurrentPw: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Gets or sets the current plain text password.'),
          ),
        ),
        NewPw: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Gets or sets the new plain text password.'),
          ),
        ),
        ResetPassword: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Gets or sets a value indicating whether to reset the password.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPlayedItemsItemId: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User id.'),
        ),
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item id.'),
        ),
        datePlayed: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Optional. The date the item was played.'),
          ),
        ),
      }),
    )
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdPlayedItemsItemId: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User id.'),
        ),
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item id.'),
        ),
      }),
    )
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPlayingItemsItemId: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User id.'),
        ),
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item id.'),
        ),
        mediaSourceId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The id of the MediaSource.')),
        ),
        audioStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The audio stream index.'),
          ),
        ),
        subtitleStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The subtitle stream index.'),
          ),
        ),
        playMethod: v.optional(PlayMethodSchema),
        liveStreamId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The live stream id.')),
        ),
        playSessionId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The play session id.')),
        ),
        canSeek: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Indicates if the client can seek.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdPlayingItemsItemId: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User id.'),
        ),
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item id.'),
        ),
        mediaSourceId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The id of the MediaSource.')),
        ),
        nextMediaType: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The next media type that will play.')),
        ),
        positionTicks: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description(
              'Optional. The position, in ticks, where playback stopped. 1 tick = 10000 ms.',
            ),
          ),
        ),
        liveStreamId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The live stream id.')),
        ),
        playSessionId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The play session id.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPlayingItemsItemIdProgress: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User id.'),
        ),
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Item id.'),
        ),
        mediaSourceId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The id of the MediaSource.')),
        ),
        positionTicks: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description('Optional. The current position, in ticks. 1 tick = 10000 ms.'),
          ),
        ),
        audioStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The audio stream index.'),
          ),
        ),
        subtitleStreamIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The subtitle stream index.'),
          ),
        ),
        volumeLevel: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Scale of 0-100.'),
          ),
        ),
        playMethod: v.optional(PlayMethodSchema),
        liveStreamId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The live stream id.')),
        ),
        playSessionId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The play session id.')),
        ),
        repeatMode: v.optional(RepeatModeSchema),
        isPaused: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Indicates if the player is paused.'),
        ),
        isMuted: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Indicates if the player is muted.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPolicy: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The user id.'),
        ),
        AccessSchedules: v.optional(v.nullable(v.array(AccessScheduleSchema))),
        AuthenticationProviderId: v.optional(v.nullable(v.string())),
        BlockUnratedItems: v.optional(v.nullable(v.array(UnratedItemSchema))),
        BlockedChannels: v.optional(
          v.nullable(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
        ),
        BlockedMediaFolders: v.optional(
          v.nullable(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
        ),
        BlockedTags: v.optional(v.nullable(v.array(v.string()))),
        EnableAllChannels: v.optional(v.boolean()),
        EnableAllDevices: v.optional(v.boolean()),
        EnableAllFolders: v.optional(v.boolean()),
        EnableAudioPlaybackTranscoding: v.optional(v.boolean()),
        EnableContentDeletion: v.optional(v.boolean()),
        EnableContentDeletionFromFolders: v.optional(v.nullable(v.array(v.string()))),
        EnableContentDownloading: v.optional(v.boolean()),
        EnableLiveTvAccess: v.optional(v.boolean()),
        EnableLiveTvManagement: v.optional(v.boolean()),
        EnableMediaConversion: v.optional(v.boolean()),
        EnableMediaPlayback: v.optional(v.boolean()),
        EnablePlaybackRemuxing: v.optional(v.boolean()),
        EnablePublicSharing: v.optional(v.boolean()),
        EnableRemoteAccess: v.optional(v.boolean()),
        EnableRemoteControlOfOtherUsers: v.optional(v.boolean()),
        EnableSharedDeviceControl: v.optional(v.boolean()),
        EnableSyncTranscoding: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Gets or sets a value indicating whether [enable synchronize].'),
          ),
        ),
        EnableUserPreferenceAccess: v.optional(v.boolean()),
        EnableVideoPlaybackTranscoding: v.optional(v.boolean()),
        EnabledChannels: v.optional(
          v.nullable(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
        ),
        EnabledDevices: v.optional(v.nullable(v.array(v.string()))),
        EnabledFolders: v.optional(
          v.nullable(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
        ),
        ForceRemoteSourceTranscoding: v.optional(v.boolean()),
        InvalidLoginAttemptCount: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        IsAdministrator: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Gets or sets a value indicating whether this instance is administrator.',
            ),
          ),
        ),
        IsDisabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Gets or sets a value indicating whether this instance is disabled.'),
          ),
        ),
        IsHidden: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Gets or sets a value indicating whether this instance is hidden.'),
          ),
        ),
        LoginAttemptsBeforeLockout: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        MaxActiveSessions: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        MaxParentalRating: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Gets or sets the max parental rating.'),
          ),
        ),
        PasswordResetProviderId: v.optional(v.nullable(v.string())),
        RemoteClientBitrateLimit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        SyncPlayAccess: v.optional(SyncPlayUserAccessTypeSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdSuggestions: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The user id.'),
        ),
        mediaType: v.optional(
          v.pipe(v.nullable(v.array(v.string())), v.description('The media types.')),
        ),
        type: v.optional(v.pipe(v.nullable(v.array(v.string())), v.description('The type.'))),
        startIndex: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The start index.'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. The limit.'),
          ),
        ),
        enableTotalRecordCount: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to enable the total record count.'),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdViews: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User id.'),
        ),
        includeExternalContent: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether or not to include external views such as channels or live tv.'),
          ),
        ),
        presetViews: v.optional(
          v.pipe(v.nullable(v.array(v.string())), v.description('Preset views.')),
        ),
        includeHidden: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether or not to include hidden content.'),
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

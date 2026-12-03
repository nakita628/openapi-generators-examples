import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isHidden: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by IsHidden=true or false.',
            }),
          ),
          isDisabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by IsDisabled=true or false.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersAuthenticateByName: t.procedure
    .input(Schema.toStandardSchemaV1(AuthenticateUserByNameSchema))
    .output(Schema.toStandardSchemaV1(AuthenticationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersAuthenticateWithQuickConnect: t.procedure
    .input(Schema.toStandardSchemaV1(QuickConnectDtoSchema))
    .output(Schema.toStandardSchemaV1(AuthenticationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersForgotPassword: t.procedure
    .input(Schema.toStandardSchemaV1(ForgotPasswordDtoSchema))
    .output(Schema.toStandardSchemaV1(ForgotPasswordResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersForgotPasswordPin: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.NullOr(Schema.String).annotate({ description: 'The pin.' })),
    )
    .output(Schema.toStandardSchemaV1(PinRedeemResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMe: t.procedure.output(Schema.toStandardSchemaV1(UserDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersNew: t.procedure
    .input(Schema.toStandardSchemaV1(CreateUserByNameSchema))
    .output(Schema.toStandardSchemaV1(UserDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersPublic: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(UserDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The user id.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The user id.' }),
          Configuration: Schema.optionalKey(UserConfigurationSchema),
          EnableAutoLogin: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Gets or sets whether async login is enabled or not.',
            }),
          ),
          HasConfiguredEasyPassword: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Gets or sets a value indicating whether this instance has configured easy password.',
            }),
          ),
          HasConfiguredPassword: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Gets or sets a value indicating whether this instance has configured password.',
            }),
          ),
          HasPassword: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Gets or sets a value indicating whether this instance has password.',
            }),
          ),
          Id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({ description: 'Gets or sets the id.' }),
          ),
          LastActivityDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Gets or sets the last activity date.' }),
          ),
          LastLoginDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Gets or sets the last login date.' }),
          ),
          Name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the name.' }),
          ),
          Policy: Schema.optionalKey(UserPolicySchema),
          PrimaryImageAspectRatio: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Gets or sets the primary image aspect ratio.',
            }),
          ),
          PrimaryImageTag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the primary image tag.',
            }),
          ),
          ServerId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the server identifier.',
            }),
          ),
          ServerName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Gets or sets the name of the server.\r\nThis is not used by the server and is for client-side usage only.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The user id.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdAuthenticate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The user id.' }),
          pw: Schema.String.annotate({ description: 'The password as plain text.' }),
          password: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The password sha1-hash.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The user id.' }),
          AudioLanguagePreference: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the audio language preference.',
            }),
          ),
          DisplayCollectionsView: Schema.optionalKey(Schema.Boolean),
          DisplayMissingEpisodes: Schema.optionalKey(Schema.Boolean),
          EnableLocalPassword: Schema.optionalKey(Schema.Boolean),
          EnableNextEpisodeAutoPlay: Schema.optionalKey(Schema.Boolean),
          GroupedFolders: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          HidePlayedInLatest: Schema.optionalKey(Schema.Boolean),
          LatestItemsExcludes: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          MyMediaExcludes: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          OrderedViews: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          PlayDefaultAudioTrack: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Gets or sets a value indicating whether [play default audio track].',
            }),
          ),
          RememberAudioSelections: Schema.optionalKey(Schema.Boolean),
          RememberSubtitleSelections: Schema.optionalKey(Schema.Boolean),
          SubtitleLanguagePreference: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the subtitle language preference.',
            }),
          ),
          SubtitleMode: Schema.optionalKey(SubtitlePlaybackModeSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdEasyPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The user id.' }),
          NewPassword: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the new sha1-hashed password.',
            }),
          ),
          NewPw: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the new password.',
            }),
          ),
          ResetPassword: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Gets or sets a value indicating whether to reset the password.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdFavoriteItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User id.' }),
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserItemDataDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdFavoriteItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User id.' }),
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserItemDataDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdGroupingOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User id.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SpecialViewOptionDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdImagesImageType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User id.' }),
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
          imageIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Image index.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdImagesImageType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User Id.' }),
          imageType: ImageTypeSchema,
          index: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: '(Unused) Image index.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdImagesImageType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User Id.' }),
          imageType: ImageTypeSchema,
          index: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: '(Unused) Image index.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headUsersUserIdImagesImageType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User id.' }),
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
          imageIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Image index.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdImagesImageTypeImageIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User id.' }),
          imageType: ImageTypeSchema,
          imageIndex: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Image index.',
          }),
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
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headUsersUserIdImagesImageTypeImageIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User id.' }),
          imageType: ImageTypeSchema,
          imageIndex: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Image index.',
          }),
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
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdImagesImageTypeIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User Id.' }),
          imageType: ImageTypeSchema,
          index: Schema.Number.check(Schema.isInt32()).annotate({
            description: '(Unused) Image index.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdImagesImageTypeIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User Id.' }),
          imageType: ImageTypeSchema,
          index: Schema.Number.check(Schema.isInt32()).annotate({
            description: '(Unused) Image index.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The user id supplied as query parameter.',
          }),
          maxOfficialRating: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional filter by maximum official rating (PG, PG-13, TV-MA, etc).',
            }),
          ),
          hasThemeSong: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items with theme songs.',
            }),
          ),
          hasThemeVideo: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items with theme videos.',
            }),
          ),
          hasSubtitles: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items with subtitles.',
            }),
          ),
          hasSpecialFeature: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items with special features.',
            }),
          ),
          hasTrailer: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items with trailers.',
            }),
          ),
          adjacentTo: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Return items that are siblings of a supplied item.',
            }),
          ),
          parentIndexNumber: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional filter by parent index number.',
            }),
          ),
          hasParentalRating: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that have or do not have a parental rating.',
            }),
          ),
          isHd: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that are HD or not.',
            }),
          ),
          is4K: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that are 4K or not.',
            }),
          ),
          locationTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(LocationTypeSchema)).annotate({
              description:
                'Optional. If specified, results will be filtered based on LocationType. This allows multiple, comma delimeted.',
            }),
          ),
          excludeLocationTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(LocationTypeSchema)).annotate({
              description:
                'Optional. If specified, results will be filtered based on the LocationType. This allows multiple, comma delimeted.',
            }),
          ),
          isMissing: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that are missing episodes or not.',
            }),
          ),
          isUnaired: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that are unaired episodes or not.',
            }),
          ),
          minCommunityRating: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Optional filter by minimum community rating.',
            }),
          ),
          minCriticRating: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Optional filter by minimum critic rating.',
            }),
          ),
          minPremiereDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Optional. The minimum premiere date. Format = ISO.' }),
          ),
          minDateLastSaved: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Optional. The minimum last saved date. Format = ISO.' }),
          ),
          minDateLastSavedForUser: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Optional. The minimum last saved date for the current user. Format = ISO.',
            }),
          ),
          maxPremiereDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Optional. The maximum premiere date. Format = ISO.' }),
          ),
          hasOverview: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that have an overview or not.',
            }),
          ),
          hasImdbId: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that have an imdb id or not.',
            }),
          ),
          hasTmdbId: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that have a tmdb id or not.',
            }),
          ),
          hasTvdbId: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that have a tvdb id or not.',
            }),
          ),
          excludeItemIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description:
                'Optional. If specified, results will be filtered by exxcluding item ids. This allows multiple, comma delimeted.',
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
          recursive: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'When searching within folders, this determines whether or not the search will be recursive. true/false.',
            }),
          ),
          searchTerm: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional. Filter based on a search term.',
            }),
          ),
          sortOrder: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Sort Order - Ascending,Descending.',
            }),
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
                'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimeted. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
            }),
          ),
          excludeItemTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimeted.',
            }),
          ),
          includeItemTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimeted.',
            }),
          ),
          filters: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ItemFilterSchema)).annotate({
              description:
                'Optional. Specify additional filters to apply. This allows multiple, comma delimeted. Options: IsFolder, IsNotFolder, IsUnplayed, IsPlayed, IsFavorite, IsResumable, Likes, Dislikes.',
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
          imageTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ImageTypeSchema)).annotate({
              description:
                'Optional. If specified, results will be filtered based on those containing image types. This allows multiple, comma delimited.',
            }),
          ),
          sortBy: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional. Specify one or more sort orders, comma delimeted. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
            }),
          ),
          isPlayed: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that are played, or not.',
            }),
          ),
          genres: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimeted.',
            }),
          ),
          officialRatings: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimeted.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimeted.',
            }),
          ),
          years: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
              description:
                'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimeted.',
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
                'Optional. If specified, results will be filtered to include only those containing the specified person id.',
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
                'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimeted.',
            }),
          ),
          artists: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on artists. This allows multiple, pipe delimeted.',
            }),
          ),
          excludeArtistIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description:
                'Optional. If specified, results will be filtered based on artist id. This allows multiple, pipe delimeted.',
            }),
          ),
          artistIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description:
                'Optional. If specified, results will be filtered to include only those containing the specified artist id.',
            }),
          ),
          albumArtistIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description:
                'Optional. If specified, results will be filtered to include only those containing the specified album artist id.',
            }),
          ),
          contributingArtistIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description:
                'Optional. If specified, results will be filtered to include only those containing the specified contributing artist id.',
            }),
          ),
          albums: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on album. This allows multiple, pipe delimeted.',
            }),
          ),
          albumIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description:
                'Optional. If specified, results will be filtered based on album id. This allows multiple, pipe delimeted.',
            }),
          ),
          ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description:
                "Optional. If specific items are needed, specify a list of item id's to retrieve. This allows multiple, comma delimited.",
            }),
          ),
          videoTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(VideoTypeSchema)).annotate({
              description:
                'Optional filter by VideoType (videofile, dvd, bluray, iso). Allows multiple, comma delimeted.',
            }),
          ),
          minOfficialRating: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional filter by minimum official rating (PG, PG-13, TV-MA, etc).',
            }),
          ),
          isLocked: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that are locked.',
            }),
          ),
          isPlaceHolder: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that are placeholders.',
            }),
          ),
          hasOfficialRating: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that have official ratings.',
            }),
          ),
          collapseBoxSetItems: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether or not to hide items behind their boxsets.',
            }),
          ),
          minWidth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Filter by the minimum width of the item.',
            }),
          ),
          minHeight: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Filter by the minimum height of the item.',
            }),
          ),
          maxWidth: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Filter by the maximum width of the item.',
            }),
          ),
          maxHeight: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Filter by the maximum height of the item.',
            }),
          ),
          is3D: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional filter by items that are 3D, or not.',
            }),
          ),
          seriesStatus: Schema.optionalKey(
            Schema.NullOr(Schema.Array(SeriesStatusSchema)).annotate({
              description: 'Optional filter by Series Status. Allows multiple, comma delimeted.',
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
          studioIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description:
                'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimeted.',
            }),
          ),
          genreIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
              description:
                'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimeted.',
            }),
          ),
          enableTotalRecordCount: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Optional. Enable the total record count.' }),
          enableImages: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
            .annotate({ description: 'Optional, include image information in output.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItemsLatest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User id.' }),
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
          includeItemTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
            }),
          ),
          isPlayed: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Filter by items that are played, or not.',
            }),
          ),
          enableImages: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. include image information in output.',
            }),
          ),
          imageTypeLimit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. the max number of images to return, per image type.',
            }),
          ),
          enableImageTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ImageTypeSchema)).annotate({
              description: 'Optional. The image types to include in the output.',
            }),
          ),
          enableUserData: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Optional. include user data.' }),
          ),
          limit: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Return item limit.' }),
          groupItems: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Whether or not to group items into a parent container.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BaseItemDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItemsResume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The user id.' }),
          startIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The start index.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The item limit.',
            }),
          ),
          searchTerm: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The search term.' }),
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
                'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
            }),
          ),
          mediaTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Optional. Filter by MediaType. Allows multiple, comma delimited.',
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
          excludeItemTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
            }),
          ),
          includeItemTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimited.',
            }),
          ),
          enableTotalRecordCount: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Optional. Enable the total record count.' }),
          enableImages: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
            .annotate({ description: 'Optional. Include image information in output.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItemsRoot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User id.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User id.' }),
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItemsItemIdIntros: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User id.' }),
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItemsItemIdLocalTrailers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User id.' }),
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BaseItemDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdItemsItemIdRating: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User id.' }),
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
          likes: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether this M:Jellyfin.Api.Controllers.UserLibraryController.UpdateUserItemRating(System.Guid,System.Guid,System.Nullable{System.Boolean}) is likes.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserItemDataDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdItemsItemIdRating: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User id.' }),
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserItemDataDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdItemsItemIdSpecialFeatures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User id.' }),
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BaseItemDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The user id.' }),
          CurrentPassword: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the current sha1-hashed password.',
            }),
          ),
          CurrentPw: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the current plain text password.',
            }),
          ),
          NewPw: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the new plain text password.',
            }),
          ),
          ResetPassword: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Gets or sets a value indicating whether to reset the password.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPlayedItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User id.' }),
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
          datePlayed: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Optional. The date the item was played.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserItemDataDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdPlayedItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User id.' }),
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserItemDataDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPlayingItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User id.' }),
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
          mediaSourceId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The id of the MediaSource.' }),
          ),
          audioStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The audio stream index.',
            }),
          ),
          subtitleStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The subtitle stream index.',
            }),
          ),
          playMethod: Schema.optionalKey(PlayMethodSchema),
          liveStreamId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The live stream id.' }),
          ),
          playSessionId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The play session id.' }),
          ),
          canSeek: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Indicates if the client can seek.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdPlayingItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User id.' }),
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
          mediaSourceId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The id of the MediaSource.' }),
          ),
          nextMediaType: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The next media type that will play.',
            }),
          ),
          positionTicks: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({
              description:
                'Optional. The position, in ticks, where playback stopped. 1 tick = 10000 ms.',
            }),
          ),
          liveStreamId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The live stream id.' }),
          ),
          playSessionId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The play session id.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPlayingItemsItemIdProgress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User id.' }),
          itemId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Item id.' }),
          mediaSourceId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The id of the MediaSource.' }),
          ),
          positionTicks: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({
              description: 'Optional. The current position, in ticks. 1 tick = 10000 ms.',
            }),
          ),
          audioStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The audio stream index.',
            }),
          ),
          subtitleStreamIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The subtitle stream index.',
            }),
          ),
          volumeLevel: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Scale of 0-100.',
            }),
          ),
          playMethod: Schema.optionalKey(PlayMethodSchema),
          liveStreamId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The live stream id.' }),
          ),
          playSessionId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The play session id.' }),
          ),
          repeatMode: Schema.optionalKey(RepeatModeSchema),
          isPaused: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { description: 'Indicates if the player is paused.' },
          ),
          isMuted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Indicates if the player is muted.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The user id.' }),
          AccessSchedules: Schema.optionalKey(Schema.NullOr(Schema.Array(AccessScheduleSchema))),
          AuthenticationProviderId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          BlockUnratedItems: Schema.optionalKey(Schema.NullOr(Schema.Array(UnratedItemSchema))),
          BlockedChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))),
          ),
          BlockedMediaFolders: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))),
          ),
          BlockedTags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          EnableAllChannels: Schema.optionalKey(Schema.Boolean),
          EnableAllDevices: Schema.optionalKey(Schema.Boolean),
          EnableAllFolders: Schema.optionalKey(Schema.Boolean),
          EnableAudioPlaybackTranscoding: Schema.optionalKey(Schema.Boolean),
          EnableContentDeletion: Schema.optionalKey(Schema.Boolean),
          EnableContentDeletionFromFolders: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)),
          ),
          EnableContentDownloading: Schema.optionalKey(Schema.Boolean),
          EnableLiveTvAccess: Schema.optionalKey(Schema.Boolean),
          EnableLiveTvManagement: Schema.optionalKey(Schema.Boolean),
          EnableMediaConversion: Schema.optionalKey(Schema.Boolean),
          EnableMediaPlayback: Schema.optionalKey(Schema.Boolean),
          EnablePlaybackRemuxing: Schema.optionalKey(Schema.Boolean),
          EnablePublicSharing: Schema.optionalKey(Schema.Boolean),
          EnableRemoteAccess: Schema.optionalKey(Schema.Boolean),
          EnableRemoteControlOfOtherUsers: Schema.optionalKey(Schema.Boolean),
          EnableSharedDeviceControl: Schema.optionalKey(Schema.Boolean),
          EnableSyncTranscoding: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Gets or sets a value indicating whether [enable synchronize].',
            }),
          ),
          EnableUserPreferenceAccess: Schema.optionalKey(Schema.Boolean),
          EnableVideoPlaybackTranscoding: Schema.optionalKey(Schema.Boolean),
          EnabledChannels: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))),
          ),
          EnabledDevices: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          EnabledFolders: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))),
          ),
          ForceRemoteSourceTranscoding: Schema.optionalKey(Schema.Boolean),
          InvalidLoginAttemptCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          IsAdministrator: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Gets or sets a value indicating whether this instance is administrator.',
            }),
          ),
          IsDisabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Gets or sets a value indicating whether this instance is disabled.',
            }),
          ),
          IsHidden: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Gets or sets a value indicating whether this instance is hidden.',
            }),
          ),
          LoginAttemptsBeforeLockout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          MaxActiveSessions: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          MaxParentalRating: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Gets or sets the max parental rating.',
            }),
          ),
          PasswordResetProviderId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          RemoteClientBitrateLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          SyncPlayAccess: Schema.optionalKey(SyncPlayUserAccessTypeSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdSuggestions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The user id.' }),
          mediaType: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'The media types.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({ description: 'The type.' }),
          ),
          startIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The start index.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The limit.',
            }),
          ),
          enableTotalRecordCount: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether to enable the total record count.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdViews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User id.' }),
          includeExternalContent: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether or not to include external views such as channels or live tv.',
            }),
          ),
          presetViews: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({ description: 'Preset views.' }),
          ),
          includeHidden: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether or not to include hidden content.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

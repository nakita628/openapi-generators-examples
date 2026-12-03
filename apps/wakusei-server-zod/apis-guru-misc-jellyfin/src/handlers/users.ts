import { os } from '@orpc/server'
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

export const getUsers = os
  .route({
    method: 'GET',
    path: '/Users',
    tags: ['User'],
    summary: 'Gets a list of users.',
    successDescription: 'Users returned.',
  })
  .input(
    z.object({
      isHidden: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional filter by IsHidden=true or false.' }),
        )
        .exactOptional(),
      isDisabled: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional filter by IsDisabled=true or false.' }),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(UserDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersAuthenticateByName = os
  .route({
    method: 'POST',
    path: '/Users/AuthenticateByName',
    tags: ['User'],
    summary: 'Authenticates a user by name.',
    successDescription: 'User authenticated.',
  })
  .input(AuthenticateUserByNameSchema)
  .output(AuthenticationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersAuthenticateWithQuickConnect = os
  .route({
    method: 'POST',
    path: '/Users/AuthenticateWithQuickConnect',
    tags: ['User'],
    summary: 'Authenticates a user with quick connect.',
    successDescription: 'User authenticated.',
  })
  .input(QuickConnectDtoSchema)
  .output(AuthenticationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersForgotPassword = os
  .route({
    method: 'POST',
    path: '/Users/ForgotPassword',
    tags: ['User'],
    summary: 'Initiates the forgot password process for a local user.',
    successDescription: 'Password reset process started.',
  })
  .input(ForgotPasswordDtoSchema)
  .output(ForgotPasswordResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersForgotPasswordPin = os
  .route({
    method: 'POST',
    path: '/Users/ForgotPassword/Pin',
    tags: ['User'],
    summary: 'Redeems a forgot password pin.',
    successDescription: 'Pin reset process started.',
  })
  .input(z.string().nullable().meta({ description: 'The pin.' }))
  .output(PinRedeemResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMe = os
  .route({
    method: 'GET',
    path: '/Users/Me',
    tags: ['User'],
    summary: 'Gets the user based on auth token.',
    successDescription: 'User returned.',
  })
  .output(UserDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersNew = os
  .route({
    method: 'POST',
    path: '/Users/New',
    tags: ['User'],
    summary: 'Creates a user.',
    successDescription: 'User created.',
  })
  .input(CreateUserByNameSchema)
  .output(UserDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersPublic = os
  .route({
    method: 'GET',
    path: '/Users/Public',
    tags: ['User'],
    summary: 'Gets a list of publicly visible users for display on a login screen.',
    successDescription: 'Public users returned.',
  })
  .output(z.array(UserDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserId = os
  .route({
    method: 'GET',
    path: '/Users/{userId}',
    tags: ['User'],
    summary: 'Gets a user by Id.',
    successDescription: 'User returned.',
  })
  .input(z.object({ userId: z.uuid().meta({ description: 'The user id.' }) }))
  .output(UserDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserId = os
  .route({
    method: 'POST',
    path: '/Users/{userId}',
    tags: ['User'],
    summary: 'Updates a user.',
    successStatus: 204,
    successDescription: 'User updated.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/Users/{userId}',
    tags: ['User'],
    summary: 'Deletes a user.',
    successStatus: 204,
    successDescription: 'User deleted.',
  })
  .input(z.object({ userId: z.uuid().meta({ description: 'The user id.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdAuthenticate = os
  .route({
    method: 'POST',
    path: '/Users/{userId}/Authenticate',
    tags: ['User'],
    summary: 'Authenticates a user.',
    successDescription: 'User authenticated.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdConfiguration = os
  .route({
    method: 'POST',
    path: '/Users/{userId}/Configuration',
    tags: ['User'],
    summary: 'Updates a user configuration.',
    successStatus: 204,
    successDescription: 'User configuration updated.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdEasyPassword = os
  .route({
    method: 'POST',
    path: '/Users/{userId}/EasyPassword',
    tags: ['User'],
    summary: "Updates a user's easy password.",
    successStatus: 204,
    successDescription: 'Password successfully reset.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdFavoriteItemsItemId = os
  .route({
    method: 'POST',
    path: '/Users/{userId}/FavoriteItems/{itemId}',
    tags: ['UserLibrary'],
    summary: 'Marks an item as a favorite.',
    successDescription: 'Item marked as favorite.',
  })
  .input(
    z.object({
      userId: z.uuid().meta({ description: 'User id.' }),
      itemId: z.uuid().meta({ description: 'Item id.' }),
    }),
  )
  .output(UserItemDataDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdFavoriteItemsItemId = os
  .route({
    method: 'DELETE',
    path: '/Users/{userId}/FavoriteItems/{itemId}',
    tags: ['UserLibrary'],
    summary: 'Unmarks item as a favorite.',
    successDescription: 'Item unmarked as favorite.',
  })
  .input(
    z.object({
      userId: z.uuid().meta({ description: 'User id.' }),
      itemId: z.uuid().meta({ description: 'Item id.' }),
    }),
  )
  .output(UserItemDataDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdGroupingOptions = os
  .route({
    method: 'GET',
    path: '/Users/{userId}/GroupingOptions',
    tags: ['UserViews'],
    summary: 'Get user view grouping options.',
    successDescription: 'User view grouping options returned.',
  })
  .input(z.object({ userId: z.uuid().meta({ description: 'User id.' }) }))
  .output(z.array(SpecialViewOptionDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdImagesImageType = os
  .route({
    method: 'GET',
    path: '/Users/{userId}/Images/{imageType}',
    tags: ['Image'],
    summary: 'Get user profile image.',
    successDescription: 'Image stream returned.',
  })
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
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'The maximum image width to return.' }),
        )
        .exactOptional(),
      maxHeight: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'The maximum image height to return.' }),
        )
        .exactOptional(),
      percentPlayed: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .nullable()
            .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
        )
        .exactOptional(),
      unplayedCount: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. Unplayed count overlay to render.' }),
        )
        .exactOptional(),
      width: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'The fixed image width to return.' }),
        )
        .exactOptional(),
      height: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'The fixed image height to return.' }),
        )
        .exactOptional(),
      quality: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({
              description:
                'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            }),
        )
        .exactOptional(),
      cropWhitespace: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({
              description:
                'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            }),
        )
        .exactOptional(),
      addPlayedIndicator: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
        )
        .exactOptional(),
      blur: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. Blur image.' }),
        )
        .exactOptional(),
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
      imageIndex: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Image index.' }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdImagesImageType = os
  .route({
    method: 'POST',
    path: '/Users/{userId}/Images/{imageType}',
    tags: ['Image'],
    summary: 'Sets the user image.',
    successStatus: 204,
    successDescription: 'Image updated.',
  })
  .input(
    z.object({
      userId: z.uuid().meta({ description: 'User Id.' }),
      imageType: ImageTypeSchema,
      index: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: '(Unused) Image index.' }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdImagesImageType = os
  .route({
    method: 'DELETE',
    path: '/Users/{userId}/Images/{imageType}',
    tags: ['Image'],
    summary: "Delete the user's image.",
    successStatus: 204,
    successDescription: 'Image deleted.',
  })
  .input(
    z.object({
      userId: z.uuid().meta({ description: 'User Id.' }),
      imageType: ImageTypeSchema,
      index: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: '(Unused) Image index.' }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdImagesImageTypeImageIndex = os
  .route({
    method: 'GET',
    path: '/Users/{userId}/Images/{imageType}/{imageIndex}',
    tags: ['Image'],
    summary: 'Get user profile image.',
    successDescription: 'Image stream returned.',
  })
  .input(
    z.object({
      userId: z.uuid().meta({ description: 'User id.' }),
      imageType: ImageTypeSchema,
      imageIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'Image index.' }),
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
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'The maximum image width to return.' }),
        )
        .exactOptional(),
      maxHeight: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'The maximum image height to return.' }),
        )
        .exactOptional(),
      percentPlayed: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .nullable()
            .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
        )
        .exactOptional(),
      unplayedCount: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. Unplayed count overlay to render.' }),
        )
        .exactOptional(),
      width: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'The fixed image width to return.' }),
        )
        .exactOptional(),
      height: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'The fixed image height to return.' }),
        )
        .exactOptional(),
      quality: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({
              description:
                'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
            }),
        )
        .exactOptional(),
      cropWhitespace: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({
              description:
                'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
            }),
        )
        .exactOptional(),
      addPlayedIndicator: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
        )
        .exactOptional(),
      blur: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. Blur image.' }),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdImagesImageTypeIndex = os
  .route({
    method: 'POST',
    path: '/Users/{userId}/Images/{imageType}/{index}',
    tags: ['Image'],
    summary: 'Sets the user image.',
    successStatus: 204,
    successDescription: 'Image updated.',
  })
  .input(
    z.object({
      userId: z.uuid().meta({ description: 'User Id.' }),
      imageType: ImageTypeSchema,
      index: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: '(Unused) Image index.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdImagesImageTypeIndex = os
  .route({
    method: 'DELETE',
    path: '/Users/{userId}/Images/{imageType}/{index}',
    tags: ['Image'],
    summary: "Delete the user's image.",
    successStatus: 204,
    successDescription: 'Image deleted.',
  })
  .input(
    z.object({
      userId: z.uuid().meta({ description: 'User Id.' }),
      imageType: ImageTypeSchema,
      index: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: '(Unused) Image index.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdItems = os
  .route({
    method: 'GET',
    path: '/Users/{userId}/Items',
    tags: ['Items'],
    summary: 'Gets items based on a query.',
    successDescription: 'Success',
  })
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
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional filter by items with theme songs.' }),
        )
        .exactOptional(),
      hasThemeVideo: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional filter by items with theme videos.' }),
        )
        .exactOptional(),
      hasSubtitles: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional filter by items with subtitles.' }),
        )
        .exactOptional(),
      hasSpecialFeature: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional filter by items with special features.' }),
        )
        .exactOptional(),
      hasTrailer: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional filter by items with trailers.' }),
        )
        .exactOptional(),
      adjacentTo: z
        .string()
        .nullable()
        .meta({ description: 'Optional. Return items that are siblings of a supplied item.' })
        .exactOptional(),
      parentIndexNumber: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional filter by parent index number.' }),
        )
        .exactOptional(),
      hasParentalRating: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({
              description: 'Optional filter by items that have or do not have a parental rating.',
            }),
        )
        .exactOptional(),
      isHd: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional filter by items that are HD or not.' }),
        )
        .exactOptional(),
      is4K: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional filter by items that are 4K or not.' }),
        )
        .exactOptional(),
      locationTypes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(LocationTypeSchema),
            )
            .nullable()
            .meta({
              description:
                'Optional. If specified, results will be filtered based on LocationType. This allows multiple, comma delimeted.',
            }),
        )
        .exactOptional(),
      excludeLocationTypes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(LocationTypeSchema),
            )
            .nullable()
            .meta({
              description:
                'Optional. If specified, results will be filtered based on the LocationType. This allows multiple, comma delimeted.',
            }),
        )
        .exactOptional(),
      isMissing: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional filter by items that are missing episodes or not.' }),
        )
        .exactOptional(),
      isUnaired: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional filter by items that are unaired episodes or not.' }),
        )
        .exactOptional(),
      minCommunityRating: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .nullable()
            .meta({ description: 'Optional filter by minimum community rating.' }),
        )
        .exactOptional(),
      minCriticRating: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .nullable()
            .meta({ description: 'Optional filter by minimum critic rating.' }),
        )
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
          description: 'Optional. The minimum last saved date for the current user. Format = ISO.',
        })
        .exactOptional(),
      maxPremiereDate: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ description: 'Optional. The maximum premiere date. Format = ISO.' })
        .exactOptional(),
      hasOverview: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional filter by items that have an overview or not.' }),
        )
        .exactOptional(),
      hasImdbId: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional filter by items that have an imdb id or not.' }),
        )
        .exactOptional(),
      hasTmdbId: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional filter by items that have a tmdb id or not.' }),
        )
        .exactOptional(),
      hasTvdbId: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional filter by items that have a tvdb id or not.' }),
        )
        .exactOptional(),
      excludeItemIds: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.uuid()),
            )
            .nullable()
            .meta({
              description:
                'Optional. If specified, results will be filtered by exxcluding item ids. This allows multiple, comma delimeted.',
            }),
        )
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({
              description:
                'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            }),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. The maximum number of records to return.' }),
        )
        .exactOptional(),
      recursive: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({
              description:
                'When searching within folders, this determines whether or not the search will be recursive. true/false.',
            }),
        )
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
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ItemFieldsSchema),
            )
            .nullable()
            .meta({
              description:
                'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimeted. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
            }),
        )
        .exactOptional(),
      excludeItemTypes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .nullable()
            .meta({
              description:
                'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimeted.',
            }),
        )
        .exactOptional(),
      includeItemTypes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .nullable()
            .meta({
              description:
                'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimeted.',
            }),
        )
        .exactOptional(),
      filters: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ItemFilterSchema),
            )
            .nullable()
            .meta({
              description:
                'Optional. Specify additional filters to apply. This allows multiple, comma delimeted. Options: IsFolder, IsNotFolder, IsUnplayed, IsPlayed, IsFavorite, IsResumable, Likes, Dislikes.',
            }),
        )
        .exactOptional(),
      isFavorite: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional filter by items that are marked as favorite, or not.' }),
        )
        .exactOptional(),
      mediaTypes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .nullable()
            .meta({
              description: 'Optional filter by MediaType. Allows multiple, comma delimited.',
            }),
        )
        .exactOptional(),
      imageTypes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ImageTypeSchema),
            )
            .nullable()
            .meta({
              description:
                'Optional. If specified, results will be filtered based on those containing image types. This allows multiple, comma delimited.',
            }),
        )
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
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional filter by items that are played, or not.' }),
        )
        .exactOptional(),
      genres: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .nullable()
            .meta({
              description:
                'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimeted.',
            }),
        )
        .exactOptional(),
      officialRatings: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .nullable()
            .meta({
              description:
                'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimeted.',
            }),
        )
        .exactOptional(),
      tags: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .nullable()
            .meta({
              description:
                'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimeted.',
            }),
        )
        .exactOptional(),
      years: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                ),
              ),
            )
            .nullable()
            .meta({
              description:
                'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimeted.',
            }),
        )
        .exactOptional(),
      enableUserData: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional, include user data.' }),
        )
        .exactOptional(),
      imageTypeLimit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional, the max number of images to return, per image type.' }),
        )
        .exactOptional(),
      enableImageTypes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ImageTypeSchema),
            )
            .nullable()
            .meta({ description: 'Optional. The image types to include in the output.' }),
        )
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
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.uuid()),
            )
            .nullable()
            .meta({
              description:
                'Optional. If specified, results will be filtered to include only those containing the specified person id.',
            }),
        )
        .exactOptional(),
      personTypes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .nullable()
            .meta({
              description:
                'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
            }),
        )
        .exactOptional(),
      studios: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .nullable()
            .meta({
              description:
                'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimeted.',
            }),
        )
        .exactOptional(),
      artists: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .nullable()
            .meta({
              description:
                'Optional. If specified, results will be filtered based on artists. This allows multiple, pipe delimeted.',
            }),
        )
        .exactOptional(),
      excludeArtistIds: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.uuid()),
            )
            .nullable()
            .meta({
              description:
                'Optional. If specified, results will be filtered based on artist id. This allows multiple, pipe delimeted.',
            }),
        )
        .exactOptional(),
      artistIds: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.uuid()),
            )
            .nullable()
            .meta({
              description:
                'Optional. If specified, results will be filtered to include only those containing the specified artist id.',
            }),
        )
        .exactOptional(),
      albumArtistIds: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.uuid()),
            )
            .nullable()
            .meta({
              description:
                'Optional. If specified, results will be filtered to include only those containing the specified album artist id.',
            }),
        )
        .exactOptional(),
      contributingArtistIds: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.uuid()),
            )
            .nullable()
            .meta({
              description:
                'Optional. If specified, results will be filtered to include only those containing the specified contributing artist id.',
            }),
        )
        .exactOptional(),
      albums: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .nullable()
            .meta({
              description:
                'Optional. If specified, results will be filtered based on album. This allows multiple, pipe delimeted.',
            }),
        )
        .exactOptional(),
      albumIds: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.uuid()),
            )
            .nullable()
            .meta({
              description:
                'Optional. If specified, results will be filtered based on album id. This allows multiple, pipe delimeted.',
            }),
        )
        .exactOptional(),
      ids: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.uuid()),
            )
            .nullable()
            .meta({
              description:
                "Optional. If specific items are needed, specify a list of item id's to retrieve. This allows multiple, comma delimited.",
            }),
        )
        .exactOptional(),
      videoTypes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(VideoTypeSchema),
            )
            .nullable()
            .meta({
              description:
                'Optional filter by VideoType (videofile, dvd, bluray, iso). Allows multiple, comma delimeted.',
            }),
        )
        .exactOptional(),
      minOfficialRating: z
        .string()
        .nullable()
        .meta({
          description: 'Optional filter by minimum official rating (PG, PG-13, TV-MA, etc).',
        })
        .exactOptional(),
      isLocked: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional filter by items that are locked.' }),
        )
        .exactOptional(),
      isPlaceHolder: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional filter by items that are placeholders.' }),
        )
        .exactOptional(),
      hasOfficialRating: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional filter by items that have official ratings.' }),
        )
        .exactOptional(),
      collapseBoxSetItems: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Whether or not to hide items behind their boxsets.' }),
        )
        .exactOptional(),
      minWidth: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. Filter by the minimum width of the item.' }),
        )
        .exactOptional(),
      minHeight: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. Filter by the minimum height of the item.' }),
        )
        .exactOptional(),
      maxWidth: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. Filter by the maximum width of the item.' }),
        )
        .exactOptional(),
      maxHeight: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. Filter by the maximum height of the item.' }),
        )
        .exactOptional(),
      is3D: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional filter by items that are 3D, or not.' }),
        )
        .exactOptional(),
      seriesStatus: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(SeriesStatusSchema),
            )
            .nullable()
            .meta({
              description: 'Optional filter by Series Status. Allows multiple, comma delimeted.',
            }),
        )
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
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.uuid()),
            )
            .nullable()
            .meta({
              description:
                'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimeted.',
            }),
        )
        .exactOptional(),
      genreIds: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.uuid()),
            )
            .nullable()
            .meta({
              description:
                'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimeted.',
            }),
        )
        .exactOptional(),
      enableTotalRecordCount: z
        .stringbool()
        .default(true)
        .meta({ description: 'Optional. Enable the total record count.' })
        .exactOptional(),
      enableImages: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .default(true)
            .meta({ description: 'Optional, include image information in output.' }),
        )
        .exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdItemsLatest = os
  .route({
    method: 'GET',
    path: '/Users/{userId}/Items/Latest',
    tags: ['UserLibrary'],
    summary: 'Gets latest media.',
    successDescription: 'Latest media returned.',
  })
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
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ItemFieldsSchema),
            )
            .nullable()
            .meta({
              description:
                'Optional. Specify additional fields of information to return in the output.',
            }),
        )
        .exactOptional(),
      includeItemTypes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .nullable()
            .meta({
              description:
                'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
            }),
        )
        .exactOptional(),
      isPlayed: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Filter by items that are played, or not.' }),
        )
        .exactOptional(),
      enableImages: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional. include image information in output.' }),
        )
        .exactOptional(),
      imageTypeLimit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. the max number of images to return, per image type.' }),
        )
        .exactOptional(),
      enableImageTypes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ImageTypeSchema),
            )
            .nullable()
            .meta({ description: 'Optional. The image types to include in the output.' }),
        )
        .exactOptional(),
      enableUserData: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. include user data.' }),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .meta({ description: 'Return item limit.' })
        .exactOptional(),
      groupItems: z
        .stringbool()
        .default(true)
        .meta({ description: 'Whether or not to group items into a parent container.' })
        .exactOptional(),
    }),
  )
  .output(z.array(BaseItemDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdItemsResume = os
  .route({
    method: 'GET',
    path: '/Users/{userId}/Items/Resume',
    tags: ['Items'],
    summary: 'Gets items based on a query.',
    successDescription: 'Items returned.',
  })
  .input(
    z.object({
      userId: z.uuid().meta({ description: 'The user id.' }),
      startIndex: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'The start index.' }),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'The item limit.' }),
        )
        .exactOptional(),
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
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ItemFieldsSchema),
            )
            .nullable()
            .meta({
              description:
                'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
            }),
        )
        .exactOptional(),
      mediaTypes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .nullable()
            .meta({
              description: 'Optional. Filter by MediaType. Allows multiple, comma delimited.',
            }),
        )
        .exactOptional(),
      enableUserData: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
        )
        .exactOptional(),
      imageTypeLimit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. The max number of images to return, per image type.' }),
        )
        .exactOptional(),
      enableImageTypes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ImageTypeSchema),
            )
            .nullable()
            .meta({ description: 'Optional. The image types to include in the output.' }),
        )
        .exactOptional(),
      excludeItemTypes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .nullable()
            .meta({
              description:
                'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
            }),
        )
        .exactOptional(),
      includeItemTypes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .nullable()
            .meta({
              description:
                'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimited.',
            }),
        )
        .exactOptional(),
      enableTotalRecordCount: z
        .stringbool()
        .default(true)
        .meta({ description: 'Optional. Enable the total record count.' })
        .exactOptional(),
      enableImages: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .default(true)
            .meta({ description: 'Optional. Include image information in output.' }),
        )
        .exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdItemsRoot = os
  .route({
    method: 'GET',
    path: '/Users/{userId}/Items/Root',
    tags: ['UserLibrary'],
    summary: "Gets the root folder from a user's library.",
    successDescription: 'Root folder returned.',
  })
  .input(z.object({ userId: z.uuid().meta({ description: 'User id.' }) }))
  .output(BaseItemDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdItemsItemId = os
  .route({
    method: 'GET',
    path: '/Users/{userId}/Items/{itemId}',
    tags: ['UserLibrary'],
    summary: "Gets an item from a user's library.",
    successDescription: 'Item returned.',
  })
  .input(
    z.object({
      userId: z.uuid().meta({ description: 'User id.' }),
      itemId: z.uuid().meta({ description: 'Item id.' }),
    }),
  )
  .output(BaseItemDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdItemsItemIdIntros = os
  .route({
    method: 'GET',
    path: '/Users/{userId}/Items/{itemId}/Intros',
    tags: ['UserLibrary'],
    summary: 'Gets intros to play before the main media item plays.',
    successDescription: 'Intros returned.',
  })
  .input(
    z.object({
      userId: z.uuid().meta({ description: 'User id.' }),
      itemId: z.uuid().meta({ description: 'Item id.' }),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdItemsItemIdLocalTrailers = os
  .route({
    method: 'GET',
    path: '/Users/{userId}/Items/{itemId}/LocalTrailers',
    tags: ['UserLibrary'],
    summary: 'Gets local trailers for an item.',
    successDescription:
      "An Microsoft.AspNetCore.Mvc.OkResult containing the item's local trailers.",
  })
  .input(
    z.object({
      userId: z.uuid().meta({ description: 'User id.' }),
      itemId: z.uuid().meta({ description: 'Item id.' }),
    }),
  )
  .output(z.array(BaseItemDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdItemsItemIdRating = os
  .route({
    method: 'POST',
    path: '/Users/{userId}/Items/{itemId}/Rating',
    tags: ['UserLibrary'],
    summary: "Updates a user's rating for an item.",
    successDescription: 'Item rating updated.',
  })
  .input(
    z.object({
      userId: z.uuid().meta({ description: 'User id.' }),
      itemId: z.uuid().meta({ description: 'Item id.' }),
      likes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({
              description:
                'Whether this M:Jellyfin.Api.Controllers.UserLibraryController.UpdateUserItemRating(System.Guid,System.Guid,System.Nullable{System.Boolean}) is likes.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(UserItemDataDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdItemsItemIdRating = os
  .route({
    method: 'DELETE',
    path: '/Users/{userId}/Items/{itemId}/Rating',
    tags: ['UserLibrary'],
    summary: "Deletes a user's saved personal rating for an item.",
    successDescription: 'Personal rating removed.',
  })
  .input(
    z.object({
      userId: z.uuid().meta({ description: 'User id.' }),
      itemId: z.uuid().meta({ description: 'Item id.' }),
    }),
  )
  .output(UserItemDataDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdItemsItemIdSpecialFeatures = os
  .route({
    method: 'GET',
    path: '/Users/{userId}/Items/{itemId}/SpecialFeatures',
    tags: ['UserLibrary'],
    summary: 'Gets special features for an item.',
    successDescription: 'Special features returned.',
  })
  .input(
    z.object({
      userId: z.uuid().meta({ description: 'User id.' }),
      itemId: z.uuid().meta({ description: 'Item id.' }),
    }),
  )
  .output(z.array(BaseItemDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdPassword = os
  .route({
    method: 'POST',
    path: '/Users/{userId}/Password',
    tags: ['User'],
    summary: "Updates a user's password.",
    successStatus: 204,
    successDescription: 'Password successfully reset.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdPlayedItemsItemId = os
  .route({
    method: 'POST',
    path: '/Users/{userId}/PlayedItems/{itemId}',
    tags: ['Playstate'],
    summary: 'Marks an item as played for user.',
    successDescription: 'Item marked as played.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdPlayedItemsItemId = os
  .route({
    method: 'DELETE',
    path: '/Users/{userId}/PlayedItems/{itemId}',
    tags: ['Playstate'],
    summary: 'Marks an item as unplayed for user.',
    successDescription: 'Item marked as unplayed.',
  })
  .input(
    z.object({
      userId: z.uuid().meta({ description: 'User id.' }),
      itemId: z.uuid().meta({ description: 'Item id.' }),
    }),
  )
  .output(UserItemDataDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdPlayingItemsItemId = os
  .route({
    method: 'POST',
    path: '/Users/{userId}/PlayingItems/{itemId}',
    tags: ['Playstate'],
    summary: 'Reports that a user has begun playing an item.',
    successStatus: 204,
    successDescription: 'Play start recorded.',
  })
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
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'The audio stream index.' }),
        )
        .exactOptional(),
      subtitleStreamIndex: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'The subtitle stream index.' }),
        )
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
        .stringbool()
        .default(false)
        .meta({ description: 'Indicates if the client can seek.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdPlayingItemsItemId = os
  .route({
    method: 'DELETE',
    path: '/Users/{userId}/PlayingItems/{itemId}',
    tags: ['Playstate'],
    summary: 'Reports that a user has stopped playing an item.',
    successStatus: 204,
    successDescription: 'Playback stop recorded.',
  })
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
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.coerce
            .bigint()
            .pipe(z.int64())
            .nullable()
            .meta({
              description:
                'Optional. The position, in ticks, where playback stopped. 1 tick = 10000 ms.',
            }),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdPlayingItemsItemIdProgress = os
  .route({
    method: 'POST',
    path: '/Users/{userId}/PlayingItems/{itemId}/Progress',
    tags: ['Playstate'],
    summary: "Reports a user's playback progress.",
    successStatus: 204,
    successDescription: 'Play progress recorded.',
  })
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
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.coerce
            .bigint()
            .pipe(z.int64())
            .nullable()
            .meta({ description: 'Optional. The current position, in ticks. 1 tick = 10000 ms.' }),
        )
        .exactOptional(),
      audioStreamIndex: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'The audio stream index.' }),
        )
        .exactOptional(),
      subtitleStreamIndex: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'The subtitle stream index.' }),
        )
        .exactOptional(),
      volumeLevel: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Scale of 0-100.' }),
        )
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
      repeatMode: RepeatModeSchema.exactOptional(),
      isPaused: z
        .stringbool()
        .default(false)
        .meta({ description: 'Indicates if the player is paused.' })
        .exactOptional(),
      isMuted: z
        .stringbool()
        .default(false)
        .meta({ description: 'Indicates if the player is muted.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdPolicy = os
  .route({
    method: 'POST',
    path: '/Users/{userId}/Policy',
    tags: ['User'],
    summary: 'Updates a user policy.',
    successStatus: 204,
    successDescription: 'User policy updated.',
  })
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
        .meta({ description: 'Gets or sets a value indicating whether this instance is disabled.' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdSuggestions = os
  .route({
    method: 'GET',
    path: '/Users/{userId}/Suggestions',
    tags: ['Suggestions'],
    summary: 'Gets suggestions.',
    successDescription: 'Suggestions returned.',
  })
  .input(
    z.object({
      userId: z.uuid().meta({ description: 'The user id.' }),
      mediaType: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .nullable()
            .meta({ description: 'The media types.' }),
        )
        .exactOptional(),
      type: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .nullable()
            .meta({ description: 'The type.' }),
        )
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. The start index.' }),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. The limit.' }),
        )
        .exactOptional(),
      enableTotalRecordCount: z
        .stringbool()
        .default(false)
        .meta({ description: 'Whether to enable the total record count.' })
        .exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdViews = os
  .route({
    method: 'GET',
    path: '/Users/{userId}/Views',
    tags: ['UserViews'],
    summary: 'Get user views.',
    successDescription: 'User views returned.',
  })
  .input(
    z.object({
      userId: z.uuid().meta({ description: 'User id.' }),
      includeExternalContent: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({
              description: 'Whether or not to include external views such as channels or live tv.',
            }),
        )
        .exactOptional(),
      presetViews: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .nullable()
            .meta({ description: 'Preset views.' }),
        )
        .exactOptional(),
      includeHidden: z
        .stringbool()
        .default(false)
        .meta({ description: 'Whether or not to include hidden content.' })
        .exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

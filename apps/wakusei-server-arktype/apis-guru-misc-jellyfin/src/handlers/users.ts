import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'isHidden?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional filter by IsHidden=true or false.'),
      ),
      'isDisabled?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional filter by IsDisabled=true or false.'),
      ),
    }),
  )
  .output(type(UserDtoSchema).array())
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
  .input(type('string | null').describe('The pin.'))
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
  .output(type(UserDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserId = os
  .route({
    method: 'GET',
    path: '/Users/{userId}',
    tags: ['User'],
    summary: 'Gets a user by Id.',
    successDescription: 'User returned.',
  })
  .input(type({ userId: type('string.uuid').describe('The user id.') }))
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
    type({
      userId: type('string.uuid').describe('The user id.'),
      'Configuration?': UserConfigurationSchema,
      'EnableAutoLogin?': type('boolean | null').describe(
        'Gets or sets whether async login is enabled or not.',
      ),
      'HasConfiguredEasyPassword?': type('boolean').describe(
        'Gets or sets a value indicating whether this instance has configured easy password.',
      ),
      'HasConfiguredPassword?': type('boolean').describe(
        'Gets or sets a value indicating whether this instance has configured password.',
      ),
      'HasPassword?': type('boolean').describe(
        'Gets or sets a value indicating whether this instance has password.',
      ),
      'Id?': type('string.uuid').describe('Gets or sets the id.'),
      'LastActivityDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Gets or sets the last activity date.'),
      'LastLoginDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Gets or sets the last login date.'),
      'Name?': type('string | null').describe('Gets or sets the name.'),
      'Policy?': UserPolicySchema,
      'PrimaryImageAspectRatio?': type('number | null').describe(
        'Gets or sets the primary image aspect ratio.',
      ),
      'PrimaryImageTag?': type('string | null').describe('Gets or sets the primary image tag.'),
      'ServerId?': type('string | null').describe('Gets or sets the server identifier.'),
      'ServerName?': type('string | null').describe(
        'Gets or sets the name of the server.\r\nThis is not used by the server and is for client-side usage only.',
      ),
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
  .input(type({ userId: type('string.uuid').describe('The user id.') }))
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
    type({
      userId: type('string.uuid').describe('The user id.'),
      pw: type('string').describe('The password as plain text.'),
      'password?': type('string | null').describe('The password sha1-hash.'),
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
    type({
      userId: type('string.uuid').describe('The user id.'),
      'AudioLanguagePreference?': type('string | null').describe(
        'Gets or sets the audio language preference.',
      ),
      'DisplayCollectionsView?': type('boolean'),
      'DisplayMissingEpisodes?': type('boolean'),
      'EnableLocalPassword?': type('boolean'),
      'EnableNextEpisodeAutoPlay?': type('boolean'),
      'GroupedFolders?': type('string[] | null'),
      'HidePlayedInLatest?': type('boolean'),
      'LatestItemsExcludes?': type('string[] | null'),
      'MyMediaExcludes?': type('string[] | null'),
      'OrderedViews?': type('string[] | null'),
      'PlayDefaultAudioTrack?': type('boolean').describe(
        'Gets or sets a value indicating whether [play default audio track].',
      ),
      'RememberAudioSelections?': type('boolean'),
      'RememberSubtitleSelections?': type('boolean'),
      'SubtitleLanguagePreference?': type('string | null').describe(
        'Gets or sets the subtitle language preference.',
      ),
      'SubtitleMode?': SubtitlePlaybackModeSchema,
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
    type({
      userId: type('string.uuid').describe('The user id.'),
      'NewPassword?': type('string | null').describe('Gets or sets the new sha1-hashed password.'),
      'NewPw?': type('string | null').describe('Gets or sets the new password.'),
      'ResetPassword?': type('boolean').describe(
        'Gets or sets a value indicating whether to reset the password.',
      ),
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
    type({
      userId: type('string.uuid').describe('User id.'),
      itemId: type('string.uuid').describe('Item id.'),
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
    type({
      userId: type('string.uuid').describe('User id.'),
      itemId: type('string.uuid').describe('Item id.'),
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
  .input(type({ userId: type('string.uuid').describe('User id.') }))
  .output(type(SpecialViewOptionDtoSchema).array())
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
    type({
      userId: type('string.uuid').describe('User id.'),
      imageType: ImageTypeSchema,
      'tag?': type('string | null').describe(
        'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      ),
      'format?': ImageFormatSchema,
      'maxWidth?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('The maximum image width to return.'),
      ),
      'maxHeight?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('The maximum image height to return.'),
      ),
      'percentPlayed?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        )
          .or('null')
          .describe('Optional. Percent to render for the percent played overlay.'),
      ),
      'unplayedCount?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Optional. Unplayed count overlay to render.'),
      ),
      'width?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('The fixed image width to return.'),
      ),
      'height?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('The fixed image height to return.'),
      ),
      'quality?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe(
            'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          ),
      ),
      'cropWhitespace?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe(
            'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          ),
      ),
      'addPlayedIndicator?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Add a played indicator.'),
      ),
      'blur?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Optional. Blur image.'),
      ),
      'backgroundColor?': type('string | null').describe(
        'Optional. Apply a background color for transparent images.',
      ),
      'foregroundLayer?': type('string | null').describe(
        'Optional. Apply a foreground layer on top of the image.',
      ),
      'imageIndex?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Image index.'),
      ),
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
    type({
      userId: type('string.uuid').describe('User Id.'),
      imageType: ImageTypeSchema,
      'index?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('(Unused) Image index.'),
      ),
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
    type({
      userId: type('string.uuid').describe('User Id.'),
      imageType: ImageTypeSchema,
      'index?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('(Unused) Image index.'),
      ),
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
    type({
      userId: type('string.uuid').describe('User id.'),
      imageType: ImageTypeSchema,
      imageIndex: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Image index.'),
      'tag?': type('string | null').describe(
        'Optional. Supply the cache tag from the item object to receive strong caching headers.',
      ),
      'format?': ImageFormatSchema,
      'maxWidth?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('The maximum image width to return.'),
      ),
      'maxHeight?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('The maximum image height to return.'),
      ),
      'percentPlayed?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        )
          .or('null')
          .describe('Optional. Percent to render for the percent played overlay.'),
      ),
      'unplayedCount?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Optional. Unplayed count overlay to render.'),
      ),
      'width?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('The fixed image width to return.'),
      ),
      'height?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('The fixed image height to return.'),
      ),
      'quality?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe(
            'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
          ),
      ),
      'cropWhitespace?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe(
            'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          ),
      ),
      'addPlayedIndicator?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Add a played indicator.'),
      ),
      'blur?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Optional. Blur image.'),
      ),
      'backgroundColor?': type('string | null').describe(
        'Optional. Apply a background color for transparent images.',
      ),
      'foregroundLayer?': type('string | null').describe(
        'Optional. Apply a foreground layer on top of the image.',
      ),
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
    type({
      userId: type('string.uuid').describe('User Id.'),
      imageType: ImageTypeSchema,
      index: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('(Unused) Image index.'),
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
    type({
      userId: type('string.uuid').describe('User Id.'),
      imageType: ImageTypeSchema,
      index: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('(Unused) Image index.'),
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
    type({
      userId: type('string.uuid').describe('The user id supplied as query parameter.'),
      'maxOfficialRating?': type('string | null').describe(
        'Optional filter by maximum official rating (PG, PG-13, TV-MA, etc).',
      ),
      'hasThemeSong?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional filter by items with theme songs.'),
      ),
      'hasThemeVideo?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional filter by items with theme videos.'),
      ),
      'hasSubtitles?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional filter by items with subtitles.'),
      ),
      'hasSpecialFeature?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional filter by items with special features.'),
      ),
      'hasTrailer?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional filter by items with trailers.'),
      ),
      'adjacentTo?': type('string | null').describe(
        'Optional. Return items that are siblings of a supplied item.',
      ),
      'parentIndexNumber?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Optional filter by parent index number.'),
      ),
      'hasParentalRating?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional filter by items that have or do not have a parental rating.'),
      ),
      'isHd?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional filter by items that are HD or not.'),
      ),
      'is4K?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional filter by items that are 4K or not.'),
      ),
      'locationTypes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(LocationTypeSchema).array(),
          ),
        )
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on LocationType. This allows multiple, comma delimeted.',
          ),
      ),
      'excludeLocationTypes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(LocationTypeSchema).array(),
          ),
        )
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on the LocationType. This allows multiple, comma delimeted.',
          ),
      ),
      'isMissing?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional filter by items that are missing episodes or not.'),
      ),
      'isUnaired?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional filter by items that are unaired episodes or not.'),
      ),
      'minCommunityRating?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        )
          .or('null')
          .describe('Optional filter by minimum community rating.'),
      ),
      'minCriticRating?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        )
          .or('null')
          .describe('Optional filter by minimum critic rating.'),
      ),
      'minPremiereDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Optional. The minimum premiere date. Format = ISO.'),
      'minDateLastSaved?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Optional. The minimum last saved date. Format = ISO.'),
      'minDateLastSavedForUser?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Optional. The minimum last saved date for the current user. Format = ISO.'),
      'maxPremiereDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Optional. The maximum premiere date. Format = ISO.'),
      'hasOverview?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional filter by items that have an overview or not.'),
      ),
      'hasImdbId?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional filter by items that have an imdb id or not.'),
      ),
      'hasTmdbId?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional filter by items that have a tmdb id or not.'),
      ),
      'hasTvdbId?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional filter by items that have a tvdb id or not.'),
      ),
      'excludeItemIds?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string.uuid[]'),
        )
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered by exxcluding item ids. This allows multiple, comma delimeted.',
          ),
      ),
      'startIndex?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe(
            'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          ),
      ),
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Optional. The maximum number of records to return.'),
      ),
      'recursive?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe(
            'When searching within folders, this determines whether or not the search will be recursive. true/false.',
          ),
      ),
      'searchTerm?': type('string | null').describe('Optional. Filter based on a search term.'),
      'sortOrder?': type('string | null').describe('Sort Order - Ascending,Descending.'),
      'parentId?': type('string.uuid | null').describe(
        'Specify this to localize the search to a specific item or folder. Omit to use the root.',
      ),
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ItemFieldsSchema).array(),
          ),
        )
          .or('null')
          .describe(
            'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimeted. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
          ),
      ),
      'excludeItemTypes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimeted.',
          ),
      ),
      'includeItemTypes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimeted.',
          ),
      ),
      'filters?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ItemFilterSchema).array(),
          ),
        )
          .or('null')
          .describe(
            'Optional. Specify additional filters to apply. This allows multiple, comma delimeted. Options: IsFolder, IsNotFolder, IsUnplayed, IsPlayed, IsFavorite, IsResumable, Likes, Dislikes.',
          ),
      ),
      'isFavorite?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional filter by items that are marked as favorite, or not.'),
      ),
      'mediaTypes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe('Optional filter by MediaType. Allows multiple, comma delimited.'),
      ),
      'imageTypes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ImageTypeSchema).array(),
          ),
        )
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on those containing image types. This allows multiple, comma delimited.',
          ),
      ),
      'sortBy?': type('string | null').describe(
        'Optional. Specify one or more sort orders, comma delimeted. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
      ),
      'isPlayed?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional filter by items that are played, or not.'),
      ),
      'genres?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimeted.',
          ),
      ),
      'officialRatings?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimeted.',
          ),
      ),
      'tags?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimeted.',
          ),
      ),
      'years?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            ).array(),
          ),
        )
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimeted.',
          ),
      ),
      'enableUserData?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional, include user data.'),
      ),
      'imageTypeLimit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Optional, the max number of images to return, per image type.'),
      ),
      'enableImageTypes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ImageTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Optional. The image types to include in the output.'),
      ),
      'person?': type('string | null').describe(
        'Optional. If specified, results will be filtered to include only those containing the specified person.',
      ),
      'personIds?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string.uuid[]'),
        )
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered to include only those containing the specified person id.',
          ),
      ),
      'personTypes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe(
            'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
          ),
      ),
      'studios?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimeted.',
          ),
      ),
      'artists?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on artists. This allows multiple, pipe delimeted.',
          ),
      ),
      'excludeArtistIds?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string.uuid[]'),
        )
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on artist id. This allows multiple, pipe delimeted.',
          ),
      ),
      'artistIds?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string.uuid[]'),
        )
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered to include only those containing the specified artist id.',
          ),
      ),
      'albumArtistIds?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string.uuid[]'),
        )
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered to include only those containing the specified album artist id.',
          ),
      ),
      'contributingArtistIds?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string.uuid[]'),
        )
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered to include only those containing the specified contributing artist id.',
          ),
      ),
      'albums?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on album. This allows multiple, pipe delimeted.',
          ),
      ),
      'albumIds?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string.uuid[]'),
        )
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on album id. This allows multiple, pipe delimeted.',
          ),
      ),
      'ids?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string.uuid[]'),
        )
          .or('null')
          .describe(
            "Optional. If specific items are needed, specify a list of item id's to retrieve. This allows multiple, comma delimited.",
          ),
      ),
      'videoTypes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoTypeSchema).array(),
          ),
        )
          .or('null')
          .describe(
            'Optional filter by VideoType (videofile, dvd, bluray, iso). Allows multiple, comma delimeted.',
          ),
      ),
      'minOfficialRating?': type('string | null').describe(
        'Optional filter by minimum official rating (PG, PG-13, TV-MA, etc).',
      ),
      'isLocked?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional filter by items that are locked.'),
      ),
      'isPlaceHolder?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional filter by items that are placeholders.'),
      ),
      'hasOfficialRating?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional filter by items that have official ratings.'),
      ),
      'collapseBoxSetItems?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Whether or not to hide items behind their boxsets.'),
      ),
      'minWidth?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Optional. Filter by the minimum width of the item.'),
      ),
      'minHeight?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Optional. Filter by the minimum height of the item.'),
      ),
      'maxWidth?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Optional. Filter by the maximum width of the item.'),
      ),
      'maxHeight?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Optional. Filter by the maximum height of the item.'),
      ),
      'is3D?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional filter by items that are 3D, or not.'),
      ),
      'seriesStatus?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(SeriesStatusSchema).array(),
          ),
        )
          .or('null')
          .describe('Optional filter by Series Status. Allows multiple, comma delimeted.'),
      ),
      'nameStartsWithOrGreater?': type('string | null').describe(
        'Optional filter by items whose name is sorted equally or greater than a given input string.',
      ),
      'nameStartsWith?': type('string | null').describe(
        'Optional filter by items whose name is sorted equally than a given input string.',
      ),
      'nameLessThan?': type('string | null').describe(
        'Optional filter by items whose name is equally or lesser than a given input string.',
      ),
      'studioIds?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string.uuid[]'),
        )
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimeted.',
          ),
      ),
      'genreIds?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string.uuid[]'),
        )
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimeted.',
          ),
      ),
      'enableTotalRecordCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Optional. Enable the total record count.'),
      'enableImages?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional, include image information in output.'),
      ),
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
    type({
      userId: type('string.uuid').describe('User id.'),
      'parentId?': type('string.uuid | null').describe(
        'Specify this to localize the search to a specific item or folder. Omit to use the root.',
      ),
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ItemFieldsSchema).array(),
          ),
        )
          .or('null')
          .describe('Optional. Specify additional fields of information to return in the output.'),
      ),
      'includeItemTypes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
          ),
      ),
      'isPlayed?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Filter by items that are played, or not.'),
      ),
      'enableImages?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. include image information in output.'),
      ),
      'imageTypeLimit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Optional. the max number of images to return, per image type.'),
      ),
      'enableImageTypes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ImageTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Optional. The image types to include in the output.'),
      ),
      'enableUserData?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. include user data.'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Return item limit.'),
      'groupItems?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether or not to group items into a parent container.'),
    }),
  )
  .output(type(BaseItemDtoSchema).array())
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
    type({
      userId: type('string.uuid').describe('The user id.'),
      'startIndex?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('The start index.'),
      ),
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('The item limit.'),
      ),
      'searchTerm?': type('string | null').describe('The search term.'),
      'parentId?': type('string.uuid | null').describe(
        'Specify this to localize the search to a specific item or folder. Omit to use the root.',
      ),
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ItemFieldsSchema).array(),
          ),
        )
          .or('null')
          .describe(
            'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
          ),
      ),
      'mediaTypes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe('Optional. Filter by MediaType. Allows multiple, comma delimited.'),
      ),
      'enableUserData?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Include user data.'),
      ),
      'imageTypeLimit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Optional. The max number of images to return, per image type.'),
      ),
      'enableImageTypes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ImageTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Optional. The image types to include in the output.'),
      ),
      'excludeItemTypes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
          ),
      ),
      'includeItemTypes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimited.',
          ),
      ),
      'enableTotalRecordCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Optional. Enable the total record count.'),
      'enableImages?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Include image information in output.'),
      ),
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
  .input(type({ userId: type('string.uuid').describe('User id.') }))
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
    type({
      userId: type('string.uuid').describe('User id.'),
      itemId: type('string.uuid').describe('Item id.'),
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
    type({
      userId: type('string.uuid').describe('User id.'),
      itemId: type('string.uuid').describe('Item id.'),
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
    type({
      userId: type('string.uuid').describe('User id.'),
      itemId: type('string.uuid').describe('Item id.'),
    }),
  )
  .output(type(BaseItemDtoSchema).array())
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
    type({
      userId: type('string.uuid').describe('User id.'),
      itemId: type('string.uuid').describe('Item id.'),
      'likes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe(
            'Whether this M:Jellyfin.Api.Controllers.UserLibraryController.UpdateUserItemRating(System.Guid,System.Guid,System.Nullable{System.Boolean}) is likes.',
          ),
      ),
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
    type({
      userId: type('string.uuid').describe('User id.'),
      itemId: type('string.uuid').describe('Item id.'),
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
    type({
      userId: type('string.uuid').describe('User id.'),
      itemId: type('string.uuid').describe('Item id.'),
    }),
  )
  .output(type(BaseItemDtoSchema).array())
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
    type({
      userId: type('string.uuid').describe('The user id.'),
      'CurrentPassword?': type('string | null').describe(
        'Gets or sets the current sha1-hashed password.',
      ),
      'CurrentPw?': type('string | null').describe('Gets or sets the current plain text password.'),
      'NewPw?': type('string | null').describe('Gets or sets the new plain text password.'),
      'ResetPassword?': type('boolean').describe(
        'Gets or sets a value indicating whether to reset the password.',
      ),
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
    type({
      userId: type('string.uuid').describe('User id.'),
      itemId: type('string.uuid').describe('Item id.'),
      'datePlayed?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Optional. The date the item was played.'),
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
    type({
      userId: type('string.uuid').describe('User id.'),
      itemId: type('string.uuid').describe('Item id.'),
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
    type({
      userId: type('string.uuid').describe('User id.'),
      itemId: type('string.uuid').describe('Item id.'),
      'mediaSourceId?': type('string | null').describe('The id of the MediaSource.'),
      'audioStreamIndex?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('The audio stream index.'),
      ),
      'subtitleStreamIndex?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('The subtitle stream index.'),
      ),
      'playMethod?': PlayMethodSchema,
      'liveStreamId?': type('string | null').describe('The live stream id.'),
      'playSessionId?': type('string | null').describe('The play session id.'),
      'canSeek?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Indicates if the client can seek.'),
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
    type({
      userId: type('string.uuid').describe('User id.'),
      itemId: type('string.uuid').describe('Item id.'),
      'mediaSourceId?': type('string | null').describe('The id of the MediaSource.'),
      'nextMediaType?': type('string | null').describe('The next media type that will play.'),
      'positionTicks?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Optional. The position, in ticks, where playback stopped. 1 tick = 10000 ms.'),
      ),
      'liveStreamId?': type('string | null').describe('The live stream id.'),
      'playSessionId?': type('string | null').describe('The play session id.'),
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
    type({
      userId: type('string.uuid').describe('User id.'),
      itemId: type('string.uuid').describe('Item id.'),
      'mediaSourceId?': type('string | null').describe('The id of the MediaSource.'),
      'positionTicks?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Optional. The current position, in ticks. 1 tick = 10000 ms.'),
      ),
      'audioStreamIndex?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('The audio stream index.'),
      ),
      'subtitleStreamIndex?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('The subtitle stream index.'),
      ),
      'volumeLevel?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Scale of 0-100.'),
      ),
      'playMethod?': PlayMethodSchema,
      'liveStreamId?': type('string | null').describe('The live stream id.'),
      'playSessionId?': type('string | null').describe('The play session id.'),
      'repeatMode?': RepeatModeSchema,
      'isPaused?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Indicates if the player is paused.'),
      'isMuted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Indicates if the player is muted.'),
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
    type({
      userId: type('string.uuid').describe('The user id.'),
      'AccessSchedules?': type(type(AccessScheduleSchema).array()).or('null'),
      'AuthenticationProviderId?': type('string | null'),
      'BlockUnratedItems?': type(type(UnratedItemSchema).array()).or('null'),
      'BlockedChannels?': type('string.uuid[] | null'),
      'BlockedMediaFolders?': type('string.uuid[] | null'),
      'BlockedTags?': type('string[] | null'),
      'EnableAllChannels?': type('boolean'),
      'EnableAllDevices?': type('boolean'),
      'EnableAllFolders?': type('boolean'),
      'EnableAudioPlaybackTranscoding?': type('boolean'),
      'EnableContentDeletion?': type('boolean'),
      'EnableContentDeletionFromFolders?': type('string[] | null'),
      'EnableContentDownloading?': type('boolean'),
      'EnableLiveTvAccess?': type('boolean'),
      'EnableLiveTvManagement?': type('boolean'),
      'EnableMediaConversion?': type('boolean'),
      'EnableMediaPlayback?': type('boolean'),
      'EnablePlaybackRemuxing?': type('boolean'),
      'EnablePublicSharing?': type('boolean'),
      'EnableRemoteAccess?': type('boolean'),
      'EnableRemoteControlOfOtherUsers?': type('boolean'),
      'EnableSharedDeviceControl?': type('boolean'),
      'EnableSyncTranscoding?': type('boolean').describe(
        'Gets or sets a value indicating whether [enable synchronize].',
      ),
      'EnableUserPreferenceAccess?': type('boolean'),
      'EnableVideoPlaybackTranscoding?': type('boolean'),
      'EnabledChannels?': type('string.uuid[] | null'),
      'EnabledDevices?': type('string[] | null'),
      'EnabledFolders?': type('string.uuid[] | null'),
      'ForceRemoteSourceTranscoding?': type('boolean'),
      'InvalidLoginAttemptCount?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'IsAdministrator?': type('boolean').describe(
        'Gets or sets a value indicating whether this instance is administrator.',
      ),
      'IsDisabled?': type('boolean').describe(
        'Gets or sets a value indicating whether this instance is disabled.',
      ),
      'IsHidden?': type('boolean').describe(
        'Gets or sets a value indicating whether this instance is hidden.',
      ),
      'LoginAttemptsBeforeLockout?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'MaxActiveSessions?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'MaxParentalRating?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe('Gets or sets the max parental rating.'),
      'PasswordResetProviderId?': type('string | null'),
      'RemoteClientBitrateLimit?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ),
      'SyncPlayAccess?': SyncPlayUserAccessTypeSchema,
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
    type({
      userId: type('string.uuid').describe('The user id.'),
      'mediaType?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe('The media types.'),
      ),
      'type?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe('The type.'),
      ),
      'startIndex?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Optional. The start index.'),
      ),
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Optional. The limit.'),
      ),
      'enableTotalRecordCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether to enable the total record count.'),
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
    type({
      userId: type('string.uuid').describe('User id.'),
      'includeExternalContent?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Whether or not to include external views such as channels or live tv.'),
      ),
      'presetViews?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe('Preset views.'),
      ),
      'includeHidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether or not to include hidden content.'),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  MediaInfoSchema,
  MediaRequestSchema,
  NotificationAgentTypesSchema,
  PageInfoSchema,
  UserSchema,
  UserSettingsNotificationsSchema,
} from '../components'

export const getUser = os
  .route({
    method: 'GET',
    path: '/user',
    tags: ['users'],
    summary: 'Get all users',
    description: 'Returns all users in a JSON object.',
    successDescription: 'A JSON array of all users',
  })
  .input(
    type({
      'take?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'skip?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'sort?': type("'created' | 'updated' | 'requests' | 'displayname'"),
    }),
  )
  .output(type({ 'pageInfo?': PageInfoSchema, 'results?': type(UserSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUser = os
  .route({
    method: 'POST',
    path: '/user',
    tags: ['users'],
    summary: 'Create new user',
    description: 'Creates a new user. Requires the `MANAGE_USERS` permission.\n',
    successStatus: 201,
    successDescription: 'The created user',
  })
  .input(type({ 'email?': 'string', 'username?': 'string', 'permissions?': 'number' }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUser = os
  .route({
    method: 'PUT',
    path: '/user',
    tags: ['users'],
    summary: 'Update batch of users',
    description:
      "Update users with given IDs with provided values in request `body.settings`. You cannot update users' Plex tokens through this request.\n\nRequires the `MANAGE_USERS` permission.\n",
    successDescription: 'Successfully updated user details',
  })
  .input(type({ 'ids?': 'number.integer[]', 'permissions?': 'number.integer' }))
  .output(type(UserSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserImportFromPlex = os
  .route({
    method: 'POST',
    path: '/user/import-from-plex',
    tags: ['users'],
    summary: 'Import all users from Plex',
    description:
      'Fetches and imports users from the Plex server. If a list of Plex IDs is provided in the request body, only the specified users will be imported. Otherwise, all users will be imported.\n\nRequires the `MANAGE_USERS` permission.\n',
    successStatus: 201,
    successDescription: 'A list of the newly created users',
  })
  .input(type({ 'plexIds?': 'string[]' }))
  .output(type(UserSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserRegisterPushSubscription = os
  .route({
    method: 'POST',
    path: '/user/registerPushSubscription',
    tags: ['users'],
    summary: 'Register a web push /user/registerPushSubscription',
    description: 'Registers a web push subscription for the logged-in user',
    successStatus: 204,
    successDescription: 'Successfully registered push subscription',
  })
  .input(type({ endpoint: 'string', auth: 'string', p256dh: 'string', 'userAgent?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIdPushSubscriptions = os
  .route({
    method: 'GET',
    path: '/user/{userId}/pushSubscriptions',
    tags: ['users'],
    summary: 'Get all web push notification settings for a user',
    description: 'Returns all web push notification settings for a user in a JSON object.\n',
    successDescription: 'User web push notification settings in JSON',
  })
  .input(
    type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({ 'endpoint?': 'string', 'p256dh?': 'string', 'auth?': 'string', 'userAgent?': 'string' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIdPushSubscriptionEndpoint = os
  .route({
    method: 'GET',
    path: '/user/{userId}/pushSubscription/{endpoint}',
    tags: ['users'],
    summary: 'Get web push notification settings for a user',
    description: 'Returns web push notification settings for a user in a JSON object.\n',
    successDescription: 'User web push notification settings in JSON',
  })
  .input(
    type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      endpoint: type('string'),
    }),
  )
  .output(
    type({ 'endpoint?': 'string', 'p256dh?': 'string', 'auth?': 'string', 'userAgent?': 'string' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIdPushSubscriptionEndpoint = os
  .route({
    method: 'DELETE',
    path: '/user/{userId}/pushSubscription/{endpoint}',
    tags: ['users'],
    summary: 'Delete user push subscription by key',
    description: 'Deletes the user push subscription with the provided key.',
    successStatus: 204,
    successDescription: 'Successfully removed user push subscription',
  })
  .input(
    type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      endpoint: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserId = os
  .route({
    method: 'GET',
    path: '/user/{userId}',
    tags: ['users'],
    summary: 'Get user by ID',
    description:
      'Retrieves user details in a JSON object. Requires the `MANAGE_USERS` permission.\n',
    successDescription: 'Users details in JSON',
  })
  .input(
    type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserId = os
  .route({
    method: 'PUT',
    path: '/user/{userId}',
    tags: ['users'],
    summary: 'Update a user by user ID',
    description:
      "Update a user with the provided values. You cannot update a user's Plex token through this request.\n\nRequires the `MANAGE_USERS` permission.\n",
    successDescription: 'Successfully updated user details',
  })
  .input(
    type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      id: type('number.integer'),
      email: type('string'),
      'username?': type('string'),
      'plexToken?': type('string'),
      'plexUsername?': type('string'),
      'userType?': type('number.integer'),
      'permissions?': type('number'),
      'avatar?': type('string'),
      createdAt: type('string'),
      updatedAt: type('string'),
      'requestCount?': type('number'),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserId = os
  .route({
    method: 'DELETE',
    path: '/user/{userId}',
    tags: ['users'],
    summary: 'Delete user by ID',
    description:
      'Deletes the user with the provided userId. Requires the `MANAGE_USERS` permission.',
    successDescription: 'User successfully deleted',
  })
  .input(
    type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIdRequests = os
  .route({
    method: 'GET',
    path: '/user/{userId}/requests',
    tags: ['users'],
    summary: 'Get requests for a specific user',
    description: "Retrieves a user's requests in a JSON object.\n",
    successDescription: "User's requests returned",
  })
  .input(
    type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'take?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'skip?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
    }),
  )
  .output(type({ 'pageInfo?': PageInfoSchema, 'results?': type(MediaRequestSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIdQuota = os
  .route({
    method: 'GET',
    path: '/user/{userId}/quota',
    tags: ['users'],
    summary: 'Get quotas for a specific user',
    description:
      'Returns quota details for a user in a JSON object. Requires `MANAGE_USERS` permission if viewing other users.\n',
    successDescription: 'User quota details in JSON',
  })
  .input(
    type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      'movie?': type({
        'days?': 'number',
        'limit?': 'number',
        'used?': 'number',
        'remaining?': 'number',
        'restricted?': 'boolean',
      }),
      'tv?': type({
        'days?': 'number',
        'limit?': 'number',
        'used?': 'number',
        'remaining?': 'number',
        'restricted?': 'boolean',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIdWatchlist = os
  .route({
    method: 'GET',
    path: '/user/{userId}/watchlist',
    tags: ['users'],
    summary: 'Get the Plex watchlist for a specific user',
    description: "Retrieves a user's Plex Watchlist in a JSON object.\n",
    successDescription: 'Watchlist data returned',
  })
  .input(
    type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      'page?': 'number',
      'totalPages?': 'number',
      'totalResults?': 'number',
      'results?': type(
        type({
          'tmdbId?': 'number',
          'ratingKey?': 'string',
          'type?': 'string',
          'title?': 'string',
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIdSettingsMain = os
  .route({
    method: 'GET',
    path: '/user/{userId}/settings/main',
    tags: ['users'],
    summary: 'Get general settings for a user',
    description:
      'Returns general settings for a specific user. Requires `MANAGE_USERS` permission if viewing other users.',
    successDescription: 'User general settings returned',
  })
  .input(
    type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(type({ 'username?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIdSettingsMain = os
  .route({
    method: 'POST',
    path: '/user/{userId}/settings/main',
    tags: ['users'],
    summary: 'Update general settings for a user',
    description:
      'Updates and returns general settings for a specific user. Requires `MANAGE_USERS` permission if editing other users.',
    successDescription: 'Updated user general settings returned',
  })
  .input(
    type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'username?': type('string | null'),
    }),
  )
  .output(type({ 'username?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIdSettingsPassword = os
  .route({
    method: 'GET',
    path: '/user/{userId}/settings/password',
    tags: ['users'],
    summary: 'Get password page informatiom',
    description:
      'Returns important data for the password page to function correctly. Requires `MANAGE_USERS` permission if viewing other users.',
    successDescription: 'User password page information returned',
  })
  .input(
    type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(type({ 'hasPassword?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIdSettingsPassword = os
  .route({
    method: 'POST',
    path: '/user/{userId}/settings/password',
    tags: ['users'],
    summary: 'Update password for a user',
    description:
      "Updates a user's password. Requires `MANAGE_USERS` permission if editing other users.",
    successStatus: 204,
    successDescription: 'User password updated',
  })
  .input(
    type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'currentPassword?': type('string | null'),
      newPassword: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIdSettingsNotifications = os
  .route({
    method: 'GET',
    path: '/user/{userId}/settings/notifications',
    tags: ['users'],
    summary: 'Get notification settings for a user',
    description:
      'Returns notification settings for a specific user. Requires `MANAGE_USERS` permission if viewing other users.',
    successDescription: 'User notification settings returned',
  })
  .input(
    type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(UserSettingsNotificationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIdSettingsNotifications = os
  .route({
    method: 'POST',
    path: '/user/{userId}/settings/notifications',
    tags: ['users'],
    summary: 'Update notification settings for a user',
    description:
      'Updates and returns notification settings for a specific user. Requires `MANAGE_USERS` permission if editing other users.',
    successDescription: 'Updated user notification settings returned',
  })
  .input(
    type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'notificationTypes?': NotificationAgentTypesSchema,
      'emailEnabled?': type('boolean'),
      'pgpKey?': type('string | null'),
      'discordEnabled?': type('boolean'),
      'discordEnabledTypes?': type('number | null'),
      'discordId?': type('string | null'),
      'pushbulletAccessToken?': type('string | null'),
      'pushoverApplicationToken?': type('string | null'),
      'pushoverUserKey?': type('string | null'),
      'pushoverSound?': type('string | null'),
      'telegramEnabled?': type('boolean'),
      'telegramBotUsername?': type('string | null'),
      'telegramChatId?': type('string | null'),
      'telegramSendSilently?': type('boolean | null'),
    }),
  )
  .output(UserSettingsNotificationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIdSettingsPermissions = os
  .route({
    method: 'GET',
    path: '/user/{userId}/settings/permissions',
    tags: ['users'],
    summary: 'Get permission settings for a user',
    description:
      'Returns permission settings for a specific user. Requires `MANAGE_USERS` permission if viewing other users.',
    successDescription: 'User permission settings returned',
  })
  .input(
    type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(type({ 'permissions?': 'number' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserUserIdSettingsPermissions = os
  .route({
    method: 'POST',
    path: '/user/{userId}/settings/permissions',
    tags: ['users'],
    summary: 'Update permission settings for a user',
    description:
      'Updates and returns permission settings for a specific user. Requires `MANAGE_USERS` permission if editing other users.',
    successDescription: 'Updated user general settings returned',
  })
  .input(
    type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      permissions: type('number'),
    }),
  )
  .output(type({ 'permissions?': 'number' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIdWatchData = os
  .route({
    method: 'GET',
    path: '/user/{userId}/watch_data',
    tags: ['users'],
    summary: 'Get watch data',
    description:
      'Returns play count, play duration, and recently watched media.\n\nRequires the `ADMIN` permission to fetch results for other users.\n',
    successDescription: 'Users',
  })
  .input(
    type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(type({ 'recentlyWatched?': type(MediaInfoSchema).array(), 'playCount?': 'number' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

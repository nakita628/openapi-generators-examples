import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      take: z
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
            .meta({ examples: [20] }),
        )
        .exactOptional(),
      skip: z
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
            .meta({ examples: [0] }),
        )
        .exactOptional(),
      sort: z
        .enum(['created', 'updated', 'requests', 'displayname'])
        .default('created')
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      pageInfo: PageInfoSchema.exactOptional(),
      results: z.array(UserSchema).exactOptional(),
    }),
  )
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
  .input(
    z.object({
      email: z
        .string()
        .meta({ examples: ['hey@itsme.com'] })
        .exactOptional(),
      username: z.string().exactOptional(),
      permissions: z.number().exactOptional(),
    }),
  )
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
  .input(z.object({ ids: z.array(z.int()).exactOptional(), permissions: z.int().exactOptional() }))
  .output(z.array(UserSchema))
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
  .input(z.object({ plexIds: z.array(z.string()).exactOptional() }))
  .output(z.array(UserSchema))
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
  .input(
    z.object({
      endpoint: z.string(),
      auth: z.string(),
      p256dh: z.string(),
      userAgent: z.string().exactOptional(),
    }),
  )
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
    z.object({
      userId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(
    z.object({
      endpoint: z.string().exactOptional(),
      p256dh: z.string().exactOptional(),
      auth: z.string().exactOptional(),
      userAgent: z.string().exactOptional(),
    }),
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
    z.object({
      userId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      endpoint: z.string(),
    }),
  )
  .output(
    z.object({
      endpoint: z.string().exactOptional(),
      p256dh: z.string().exactOptional(),
      auth: z.string().exactOptional(),
      userAgent: z.string().exactOptional(),
    }),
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
    z.object({
      userId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      endpoint: z.string(),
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
    z.object({
      userId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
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
    z.object({
      userId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      id: z.int().meta({ examples: [1], readOnly: true }),
      email: z.string().meta({ examples: ['hey@itsme.com'], readOnly: true }),
      username: z.string().exactOptional(),
      plexToken: z.string().meta({ readOnly: true }).exactOptional(),
      plexUsername: z.string().meta({ readOnly: true }).exactOptional(),
      userType: z
        .int()
        .meta({ examples: [1], readOnly: true })
        .exactOptional(),
      permissions: z
        .number()
        .meta({ examples: [0] })
        .exactOptional(),
      avatar: z.string().meta({ readOnly: true }).exactOptional(),
      createdAt: z.string().meta({ examples: ['2020-09-02T05:02:23.000Z'], readOnly: true }),
      updatedAt: z.string().meta({ examples: ['2020-09-02T05:02:23.000Z'], readOnly: true }),
      requestCount: z
        .number()
        .meta({ examples: [5], readOnly: true })
        .exactOptional(),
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
    z.object({
      userId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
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
    z.object({
      userId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      take: z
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
            .meta({ examples: [20] }),
        )
        .exactOptional(),
      skip: z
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
            .meta({ examples: [0] }),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      pageInfo: PageInfoSchema.exactOptional(),
      results: z.array(MediaRequestSchema).exactOptional(),
    }),
  )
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
    z.object({
      userId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(
    z.object({
      movie: z
        .object({
          days: z
            .number()
            .meta({ examples: [7] })
            .exactOptional(),
          limit: z
            .number()
            .meta({ examples: [10] })
            .exactOptional(),
          used: z
            .number()
            .meta({ examples: [6] })
            .exactOptional(),
          remaining: z
            .number()
            .meta({ examples: [4] })
            .exactOptional(),
          restricted: z
            .boolean()
            .meta({ examples: [false] })
            .exactOptional(),
        })
        .exactOptional(),
      tv: z
        .object({
          days: z
            .number()
            .meta({ examples: [7] })
            .exactOptional(),
          limit: z
            .number()
            .meta({ examples: [10] })
            .exactOptional(),
          used: z
            .number()
            .meta({ examples: [6] })
            .exactOptional(),
          remaining: z
            .number()
            .meta({ examples: [4] })
            .exactOptional(),
          restricted: z
            .boolean()
            .meta({ examples: [false] })
            .exactOptional(),
        })
        .exactOptional(),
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
    z.object({
      userId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1)
        .meta({ examples: [1] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      page: z.number().exactOptional(),
      totalPages: z.number().exactOptional(),
      totalResults: z.number().exactOptional(),
      results: z
        .array(
          z.object({
            tmdbId: z
              .number()
              .meta({ examples: [1] })
              .exactOptional(),
            ratingKey: z.string().exactOptional(),
            type: z.string().exactOptional(),
            title: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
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
    z.object({
      userId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(
    z.object({
      username: z
        .string()
        .meta({ examples: ['Mr User'] })
        .exactOptional(),
    }),
  )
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
    z.object({
      userId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      username: z.string().nullable().exactOptional(),
    }),
  )
  .output(
    z.object({
      username: z
        .string()
        .meta({ examples: ['Mr User'] })
        .exactOptional(),
    }),
  )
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
    z.object({
      userId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(
    z.object({
      hasPassword: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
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
    z.object({
      userId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      currentPassword: z.string().nullable().exactOptional(),
      newPassword: z.string(),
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
    z.object({
      userId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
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
    z.object({
      userId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      notificationTypes: NotificationAgentTypesSchema.exactOptional(),
      emailEnabled: z.boolean().exactOptional(),
      pgpKey: z.string().nullable().exactOptional(),
      discordEnabled: z.boolean().exactOptional(),
      discordEnabledTypes: z.number().nullable().exactOptional(),
      discordId: z.string().nullable().exactOptional(),
      pushbulletAccessToken: z.string().nullable().exactOptional(),
      pushoverApplicationToken: z.string().nullable().exactOptional(),
      pushoverUserKey: z.string().nullable().exactOptional(),
      pushoverSound: z.string().nullable().exactOptional(),
      telegramEnabled: z.boolean().exactOptional(),
      telegramBotUsername: z.string().nullable().exactOptional(),
      telegramChatId: z.string().nullable().exactOptional(),
      telegramSendSilently: z.boolean().nullable().exactOptional(),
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
    z.object({
      userId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(
    z.object({
      permissions: z
        .number()
        .meta({ examples: [2] })
        .exactOptional(),
    }),
  )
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
    z.object({
      userId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      permissions: z.number(),
    }),
  )
  .output(
    z.object({
      permissions: z
        .number()
        .meta({ examples: [2] })
        .exactOptional(),
    }),
  )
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
    z.object({
      userId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(
    z.object({
      recentlyWatched: z.array(MediaInfoSchema).exactOptional(),
      playCount: z.number().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      take: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      skip: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      sort: v.optional(
        v.optional(v.picklist(['created', 'updated', 'requests', 'displayname']), 'created'),
      ),
    }),
  )
  .output(v.partial(v.object({ pageInfo: PageInfoSchema, results: v.array(UserSchema) })))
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
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.metadata({ examples: ['hey@itsme.com'] })),
        username: v.string(),
        permissions: v.number(),
      }),
    ),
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
  .input(
    v.partial(
      v.object({
        ids: v.array(v.pipe(v.number(), v.integer())),
        permissions: v.pipe(v.number(), v.integer()),
      }),
    ),
  )
  .output(v.array(UserSchema))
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
  .input(v.partial(v.object({ plexIds: v.array(v.string()) })))
  .output(v.array(UserSchema))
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
    v.object({
      endpoint: v.string(),
      auth: v.string(),
      p256dh: v.string(),
      userAgent: v.optional(v.string()),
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
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        endpoint: v.string(),
        p256dh: v.string(),
        auth: v.string(),
        userAgent: v.string(),
      }),
    ),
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
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      endpoint: v.string(),
    }),
  )
  .output(
    v.partial(
      v.object({
        endpoint: v.string(),
        p256dh: v.string(),
        auth: v.string(),
        userAgent: v.string(),
      }),
    ),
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
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      endpoint: v.string(),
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
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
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
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1], readOnly: true })),
      email: v.pipe(v.string(), v.metadata({ examples: ['hey@itsme.com'], readOnly: true })),
      username: v.optional(v.string()),
      plexToken: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      plexUsername: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      userType: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1], readOnly: true })),
      ),
      permissions: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
      avatar: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      createdAt: v.pipe(
        v.string(),
        v.metadata({ examples: ['2020-09-02T05:02:23.000Z'], readOnly: true }),
      ),
      updatedAt: v.pipe(
        v.string(),
        v.metadata({ examples: ['2020-09-02T05:02:23.000Z'], readOnly: true }),
      ),
      requestCount: v.optional(v.pipe(v.number(), v.metadata({ examples: [5], readOnly: true }))),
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
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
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
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      take: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      skip: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ pageInfo: PageInfoSchema, results: v.array(MediaRequestSchema) })))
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
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        movie: v.partial(
          v.object({
            days: v.pipe(v.number(), v.metadata({ examples: [7] })),
            limit: v.pipe(v.number(), v.metadata({ examples: [10] })),
            used: v.pipe(v.number(), v.metadata({ examples: [6] })),
            remaining: v.pipe(v.number(), v.metadata({ examples: [4] })),
            restricted: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          }),
        ),
        tv: v.partial(
          v.object({
            days: v.pipe(v.number(), v.metadata({ examples: [7] })),
            limit: v.pipe(v.number(), v.metadata({ examples: [10] })),
            used: v.pipe(v.number(), v.metadata({ examples: [6] })),
            remaining: v.pipe(v.number(), v.metadata({ examples: [4] })),
            restricted: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          }),
        ),
      }),
    ),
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
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        page: v.number(),
        totalPages: v.number(),
        totalResults: v.number(),
        results: v.array(
          v.partial(
            v.object({
              tmdbId: v.pipe(v.number(), v.metadata({ examples: [1] })),
              ratingKey: v.string(),
              type: v.string(),
              title: v.string(),
            }),
          ),
        ),
      }),
    ),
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
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .output(
    v.partial(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['Mr User'] })) })),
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
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      username: v.optional(v.nullable(v.string())),
    }),
  )
  .output(
    v.partial(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['Mr User'] })) })),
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
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .output(
    v.partial(v.object({ hasPassword: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      currentPassword: v.optional(v.nullable(v.string())),
      newPassword: v.string(),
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
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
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
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      notificationTypes: v.optional(NotificationAgentTypesSchema),
      emailEnabled: v.optional(v.boolean()),
      pgpKey: v.optional(v.nullable(v.string())),
      discordEnabled: v.optional(v.boolean()),
      discordEnabledTypes: v.optional(v.nullable(v.number())),
      discordId: v.optional(v.nullable(v.string())),
      pushbulletAccessToken: v.optional(v.nullable(v.string())),
      pushoverApplicationToken: v.optional(v.nullable(v.string())),
      pushoverUserKey: v.optional(v.nullable(v.string())),
      pushoverSound: v.optional(v.nullable(v.string())),
      telegramEnabled: v.optional(v.boolean()),
      telegramBotUsername: v.optional(v.nullable(v.string())),
      telegramChatId: v.optional(v.nullable(v.string())),
      telegramSendSilently: v.optional(v.nullable(v.boolean())),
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
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .output(v.partial(v.object({ permissions: v.pipe(v.number(), v.metadata({ examples: [2] })) })))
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
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      permissions: v.number(),
    }),
  )
  .output(v.partial(v.object({ permissions: v.pipe(v.number(), v.metadata({ examples: [2] })) })))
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
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .output(v.partial(v.object({ recentlyWatched: v.array(MediaInfoSchema), playCount: v.number() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

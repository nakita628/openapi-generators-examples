import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AlertSchema,
  CurrentUserSchema,
  FeedbackSchema,
  GroupNoticeSchema,
  GroupSchema,
  PhotoResultSchema,
  PostSchema,
  PostSearchResultSchema,
  UserSchema,
} from '../components'

export const getUsersMe = os
  .route({
    method: 'GET',
    path: '/users/me',
    tags: ['users'],
    summary: 'Retrieve current user',
    successDescription: 'User data',
  })
  .output(CurrentUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersMe = os
  .route({
    method: 'PUT',
    path: '/users/me',
    tags: ['users'],
    summary: 'Update current user',
    description:
      'Update the current user.  All fields are optional so requests can update just one or multiple user properties at a time.\n',
    successDescription: 'The updated user data.',
  })
  .output(CurrentUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMeAlerts = os
  .route({
    method: 'GET',
    path: '/users/me/alerts',
    tags: ['users'],
    summary: "List current users' email alerts",
    successDescription: 'The users alerts.',
  })
  .output(v.array(AlertSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersMeAlerts = os
  .route({
    method: 'PUT',
    path: '/users/me/alerts',
    tags: ['users'],
    summary: 'Create an email alert',
    successDescription: 'The new alert.',
  })
  .output(AlertSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersMeAlertsAlertId = os
  .route({
    method: 'DELETE',
    path: '/users/me/alerts/{alert_id}',
    tags: ['users'],
    summary: 'Delete an email alert',
    successDescription: 'Alert deleted.',
  })
  .input(v.object({ alert_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersMeEmail = os
  .route({
    method: 'POST',
    path: '/users/me/email',
    tags: ['users'],
    summary: 'Change email address',
    description:
      "Change the users' current email address.  A verification link will be emailed to the new email address to verify that the email account belongs to the user.  The email change will not take effect until the user clicks the link in the verification email.\n",
    successDescription: 'A verification email was sent to the new email address.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersMeEmailNotBouncing = os
  .route({
    method: 'PUT',
    path: '/users/me/email/not-bouncing',
    tags: ['users'],
    summary: "Set users' email address as not bouncing",
    description:
      "Resets an email address bouncing state to false.  The users' email address may be automatically marked as bouncing again if further emails sent to it are bounced.\n",
    successDescription: 'The updated user.',
  })
  .output(CurrentUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMeGroups = os
  .route({
    method: 'GET',
    path: '/users/me/groups',
    tags: ['users'],
    summary: "List current users' groups",
    successDescription: 'The users groups.',
  })
  .input(v.object({ membership: v.optional(v.string()) }))
  .output(v.array(GroupSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersMeLocation = os
  .route({
    method: 'PUT',
    path: '/users/me/location',
    tags: ['users'],
    summary: 'Update location',
    description:
      "Update the current users' location. The location is used to determine which posts are shown to the user (both public posts and group posts).\n",
    successDescription: 'The user with the updated location.',
  })
  .output(CurrentUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMeNotices = os
  .route({
    method: 'GET',
    path: '/users/me/notices',
    tags: ['users'],
    summary: "List current users' group notices",
    successDescription: 'The users group notices.',
  })
  .input(v.object({ group_ids: v.optional(v.string()) }))
  .output(v.array(GroupNoticeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMePostLocations = os
  .route({
    method: 'GET',
    path: '/users/me/post-locations',
    tags: ['users'],
    summary: "List current users' post locations",
    description: 'Only the most recent 3 post locations are returned.',
    successDescription: "The current users' post locations.",
  })
  .output(
    v.array(
      v.partial(
        v.object({
          latitude: v.number(),
          longitude: v.number(),
          name: v.pipe(
            v.string(),
            v.description('The location name used when submitting new posts.'),
          ),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersMePostLocations = os
  .route({
    method: 'PUT',
    path: '/users/me/post-locations',
    tags: ['users'],
    summary: 'Save a post location for the current user',
    description:
      'Creates or updates a post location for the current user. Updates will happen when the name of the post location matches a previous post location.\n',
    successDescription: "The current users' post locations.",
  })
  .output(
    v.array(
      v.partial(
        v.object({
          latitude: v.number(),
          longitude: v.number(),
          name: v.pipe(
            v.string(),
            v.description('The location name used when submitting new posts.'),
          ),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMePosts = os
  .route({
    method: 'GET',
    path: '/users/me/posts',
    tags: ['users'],
    summary: "List current users' posts",
    description:
      'NOTE: In order to make it easier to see all a users&#39; posts, the current users&#39; location preferences are not applied when listing or searching posts from a single user.  If location based filtering of the posts is needed, the latitude, longitude and radius parameters may be used.\n',
    successDescription: 'The posts and paging data.',
  })
  .input(
    v.object({
      sort_by: v.optional(v.optional(v.string(), 'date')),
      types: v.string(),
      sources: v.string(),
      group_ids: v.optional(
        v.optional(v.string(), 'The group IDs of every group the current user is a member of.'),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      device_pixel_ratio: v.optional(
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
          v.metadata({ default: 1 }),
        ),
      ),
      latitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      longitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      radius: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 0, maximum: 257500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(0),
          v.maxValue(257500),
        ),
      ),
      date_min: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      date_max: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      outcomes: v.optional(v.optional(v.string(), '')),
      user_state: v.optional(v.optional(v.string(), '')),
      include_reposts: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        end_index: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The index of the last post being returned (an integer between start_index and num_posts).',
          ),
        ),
        group_ids: v.pipe(
          v.array(v.string()),
          v.description(
            "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
          ),
        ),
        last_listings_view: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The UTC date and time when the current user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page. <br /><br /> NOTE: For requests using an api key instead of oauth, this field is always null.\n',
          ),
        ),
        num_pages: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of pages available.'),
        ),
        num_posts: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of posts available.'),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The page number of the posts being returned.'),
        ),
        per_page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of posts being returned per page.'),
        ),
        posts: v.array(PostSchema),
        start_index: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The index of the first post being returned (an integer between 1 and num_posts).',
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMePostsSearch = os
  .route({
    method: 'GET',
    path: '/users/me/posts/search',
    tags: ['users'],
    summary: "Search current users' posts",
    description:
      'Searching posts takes the same arguments as listing posts except for the addition of the search and sort_by parameters.\n',
    successDescription: 'The posts and paging data.',
  })
  .input(
    v.object({
      search: v.string(),
      sort_by: v.optional(v.optional(v.string(), 'relevance')),
      types: v.string(),
      sources: v.string(),
      group_ids: v.optional(
        v.optional(v.string(), 'The group IDs of every group the current user is a member of.'),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      device_pixel_ratio: v.optional(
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
          v.metadata({ default: 1 }),
        ),
      ),
      latitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      longitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      radius: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 0, maximum: 257500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(0),
          v.maxValue(257500),
        ),
      ),
      date_min: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      date_max: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      outcomes: v.optional(v.optional(v.string(), '')),
      user_state: v.optional(v.optional(v.string(), '')),
      include_reposts: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        end_index: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The index of the last post being returned (an integer between start_index and num_posts).',
          ),
        ),
        group_ids: v.pipe(
          v.array(v.string()),
          v.description(
            "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
          ),
        ),
        num_pages: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of pages available.'),
        ),
        num_posts: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of posts available.'),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The page number of the posts being returned.'),
        ),
        per_page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of posts being returned per page.'),
        ),
        posts: v.array(PostSearchResultSchema),
        start_index: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The index of the first post being returned (an integer between 1 and num_posts).',
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersMeProfileImage = os
  .route({
    method: 'POST',
    path: '/users/me/profile-image',
    tags: ['users'],
    summary: 'Set a profile image',
    description:
      'Profile images must be at least 90 pixels wide and tall.  And if the image used is not square it will be automatically cropped to be square.\n',
    successDescription: 'The updated user and the photo.',
  })
  .output(v.partial(v.object({ photo: PhotoResultSchema, user: CurrentUserSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMeProfileImages = os
  .route({
    method: 'GET',
    path: '/users/me/profile-images',
    tags: ['users'],
    summary: "List current users' profile images",
    successDescription: 'The  users profile images.',
  })
  .output(
    v.array(
      v.partial(
        v.object({
          image: v.pipe(v.string(), v.description('An image URL.')),
          source: v.pipe(
            v.string(),
            v.description(
              "The source of the image.  Currently one of: gravatar, facebook, google <br /><br /> NOTE: Additional sources may be added in the future (eg. 'trashnothing' when support for uploading custom profile images is added) so clients should take care to support arbitrary sources being returned.\n",
            ),
          ),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersMeResendVerification = os
  .route({
    method: 'POST',
    path: '/users/me/resend-verification',
    tags: ['users'],
    summary: 'Resend account verification email',
    successDescription: 'Verification email was resent.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersMeResetPassword = os
  .route({
    method: 'POST',
    path: '/users/me/reset-password',
    tags: ['users'],
    summary: 'Send password reset email',
    successDescription: 'Password reset email was sent.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersReport = os
  .route({
    method: 'POST',
    path: '/users/report',
    tags: ['users'],
    summary: 'Report a user',
    successDescription: 'The user was reported.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserId = os
  .route({
    method: 'GET',
    path: '/users/{user_id}',
    tags: ['users'],
    summary: 'Retrieve a user',
    successDescription: 'User data',
  })
  .input(v.object({ user_id: v.string() }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdDisplay = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/display',
    tags: ['users'],
    summary: 'Retrieve user display info',
    description:
      'Retrieve a user and information related to the user (eg. recent posts) that is useful for displaying a more detailed view of the user.\n',
    successDescription: 'The user and related data.',
  })
  .input(v.object({ user_id: v.string() }))
  .output(
    v.partial(
      v.object({
        feedback: v.pipe(
          v.array(FeedbackSchema),
          v.description('Feedback the current user has left on the user.'),
        ),
        offer_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Count of offer posts made by the user in the last 90 days.'),
        ),
        posts: v.pipe(
          v.array(PostSchema),
          v.description(
            'Other active posts from the user in the last 90 days. A maximum of 30 posts will be returned.\n',
          ),
        ),
        user: UserSchema,
        wanted_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Count of wanted posts made by the user in the last 90 days.'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdFeedback = os
  .route({
    method: 'POST',
    path: '/users/{user_id}/feedback',
    tags: ['users'],
    summary: 'Submit feedback on a user',
    description:
      'Allows the current user to submit feedback on a user.  The current user can only leave feedback on a user if the feedback allowed property on that user is set to true (see User definition for more details). And the system will only store the most recent feedback submission that the current user has submitted on a user. If the current user submits feedback multiple times, the newest feedback will overwrite the older feedback. This allows users to update their feedback as long as the feedback allowed property allows it.\n',
    successDescription: 'The updated user and feedback.',
  })
  .input(v.object({ user_id: v.string() }))
  .output(v.partial(v.object({ feedback: FeedbackSchema, user: UserSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdFeedback = os
  .route({
    method: 'DELETE',
    path: '/users/{user_id}/feedback',
    tags: ['users'],
    summary: 'Remove feedback on a user',
    description: 'Allows the current user to remove feedback that they left on a user.\n',
    successDescription: 'The updated user.',
  })
  .input(v.object({ user_id: v.string() }))
  .output(v.partial(v.object({ user: UserSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdPosts = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/posts',
    tags: ['users'],
    summary: 'List posts by a user',
    description:
      'NOTE: In order to make it easier to see all a users&#39; posts, the current users&#39; location preferences are not applied when listing or searching posts from a single user.  If location based filtering of the posts is needed, the latitude, longitude and radius parameters may be used.\n',
    successDescription: 'The posts and paging data.',
  })
  .input(
    v.object({
      user_id: v.string(),
      sort_by: v.optional(v.optional(v.string(), 'date')),
      types: v.string(),
      sources: v.string(),
      group_ids: v.optional(
        v.optional(v.string(), 'The group IDs of every group the current user is a member of.'),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      device_pixel_ratio: v.optional(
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
          v.metadata({ default: 1 }),
        ),
      ),
      latitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      longitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      radius: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 0, maximum: 257500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(0),
          v.maxValue(257500),
        ),
      ),
      date_min: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      date_max: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      outcomes: v.optional(v.optional(v.string(), '')),
      include_reposts: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        end_index: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The index of the last post being returned (an integer between start_index and num_posts).',
          ),
        ),
        group_ids: v.pipe(
          v.array(v.string()),
          v.description(
            "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
          ),
        ),
        last_listings_view: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The UTC date and time when the current user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page. <br /><br /> NOTE: For requests using an api key instead of oauth, this field is always null.\n',
          ),
        ),
        num_pages: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of pages available.'),
        ),
        num_posts: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of posts available.'),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The page number of the posts being returned.'),
        ),
        per_page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of posts being returned per page.'),
        ),
        posts: v.array(PostSchema),
        start_index: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The index of the first post being returned (an integer between 1 and num_posts).',
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdPostsSearch = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/posts/search',
    tags: ['users'],
    summary: 'Search posts by a user',
    description:
      'Searching posts takes the same arguments as listing posts except for the addition of the search and sort_by parameters.\n',
    successDescription: 'The posts and paging data.',
  })
  .input(
    v.object({
      user_id: v.string(),
      search: v.string(),
      sort_by: v.optional(v.optional(v.string(), 'relevance')),
      types: v.string(),
      sources: v.string(),
      group_ids: v.optional(
        v.optional(v.string(), 'The group IDs of every group the current user is a member of.'),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      device_pixel_ratio: v.optional(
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
          v.metadata({ default: 1 }),
        ),
      ),
      latitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      longitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      radius: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 0, maximum: 257500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(0),
          v.maxValue(257500),
        ),
      ),
      date_min: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      date_max: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      outcomes: v.optional(v.optional(v.string(), '')),
      include_reposts: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        end_index: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The index of the last post being returned (an integer between start_index and num_posts).',
          ),
        ),
        group_ids: v.pipe(
          v.array(v.string()),
          v.description(
            "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
          ),
        ),
        num_pages: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of pages available.'),
        ),
        num_posts: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of posts available.'),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The page number of the posts being returned.'),
        ),
        per_page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of posts being returned per page.'),
        ),
        posts: v.array(PostSearchResultSchema),
        start_index: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The index of the first post being returned (an integer between 1 and num_posts).',
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdProfileImage = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/profile-image',
    tags: ['users'],
    summary: "Retrieve a users' profile image",
    description:
      'This is designed to be used as the src attribute of an HTML &lt;img&gt; tag to show the profile image of the given user.\n',
  })
  .input(v.object({ user_id: v.string(), default: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

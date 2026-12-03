import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(AlertSchema))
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
  .input(z.object({ alert_id: z.string() }))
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
  .input(z.object({ membership: z.string().exactOptional() }))
  .output(z.array(GroupSchema))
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
  .input(z.object({ group_ids: z.string().exactOptional() }))
  .output(z.array(GroupNoticeSchema))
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
    z.array(
      z.object({
        latitude: z.number().exactOptional(),
        longitude: z.number().exactOptional(),
        name: z
          .string()
          .meta({ description: 'The location name used when submitting new posts.' })
          .exactOptional(),
      }),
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
    z.array(
      z.object({
        latitude: z.number().exactOptional(),
        longitude: z.number().exactOptional(),
        name: z
          .string()
          .meta({ description: 'The location name used when submitting new posts.' })
          .exactOptional(),
      }),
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
    z.object({
      sort_by: z.string().default('date').exactOptional(),
      types: z.string(),
      sources: z.string(),
      group_ids: z
        .string()
        .default('The group IDs of every group the current user is a member of.')
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      device_pixel_ratio: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1)
        .exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      radius: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(257500),
        )
        .exactOptional(),
      date_min: z.iso.datetime({ offset: true }).exactOptional(),
      date_max: z.iso.datetime({ offset: true }).exactOptional(),
      outcomes: z.string().default('').exactOptional(),
      user_state: z.string().default('').exactOptional(),
      include_reposts: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      end_index: z
        .int()
        .meta({
          description:
            'The index of the last post being returned (an integer between start_index and num_posts).',
        })
        .exactOptional(),
      group_ids: z
        .array(z.string())
        .meta({
          description:
            "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
        })
        .exactOptional(),
      last_listings_view: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The UTC date and time when the current user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page. <br /><br /> NOTE: For requests using an api key instead of oauth, this field is always null.\n',
        })
        .exactOptional(),
      num_pages: z
        .int()
        .meta({ description: 'The total number of pages available.' })
        .exactOptional(),
      num_posts: z
        .int()
        .meta({ description: 'The total number of posts available.' })
        .exactOptional(),
      page: z
        .int()
        .meta({ description: 'The page number of the posts being returned.' })
        .exactOptional(),
      per_page: z
        .int()
        .meta({ description: 'The number of posts being returned per page.' })
        .exactOptional(),
      posts: z.array(PostSchema).exactOptional(),
      start_index: z
        .int()
        .meta({
          description:
            'The index of the first post being returned (an integer between 1 and num_posts).',
        })
        .exactOptional(),
    }),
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
    z.object({
      search: z.string(),
      sort_by: z.string().default('relevance').exactOptional(),
      types: z.string(),
      sources: z.string(),
      group_ids: z
        .string()
        .default('The group IDs of every group the current user is a member of.')
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      device_pixel_ratio: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1)
        .exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      radius: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(257500),
        )
        .exactOptional(),
      date_min: z.iso.datetime({ offset: true }).exactOptional(),
      date_max: z.iso.datetime({ offset: true }).exactOptional(),
      outcomes: z.string().default('').exactOptional(),
      user_state: z.string().default('').exactOptional(),
      include_reposts: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      end_index: z
        .int()
        .meta({
          description:
            'The index of the last post being returned (an integer between start_index and num_posts).',
        })
        .exactOptional(),
      group_ids: z
        .array(z.string())
        .meta({
          description:
            "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
        })
        .exactOptional(),
      num_pages: z
        .int()
        .meta({ description: 'The total number of pages available.' })
        .exactOptional(),
      num_posts: z
        .int()
        .meta({ description: 'The total number of posts available.' })
        .exactOptional(),
      page: z
        .int()
        .meta({ description: 'The page number of the posts being returned.' })
        .exactOptional(),
      per_page: z
        .int()
        .meta({ description: 'The number of posts being returned per page.' })
        .exactOptional(),
      posts: z.array(PostSearchResultSchema).exactOptional(),
      start_index: z
        .int()
        .meta({
          description:
            'The index of the first post being returned (an integer between 1 and num_posts).',
        })
        .exactOptional(),
    }),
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
  .output(
    z.object({ photo: PhotoResultSchema.exactOptional(), user: CurrentUserSchema.exactOptional() }),
  )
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
    z.array(
      z.object({
        image: z.string().meta({ description: 'An image URL.' }).exactOptional(),
        source: z
          .string()
          .meta({
            description:
              "The source of the image.  Currently one of: gravatar, facebook, google <br /><br /> NOTE: Additional sources may be added in the future (eg. 'trashnothing' when support for uploading custom profile images is added) so clients should take care to support arbitrary sources being returned.\n",
          })
          .exactOptional(),
      }),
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
  .input(z.object({ user_id: z.string() }))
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
  .input(z.object({ user_id: z.string() }))
  .output(
    z.object({
      feedback: z
        .array(FeedbackSchema)
        .meta({ description: 'Feedback the current user has left on the user.' })
        .exactOptional(),
      offer_count: z
        .int()
        .meta({ description: 'Count of offer posts made by the user in the last 90 days.' })
        .exactOptional(),
      posts: z
        .array(PostSchema)
        .meta({
          description:
            'Other active posts from the user in the last 90 days. A maximum of 30 posts will be returned.\n',
        })
        .exactOptional(),
      user: UserSchema.exactOptional(),
      wanted_count: z
        .int()
        .meta({ description: 'Count of wanted posts made by the user in the last 90 days.' })
        .exactOptional(),
    }),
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
  .input(z.object({ user_id: z.string() }))
  .output(z.object({ feedback: FeedbackSchema.exactOptional(), user: UserSchema.exactOptional() }))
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
  .input(z.object({ user_id: z.string() }))
  .output(z.object({ user: UserSchema.exactOptional() }))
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
    z.object({
      user_id: z.string(),
      sort_by: z.string().default('date').exactOptional(),
      types: z.string(),
      sources: z.string(),
      group_ids: z
        .string()
        .default('The group IDs of every group the current user is a member of.')
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      device_pixel_ratio: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1)
        .exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      radius: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(257500),
        )
        .exactOptional(),
      date_min: z.iso.datetime({ offset: true }).exactOptional(),
      date_max: z.iso.datetime({ offset: true }).exactOptional(),
      outcomes: z.string().default('').exactOptional(),
      include_reposts: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      end_index: z
        .int()
        .meta({
          description:
            'The index of the last post being returned (an integer between start_index and num_posts).',
        })
        .exactOptional(),
      group_ids: z
        .array(z.string())
        .meta({
          description:
            "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
        })
        .exactOptional(),
      last_listings_view: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The UTC date and time when the current user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page. <br /><br /> NOTE: For requests using an api key instead of oauth, this field is always null.\n',
        })
        .exactOptional(),
      num_pages: z
        .int()
        .meta({ description: 'The total number of pages available.' })
        .exactOptional(),
      num_posts: z
        .int()
        .meta({ description: 'The total number of posts available.' })
        .exactOptional(),
      page: z
        .int()
        .meta({ description: 'The page number of the posts being returned.' })
        .exactOptional(),
      per_page: z
        .int()
        .meta({ description: 'The number of posts being returned per page.' })
        .exactOptional(),
      posts: z.array(PostSchema).exactOptional(),
      start_index: z
        .int()
        .meta({
          description:
            'The index of the first post being returned (an integer between 1 and num_posts).',
        })
        .exactOptional(),
    }),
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
    z.object({
      user_id: z.string(),
      search: z.string(),
      sort_by: z.string().default('relevance').exactOptional(),
      types: z.string(),
      sources: z.string(),
      group_ids: z
        .string()
        .default('The group IDs of every group the current user is a member of.')
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      device_pixel_ratio: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1)
        .exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      radius: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(257500),
        )
        .exactOptional(),
      date_min: z.iso.datetime({ offset: true }).exactOptional(),
      date_max: z.iso.datetime({ offset: true }).exactOptional(),
      outcomes: z.string().default('').exactOptional(),
      include_reposts: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      end_index: z
        .int()
        .meta({
          description:
            'The index of the last post being returned (an integer between start_index and num_posts).',
        })
        .exactOptional(),
      group_ids: z
        .array(z.string())
        .meta({
          description:
            "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
        })
        .exactOptional(),
      num_pages: z
        .int()
        .meta({ description: 'The total number of pages available.' })
        .exactOptional(),
      num_posts: z
        .int()
        .meta({ description: 'The total number of posts available.' })
        .exactOptional(),
      page: z
        .int()
        .meta({ description: 'The page number of the posts being returned.' })
        .exactOptional(),
      per_page: z
        .int()
        .meta({ description: 'The number of posts being returned per page.' })
        .exactOptional(),
      posts: z.array(PostSearchResultSchema).exactOptional(),
      start_index: z
        .int()
        .meta({
          description:
            'The index of the first post being returned (an integer between 1 and num_posts).',
        })
        .exactOptional(),
    }),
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
  .input(z.object({ user_id: z.string(), default: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

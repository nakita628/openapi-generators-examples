import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersMe: t.procedure.output(CurrentUserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUsersMe: t.procedure.output(CurrentUserSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersMeAlerts: t.procedure.output(v.array(AlertSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUsersMeAlerts: t.procedure.output(AlertSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUsersMeAlertsAlertId: t.procedure.input(v.object({ alert_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersMeEmail: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUsersMeEmailNotBouncing: t.procedure.output(CurrentUserSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersMeGroups: t.procedure
    .input(v.partial(v.object({ membership: v.string() })))
    .output(v.array(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersMeLocation: t.procedure.output(CurrentUserSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersMeNotices: t.procedure
    .input(v.partial(v.object({ group_ids: v.string() })))
    .output(v.array(GroupNoticeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMePostLocations: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersMePostLocations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMePosts: t.procedure
    .input(
      v.object({
        sort_by: v.optional(v.string(), 'date'),
        types: v.string(),
        sources: v.string(),
        group_ids: v.optional(
          v.string(),
          'The group IDs of every group the current user is a member of.',
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        device_pixel_ratio: v.optional(v.number(), 1),
        latitude: v.optional(v.number()),
        longitude: v.optional(v.number()),
        radius: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(257500))),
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
        outcomes: v.optional(v.string(), ''),
        user_state: v.optional(v.string(), ''),
        include_reposts: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1)),
          1,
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMePostsSearch: t.procedure
    .input(
      v.object({
        search: v.string(),
        sort_by: v.optional(v.string(), 'relevance'),
        types: v.string(),
        sources: v.string(),
        group_ids: v.optional(
          v.string(),
          'The group IDs of every group the current user is a member of.',
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        device_pixel_ratio: v.optional(v.number(), 1),
        latitude: v.optional(v.number()),
        longitude: v.optional(v.number()),
        radius: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(257500))),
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
        outcomes: v.optional(v.string(), ''),
        user_state: v.optional(v.string(), ''),
        include_reposts: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1)),
          1,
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeProfileImage: t.procedure
    .output(v.partial(v.object({ photo: PhotoResultSchema, user: CurrentUserSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeProfileImages: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeResendVerification: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersMeResetPassword: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersReport: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersUserId: t.procedure
    .input(v.object({ user_id: v.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdDisplay: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdFeedback: t.procedure
    .input(v.object({ user_id: v.string() }))
    .output(v.partial(v.object({ feedback: FeedbackSchema, user: UserSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdFeedback: t.procedure
    .input(v.object({ user_id: v.string() }))
    .output(v.partial(v.object({ user: UserSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPosts: t.procedure
    .input(
      v.object({
        user_id: v.string(),
        sort_by: v.optional(v.string(), 'date'),
        types: v.string(),
        sources: v.string(),
        group_ids: v.optional(
          v.string(),
          'The group IDs of every group the current user is a member of.',
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        device_pixel_ratio: v.optional(v.number(), 1),
        latitude: v.optional(v.number()),
        longitude: v.optional(v.number()),
        radius: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(257500))),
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
        outcomes: v.optional(v.string(), ''),
        include_reposts: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1)),
          1,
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPostsSearch: t.procedure
    .input(
      v.object({
        user_id: v.string(),
        search: v.string(),
        sort_by: v.optional(v.string(), 'relevance'),
        types: v.string(),
        sources: v.string(),
        group_ids: v.optional(
          v.string(),
          'The group IDs of every group the current user is a member of.',
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        device_pixel_ratio: v.optional(v.number(), 1),
        latitude: v.optional(v.number()),
        longitude: v.optional(v.number()),
        radius: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(257500))),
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
        outcomes: v.optional(v.string(), ''),
        include_reposts: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1)),
          1,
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdProfileImage: t.procedure
    .input(v.object({ user_id: v.string(), default: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

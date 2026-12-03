import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FeedbackSchema,
  GroupSchema,
  PostSchema,
  PostSearchResultSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const postsRouter = t.router({
  getPosts: t.procedure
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
  postPosts: t.procedure
    .output(
      v.partial(
        v.object({
          identifier: v.pipe(
            v.string(),
            v.description(
              'When an error or warning is returned, this will contain a short string representing the type of error or warning that occurred.  Is null on success.\n',
            ),
          ),
          message: v.pipe(
            v.string(),
            v.description(
              'Contains text describing the reason a post  was not successful.  Is null on success.\n',
            ),
          ),
          preference_key: v.pipe(
            v.string(),
            v.description(
              "Certain types of warnings can be opted out of.  These warnings will set preference_key to a string that can be  set in the preferences object by the client to opt out of that type of warning in the future (see the description of the preferences parameter for more details).  Is null for errors, success and warnings that can't be opted out of.\n",
            ),
          ),
          result: v.pipe(
            v.string(),
            v.description(
              "One of: success, error, warning. <br /><br /> A success result indicates that the post  was submitted successfully. Note that posts may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays. <br /><br /> An error result indicates that there is an error with the post that should be shown to the user and the message property will contain text describing the error. <br /><br /> A warning result indicates that there is a warning about the post  to show the user and the message property will contain a string describing the warning.   A warning result doesn't prevent a post  from being submitted, to continue the submission process after a warning result, just re-submit (with the updated session object) to temporarily override that specific warning.\n",
            ),
          ),
          session: v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              "The updated session object that should override the client's copy of the session that was passed in the session parameter. Is null on success.\n",
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostsAll: t.procedure
    .input(
      v.object({
        types: v.string(),
        date_min: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        date_max: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 20),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        device_pixel_ratio: v.optional(v.number(), 1),
      }),
    )
    .output(v.partial(v.object({ posts: v.array(PostSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostsAllChanges: t.procedure
    .input(
      v.object({
        date_min: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        date_max: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 20),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
      }),
    )
    .output(
      v.partial(
        v.object({
          changes: v.array(
            v.partial(
              v.object({
                date: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The UTC date and time when the post was changed.'),
                ),
                post_id: v.string(),
                type: v.pipe(
                  v.string(),
                  v.description(
                    'The type of change.  One of: deleted, undeleted, satisfied, promised, unpromised, withdrawn, edited, expired\n',
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostsMultiple: t.procedure
    .input(v.object({ post_ids: v.string() }))
    .output(
      v.partial(
        v.object({
          forbidden: v.pipe(
            v.array(v.string()),
            v.description('The IDs of posts that are forbidden for the current user.'),
          ),
          not_found: v.pipe(
            v.array(v.string()),
            v.description(
              "The IDs of posts that weren't found (may have been deleted or never existed).",
            ),
          ),
          posts: v.array(PostSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostsSearch: t.procedure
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
  getPostsPostId: t.procedure
    .input(v.object({ post_id: v.string() }))
    .output(PostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPostsPostId: t.procedure
    .input(v.object({ post_id: v.string() }))
    .output(
      v.partial(
        v.object({
          identifier: v.pipe(
            v.string(),
            v.description(
              'When an error or warning is returned, this will contain a short string representing the type of error or warning that occurred.  Is null on success.\n',
            ),
          ),
          message: v.pipe(
            v.string(),
            v.description(
              'Contains text describing the reason a post update was not successful.  Is null on success.\n',
            ),
          ),
          preference_key: v.pipe(
            v.string(),
            v.description(
              "Certain types of warnings can be opted out of.  These warnings will set preference_key to a string that can be  set in the preferences object by the client to opt out of that type of warning in the future (see the description of the preferences parameter for more details).  Is null for errors, success and warnings that can't be opted out of.\n",
            ),
          ),
          result: v.pipe(
            v.string(),
            v.description(
              "One of: success, error, warning. <br /><br /> A success result indicates that the post update was submitted successfully. Note that post updates may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays. <br /><br /> An error result indicates that there is an error with the post that should be shown to the user and the message property will contain text describing the error. <br /><br /> A warning result indicates that there is a warning about the post update to show the user and the message property will contain a string describing the warning.   A warning result doesn't prevent a post update from being submitted, to continue the submission process after a warning result, just re-submit (with the updated session object) to temporarily override that specific warning.\n",
            ),
          ),
          session: v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              "The updated session object that should override the client's copy of the session that was passed in the session parameter. Is null on success.\n",
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePostsPostId: t.procedure.input(v.object({ post_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putPostsPostIdBookmark: t.procedure.input(v.object({ post_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deletePostsPostIdBookmark: t.procedure.input(v.object({ post_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPostsPostIdDisplay: t.procedure
    .input(v.object({ post_id: v.string() }))
    .output(
      v.partial(
        v.object({
          author: UserSchema,
          author_offer_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Count of offer posts made by the post author in the last 90 days.'),
          ),
          author_posts: v.pipe(
            v.array(PostSchema),
            v.description(
              'Other active posts from the post author in the last 90 days. A maximum of 30 posts will be returned.\n',
            ),
          ),
          author_wanted_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Count of wanted posts made by the post author in the last 90 days.'),
          ),
          bookmarked: v.pipe(
            v.boolean(),
            v.description(
              "Whether or not the current user has bookmarked this post.  Will be null for api key requests and for the current users' posts.",
            ),
          ),
          feedback: v.pipe(
            v.array(FeedbackSchema),
            v.description('Feedback the current user has left on the post author.'),
          ),
          groups: v.pipe(
            v.array(GroupSchema),
            v.description('The groups the post is published on.'),
          ),
          post: PostSchema,
          replied: v.pipe(
            v.boolean(),
            v.description(
              "Whether or not the current user has replied to this post.  Will be null for api key requests and for the current users' posts.",
            ),
          ),
          user_can_reply: v.pipe(
            v.boolean(),
            v.description(
              'Whether or not the current user (if any) can reply to this post. Unverified users cannot reply to posts until they verify their account.\n',
            ),
          ),
          viewed: v.pipe(
            v.boolean(),
            v.description(
              "Whether or not the current user has previously viewed this post.  Will be null for api key requests and for the current users' posts.",
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPostsPostIdPromise: t.procedure
    .input(v.object({ post_id: v.string() }))
    .output(PostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostsPostIdReply: t.procedure.input(v.object({ post_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPostsPostIdReport: t.procedure.input(v.object({ post_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putPostsPostIdSatisfy: t.procedure
    .input(v.object({ post_id: v.string() }))
    .output(PostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostsPostIdShare: t.procedure.input(v.object({ post_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putPostsPostIdUnpromise: t.procedure
    .input(v.object({ post_id: v.string() }))
    .output(PostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPostsPostIdWithdraw: t.procedure
    .input(v.object({ post_id: v.string() }))
    .output(PostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

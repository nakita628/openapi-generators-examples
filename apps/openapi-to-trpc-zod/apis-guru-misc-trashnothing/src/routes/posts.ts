import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        sort_by: z.string().default('date').exactOptional(),
        types: z.string(),
        sources: z.string(),
        group_ids: z
          .string()
          .default('The group IDs of every group the current user is a member of.')
          .exactOptional(),
        per_page: z.int().min(1).max(100).default(20).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        device_pixel_ratio: z.number().default(1).exactOptional(),
        latitude: z.number().exactOptional(),
        longitude: z.number().exactOptional(),
        radius: z.number().min(0).max(257500).exactOptional(),
        date_min: z.iso.datetime({ offset: true }).exactOptional(),
        date_max: z.iso.datetime({ offset: true }).exactOptional(),
        outcomes: z.string().default('').exactOptional(),
        user_state: z.string().default('').exactOptional(),
        include_reposts: z.int().min(0).max(1).default(1).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPosts: t.procedure
    .output(
      z.object({
        identifier: z
          .string()
          .meta({
            description:
              'When an error or warning is returned, this will contain a short string representing the type of error or warning that occurred.  Is null on success.\n',
          })
          .exactOptional(),
        message: z
          .string()
          .meta({
            description:
              'Contains text describing the reason a post  was not successful.  Is null on success.\n',
          })
          .exactOptional(),
        preference_key: z
          .string()
          .meta({
            description:
              "Certain types of warnings can be opted out of.  These warnings will set preference_key to a string that can be  set in the preferences object by the client to opt out of that type of warning in the future (see the description of the preferences parameter for more details).  Is null for errors, success and warnings that can't be opted out of.\n",
          })
          .exactOptional(),
        result: z
          .string()
          .meta({
            description:
              "One of: success, error, warning. <br /><br /> A success result indicates that the post  was submitted successfully. Note that posts may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays. <br /><br /> An error result indicates that there is an error with the post that should be shown to the user and the message property will contain text describing the error. <br /><br /> A warning result indicates that there is a warning about the post  to show the user and the message property will contain a string describing the warning.   A warning result doesn't prevent a post  from being submitted, to continue the submission process after a warning result, just re-submit (with the updated session object) to temporarily override that specific warning.\n",
          })
          .exactOptional(),
        session: z
          .record(z.string(), z.string())
          .meta({
            description:
              "The updated session object that should override the client's copy of the session that was passed in the session parameter. Is null on success.\n",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostsAll: t.procedure
    .input(
      z.object({
        types: z.string(),
        date_min: z.iso.datetime({ offset: true }),
        date_max: z.iso.datetime({ offset: true }),
        per_page: z.int().min(1).max(50).default(20).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        device_pixel_ratio: z.number().default(1).exactOptional(),
      }),
    )
    .output(z.object({ posts: z.array(PostSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostsAllChanges: t.procedure
    .input(
      z.object({
        date_min: z.iso.datetime({ offset: true }),
        date_max: z.iso.datetime({ offset: true }),
        per_page: z.int().min(1).max(50).default(20).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
      }),
    )
    .output(
      z.object({
        changes: z
          .array(
            z.object({
              date: z.iso
                .datetime({ offset: true })
                .meta({ description: 'The UTC date and time when the post was changed.' })
                .exactOptional(),
              post_id: z.string().exactOptional(),
              type: z
                .string()
                .meta({
                  description:
                    'The type of change.  One of: deleted, undeleted, satisfied, promised, unpromised, withdrawn, edited, expired\n',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostsMultiple: t.procedure
    .input(z.object({ post_ids: z.string() }))
    .output(
      z.object({
        forbidden: z
          .array(z.string())
          .meta({ description: 'The IDs of posts that are forbidden for the current user.' })
          .exactOptional(),
        not_found: z
          .array(z.string())
          .meta({
            description:
              "The IDs of posts that weren't found (may have been deleted or never existed).",
          })
          .exactOptional(),
        posts: z.array(PostSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostsSearch: t.procedure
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
        per_page: z.int().min(1).max(100).default(20).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        device_pixel_ratio: z.number().default(1).exactOptional(),
        latitude: z.number().exactOptional(),
        longitude: z.number().exactOptional(),
        radius: z.number().min(0).max(257500).exactOptional(),
        date_min: z.iso.datetime({ offset: true }).exactOptional(),
        date_max: z.iso.datetime({ offset: true }).exactOptional(),
        outcomes: z.string().default('').exactOptional(),
        user_state: z.string().default('').exactOptional(),
        include_reposts: z.int().min(0).max(1).default(1).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostsPostId: t.procedure
    .input(z.object({ post_id: z.string() }))
    .output(PostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPostsPostId: t.procedure
    .input(z.object({ post_id: z.string() }))
    .output(
      z.object({
        identifier: z
          .string()
          .meta({
            description:
              'When an error or warning is returned, this will contain a short string representing the type of error or warning that occurred.  Is null on success.\n',
          })
          .exactOptional(),
        message: z
          .string()
          .meta({
            description:
              'Contains text describing the reason a post update was not successful.  Is null on success.\n',
          })
          .exactOptional(),
        preference_key: z
          .string()
          .meta({
            description:
              "Certain types of warnings can be opted out of.  These warnings will set preference_key to a string that can be  set in the preferences object by the client to opt out of that type of warning in the future (see the description of the preferences parameter for more details).  Is null for errors, success and warnings that can't be opted out of.\n",
          })
          .exactOptional(),
        result: z
          .string()
          .meta({
            description:
              "One of: success, error, warning. <br /><br /> A success result indicates that the post update was submitted successfully. Note that post updates may not appear instantly after submission because the volunteer moderators of many groups may have additional automatic or manual review processes in place that can cause delays. <br /><br /> An error result indicates that there is an error with the post that should be shown to the user and the message property will contain text describing the error. <br /><br /> A warning result indicates that there is a warning about the post update to show the user and the message property will contain a string describing the warning.   A warning result doesn't prevent a post update from being submitted, to continue the submission process after a warning result, just re-submit (with the updated session object) to temporarily override that specific warning.\n",
          })
          .exactOptional(),
        session: z
          .record(z.string(), z.string())
          .meta({
            description:
              "The updated session object that should override the client's copy of the session that was passed in the session parameter. Is null on success.\n",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePostsPostId: t.procedure.input(z.object({ post_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putPostsPostIdBookmark: t.procedure.input(z.object({ post_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deletePostsPostIdBookmark: t.procedure.input(z.object({ post_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPostsPostIdDisplay: t.procedure
    .input(z.object({ post_id: z.string() }))
    .output(
      z.object({
        author: UserSchema.exactOptional(),
        author_offer_count: z
          .int()
          .meta({
            description: 'Count of offer posts made by the post author in the last 90 days.',
          })
          .exactOptional(),
        author_posts: z
          .array(PostSchema)
          .meta({
            description:
              'Other active posts from the post author in the last 90 days. A maximum of 30 posts will be returned.\n',
          })
          .exactOptional(),
        author_wanted_count: z
          .int()
          .meta({
            description: 'Count of wanted posts made by the post author in the last 90 days.',
          })
          .exactOptional(),
        bookmarked: z
          .boolean()
          .meta({
            description:
              "Whether or not the current user has bookmarked this post.  Will be null for api key requests and for the current users' posts.",
          })
          .exactOptional(),
        feedback: z
          .array(FeedbackSchema)
          .meta({ description: 'Feedback the current user has left on the post author.' })
          .exactOptional(),
        groups: z
          .array(GroupSchema)
          .meta({ description: 'The groups the post is published on.' })
          .exactOptional(),
        post: PostSchema.exactOptional(),
        replied: z
          .boolean()
          .meta({
            description:
              "Whether or not the current user has replied to this post.  Will be null for api key requests and for the current users' posts.",
          })
          .exactOptional(),
        user_can_reply: z
          .boolean()
          .meta({
            description:
              'Whether or not the current user (if any) can reply to this post. Unverified users cannot reply to posts until they verify their account.\n',
          })
          .exactOptional(),
        viewed: z
          .boolean()
          .meta({
            description:
              "Whether or not the current user has previously viewed this post.  Will be null for api key requests and for the current users' posts.",
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPostsPostIdPromise: t.procedure
    .input(z.object({ post_id: z.string() }))
    .output(PostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostsPostIdReply: t.procedure.input(z.object({ post_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPostsPostIdReport: t.procedure.input(z.object({ post_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putPostsPostIdSatisfy: t.procedure
    .input(z.object({ post_id: z.string() }))
    .output(PostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostsPostIdShare: t.procedure.input(z.object({ post_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putPostsPostIdUnpromise: t.procedure
    .input(z.object({ post_id: z.string() }))
    .output(PostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPostsPostIdWithdraw: t.procedure
    .input(z.object({ post_id: z.string() }))
    .output(PostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

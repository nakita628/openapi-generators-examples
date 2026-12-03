import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersMe: t.procedure.output(CurrentUserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUsersMe: t.procedure.output(CurrentUserSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersMeAlerts: t.procedure.output(z.array(AlertSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUsersMeAlerts: t.procedure.output(AlertSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUsersMeAlertsAlertId: t.procedure.input(z.object({ alert_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersMeEmail: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUsersMeEmailNotBouncing: t.procedure.output(CurrentUserSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersMeGroups: t.procedure
    .input(z.object({ membership: z.string().exactOptional() }))
    .output(z.array(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersMeLocation: t.procedure.output(CurrentUserSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersMeNotices: t.procedure
    .input(z.object({ group_ids: z.string().exactOptional() }))
    .output(z.array(GroupNoticeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMePostLocations: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersMePostLocations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMePosts: t.procedure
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
  getUsersMePostsSearch: t.procedure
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
  postUsersMeProfileImage: t.procedure
    .output(
      z.object({
        photo: PhotoResultSchema.exactOptional(),
        user: CurrentUserSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeProfileImages: t.procedure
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
    .input(z.object({ user_id: z.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdDisplay: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdFeedback: t.procedure
    .input(z.object({ user_id: z.string() }))
    .output(
      z.object({ feedback: FeedbackSchema.exactOptional(), user: UserSchema.exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdFeedback: t.procedure
    .input(z.object({ user_id: z.string() }))
    .output(z.object({ user: UserSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPosts: t.procedure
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
        per_page: z.int().min(1).max(100).default(20).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        device_pixel_ratio: z.number().default(1).exactOptional(),
        latitude: z.number().exactOptional(),
        longitude: z.number().exactOptional(),
        radius: z.number().min(0).max(257500).exactOptional(),
        date_min: z.iso.datetime({ offset: true }).exactOptional(),
        date_max: z.iso.datetime({ offset: true }).exactOptional(),
        outcomes: z.string().default('').exactOptional(),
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
  getUsersUserIdPostsSearch: t.procedure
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
        per_page: z.int().min(1).max(100).default(20).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        device_pixel_ratio: z.number().default(1).exactOptional(),
        latitude: z.number().exactOptional(),
        longitude: z.number().exactOptional(),
        radius: z.number().min(0).max(257500).exactOptional(),
        date_min: z.iso.datetime({ offset: true }).exactOptional(),
        date_max: z.iso.datetime({ offset: true }).exactOptional(),
        outcomes: z.string().default('').exactOptional(),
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
  getUsersUserIdProfileImage: t.procedure
    .input(z.object({ user_id: z.string(), default: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
  getUsersMe: t.procedure.output(Schema.toStandardSchemaV1(CurrentUserSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUsersMe: t.procedure.output(Schema.toStandardSchemaV1(CurrentUserSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersMeAlerts: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(AlertSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersMeAlerts: t.procedure.output(Schema.toStandardSchemaV1(AlertSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUsersMeAlertsAlertId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ alert_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeEmail: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUsersMeEmailNotBouncing: t.procedure
    .output(Schema.toStandardSchemaV1(CurrentUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ membership: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersMeLocation: t.procedure
    .output(Schema.toStandardSchemaV1(CurrentUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeNotices: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ group_ids: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupNoticeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMePostLocations: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            latitude: Schema.optionalKey(Schema.Number),
            longitude: Schema.optionalKey(Schema.Number),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The location name used when submitting new posts.',
              }),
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
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            latitude: Schema.optionalKey(Schema.Number),
            longitude: Schema.optionalKey(Schema.Number),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The location name used when submitting new posts.',
              }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('date'))),
          types: Schema.String,
          sources: Schema.String,
          group_ids: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('The group IDs of every group the current user is a member of.'),
            ),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          device_pixel_ratio: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          latitude: Schema.optionalKey(Schema.Number),
          longitude: Schema.optionalKey(Schema.Number),
          radius: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(257500),
            ),
          ),
          date_min: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          date_max: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          outcomes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          user_state: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          include_reposts: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          end_index: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The index of the last post being returned (an integer between start_index and num_posts).',
            }),
          ),
          group_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
            }),
          ),
          last_listings_view: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The UTC date and time when the current user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page. <br /><br /> NOTE: For requests using an api key instead of oauth, this field is always null.\n',
            }),
          ),
          num_pages: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of pages available.',
            }),
          ),
          num_posts: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of posts available.',
            }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The page number of the posts being returned.',
            }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of posts being returned per page.',
            }),
          ),
          posts: Schema.optionalKey(Schema.Array(PostSchema)),
          start_index: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The index of the first post being returned (an integer between 1 and num_posts).',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMePostsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.String,
          sort_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('relevance'))),
          types: Schema.String,
          sources: Schema.String,
          group_ids: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('The group IDs of every group the current user is a member of.'),
            ),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          device_pixel_ratio: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          latitude: Schema.optionalKey(Schema.Number),
          longitude: Schema.optionalKey(Schema.Number),
          radius: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(257500),
            ),
          ),
          date_min: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          date_max: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          outcomes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          user_state: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          include_reposts: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          end_index: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The index of the last post being returned (an integer between start_index and num_posts).',
            }),
          ),
          group_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
            }),
          ),
          num_pages: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of pages available.',
            }),
          ),
          num_posts: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of posts available.',
            }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The page number of the posts being returned.',
            }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of posts being returned per page.',
            }),
          ),
          posts: Schema.optionalKey(Schema.Array(PostSearchResultSchema)),
          start_index: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The index of the first post being returned (an integer between 1 and num_posts).',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMeProfileImage: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          photo: Schema.optionalKey(PhotoResultSchema),
          user: Schema.optionalKey(CurrentUserSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeProfileImages: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            image: Schema.optionalKey(Schema.String.annotate({ description: 'An image URL.' })),
            source: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The source of the image.  Currently one of: gravatar, facebook, google <br /><br /> NOTE: Additional sources may be added in the future (eg. 'trashnothing' when support for uploading custom profile images is added) so clients should take care to support arbitrary sources being returned.\n",
              }),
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdDisplay: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feedback: Schema.optionalKey(
            Schema.Array(FeedbackSchema).annotate({
              description: 'Feedback the current user has left on the user.',
            }),
          ),
          offer_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Count of offer posts made by the user in the last 90 days.',
            }),
          ),
          posts: Schema.optionalKey(
            Schema.Array(PostSchema).annotate({
              description:
                'Other active posts from the user in the last 90 days. A maximum of 30 posts will be returned.\n',
            }),
          ),
          user: Schema.optionalKey(UserSchema),
          wanted_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Count of wanted posts made by the user in the last 90 days.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdFeedback: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feedback: Schema.optionalKey(FeedbackSchema),
          user: Schema.optionalKey(UserSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdFeedback: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.optionalKey(UserSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPosts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          sort_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('date'))),
          types: Schema.String,
          sources: Schema.String,
          group_ids: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('The group IDs of every group the current user is a member of.'),
            ),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          device_pixel_ratio: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          latitude: Schema.optionalKey(Schema.Number),
          longitude: Schema.optionalKey(Schema.Number),
          radius: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(257500),
            ),
          ),
          date_min: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          date_max: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          outcomes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          include_reposts: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          end_index: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The index of the last post being returned (an integer between start_index and num_posts).',
            }),
          ),
          group_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
            }),
          ),
          last_listings_view: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The UTC date and time when the current user last viewed the newest posts on the All Posts page (may be null). <br /><br /> NOTE: For this to be accurate, clients must update the last_listings_view property of the current user every time the user is shown the newest posts on the All Posts page. <br /><br /> NOTE: For requests using an api key instead of oauth, this field is always null.\n',
            }),
          ),
          num_pages: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of pages available.',
            }),
          ),
          num_posts: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of posts available.',
            }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The page number of the posts being returned.',
            }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of posts being returned per page.',
            }),
          ),
          posts: Schema.optionalKey(Schema.Array(PostSchema)),
          start_index: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The index of the first post being returned (an integer between 1 and num_posts).',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPostsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          search: Schema.String,
          sort_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('relevance'))),
          types: Schema.String,
          sources: Schema.String,
          group_ids: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('The group IDs of every group the current user is a member of.'),
            ),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          device_pixel_ratio: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          latitude: Schema.optionalKey(Schema.Number),
          longitude: Schema.optionalKey(Schema.Number),
          radius: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(257500),
            ),
          ),
          date_min: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          date_max: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          outcomes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          include_reposts: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          end_index: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The index of the last post being returned (an integer between start_index and num_posts).',
            }),
          ),
          group_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "The IDs of the groups that the posts were retrieved from (will be null when no group IDs were used). These IDs may be a subset of the requested group IDs when a request includes group IDs for groups that are not open archives and that the current user is not a member of.  If the open_archive_groups source is used, these IDs may include the IDs of open archive groups that weren't present in the group_ids parameter of the request.\n",
            }),
          ),
          num_pages: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of pages available.',
            }),
          ),
          num_posts: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of posts available.',
            }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The page number of the posts being returned.',
            }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of posts being returned per page.',
            }),
          ),
          posts: Schema.optionalKey(Schema.Array(PostSearchResultSchema)),
          start_index: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The index of the first post being returned (an integer between 1 and num_posts).',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdProfileImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String, default: Schema.optionalKey(Schema.String) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroupsNameJson: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            group: Schema.StructWithRest(
              Schema.Struct({
                id: Schema.Number.check(Schema.isInt()),
                automatic: Schema.Boolean,
                name: Schema.String,
                user_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                mentionable_level: Schema.Number.check(Schema.isInt()),
                messageable_level: Schema.Number.check(Schema.isInt()),
                visibility_level: Schema.Number.check(Schema.isInt()),
                primary_group: Schema.Boolean,
                title: Schema.NullOr(Schema.String),
                grant_trust_level: Schema.NullOr(Schema.String),
                incoming_email: Schema.NullOr(Schema.String),
                has_messages: Schema.Boolean,
                flair_url: Schema.NullOr(Schema.String),
                flair_bg_color: Schema.NullOr(Schema.String),
                flair_color: Schema.NullOr(Schema.String),
                bio_raw: Schema.NullOr(Schema.String),
                bio_cooked: Schema.NullOr(Schema.String),
                bio_excerpt: Schema.NullOr(Schema.String),
                public_admission: Schema.Boolean,
                public_exit: Schema.Boolean,
                allow_membership_requests: Schema.Boolean,
                full_name: Schema.NullOr(Schema.String),
                default_notification_level: Schema.Number.check(Schema.isInt()),
                membership_request_template: Schema.NullOr(Schema.String),
                is_group_user: Schema.Boolean,
                members_visibility_level: Schema.Number.check(Schema.isInt()),
                can_see_members: Schema.Boolean,
                can_admin_group: Schema.Boolean,
                can_edit_group: Schema.optionalKey(Schema.Boolean),
                publish_read_state: Schema.Boolean,
                is_group_owner_display: Schema.Boolean,
                mentionable: Schema.Boolean,
                messageable: Schema.Boolean,
                automatic_membership_email_domains: Schema.NullOr(Schema.String),
                smtp_updated_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
                smtp_updated_by: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
                smtp_enabled: Schema.optionalKey(Schema.Boolean),
                smtp_server: Schema.NullOr(Schema.String),
                smtp_port: Schema.NullOr(Schema.String),
                smtp_ssl_mode: Schema.NullOr(Schema.Number.check(Schema.isInt())),
                email_username: Schema.NullOr(Schema.String),
                email_from_alias: Schema.optionalKey(Schema.NullOr(Schema.String)),
                email_password: Schema.NullOr(Schema.String),
                message_count: Schema.Number.check(Schema.isInt()),
                allow_unknown_sender_topic_replies: Schema.Boolean,
                associated_group_ids: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                watching_category_ids: Schema.Array(Schema.Unknown),
                tracking_category_ids: Schema.Array(Schema.Unknown),
                watching_first_post_category_ids: Schema.Array(Schema.Unknown),
                regular_category_ids: Schema.Array(Schema.Unknown),
                muted_category_ids: Schema.Array(Schema.Unknown),
                watching_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                watching_first_post_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                tracking_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                regular_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                muted_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'id',
                    'automatic',
                    'name',
                    'user_count',
                    'mentionable_level',
                    'messageable_level',
                    'visibility_level',
                    'primary_group',
                    'title',
                    'grant_trust_level',
                    'incoming_email',
                    'has_messages',
                    'flair_url',
                    'flair_bg_color',
                    'flair_color',
                    'bio_raw',
                    'bio_cooked',
                    'bio_excerpt',
                    'public_admission',
                    'public_exit',
                    'allow_membership_requests',
                    'full_name',
                    'default_notification_level',
                    'membership_request_template',
                    'is_group_user',
                    'members_visibility_level',
                    'can_see_members',
                    'can_admin_group',
                    'can_edit_group',
                    'publish_read_state',
                    'is_group_owner_display',
                    'mentionable',
                    'messageable',
                    'automatic_membership_email_domains',
                    'smtp_updated_at',
                    'smtp_updated_by',
                    'smtp_enabled',
                    'smtp_server',
                    'smtp_port',
                    'smtp_ssl_mode',
                    'email_username',
                    'email_from_alias',
                    'email_password',
                    'message_count',
                    'allow_unknown_sender_topic_replies',
                    'associated_group_ids',
                    'watching_category_ids',
                    'tracking_category_ids',
                    'watching_first_post_category_ids',
                    'regular_category_ids',
                    'muted_category_ids',
                    'watching_tags',
                    'watching_first_post_tags',
                    'tracking_tags',
                    'regular_tags',
                    'muted_tags',
                  ].includes(key),
                ),
              ),
            ),
            extras: Schema.StructWithRest(
              Schema.Struct({ visible_group_names: Schema.Array(Schema.Unknown) }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['visible_group_names'].includes(key)),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['group', 'extras'].includes(key)),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsIdJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          group: Schema.StructWithRest(
            Schema.Struct({
              name: Schema.String,
              full_name: Schema.optionalKey(Schema.String),
              bio_raw: Schema.optionalKey(Schema.String.annotate({ description: 'About Group' })),
              usernames: Schema.optionalKey(
                Schema.String.annotate({ description: 'comma,separated' }),
              ),
              owner_usernames: Schema.optionalKey(
                Schema.String.annotate({ description: 'comma,separated' }),
              ),
              automatic_membership_email_domains: Schema.optionalKey(
                Schema.String.annotate({ description: 'pipe|separated' }),
              ),
              visibility_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              primary_group: Schema.optionalKey(Schema.Boolean),
              flair_icon: Schema.optionalKey(Schema.String),
              flair_upload_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              flair_bg_color: Schema.optionalKey(Schema.String),
              public_admission: Schema.optionalKey(Schema.Boolean),
              public_exit: Schema.optionalKey(Schema.Boolean),
              default_notification_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              muted_category_ids: Schema.optionalKey(
                Schema.Array(Schema.Number.check(Schema.isInt())),
              ),
              regular_category_ids: Schema.optionalKey(
                Schema.Array(Schema.Number.check(Schema.isInt())),
              ),
              watching_category_ids: Schema.optionalKey(
                Schema.Array(Schema.Number.check(Schema.isInt())),
              ),
              tracking_category_ids: Schema.optionalKey(
                Schema.Array(Schema.Number.check(Schema.isInt())),
              ),
              watching_first_post_category_ids: Schema.optionalKey(
                Schema.Array(Schema.Number.check(Schema.isInt())),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'name',
                  'full_name',
                  'bio_raw',
                  'usernames',
                  'owner_usernames',
                  'automatic_membership_email_domains',
                  'visibility_level',
                  'primary_group',
                  'flair_icon',
                  'flair_upload_id',
                  'flair_bg_color',
                  'public_admission',
                  'public_exit',
                  'default_notification_level',
                  'muted_category_ids',
                  'regular_category_ids',
                  'watching_category_ids',
                  'tracking_category_ids',
                  'watching_first_post_category_ids',
                ].includes(key),
              ),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({ success: Schema.String.annotate({ jsonSchemaExamples: ['OK'] }) }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['success'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsByIdIdJson: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            group: Schema.StructWithRest(
              Schema.Struct({
                id: Schema.Number.check(Schema.isInt()),
                automatic: Schema.Boolean,
                name: Schema.String,
                user_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                mentionable_level: Schema.Number.check(Schema.isInt()),
                messageable_level: Schema.Number.check(Schema.isInt()),
                visibility_level: Schema.Number.check(Schema.isInt()),
                primary_group: Schema.Boolean,
                title: Schema.NullOr(Schema.String),
                grant_trust_level: Schema.NullOr(Schema.String),
                incoming_email: Schema.NullOr(Schema.String),
                has_messages: Schema.Boolean,
                flair_url: Schema.NullOr(Schema.String),
                flair_bg_color: Schema.NullOr(Schema.String),
                flair_color: Schema.NullOr(Schema.String),
                bio_raw: Schema.NullOr(Schema.String),
                bio_cooked: Schema.NullOr(Schema.String),
                bio_excerpt: Schema.NullOr(Schema.String),
                public_admission: Schema.Boolean,
                public_exit: Schema.Boolean,
                allow_membership_requests: Schema.Boolean,
                full_name: Schema.NullOr(Schema.String),
                default_notification_level: Schema.Number.check(Schema.isInt()),
                membership_request_template: Schema.NullOr(Schema.String),
                is_group_user: Schema.Boolean,
                members_visibility_level: Schema.Number.check(Schema.isInt()),
                can_see_members: Schema.Boolean,
                can_admin_group: Schema.Boolean,
                can_edit_group: Schema.optionalKey(Schema.Boolean),
                publish_read_state: Schema.Boolean,
                is_group_owner_display: Schema.Boolean,
                mentionable: Schema.Boolean,
                messageable: Schema.Boolean,
                automatic_membership_email_domains: Schema.NullOr(Schema.String),
                smtp_updated_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
                smtp_updated_by: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
                smtp_enabled: Schema.optionalKey(Schema.Boolean),
                smtp_server: Schema.NullOr(Schema.String),
                smtp_port: Schema.NullOr(Schema.String),
                smtp_ssl_mode: Schema.NullOr(Schema.Number.check(Schema.isInt())),
                email_username: Schema.NullOr(Schema.String),
                email_from_alias: Schema.optionalKey(Schema.NullOr(Schema.String)),
                email_password: Schema.NullOr(Schema.String),
                message_count: Schema.Number.check(Schema.isInt()),
                allow_unknown_sender_topic_replies: Schema.Boolean,
                associated_group_ids: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                watching_category_ids: Schema.Array(Schema.Unknown),
                tracking_category_ids: Schema.Array(Schema.Unknown),
                watching_first_post_category_ids: Schema.Array(Schema.Unknown),
                regular_category_ids: Schema.Array(Schema.Unknown),
                muted_category_ids: Schema.Array(Schema.Unknown),
                watching_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                watching_first_post_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                tracking_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                regular_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                muted_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'id',
                    'automatic',
                    'name',
                    'user_count',
                    'mentionable_level',
                    'messageable_level',
                    'visibility_level',
                    'primary_group',
                    'title',
                    'grant_trust_level',
                    'incoming_email',
                    'has_messages',
                    'flair_url',
                    'flair_bg_color',
                    'flair_color',
                    'bio_raw',
                    'bio_cooked',
                    'bio_excerpt',
                    'public_admission',
                    'public_exit',
                    'allow_membership_requests',
                    'full_name',
                    'default_notification_level',
                    'membership_request_template',
                    'is_group_user',
                    'members_visibility_level',
                    'can_see_members',
                    'can_admin_group',
                    'can_edit_group',
                    'publish_read_state',
                    'is_group_owner_display',
                    'mentionable',
                    'messageable',
                    'automatic_membership_email_domains',
                    'smtp_updated_at',
                    'smtp_updated_by',
                    'smtp_enabled',
                    'smtp_server',
                    'smtp_port',
                    'smtp_ssl_mode',
                    'email_username',
                    'email_from_alias',
                    'email_password',
                    'message_count',
                    'allow_unknown_sender_topic_replies',
                    'associated_group_ids',
                    'watching_category_ids',
                    'tracking_category_ids',
                    'watching_first_post_category_ids',
                    'regular_category_ids',
                    'muted_category_ids',
                    'watching_tags',
                    'watching_first_post_tags',
                    'tracking_tags',
                    'regular_tags',
                    'muted_tags',
                  ].includes(key),
                ),
              ),
            ),
            extras: Schema.StructWithRest(
              Schema.Struct({ visible_group_names: Schema.Array(Schema.Unknown) }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['visible_group_names'].includes(key)),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['group', 'extras'].includes(key)),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsNameMembersJson: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            members: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.Number.check(Schema.isInt()),
                  username: Schema.String,
                  name: Schema.NullOr(Schema.String),
                  avatar_template: Schema.String,
                  title: Schema.NullOr(Schema.String),
                  last_posted_at: Schema.String,
                  last_seen_at: Schema.String,
                  added_at: Schema.String,
                  timezone: Schema.String,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'id',
                      'username',
                      'name',
                      'avatar_template',
                      'title',
                      'last_posted_at',
                      'last_seen_at',
                      'added_at',
                      'timezone',
                    ].includes(key),
                  ),
                ),
              ),
            ),
            owners: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.Number.check(Schema.isInt()),
                  username: Schema.String,
                  name: Schema.NullOr(Schema.String),
                  avatar_template: Schema.String,
                  title: Schema.NullOr(Schema.String),
                  last_posted_at: Schema.String,
                  last_seen_at: Schema.String,
                  added_at: Schema.String,
                  timezone: Schema.String,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'id',
                      'username',
                      'name',
                      'avatar_template',
                      'title',
                      'last_posted_at',
                      'last_seen_at',
                      'added_at',
                      'timezone',
                    ].includes(key),
                  ),
                ),
              ),
            ),
            meta: Schema.StructWithRest(
              Schema.Struct({
                total: Schema.Number.check(Schema.isInt()),
                limit: Schema.Number.check(Schema.isInt()),
                offset: Schema.Number.check(Schema.isInt()),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['total', 'limit', 'offset'].includes(key)),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['members', 'owners', 'meta'].includes(key)),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsIdMembersJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          usernames: Schema.optionalKey(
            Schema.String.annotate({
              description: 'comma separated list',
              jsonSchemaExamples: ['username1,username2'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            success: Schema.String,
            usernames: Schema.Array(Schema.Unknown),
            emails: Schema.Array(Schema.Unknown),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['success', 'usernames', 'emails'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsIdMembersJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          usernames: Schema.optionalKey(
            Schema.String.annotate({
              description: 'comma separated list',
              jsonSchemaExamples: ['username1,username2'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            success: Schema.String,
            usernames: Schema.Array(Schema.Unknown),
            skipped_usernames: Schema.Array(Schema.Unknown),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['success', 'usernames', 'skipped_usernames'].includes(key),
            ),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

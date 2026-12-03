import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdminBackupsJson: t.procedure
    .output(
      z
        .array(z.object({ filename: z.string(), last_modified: z.string(), size: z.int() }))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminBackupsJson: t.procedure
    .input(z.strictObject({ with_uploads: z.boolean() }))
    .output(z.strictObject({ success: z.string().meta({ examples: ['OK'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminBackupsFilename: t.procedure
    .input(z.object({ filename: z.string(), token: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminBackupsFilename: t.procedure.input(z.object({ filename: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminBadgesJson: t.procedure
    .output(
      z.strictObject({
        admin_badges: z.strictObject({
          badge_grouping_ids: z.array(z.any()),
          badge_ids: z.array(z.any()),
          badge_type_ids: z.array(z.any()),
          protected_system_fields: z.array(z.any()),
          triggers: z.strictObject({
            none: z.int(),
            post_action: z.int(),
            post_revision: z.int(),
            trust_level_change: z.int(),
            user_change: z.int(),
          }),
        }),
        badge_groupings: z.array(
          z.strictObject({
            description: z.string().nullable(),
            id: z.int(),
            name: z.string(),
            position: z.int(),
            system: z.boolean(),
          }),
        ),
        badge_types: z.array(
          z.strictObject({ id: z.int(), name: z.string(), sort_order: z.int() }),
        ),
        badges: z.array(
          z.strictObject({
            allow_title: z.boolean(),
            auto_revoke: z.boolean(),
            badge_grouping_id: z.int(),
            badge_type_id: z.int(),
            description: z.string(),
            enabled: z.boolean(),
            grant_count: z.int(),
            i18n_name: z.string().nullable().exactOptional(),
            icon: z.string(),
            id: z.int(),
            image_url: z.string().nullable(),
            listable: z.boolean(),
            long_description: z.string(),
            manually_grantable: z.boolean(),
            multiple_grant: z.boolean(),
            name: z.string(),
            query: z.string().nullable(),
            show_posts: z.boolean(),
            slug: z.string(),
            system: z.boolean(),
            target_posts: z.boolean(),
            trigger: z.int().nullable(),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminBadgesJson: t.procedure
    .input(
      z.strictObject({
        badge_type_id: z
          .int()
          .meta({
            description: 'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
          }),
        name: z.string().meta({ description: 'The name for the new badge.' }),
      }),
    )
    .output(
      z.strictObject({
        badge: z.strictObject({
          allow_title: z.boolean(),
          auto_revoke: z.boolean(),
          badge_grouping_id: z.int(),
          badge_type_id: z.int(),
          description: z.string(),
          enabled: z.boolean(),
          grant_count: z.int(),
          icon: z.string(),
          id: z.int(),
          image_url: z.string().nullable(),
          listable: z.boolean(),
          long_description: z.string(),
          manually_grantable: z.boolean(),
          multiple_grant: z.boolean(),
          name: z.string(),
          query: z.string().nullable(),
          show_posts: z.boolean(),
          slug: z.string(),
          system: z.boolean(),
          target_posts: z.boolean(),
          trigger: z.string().nullable(),
        }),
        badge_types: z.array(
          z.strictObject({ id: z.int(), name: z.string(), sort_order: z.int() }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminBadgesIdJson: t.procedure
    .input(
      z.object({
        id: z.int(),
        badge_type_id: z
          .int()
          .meta({
            description: 'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
          }),
        name: z.string().meta({ description: 'The name for the new badge.' }),
      }),
    )
    .output(
      z.strictObject({
        badge: z.strictObject({
          allow_title: z.boolean(),
          auto_revoke: z.boolean(),
          badge_grouping_id: z.int(),
          badge_type_id: z.int(),
          description: z.string(),
          enabled: z.boolean(),
          grant_count: z.int(),
          icon: z.string(),
          id: z.int(),
          image_url: z.string().nullable(),
          listable: z.boolean(),
          long_description: z.string(),
          manually_grantable: z.boolean(),
          multiple_grant: z.boolean(),
          name: z.string(),
          query: z.string().nullable(),
          show_posts: z.boolean(),
          slug: z.string(),
          system: z.boolean(),
          target_posts: z.boolean(),
          trigger: z.string().nullable(),
        }),
        badge_types: z.array(
          z.strictObject({ id: z.int(), name: z.string(), sort_order: z.int() }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminBadgesIdJson: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminGroupsJson: t.procedure
    .input(
      z.strictObject({
        group: z.strictObject({
          automatic_membership_email_domains: z
            .string()
            .meta({ description: 'pipe|separated' })
            .exactOptional(),
          bio_raw: z.string().meta({ description: 'About Group' }).exactOptional(),
          default_notification_level: z.int().exactOptional(),
          flair_bg_color: z.string().exactOptional(),
          flair_icon: z.string().exactOptional(),
          flair_upload_id: z.int().exactOptional(),
          full_name: z.string().exactOptional(),
          muted_category_ids: z.array(z.int()).exactOptional(),
          name: z.string(),
          owner_usernames: z.string().meta({ description: 'comma,separated' }).exactOptional(),
          primary_group: z.boolean().exactOptional(),
          public_admission: z.boolean().exactOptional(),
          public_exit: z.boolean().exactOptional(),
          regular_category_ids: z.array(z.int()).exactOptional(),
          tracking_category_ids: z.array(z.int()).exactOptional(),
          usernames: z.string().meta({ description: 'comma,separated' }).exactOptional(),
          visibility_level: z.int().exactOptional(),
          watching_category_ids: z.array(z.int()).exactOptional(),
          watching_first_post_category_ids: z.array(z.int()).exactOptional(),
        }),
      }),
    )
    .output(
      z.strictObject({
        basic_group: z.strictObject({
          allow_membership_requests: z.boolean(),
          automatic: z.boolean(),
          bio_cooked: z.string().nullable(),
          bio_excerpt: z.string().nullable(),
          bio_raw: z.string().nullable(),
          can_admin_group: z.boolean(),
          can_edit_group: z.boolean().exactOptional(),
          can_see_members: z.boolean(),
          default_notification_level: z.int(),
          flair_bg_color: z.string().nullable(),
          flair_color: z.string().nullable(),
          flair_url: z.string().nullable(),
          full_name: z.string().nullable(),
          grant_trust_level: z.string().nullable(),
          has_messages: z.boolean(),
          id: z.int(),
          incoming_email: z.string().nullable(),
          members_visibility_level: z.int(),
          membership_request_template: z.string().nullable(),
          mentionable_level: z.int(),
          messageable_level: z.int(),
          name: z.string(),
          primary_group: z.boolean(),
          public_admission: z.boolean(),
          public_exit: z.boolean(),
          publish_read_state: z.boolean(),
          title: z.string().nullable(),
          user_count: z.int(),
          visibility_level: z.int(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminGroupsIdJson: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.strictObject({ success: z.string().meta({ examples: ['OK'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersListFlagJson: t.procedure
    .input(
      z.object({
        flag: z.enum(['active', 'new', 'staff', 'suspended', 'blocked', 'suspect']),
        order: z
          .enum([
            'created',
            'last_emailed',
            'seen',
            'username',
            'email',
            'trust_level',
            'days_visited',
            'posts_read',
            'topics_viewed',
            'posts',
            'read_time',
          ])
          .exactOptional(),
        asc: z.literal('true').exactOptional(),
        page: z.int().exactOptional(),
        show_emails: z.boolean().exactOptional(),
      }),
    )
    .output(
      z
        .array(
          z.object({
            active: z.boolean(),
            admin: z.boolean(),
            avatar_template: z.string(),
            created_at: z.string(),
            created_at_age: z.number().nullable(),
            days_visited: z.int(),
            email: z.string().exactOptional(),
            flag_level: z.int(),
            id: z.int(),
            last_emailed_age: z.number().nullable(),
            last_emailed_at: z.string().nullable(),
            last_seen_age: z.number().nullable(),
            last_seen_at: z.string().nullable(),
            manual_locked_trust_level: z.string().nullable(),
            moderator: z.boolean(),
            name: z.string().nullable(),
            post_count: z.int(),
            posts_read_count: z.int(),
            secondary_emails: z.array(z.any()).exactOptional(),
            staged: z.boolean(),
            time_read: z.int(),
            title: z.string().nullable(),
            topics_entered: z.int(),
            trust_level: z.int(),
            username: z.string(),
          }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersIdJson: t.procedure
    .input(z.object({ id: z.int() }))
    .output(
      z.strictObject({
        active: z.boolean(),
        admin: z.boolean(),
        api_key_count: z.int(),
        approved_by: z
          .strictObject({
            avatar_template: z.string(),
            id: z.int(),
            name: z.string(),
            username: z.string(),
          })
          .nullable(),
        associated_accounts: z.array(z.any()).exactOptional(),
        avatar_template: z.string(),
        badge_count: z.int(),
        bounce_score: z.int().nullable(),
        can_activate: z.boolean(),
        can_be_anonymized: z.boolean(),
        can_be_deleted: z.boolean(),
        can_be_merged: z.boolean(),
        can_deactivate: z.boolean(),
        can_delete_all_posts: z.boolean(),
        can_delete_sso_record: z.boolean(),
        can_disable_second_factor: z.boolean(),
        can_grant_admin: z.boolean(),
        can_grant_moderation: z.boolean(),
        can_impersonate: z.boolean(),
        can_revoke_admin: z.boolean(),
        can_revoke_moderation: z.boolean(),
        can_send_activation_email: z.boolean(),
        can_view_action_logs: z.boolean(),
        created_at: z.string(),
        created_at_age: z.number().nullable(),
        days_visited: z.int(),
        external_ids: z.object({}),
        flag_level: z.int(),
        flags_given_count: z.int(),
        flags_received_count: z.int(),
        full_suspend_reason: z.string().nullable(),
        groups: z.array(
          z.strictObject({
            allow_membership_requests: z.boolean(),
            automatic: z.boolean(),
            bio_cooked: z.string().nullable(),
            bio_excerpt: z.string().nullable(),
            bio_raw: z.string().nullable(),
            can_admin_group: z.boolean(),
            can_see_members: z.boolean(),
            default_notification_level: z.int(),
            display_name: z.string(),
            flair_bg_color: z.string().nullable(),
            flair_color: z.string().nullable(),
            flair_url: z.string().nullable(),
            full_name: z.string().nullable(),
            grant_trust_level: z.string().nullable(),
            has_messages: z.boolean(),
            id: z.int(),
            incoming_email: z.string().nullable(),
            members_visibility_level: z.int(),
            membership_request_template: z.string().nullable(),
            mentionable_level: z.int(),
            messageable_level: z.int(),
            name: z.string(),
            primary_group: z.boolean(),
            public_admission: z.boolean(),
            public_exit: z.boolean(),
            publish_read_state: z.boolean(),
            title: z.string().nullable(),
            user_count: z.int(),
            visibility_level: z.int(),
          }),
        ),
        id: z.int(),
        ip_address: z.string(),
        last_emailed_age: z.number().nullable(),
        last_emailed_at: z.string().nullable(),
        last_seen_age: z.number().nullable(),
        last_seen_at: z.string().nullable(),
        like_count: z.int(),
        like_given_count: z.int(),
        manual_locked_trust_level: z.string().nullable(),
        moderator: z.boolean(),
        name: z.string().nullable(),
        next_penalty: z.string().exactOptional(),
        penalty_counts: z.strictObject({ silenced: z.int(), suspended: z.int() }).exactOptional(),
        post_count: z.int(),
        post_edits_count: z.int().nullable().exactOptional(),
        posts_read_count: z.int(),
        primary_group_id: z.string().nullable(),
        private_topics_count: z.int(),
        registration_ip_address: z.string().nullable(),
        reset_bounce_score_after: z.string().nullable(),
        silence_reason: z.string().nullable(),
        silenced_by: z.string().nullable(),
        single_sign_on_record: z.string().nullable(),
        staged: z.boolean(),
        suspended_by: z.string().nullable(),
        time_read: z.int(),
        title: z.string().nullable(),
        tl3_requirements: z
          .strictObject({
            days_visited: z.int(),
            max_flagged_by_users: z.int(),
            max_flagged_posts: z.int(),
            min_days_visited: z.int(),
            min_likes_given: z.int(),
            min_likes_received: z.int(),
            min_likes_received_days: z.int(),
            min_likes_received_users: z.int(),
            min_posts_read: z.int(),
            min_posts_read_all_time: z.int(),
            min_topics_replied_to: z.int(),
            min_topics_viewed: z.int(),
            min_topics_viewed_all_time: z.int(),
            num_flagged_by_users: z.int(),
            num_flagged_posts: z.int(),
            num_likes_given: z.int(),
            num_likes_received: z.int(),
            num_likes_received_days: z.int(),
            num_likes_received_users: z.int(),
            num_topics_replied_to: z.int(),
            on_grace_period: z.boolean(),
            penalty_counts: z.strictObject({
              silenced: z.int(),
              suspended: z.int(),
              total: z.int(),
            }),
            posts_read: z.int(),
            posts_read_all_time: z.int(),
            requirements_lost: z.boolean(),
            requirements_met: z.boolean(),
            time_period: z.int(),
            topics_viewed: z.int(),
            topics_viewed_all_time: z.int(),
            trust_level_locked: z.boolean(),
          })
          .exactOptional(),
        topic_count: z.int(),
        topics_entered: z.int(),
        trust_level: z.int(),
        username: z.string(),
        warnings_received_count: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminUsersIdJson: t.procedure
    .input(
      z.object({
        id: z.int(),
        block_email: z.boolean().exactOptional(),
        block_ip: z.boolean().exactOptional(),
        block_urls: z.boolean().exactOptional(),
        delete_posts: z.boolean().exactOptional(),
      }),
    )
    .output(z.strictObject({ deleted: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminUsersIdAnonymizeJson: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.strictObject({ success: z.string(), username: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminUsersIdLogOutJson: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.strictObject({ success: z.string().meta({ examples: ['OK'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminUsersIdSilenceJson: t.procedure
    .input(
      z.object({
        id: z.int(),
        message: z
          .string()
          .meta({ description: 'Will send an email with this message when present' })
          .exactOptional(),
        post_action: z
          .string()
          .meta({ examples: ['delete'] })
          .exactOptional(),
        reason: z.string().exactOptional(),
        silenced_till: z
          .string()
          .meta({ examples: ['2022-06-01T08:00:00.000Z'] })
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        silence: z.strictObject({
          silence_reason: z.string(),
          silenced: z.boolean(),
          silenced_at: z.string(),
          silenced_by: z.strictObject({
            avatar_template: z.string(),
            id: z.int(),
            name: z.string(),
            username: z.string(),
          }),
          silenced_till: z.string(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminUsersIdSuspendJson: t.procedure
    .input(
      z.object({
        id: z.int(),
        message: z
          .string()
          .meta({ description: 'Will send an email with this message when present' })
          .exactOptional(),
        post_action: z
          .string()
          .meta({ examples: ['delete'] })
          .exactOptional(),
        reason: z.string(),
        suspend_until: z.string().meta({ examples: ['2121-02-22'] }),
      }),
    )
    .output(
      z.strictObject({
        suspension: z.strictObject({
          full_suspend_reason: z.string(),
          suspend_reason: z.string(),
          suspended_at: z.string(),
          suspended_by: z.strictObject({
            avatar_template: z.string(),
            id: z.int(),
            name: z.string(),
            username: z.string(),
          }),
          suspended_till: z.string(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

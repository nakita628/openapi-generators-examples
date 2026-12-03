import { os } from '@orpc/server'
import * as z from 'zod'

export const putTIdJson = os
  .route({
    method: 'PUT',
    path: '/t/-/{id}.json',
    tags: ['Topics'],
    summary: 'Update a topic',
    successDescription: 'topic updated',
  })
  .input(
    z.object({
      id: z.string(),
      topic: z
        .object({ category_id: z.int().exactOptional(), title: z.string().exactOptional() })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      basic_topic: z
        .object({
          fancy_title: z.string().exactOptional(),
          id: z.int().exactOptional(),
          posts_count: z.int().exactOptional(),
          slug: z.string().exactOptional(),
          title: z.string().exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTExternalIdExternalIdJson = os
  .route({
    method: 'GET',
    path: '/t/external_id/{external_id}.json',
    tags: ['Topics'],
    summary: 'Get topic by external_id',
  })
  .input(z.object({ external_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTIdJson = os
  .route({
    method: 'GET',
    path: '/t/{id}.json',
    tags: ['Topics'],
    summary: 'Get a single topic',
    successDescription: 'specific posts',
  })
  .input(z.object({ id: z.string() }))
  .output(
    z.strictObject({
      actions_summary: z.array(
        z.strictObject({ can_act: z.boolean(), count: z.int(), hidden: z.boolean(), id: z.int() }),
      ),
      archetype: z.string(),
      archived: z.boolean(),
      bookmarked: z.boolean(),
      bookmarks: z.array(z.any()),
      category_id: z.int(),
      chunk_size: z.int(),
      closed: z.boolean(),
      created_at: z.string(),
      current_post_number: z.int().exactOptional(),
      deleted_at: z.string().nullable(),
      deleted_by: z.string().nullable(),
      details: z.strictObject({
        can_archive_topic: z.boolean(),
        can_close_topic: z.boolean(),
        can_convert_topic: z.boolean(),
        can_create_post: z.boolean(),
        can_delete: z.boolean(),
        can_edit: z.boolean(),
        can_edit_staff_notes: z.boolean(),
        can_flag_topic: z.boolean().exactOptional(),
        can_invite_to: z.boolean().exactOptional(),
        can_invite_via_email: z.boolean().exactOptional(),
        can_moderate_category: z.boolean(),
        can_move_posts: z.boolean(),
        can_pin_unpin_topic: z.boolean(),
        can_remove_allowed_users: z.boolean(),
        can_remove_self_id: z.int(),
        can_reply_as_new_topic: z.boolean(),
        can_review_topic: z.boolean(),
        can_split_merge_topic: z.boolean(),
        can_toggle_topic_visibility: z.boolean(),
        created_by: z.strictObject({
          avatar_template: z.string(),
          id: z.int(),
          name: z.string(),
          username: z.string(),
        }),
        last_poster: z.strictObject({
          avatar_template: z.string(),
          id: z.int(),
          name: z.string(),
          username: z.string(),
        }),
        notification_level: z.int(),
        participants: z
          .array(
            z.strictObject({
              admin: z.boolean(),
              avatar_template: z.string(),
              flair_bg_color: z.string().nullable(),
              flair_color: z.string().nullable(),
              flair_name: z.string().nullable(),
              flair_url: z.string().nullable(),
              id: z.int(),
              moderator: z.boolean(),
              name: z.string(),
              post_count: z.int(),
              primary_group_name: z.string().nullable(),
              trust_level: z.int(),
              username: z.string(),
            }),
          )
          .exactOptional(),
      }),
      draft: z.string().nullable(),
      draft_key: z.string(),
      draft_sequence: z.int(),
      fancy_title: z.string(),
      featured_link: z.string().nullable(),
      has_deleted: z.boolean(),
      has_summary: z.boolean(),
      highest_post_number: z.int().nullable(),
      id: z.int(),
      image_url: z.string().nullable(),
      last_posted_at: z.string().nullable(),
      like_count: z.int(),
      message_bus_last_id: z.int(),
      participant_count: z.int(),
      pinned: z.boolean(),
      pinned_at: z.string().nullable(),
      pinned_globally: z.boolean(),
      pinned_until: z.string().nullable(),
      post_stream: z.strictObject({
        posts: z.array(
          z.strictObject({
            actions_summary: z.array(z.strictObject({ can_act: z.boolean(), id: z.int() })),
            admin: z.boolean(),
            avatar_template: z.string(),
            bookmarked: z.boolean(),
            can_delete: z.boolean(),
            can_edit: z.boolean(),
            can_recover: z.boolean(),
            can_view_edit_history: z.boolean(),
            can_wiki: z.boolean(),
            cooked: z.string(),
            created_at: z.string(),
            deleted_at: z.string().nullable(),
            display_username: z.string(),
            edit_reason: z.string().nullable(),
            flair_bg_color: z.string().nullable(),
            flair_color: z.string().nullable(),
            flair_name: z.string().nullable(),
            flair_url: z.string().nullable(),
            hidden: z.boolean(),
            id: z.int(),
            incoming_link_count: z.int(),
            link_counts: z.array(
              z.strictObject({
                clicks: z.int(),
                internal: z.boolean(),
                reflection: z.boolean(),
                title: z.string(),
                url: z.string(),
              }),
            ),
            moderator: z.boolean(),
            name: z.string(),
            post_number: z.int(),
            post_type: z.int(),
            primary_group_name: z.string().nullable(),
            quote_count: z.int(),
            read: z.boolean(),
            readers_count: z.int(),
            reads: z.int(),
            reply_count: z.int(),
            reply_to_post_number: z.string().nullable(),
            reviewable_id: z.int(),
            reviewable_score_count: z.int(),
            reviewable_score_pending_count: z.int(),
            score: z.int(),
            staff: z.boolean(),
            topic_id: z.int(),
            topic_slug: z.string(),
            trust_level: z.int(),
            updated_at: z.string(),
            user_deleted: z.boolean(),
            user_id: z.int(),
            user_title: z.string().nullable(),
            username: z.string(),
            version: z.int(),
            wiki: z.boolean(),
            yours: z.boolean(),
          }),
        ),
        stream: z.array(z.any()),
      }),
      posts_count: z.int(),
      reply_count: z.int(),
      show_read_indicator: z.boolean(),
      slow_mode_enabled_until: z.string().nullable(),
      slow_mode_seconds: z.int(),
      slug: z.string(),
      suggested_topics: z.array(
        z.strictObject({
          archetype: z.string(),
          archived: z.boolean(),
          bookmarked: z.string().nullable(),
          bumped: z.boolean(),
          bumped_at: z.string(),
          category_id: z.int(),
          closed: z.boolean(),
          created_at: z.string(),
          excerpt: z.string(),
          fancy_title: z.string(),
          featured_link: z.string().nullable(),
          highest_post_number: z.int(),
          id: z.int(),
          image_url: z.string().nullable(),
          last_posted_at: z.string().nullable(),
          like_count: z.int(),
          liked: z.string().nullable(),
          pinned: z.boolean(),
          posters: z.array(
            z.strictObject({
              description: z.string(),
              extras: z.string(),
              user: z.strictObject({
                avatar_template: z.string(),
                id: z.int(),
                name: z.string(),
                username: z.string(),
              }),
            }),
          ),
          posts_count: z.int(),
          reply_count: z.int(),
          slug: z.string(),
          tags: z.array(z.any()),
          tags_descriptions: z.strictObject({}),
          title: z.string(),
          unpinned: z.string().nullable(),
          unseen: z.boolean(),
          views: z.int(),
          visible: z.boolean(),
        }),
      ),
      tags: z.array(z.any()),
      tags_descriptions: z.strictObject({}),
      thumbnails: z.string().nullable(),
      timeline_lookup: z.array(z.any()),
      title: z.string(),
      topic_timer: z.string().nullable(),
      unpinned: z.string().nullable(),
      user_id: z.int(),
      views: z.int(),
      visible: z.boolean(),
      word_count: z.int().nullable(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTIdJson = os
  .route({
    method: 'DELETE',
    path: '/t/{id}.json',
    tags: ['Topics'],
    summary: 'Remove a topic',
    successDescription: 'specific posts',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTIdBookmarkJson = os
  .route({
    method: 'PUT',
    path: '/t/{id}/bookmark.json',
    tags: ['Topics'],
    summary: 'Bookmark topic',
    successDescription: 'topic updated',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTIdChangeTimestampJson = os
  .route({
    method: 'PUT',
    path: '/t/{id}/change-timestamp.json',
    tags: ['Topics'],
    summary: 'Update topic timestamp',
    successDescription: 'topic updated',
  })
  .input(z.object({ id: z.string(), timestamp: z.string().meta({ examples: ['1594291380'] }) }))
  .output(
    z.object({
      success: z
        .string()
        .meta({ examples: ['OK'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTIdInviteJson = os
  .route({
    method: 'POST',
    path: '/t/{id}/invite.json',
    tags: ['Topics', 'Invites'],
    summary: 'Invite to topic',
    successDescription: 'topic updated',
  })
  .input(
    z.object({
      id: z.string(),
      email: z.string().exactOptional(),
      user: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      user: z
        .object({
          avatar_template: z.string().exactOptional(),
          id: z.int().exactOptional(),
          name: z.string().exactOptional(),
          username: z.string().exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTIdNotificationsJson = os
  .route({
    method: 'POST',
    path: '/t/{id}/notifications.json',
    tags: ['Topics'],
    summary: 'Set notification level',
    successDescription: 'topic updated',
  })
  .input(z.object({ id: z.string(), notification_level: z.enum(['0', '1', '2', '3']) }))
  .output(
    z.object({
      success: z
        .string()
        .meta({ examples: ['OK'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTIdPostsJson = os
  .route({
    method: 'GET',
    path: '/t/{id}/posts.json',
    tags: ['Topics'],
    summary: 'Get specific posts from a topic',
    successDescription: 'specific posts',
  })
  .input(z.object({ id: z.string(), 'post_ids[]': z.int() }))
  .output(
    z.object({
      id: z.int().exactOptional(),
      post_stream: z
        .object({
          posts: z
            .array(
              z.object({
                actions_summary: z
                  .array(
                    z.object({ can_act: z.boolean().exactOptional(), id: z.int().exactOptional() }),
                  )
                  .exactOptional(),
                admin: z.boolean().exactOptional(),
                avatar_template: z.string().exactOptional(),
                can_delete: z.boolean().exactOptional(),
                can_edit: z.boolean().exactOptional(),
                can_recover: z.boolean().exactOptional(),
                can_view_edit_history: z.boolean().exactOptional(),
                can_wiki: z.boolean().exactOptional(),
                cooked: z.string().exactOptional(),
                created_at: z.string().exactOptional(),
                deleted_at: z.string().nullable().exactOptional(),
                display_username: z.string().nullable().exactOptional(),
                edit_reason: z.string().nullable().exactOptional(),
                flair_bg_color: z.string().nullable().exactOptional(),
                flair_color: z.string().nullable().exactOptional(),
                flair_name: z.string().nullable().exactOptional(),
                flair_url: z.string().nullable().exactOptional(),
                hidden: z.boolean().exactOptional(),
                id: z.int().exactOptional(),
                incoming_link_count: z.int().exactOptional(),
                moderator: z.boolean().exactOptional(),
                name: z.string().nullable().exactOptional(),
                post_number: z.int().exactOptional(),
                post_type: z.int().exactOptional(),
                primary_group_name: z.string().nullable().exactOptional(),
                quote_count: z.int().exactOptional(),
                read: z.boolean().exactOptional(),
                readers_count: z.int().exactOptional(),
                reads: z.int().exactOptional(),
                reply_count: z.int().exactOptional(),
                reply_to_post_number: z.string().nullable().exactOptional(),
                reviewable_id: z.int().exactOptional(),
                reviewable_score_count: z.int().exactOptional(),
                reviewable_score_pending_count: z.int().exactOptional(),
                score: z.int().exactOptional(),
                staff: z.boolean().exactOptional(),
                topic_id: z.int().exactOptional(),
                topic_slug: z.string().exactOptional(),
                trust_level: z.int().exactOptional(),
                updated_at: z.string().exactOptional(),
                user_deleted: z.boolean().exactOptional(),
                user_id: z.int().exactOptional(),
                user_title: z.string().nullable().exactOptional(),
                username: z.string().exactOptional(),
                version: z.int().exactOptional(),
                wiki: z.boolean().exactOptional(),
                yours: z.boolean().exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTIdStatusJson = os
  .route({
    method: 'PUT',
    path: '/t/{id}/status.json',
    tags: ['Topics'],
    summary: 'Update the status of a topic',
    successDescription: 'topic updated',
  })
  .input(
    z.object({
      id: z.string(),
      enabled: z.enum(['true', 'false']),
      status: z.enum(['closed', 'pinned', 'pinned_globally', 'archived', 'visible']),
      until: z
        .string()
        .meta({
          description: 'Only required for `pinned` and `pinned_globally`',
          examples: ['2030-12-31'],
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      success: z
        .string()
        .meta({ examples: ['OK'] })
        .exactOptional(),
      topic_status_update: z.string().nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTIdTimerJson = os
  .route({
    method: 'POST',
    path: '/t/{id}/timer.json',
    tags: ['Topics'],
    summary: 'Create topic timer',
    successDescription: 'topic updated',
  })
  .input(
    z.object({
      id: z.string(),
      based_on_last_post: z.boolean().exactOptional(),
      category_id: z.int().exactOptional(),
      status_type: z.string().exactOptional(),
      time: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      based_on_last_post: z.boolean().exactOptional(),
      category_id: z.string().nullable().exactOptional(),
      closed: z.boolean().exactOptional(),
      duration: z.string().nullable().exactOptional(),
      execute_at: z.string().exactOptional(),
      success: z
        .string()
        .meta({ examples: ['OK'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

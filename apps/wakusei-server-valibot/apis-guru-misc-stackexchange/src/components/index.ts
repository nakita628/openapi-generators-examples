import * as v from 'valibot'

export const AccessTokensSchema = v.array(
  v.partial(
    v.object({
      access_token: v.string(),
      account_id: v.pipe(v.number(), v.integer()),
      expires_on_date: v.pipe(v.number(), v.integer()),
      scope: v.array(v.any()),
    }),
  ),
)

export type AccessTokensSchema = v.InferOutput<typeof AccessTokensSchema>

export const AccountMergeSchema = v.array(
  v.partial(
    v.object({
      merge_date: v.pipe(v.number(), v.integer()),
      new_account_id: v.pipe(v.number(), v.integer()),
      old_account_id: v.pipe(v.number(), v.integer()),
    }),
  ),
)

export type AccountMergeSchema = v.InferOutput<typeof AccountMergeSchema>

export const AnswersSchema = v.array(
  v.partial(
    v.object({
      accepted: v.boolean(),
      answer_id: v.pipe(v.number(), v.integer()),
      awarded_bounty_amount: v.pipe(v.number(), v.integer()),
      awarded_bounty_users: v.array(v.any()),
      body: v.string(),
      body_markdown: v.string(),
      can_flag: v.boolean(),
      comment_count: v.pipe(v.number(), v.integer()),
      comments: v.array(v.any()),
      community_owned_date: v.pipe(v.number(), v.integer()),
      creation_date: v.pipe(v.number(), v.integer()),
      down_vote_count: v.pipe(v.number(), v.integer()),
      downvoted: v.boolean(),
      is_accepted: v.boolean(),
      last_activity_date: v.pipe(v.number(), v.integer()),
      last_edit_date: v.pipe(v.number(), v.integer()),
      last_editor: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
      link: v.string(),
      locked_date: v.pipe(v.number(), v.integer()),
      owner: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
      question_id: v.pipe(v.number(), v.integer()),
      score: v.pipe(v.number(), v.integer()),
      share_link: v.string(),
      tags: v.array(v.any()),
      title: v.string(),
      up_vote_count: v.pipe(v.number(), v.integer()),
      upvoted: v.boolean(),
    }),
  ),
)

export type AnswersSchema = v.InferOutput<typeof AnswersSchema>

export const BadgesSchema = v.array(
  v.partial(
    v.object({
      award_count: v.pipe(v.number(), v.integer()),
      badge_id: v.pipe(v.number(), v.integer()),
      badge_type: v.string(),
      description: v.string(),
      link: v.string(),
      name: v.string(),
      rank: v.string(),
      user: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
    }),
  ),
)

export type BadgesSchema = v.InferOutput<typeof BadgesSchema>

export const CommentsSchema = v.array(
  v.partial(
    v.object({
      body: v.string(),
      body_markdown: v.string(),
      can_flag: v.boolean(),
      comment_id: v.pipe(v.number(), v.integer()),
      creation_date: v.pipe(v.number(), v.integer()),
      edited: v.boolean(),
      link: v.string(),
      owner: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
      post_id: v.pipe(v.number(), v.integer()),
      post_type: v.string(),
      reply_to_user: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
      score: v.pipe(v.number(), v.integer()),
      upvoted: v.boolean(),
    }),
  ),
)

export type CommentsSchema = v.InferOutput<typeof CommentsSchema>

export const CreatedCommentSchema = v.partial(
  v.object({
    body: v.string(),
    body_markdown: v.string(),
    can_flag: v.boolean(),
    comment_id: v.pipe(v.number(), v.integer()),
    creation_date: v.pipe(v.number(), v.integer()),
    edited: v.boolean(),
    link: v.string(),
    owner: v.partial(
      v.object({
        accept_rate: v.pipe(v.number(), v.integer()),
        badge_counts: v.partial(
          v.object({
            bronze: v.pipe(v.number(), v.integer()),
            gold: v.pipe(v.number(), v.integer()),
            silver: v.pipe(v.number(), v.integer()),
          }),
        ),
        display_name: v.string(),
        link: v.string(),
        profile_image: v.string(),
        reputation: v.pipe(v.number(), v.integer()),
        user_id: v.pipe(v.number(), v.integer()),
        user_type: v.string(),
      }),
    ),
    post_id: v.pipe(v.number(), v.integer()),
    post_type: v.string(),
    reply_to_user: v.partial(
      v.object({
        accept_rate: v.pipe(v.number(), v.integer()),
        badge_counts: v.partial(
          v.object({
            bronze: v.pipe(v.number(), v.integer()),
            gold: v.pipe(v.number(), v.integer()),
            silver: v.pipe(v.number(), v.integer()),
          }),
        ),
        display_name: v.string(),
        link: v.string(),
        profile_image: v.string(),
        reputation: v.pipe(v.number(), v.integer()),
        user_id: v.pipe(v.number(), v.integer()),
        user_type: v.string(),
      }),
    ),
    score: v.pipe(v.number(), v.integer()),
    upvoted: v.boolean(),
  }),
)

export type CreatedCommentSchema = v.InferOutput<typeof CreatedCommentSchema>

export const ErrorSchema = v.partial(
  v.object({ error_id: v.number(), error_message: v.string(), error_name: v.string() }),
)

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>

export const ErrorsSchema = v.array(
  v.partial(
    v.object({
      description: v.string(),
      error_id: v.pipe(v.number(), v.integer()),
      error_name: v.string(),
    }),
  ),
)

export type ErrorsSchema = v.InferOutput<typeof ErrorsSchema>

export const EventsSchema = v.array(
  v.partial(
    v.object({
      creation_date: v.pipe(v.number(), v.integer()),
      event_type: v.string(),
      excerpt: v.string(),
      link: v.string(),
      'the id of the object (answer, comment, question, or user) the event describes': v.pipe(
        v.number(),
        v.integer(),
      ),
    }),
  ),
)

export type EventsSchema = v.InferOutput<typeof EventsSchema>

export const FiltersSchema = v.array(
  v.partial(
    v.object({ filter: v.string(), filter_type: v.string(), included_fields: v.array(v.any()) }),
  ),
)

export type FiltersSchema = v.InferOutput<typeof FiltersSchema>

export const InboxItemsSchema = v.array(
  v.partial(
    v.object({
      answer_id: v.pipe(v.number(), v.integer()),
      body: v.string(),
      comment_id: v.pipe(v.number(), v.integer()),
      creation_date: v.pipe(v.number(), v.integer()),
      is_unread: v.boolean(),
      item_type: v.string(),
      link: v.string(),
      question_id: v.pipe(v.number(), v.integer()),
      site: v.partial(
        v.object({
          aliases: v.array(v.any()),
          api_site_parameter: v.string(),
          audience: v.string(),
          closed_beta_date: v.pipe(v.number(), v.integer()),
          favicon_url: v.string(),
          high_resolution_icon_url: v.string(),
          icon_url: v.string(),
          launch_date: v.pipe(v.number(), v.integer()),
          logo_url: v.string(),
          markdown_extensions: v.array(v.any()),
          name: v.string(),
          open_beta_date: v.pipe(v.number(), v.integer()),
          related_sites: v.array(v.any()),
          site_state: v.string(),
          site_type: v.string(),
          site_url: v.string(),
          styling: v.partial(
            v.object({
              link_color: v.string(),
              tag_background_color: v.string(),
              tag_foreground_color: v.string(),
            }),
          ),
          twitter_account: v.string(),
        }),
      ),
      title: v.string(),
    }),
  ),
)

export type InboxItemsSchema = v.InferOutput<typeof InboxItemsSchema>

export const InfoObjectSchema = v.partial(
  v.object({
    answers_per_minute: v.number(),
    api_revision: v.string(),
    badges_per_minute: v.number(),
    new_active_users: v.pipe(v.number(), v.integer()),
    questions_per_minute: v.number(),
    site: v.partial(
      v.object({
        aliases: v.array(v.any()),
        api_site_parameter: v.string(),
        audience: v.string(),
        closed_beta_date: v.pipe(v.number(), v.integer()),
        favicon_url: v.string(),
        high_resolution_icon_url: v.string(),
        icon_url: v.string(),
        launch_date: v.pipe(v.number(), v.integer()),
        logo_url: v.string(),
        markdown_extensions: v.array(v.any()),
        name: v.string(),
        open_beta_date: v.pipe(v.number(), v.integer()),
        related_sites: v.array(v.any()),
        site_state: v.string(),
        site_type: v.string(),
        site_url: v.string(),
        styling: v.partial(
          v.object({
            link_color: v.string(),
            tag_background_color: v.string(),
            tag_foreground_color: v.string(),
          }),
        ),
        twitter_account: v.string(),
      }),
    ),
    total_accepted: v.pipe(v.number(), v.integer()),
    total_answers: v.pipe(v.number(), v.integer()),
    total_badges: v.pipe(v.number(), v.integer()),
    total_comments: v.pipe(v.number(), v.integer()),
    total_questions: v.pipe(v.number(), v.integer()),
    total_unanswered: v.pipe(v.number(), v.integer()),
    total_users: v.pipe(v.number(), v.integer()),
    total_votes: v.pipe(v.number(), v.integer()),
  }),
)

export type InfoObjectSchema = v.InferOutput<typeof InfoObjectSchema>

export const NetworkUsersSchema = v.array(
  v.partial(
    v.object({
      account_id: v.pipe(v.number(), v.integer()),
      answer_count: v.pipe(v.number(), v.integer()),
      badge_counts: v.partial(
        v.object({
          bronze: v.pipe(v.number(), v.integer()),
          gold: v.pipe(v.number(), v.integer()),
          silver: v.pipe(v.number(), v.integer()),
        }),
      ),
      creation_date: v.pipe(v.number(), v.integer()),
      last_access_date: v.pipe(v.number(), v.integer()),
      question_count: v.pipe(v.number(), v.integer()),
      reputation: v.pipe(v.number(), v.integer()),
      site_name: v.string(),
      site_url: v.string(),
      top_answers: v.array(v.any()),
      top_questions: v.array(v.any()),
      user_id: v.pipe(v.number(), v.integer()),
      user_type: v.string(),
    }),
  ),
)

export type NetworkUsersSchema = v.InferOutput<typeof NetworkUsersSchema>

export const NotificationsSchema = v.array(
  v.partial(
    v.object({
      body: v.string(),
      creation_date: v.pipe(v.number(), v.integer()),
      is_unread: v.boolean(),
      notification_type: v.string(),
      post_id: v.pipe(v.number(), v.integer()),
      site: v.partial(
        v.object({
          aliases: v.array(v.any()),
          api_site_parameter: v.string(),
          audience: v.string(),
          closed_beta_date: v.pipe(v.number(), v.integer()),
          favicon_url: v.string(),
          high_resolution_icon_url: v.string(),
          icon_url: v.string(),
          launch_date: v.pipe(v.number(), v.integer()),
          logo_url: v.string(),
          markdown_extensions: v.array(v.any()),
          name: v.string(),
          open_beta_date: v.pipe(v.number(), v.integer()),
          related_sites: v.array(v.any()),
          site_state: v.string(),
          site_type: v.string(),
          site_url: v.string(),
          styling: v.partial(
            v.object({
              link_color: v.string(),
              tag_background_color: v.string(),
              tag_foreground_color: v.string(),
            }),
          ),
          twitter_account: v.string(),
        }),
      ),
    }),
  ),
)

export type NotificationsSchema = v.InferOutput<typeof NotificationsSchema>

export const PostsSchema = v.array(
  v.partial(
    v.object({
      body: v.string(),
      body_markdown: v.string(),
      comment_count: v.pipe(v.number(), v.integer()),
      comments: v.array(v.any()),
      creation_date: v.pipe(v.number(), v.integer()),
      down_vote_count: v.pipe(v.number(), v.integer()),
      downvoted: v.boolean(),
      last_activity_date: v.pipe(v.number(), v.integer()),
      last_edit_date: v.pipe(v.number(), v.integer()),
      last_editor: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
      link: v.string(),
      owner: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
      post_id: v.pipe(v.number(), v.integer()),
      post_type: v.string(),
      score: v.pipe(v.number(), v.integer()),
      share_link: v.string(),
      title: v.string(),
      up_vote_count: v.pipe(v.number(), v.integer()),
      upvoted: v.boolean(),
    }),
  ),
)

export type PostsSchema = v.InferOutput<typeof PostsSchema>

export const PrivilegesSchema = v.array(
  v.partial(
    v.object({
      description: v.string(),
      reputation: v.pipe(v.number(), v.integer()),
      short_description: v.string(),
    }),
  ),
)

export type PrivilegesSchema = v.InferOutput<typeof PrivilegesSchema>

export const QuestionTimelineEventsSchema = v.array(
  v.partial(
    v.object({
      comment_id: v.pipe(v.number(), v.integer()),
      creation_date: v.pipe(v.number(), v.integer()),
      down_vote_count: v.pipe(v.number(), v.integer()),
      owner: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
      post_id: v.pipe(v.number(), v.integer()),
      question_id: v.pipe(v.number(), v.integer()),
      revision_guid: v.string(),
      timeline_type: v.string(),
      up_vote_count: v.pipe(v.number(), v.integer()),
      user: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
    }),
  ),
)

export type QuestionTimelineEventsSchema = v.InferOutput<typeof QuestionTimelineEventsSchema>

export const QuestionsSchema = v.array(
  v.partial(
    v.object({
      accepted_answer_id: v.pipe(v.number(), v.integer()),
      answer_count: v.pipe(v.number(), v.integer()),
      answers: v.array(v.any()),
      body: v.string(),
      body_markdown: v.string(),
      bounty_amount: v.pipe(v.number(), v.integer()),
      bounty_closes_date: v.pipe(v.number(), v.integer()),
      bounty_user: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
      can_close: v.boolean(),
      can_flag: v.boolean(),
      close_vote_count: v.pipe(v.number(), v.integer()),
      closed_date: v.pipe(v.number(), v.integer()),
      closed_details: v.partial(
        v.object({
          by_users: v.array(v.any()),
          description: v.string(),
          on_hold: v.boolean(),
          original_questions: v.array(v.any()),
          reason: v.string(),
        }),
      ),
      closed_reason: v.string(),
      comment_count: v.pipe(v.number(), v.integer()),
      comments: v.array(v.any()),
      community_owned_date: v.pipe(v.number(), v.integer()),
      creation_date: v.pipe(v.number(), v.integer()),
      delete_vote_count: v.pipe(v.number(), v.integer()),
      down_vote_count: v.pipe(v.number(), v.integer()),
      downvoted: v.boolean(),
      favorite_count: v.pipe(v.number(), v.integer()),
      favorited: v.boolean(),
      is_answered: v.boolean(),
      last_activity_date: v.pipe(v.number(), v.integer()),
      last_edit_date: v.pipe(v.number(), v.integer()),
      last_editor: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
      link: v.string(),
      locked_date: v.pipe(v.number(), v.integer()),
      migrated_from: v.partial(
        v.object({
          on_date: v.pipe(v.number(), v.integer()),
          other_site: v.partial(
            v.object({
              aliases: v.array(v.any()),
              api_site_parameter: v.string(),
              audience: v.string(),
              closed_beta_date: v.pipe(v.number(), v.integer()),
              favicon_url: v.string(),
              high_resolution_icon_url: v.string(),
              icon_url: v.string(),
              launch_date: v.pipe(v.number(), v.integer()),
              logo_url: v.string(),
              markdown_extensions: v.array(v.any()),
              name: v.string(),
              open_beta_date: v.pipe(v.number(), v.integer()),
              related_sites: v.array(v.any()),
              site_state: v.string(),
              site_type: v.string(),
              site_url: v.string(),
              styling: v.partial(
                v.object({
                  link_color: v.string(),
                  tag_background_color: v.string(),
                  tag_foreground_color: v.string(),
                }),
              ),
              twitter_account: v.string(),
            }),
          ),
          question_id: v.pipe(v.number(), v.integer()),
        }),
      ),
      migrated_to: v.partial(
        v.object({
          on_date: v.pipe(v.number(), v.integer()),
          other_site: v.partial(
            v.object({
              aliases: v.array(v.any()),
              api_site_parameter: v.string(),
              audience: v.string(),
              closed_beta_date: v.pipe(v.number(), v.integer()),
              favicon_url: v.string(),
              high_resolution_icon_url: v.string(),
              icon_url: v.string(),
              launch_date: v.pipe(v.number(), v.integer()),
              logo_url: v.string(),
              markdown_extensions: v.array(v.any()),
              name: v.string(),
              open_beta_date: v.pipe(v.number(), v.integer()),
              related_sites: v.array(v.any()),
              site_state: v.string(),
              site_type: v.string(),
              site_url: v.string(),
              styling: v.partial(
                v.object({
                  link_color: v.string(),
                  tag_background_color: v.string(),
                  tag_foreground_color: v.string(),
                }),
              ),
              twitter_account: v.string(),
            }),
          ),
          question_id: v.pipe(v.number(), v.integer()),
        }),
      ),
      notice: v.partial(
        v.object({
          body: v.string(),
          creation_date: v.pipe(v.number(), v.integer()),
          owner_user_id: v.pipe(v.number(), v.integer()),
        }),
      ),
      owner: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
      protected_date: v.pipe(v.number(), v.integer()),
      question_id: v.pipe(v.number(), v.integer()),
      reopen_vote_count: v.pipe(v.number(), v.integer()),
      score: v.pipe(v.number(), v.integer()),
      share_link: v.string(),
      tags: v.array(v.any()),
      title: v.string(),
      up_vote_count: v.pipe(v.number(), v.integer()),
      upvoted: v.boolean(),
      view_count: v.pipe(v.number(), v.integer()),
    }),
  ),
)

export type QuestionsSchema = v.InferOutput<typeof QuestionsSchema>

export const ReputationChangesSchema = v.array(
  v.partial(
    v.object({
      link: v.string(),
      on_date: v.pipe(v.number(), v.integer()),
      post_id: v.pipe(v.number(), v.integer()),
      post_type: v.string(),
      reputation_change: v.pipe(v.number(), v.integer()),
      title: v.string(),
      user_id: v.pipe(v.number(), v.integer()),
      vote_type: v.string(),
    }),
  ),
)

export type ReputationChangesSchema = v.InferOutput<typeof ReputationChangesSchema>

export const ReputationHistorySchema = v.array(
  v.partial(
    v.object({
      creation_date: v.pipe(v.number(), v.integer()),
      post_id: v.pipe(v.number(), v.integer()),
      reputation_change: v.pipe(v.number(), v.integer()),
      reputation_history_type: v.string(),
      user_id: v.pipe(v.number(), v.integer()),
    }),
  ),
)

export type ReputationHistorySchema = v.InferOutput<typeof ReputationHistorySchema>

export const ReputationObjectsSchema = v.array(
  v.partial(
    v.object({
      link: v.string(),
      on_date: v.pipe(v.number(), v.integer()),
      post_id: v.pipe(v.number(), v.integer()),
      post_type: v.string(),
      reputation_change: v.pipe(v.number(), v.integer()),
      title: v.string(),
      user_id: v.pipe(v.number(), v.integer()),
      vote_type: v.string(),
    }),
  ),
)

export type ReputationObjectsSchema = v.InferOutput<typeof ReputationObjectsSchema>

export const RevisionsSchema = v.array(
  v.partial(
    v.object({
      body: v.string(),
      comment: v.string(),
      creation_date: v.pipe(v.number(), v.integer()),
      is_rollback: v.boolean(),
      last_body: v.string(),
      last_tags: v.array(v.any()),
      last_title: v.string(),
      post_id: v.pipe(v.number(), v.integer()),
      post_type: v.string(),
      revision_guid: v.string(),
      revision_number: v.pipe(v.number(), v.integer()),
      revision_type: v.string(),
      set_community_wiki: v.boolean(),
      tags: v.array(v.any()),
      title: v.string(),
      user: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
    }),
  ),
)

export type RevisionsSchema = v.InferOutput<typeof RevisionsSchema>

export const SingleFilterSchema = v.partial(
  v.object({ filter: v.string(), filter_type: v.string(), included_fields: v.array(v.any()) }),
)

export type SingleFilterSchema = v.InferOutput<typeof SingleFilterSchema>

export const SitesSchema = v.array(
  v.partial(
    v.object({
      aliases: v.array(v.any()),
      api_site_parameter: v.string(),
      audience: v.string(),
      closed_beta_date: v.pipe(v.number(), v.integer()),
      favicon_url: v.string(),
      high_resolution_icon_url: v.string(),
      icon_url: v.string(),
      launch_date: v.pipe(v.number(), v.integer()),
      logo_url: v.string(),
      markdown_extensions: v.array(v.any()),
      name: v.string(),
      open_beta_date: v.pipe(v.number(), v.integer()),
      related_sites: v.array(v.any()),
      site_state: v.string(),
      site_type: v.string(),
      site_url: v.string(),
      styling: v.partial(
        v.object({
          link_color: v.string(),
          tag_background_color: v.string(),
          tag_foreground_color: v.string(),
        }),
      ),
      twitter_account: v.string(),
    }),
  ),
)

export type SitesSchema = v.InferOutput<typeof SitesSchema>

export const SuggestedEditsSchema = v.array(
  v.partial(
    v.object({
      approval_date: v.pipe(v.number(), v.integer()),
      body: v.string(),
      comment: v.string(),
      creation_date: v.pipe(v.number(), v.integer()),
      post_id: v.pipe(v.number(), v.integer()),
      post_type: v.string(),
      proposing_user: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
      rejection_date: v.pipe(v.number(), v.integer()),
      suggested_edit_id: v.pipe(v.number(), v.integer()),
      tags: v.array(v.any()),
      title: v.string(),
    }),
  ),
)

export type SuggestedEditsSchema = v.InferOutput<typeof SuggestedEditsSchema>

export const TagScoreObjectsSchema = v.array(
  v.partial(
    v.object({
      post_count: v.pipe(v.number(), v.integer()),
      score: v.pipe(v.number(), v.integer()),
      user: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
    }),
  ),
)

export type TagScoreObjectsSchema = v.InferOutput<typeof TagScoreObjectsSchema>

export const TagSynonymsSchema = v.array(
  v.partial(
    v.object({
      applied_count: v.pipe(v.number(), v.integer()),
      creation_date: v.pipe(v.number(), v.integer()),
      from_tag: v.string(),
      last_applied_date: v.pipe(v.number(), v.integer()),
      to_tag: v.string(),
    }),
  ),
)

export type TagSynonymsSchema = v.InferOutput<typeof TagSynonymsSchema>

export const TagWikisSchema = v.array(
  v.partial(
    v.object({
      body: v.string(),
      body_last_edit_date: v.pipe(v.number(), v.integer()),
      excerpt: v.string(),
      excerpt_last_edit_date: v.pipe(v.number(), v.integer()),
      last_body_editor: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
      last_excerpt_editor: v.partial(
        v.object({
          accept_rate: v.pipe(v.number(), v.integer()),
          badge_counts: v.partial(
            v.object({
              bronze: v.pipe(v.number(), v.integer()),
              gold: v.pipe(v.number(), v.integer()),
              silver: v.pipe(v.number(), v.integer()),
            }),
          ),
          display_name: v.string(),
          link: v.string(),
          profile_image: v.string(),
          reputation: v.pipe(v.number(), v.integer()),
          user_id: v.pipe(v.number(), v.integer()),
          user_type: v.string(),
        }),
      ),
      tag_name: v.string(),
    }),
  ),
)

export type TagWikisSchema = v.InferOutput<typeof TagWikisSchema>

export const TagsSchema = v.array(
  v.partial(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      has_synonyms: v.boolean(),
      is_moderator_only: v.boolean(),
      is_required: v.boolean(),
      last_activity_date: v.pipe(v.number(), v.integer()),
      name: v.string(),
      synonyms: v.array(v.any()),
      user_id: v.pipe(v.number(), v.integer()),
    }),
  ),
)

export type TagsSchema = v.InferOutput<typeof TagsSchema>

export const TopTagObjectsSchema = v.array(
  v.partial(
    v.object({
      answer_count: v.pipe(v.number(), v.integer()),
      answer_score: v.pipe(v.number(), v.integer()),
      question_count: v.pipe(v.number(), v.integer()),
      question_score: v.pipe(v.number(), v.integer()),
      tag_name: v.string(),
      user_id: v.pipe(v.number(), v.integer()),
    }),
  ),
)

export type TopTagObjectsSchema = v.InferOutput<typeof TopTagObjectsSchema>

export const UserSchema = v.partial(
  v.object({
    about_me: v.string(),
    accept_rate: v.pipe(v.number(), v.integer()),
    account_id: v.pipe(v.number(), v.integer()),
    age: v.pipe(v.number(), v.integer()),
    answer_count: v.pipe(v.number(), v.integer()),
    badge_counts: v.partial(
      v.object({
        bronze: v.pipe(v.number(), v.integer()),
        gold: v.pipe(v.number(), v.integer()),
        silver: v.pipe(v.number(), v.integer()),
      }),
    ),
    creation_date: v.pipe(v.number(), v.integer()),
    display_name: v.string(),
    down_vote_count: v.pipe(v.number(), v.integer()),
    is_employee: v.boolean(),
    last_access_date: v.pipe(v.number(), v.integer()),
    last_modified_date: v.pipe(v.number(), v.integer()),
    link: v.string(),
    location: v.string(),
    profile_image: v.string(),
    question_count: v.pipe(v.number(), v.integer()),
    reputation: v.pipe(v.number(), v.integer()),
    reputation_change_day: v.pipe(v.number(), v.integer()),
    reputation_change_month: v.pipe(v.number(), v.integer()),
    reputation_change_quarter: v.pipe(v.number(), v.integer()),
    reputation_change_week: v.pipe(v.number(), v.integer()),
    reputation_change_year: v.pipe(v.number(), v.integer()),
    timed_penalty_date: v.pipe(v.number(), v.integer()),
    up_vote_count: v.pipe(v.number(), v.integer()),
    user_id: v.pipe(v.number(), v.integer()),
    user_type: v.string(),
    view_count: v.pipe(v.number(), v.integer()),
    website_url: v.string(),
  }),
)

export type UserSchema = v.InferOutput<typeof UserSchema>

export const UserTimelineObjectsSchema = v.array(
  v.partial(
    v.object({
      badge_id: v.pipe(v.number(), v.integer()),
      comment_id: v.pipe(v.number(), v.integer()),
      creation_date: v.pipe(v.number(), v.integer()),
      detail: v.string(),
      link: v.string(),
      post_id: v.pipe(v.number(), v.integer()),
      post_type: v.string(),
      suggested_edit_id: v.pipe(v.number(), v.integer()),
      timeline_type: v.string(),
      title: v.string(),
      user_id: v.pipe(v.number(), v.integer()),
    }),
  ),
)

export type UserTimelineObjectsSchema = v.InferOutput<typeof UserTimelineObjectsSchema>

export const UsersSchema = v.array(
  v.partial(
    v.object({
      about_me: v.string(),
      accept_rate: v.pipe(v.number(), v.integer()),
      account_id: v.pipe(v.number(), v.integer()),
      age: v.pipe(v.number(), v.integer()),
      answer_count: v.pipe(v.number(), v.integer()),
      badge_counts: v.partial(
        v.object({
          bronze: v.pipe(v.number(), v.integer()),
          gold: v.pipe(v.number(), v.integer()),
          silver: v.pipe(v.number(), v.integer()),
        }),
      ),
      creation_date: v.pipe(v.number(), v.integer()),
      display_name: v.string(),
      down_vote_count: v.pipe(v.number(), v.integer()),
      is_employee: v.boolean(),
      last_access_date: v.pipe(v.number(), v.integer()),
      last_modified_date: v.pipe(v.number(), v.integer()),
      link: v.string(),
      location: v.string(),
      profile_image: v.string(),
      question_count: v.pipe(v.number(), v.integer()),
      reputation: v.pipe(v.number(), v.integer()),
      reputation_change_day: v.pipe(v.number(), v.integer()),
      reputation_change_month: v.pipe(v.number(), v.integer()),
      reputation_change_quarter: v.pipe(v.number(), v.integer()),
      reputation_change_week: v.pipe(v.number(), v.integer()),
      reputation_change_year: v.pipe(v.number(), v.integer()),
      timed_penalty_date: v.pipe(v.number(), v.integer()),
      up_vote_count: v.pipe(v.number(), v.integer()),
      user_id: v.pipe(v.number(), v.integer()),
      user_type: v.string(),
      view_count: v.pipe(v.number(), v.integer()),
      website_url: v.string(),
    }),
  ),
)

export type UsersSchema = v.InferOutput<typeof UsersSchema>

export const WritePermissionsSchema = v.array(
  v.partial(
    v.object({
      can_add: v.boolean(),
      can_delete: v.boolean(),
      can_edit: v.boolean(),
      max_daily_actions: v.pipe(v.number(), v.integer()),
      min_seconds_between_actions: v.pipe(v.number(), v.integer()),
      object_type: v.string(),
      user_id: v.pipe(v.number(), v.integer()),
    }),
  ),
)

export type WritePermissionsSchema = v.InferOutput<typeof WritePermissionsSchema>

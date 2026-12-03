import { type } from 'arktype'

export const AccessTokensSchema = type(
  type({
    'access_token?': 'string',
    'account_id?': 'number.integer',
    'expires_on_date?': 'number.integer',
    'scope?': 'unknown[]',
  }),
).array()

export type AccessTokensSchema = typeof AccessTokensSchema.infer

export const AccountMergeSchema = type(
  type({
    'merge_date?': 'number.integer',
    'new_account_id?': 'number.integer',
    'old_account_id?': 'number.integer',
  }),
).array()

export type AccountMergeSchema = typeof AccountMergeSchema.infer

export const AnswersSchema = type(
  type({
    'accepted?': 'boolean',
    'answer_id?': 'number.integer',
    'awarded_bounty_amount?': 'number.integer',
    'awarded_bounty_users?': 'unknown[]',
    'body?': 'string',
    'body_markdown?': 'string',
    'can_flag?': 'boolean',
    'comment_count?': 'number.integer',
    'comments?': 'unknown[]',
    'community_owned_date?': 'number.integer',
    'creation_date?': 'number.integer',
    'down_vote_count?': 'number.integer',
    'downvoted?': 'boolean',
    'is_accepted?': 'boolean',
    'last_activity_date?': 'number.integer',
    'last_edit_date?': 'number.integer',
    'last_editor?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
    'link?': 'string',
    'locked_date?': 'number.integer',
    'owner?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
    'question_id?': 'number.integer',
    'score?': 'number.integer',
    'share_link?': 'string',
    'tags?': 'unknown[]',
    'title?': 'string',
    'up_vote_count?': 'number.integer',
    'upvoted?': 'boolean',
  }),
).array()

export type AnswersSchema = typeof AnswersSchema.infer

export const BadgesSchema = type(
  type({
    'award_count?': 'number.integer',
    'badge_id?': 'number.integer',
    'badge_type?': 'string',
    'description?': 'string',
    'link?': 'string',
    'name?': 'string',
    'rank?': 'string',
    'user?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
  }),
).array()

export type BadgesSchema = typeof BadgesSchema.infer

export const CommentsSchema = type(
  type({
    'body?': 'string',
    'body_markdown?': 'string',
    'can_flag?': 'boolean',
    'comment_id?': 'number.integer',
    'creation_date?': 'number.integer',
    'edited?': 'boolean',
    'link?': 'string',
    'owner?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
    'post_id?': 'number.integer',
    'post_type?': 'string',
    'reply_to_user?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
    'score?': 'number.integer',
    'upvoted?': 'boolean',
  }),
).array()

export type CommentsSchema = typeof CommentsSchema.infer

export const CreatedCommentSchema = type({
  'body?': 'string',
  'body_markdown?': 'string',
  'can_flag?': 'boolean',
  'comment_id?': 'number.integer',
  'creation_date?': 'number.integer',
  'edited?': 'boolean',
  'link?': 'string',
  'owner?': type({
    'accept_rate?': 'number.integer',
    'badge_counts?': type({
      'bronze?': 'number.integer',
      'gold?': 'number.integer',
      'silver?': 'number.integer',
    }),
    'display_name?': 'string',
    'link?': 'string',
    'profile_image?': 'string',
    'reputation?': 'number.integer',
    'user_id?': 'number.integer',
    'user_type?': 'string',
  }),
  'post_id?': 'number.integer',
  'post_type?': 'string',
  'reply_to_user?': type({
    'accept_rate?': 'number.integer',
    'badge_counts?': type({
      'bronze?': 'number.integer',
      'gold?': 'number.integer',
      'silver?': 'number.integer',
    }),
    'display_name?': 'string',
    'link?': 'string',
    'profile_image?': 'string',
    'reputation?': 'number.integer',
    'user_id?': 'number.integer',
    'user_type?': 'string',
  }),
  'score?': 'number.integer',
  'upvoted?': 'boolean',
})

export type CreatedCommentSchema = typeof CreatedCommentSchema.infer

export const ErrorSchema = type({
  'error_id?': 'number',
  'error_message?': 'string',
  'error_name?': 'string',
})

export type ErrorSchema = typeof ErrorSchema.infer

export const ErrorsSchema = type(
  type({ 'description?': 'string', 'error_id?': 'number.integer', 'error_name?': 'string' }),
).array()

export type ErrorsSchema = typeof ErrorsSchema.infer

export const EventsSchema = type(
  type({
    'creation_date?': 'number.integer',
    'event_type?': 'string',
    'excerpt?': 'string',
    'link?': 'string',
    'the id of the object (answer, comment, question, or user) the event describes?':
      'number.integer',
  }),
).array()

export type EventsSchema = typeof EventsSchema.infer

export const FiltersSchema = type(
  type({ 'filter?': 'string', 'filter_type?': 'string', 'included_fields?': 'unknown[]' }),
).array()

export type FiltersSchema = typeof FiltersSchema.infer

export const InboxItemsSchema = type(
  type({
    'answer_id?': 'number.integer',
    'body?': 'string',
    'comment_id?': 'number.integer',
    'creation_date?': 'number.integer',
    'is_unread?': 'boolean',
    'item_type?': 'string',
    'link?': 'string',
    'question_id?': 'number.integer',
    'site?': type({
      'aliases?': 'unknown[]',
      'api_site_parameter?': 'string',
      'audience?': 'string',
      'closed_beta_date?': 'number.integer',
      'favicon_url?': 'string',
      'high_resolution_icon_url?': 'string',
      'icon_url?': 'string',
      'launch_date?': 'number.integer',
      'logo_url?': 'string',
      'markdown_extensions?': 'unknown[]',
      'name?': 'string',
      'open_beta_date?': 'number.integer',
      'related_sites?': 'unknown[]',
      'site_state?': 'string',
      'site_type?': 'string',
      'site_url?': 'string',
      'styling?': type({
        'link_color?': 'string',
        'tag_background_color?': 'string',
        'tag_foreground_color?': 'string',
      }),
      'twitter_account?': 'string',
    }),
    'title?': 'string',
  }),
).array()

export type InboxItemsSchema = typeof InboxItemsSchema.infer

export const InfoObjectSchema = type({
  'answers_per_minute?': 'number',
  'api_revision?': 'string',
  'badges_per_minute?': 'number',
  'new_active_users?': 'number.integer',
  'questions_per_minute?': 'number',
  'site?': type({
    'aliases?': 'unknown[]',
    'api_site_parameter?': 'string',
    'audience?': 'string',
    'closed_beta_date?': 'number.integer',
    'favicon_url?': 'string',
    'high_resolution_icon_url?': 'string',
    'icon_url?': 'string',
    'launch_date?': 'number.integer',
    'logo_url?': 'string',
    'markdown_extensions?': 'unknown[]',
    'name?': 'string',
    'open_beta_date?': 'number.integer',
    'related_sites?': 'unknown[]',
    'site_state?': 'string',
    'site_type?': 'string',
    'site_url?': 'string',
    'styling?': type({
      'link_color?': 'string',
      'tag_background_color?': 'string',
      'tag_foreground_color?': 'string',
    }),
    'twitter_account?': 'string',
  }),
  'total_accepted?': 'number.integer',
  'total_answers?': 'number.integer',
  'total_badges?': 'number.integer',
  'total_comments?': 'number.integer',
  'total_questions?': 'number.integer',
  'total_unanswered?': 'number.integer',
  'total_users?': 'number.integer',
  'total_votes?': 'number.integer',
})

export type InfoObjectSchema = typeof InfoObjectSchema.infer

export const NetworkUsersSchema = type(
  type({
    'account_id?': 'number.integer',
    'answer_count?': 'number.integer',
    'badge_counts?': type({
      'bronze?': 'number.integer',
      'gold?': 'number.integer',
      'silver?': 'number.integer',
    }),
    'creation_date?': 'number.integer',
    'last_access_date?': 'number.integer',
    'question_count?': 'number.integer',
    'reputation?': 'number.integer',
    'site_name?': 'string',
    'site_url?': 'string',
    'top_answers?': 'unknown[]',
    'top_questions?': 'unknown[]',
    'user_id?': 'number.integer',
    'user_type?': 'string',
  }),
).array()

export type NetworkUsersSchema = typeof NetworkUsersSchema.infer

export const NotificationsSchema = type(
  type({
    'body?': 'string',
    'creation_date?': 'number.integer',
    'is_unread?': 'boolean',
    'notification_type?': 'string',
    'post_id?': 'number.integer',
    'site?': type({
      'aliases?': 'unknown[]',
      'api_site_parameter?': 'string',
      'audience?': 'string',
      'closed_beta_date?': 'number.integer',
      'favicon_url?': 'string',
      'high_resolution_icon_url?': 'string',
      'icon_url?': 'string',
      'launch_date?': 'number.integer',
      'logo_url?': 'string',
      'markdown_extensions?': 'unknown[]',
      'name?': 'string',
      'open_beta_date?': 'number.integer',
      'related_sites?': 'unknown[]',
      'site_state?': 'string',
      'site_type?': 'string',
      'site_url?': 'string',
      'styling?': type({
        'link_color?': 'string',
        'tag_background_color?': 'string',
        'tag_foreground_color?': 'string',
      }),
      'twitter_account?': 'string',
    }),
  }),
).array()

export type NotificationsSchema = typeof NotificationsSchema.infer

export const PostsSchema = type(
  type({
    'body?': 'string',
    'body_markdown?': 'string',
    'comment_count?': 'number.integer',
    'comments?': 'unknown[]',
    'creation_date?': 'number.integer',
    'down_vote_count?': 'number.integer',
    'downvoted?': 'boolean',
    'last_activity_date?': 'number.integer',
    'last_edit_date?': 'number.integer',
    'last_editor?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
    'link?': 'string',
    'owner?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
    'post_id?': 'number.integer',
    'post_type?': 'string',
    'score?': 'number.integer',
    'share_link?': 'string',
    'title?': 'string',
    'up_vote_count?': 'number.integer',
    'upvoted?': 'boolean',
  }),
).array()

export type PostsSchema = typeof PostsSchema.infer

export const PrivilegesSchema = type(
  type({
    'description?': 'string',
    'reputation?': 'number.integer',
    'short_description?': 'string',
  }),
).array()

export type PrivilegesSchema = typeof PrivilegesSchema.infer

export const QuestionTimelineEventsSchema = type(
  type({
    'comment_id?': 'number.integer',
    'creation_date?': 'number.integer',
    'down_vote_count?': 'number.integer',
    'owner?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
    'post_id?': 'number.integer',
    'question_id?': 'number.integer',
    'revision_guid?': 'string',
    'timeline_type?': 'string',
    'up_vote_count?': 'number.integer',
    'user?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
  }),
).array()

export type QuestionTimelineEventsSchema = typeof QuestionTimelineEventsSchema.infer

export const QuestionsSchema = type(
  type({
    'accepted_answer_id?': 'number.integer',
    'answer_count?': 'number.integer',
    'answers?': 'unknown[]',
    'body?': 'string',
    'body_markdown?': 'string',
    'bounty_amount?': 'number.integer',
    'bounty_closes_date?': 'number.integer',
    'bounty_user?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
    'can_close?': 'boolean',
    'can_flag?': 'boolean',
    'close_vote_count?': 'number.integer',
    'closed_date?': 'number.integer',
    'closed_details?': type({
      'by_users?': 'unknown[]',
      'description?': 'string',
      'on_hold?': 'boolean',
      'original_questions?': 'unknown[]',
      'reason?': 'string',
    }),
    'closed_reason?': 'string',
    'comment_count?': 'number.integer',
    'comments?': 'unknown[]',
    'community_owned_date?': 'number.integer',
    'creation_date?': 'number.integer',
    'delete_vote_count?': 'number.integer',
    'down_vote_count?': 'number.integer',
    'downvoted?': 'boolean',
    'favorite_count?': 'number.integer',
    'favorited?': 'boolean',
    'is_answered?': 'boolean',
    'last_activity_date?': 'number.integer',
    'last_edit_date?': 'number.integer',
    'last_editor?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
    'link?': 'string',
    'locked_date?': 'number.integer',
    'migrated_from?': type({
      'on_date?': 'number.integer',
      'other_site?': type({
        'aliases?': 'unknown[]',
        'api_site_parameter?': 'string',
        'audience?': 'string',
        'closed_beta_date?': 'number.integer',
        'favicon_url?': 'string',
        'high_resolution_icon_url?': 'string',
        'icon_url?': 'string',
        'launch_date?': 'number.integer',
        'logo_url?': 'string',
        'markdown_extensions?': 'unknown[]',
        'name?': 'string',
        'open_beta_date?': 'number.integer',
        'related_sites?': 'unknown[]',
        'site_state?': 'string',
        'site_type?': 'string',
        'site_url?': 'string',
        'styling?': type({
          'link_color?': 'string',
          'tag_background_color?': 'string',
          'tag_foreground_color?': 'string',
        }),
        'twitter_account?': 'string',
      }),
      'question_id?': 'number.integer',
    }),
    'migrated_to?': type({
      'on_date?': 'number.integer',
      'other_site?': type({
        'aliases?': 'unknown[]',
        'api_site_parameter?': 'string',
        'audience?': 'string',
        'closed_beta_date?': 'number.integer',
        'favicon_url?': 'string',
        'high_resolution_icon_url?': 'string',
        'icon_url?': 'string',
        'launch_date?': 'number.integer',
        'logo_url?': 'string',
        'markdown_extensions?': 'unknown[]',
        'name?': 'string',
        'open_beta_date?': 'number.integer',
        'related_sites?': 'unknown[]',
        'site_state?': 'string',
        'site_type?': 'string',
        'site_url?': 'string',
        'styling?': type({
          'link_color?': 'string',
          'tag_background_color?': 'string',
          'tag_foreground_color?': 'string',
        }),
        'twitter_account?': 'string',
      }),
      'question_id?': 'number.integer',
    }),
    'notice?': type({
      'body?': 'string',
      'creation_date?': 'number.integer',
      'owner_user_id?': 'number.integer',
    }),
    'owner?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
    'protected_date?': 'number.integer',
    'question_id?': 'number.integer',
    'reopen_vote_count?': 'number.integer',
    'score?': 'number.integer',
    'share_link?': 'string',
    'tags?': 'unknown[]',
    'title?': 'string',
    'up_vote_count?': 'number.integer',
    'upvoted?': 'boolean',
    'view_count?': 'number.integer',
  }),
).array()

export type QuestionsSchema = typeof QuestionsSchema.infer

export const ReputationChangesSchema = type(
  type({
    'link?': 'string',
    'on_date?': 'number.integer',
    'post_id?': 'number.integer',
    'post_type?': 'string',
    'reputation_change?': 'number.integer',
    'title?': 'string',
    'user_id?': 'number.integer',
    'vote_type?': 'string',
  }),
).array()

export type ReputationChangesSchema = typeof ReputationChangesSchema.infer

export const ReputationHistorySchema = type(
  type({
    'creation_date?': 'number.integer',
    'post_id?': 'number.integer',
    'reputation_change?': 'number.integer',
    'reputation_history_type?': 'string',
    'user_id?': 'number.integer',
  }),
).array()

export type ReputationHistorySchema = typeof ReputationHistorySchema.infer

export const ReputationObjectsSchema = type(
  type({
    'link?': 'string',
    'on_date?': 'number.integer',
    'post_id?': 'number.integer',
    'post_type?': 'string',
    'reputation_change?': 'number.integer',
    'title?': 'string',
    'user_id?': 'number.integer',
    'vote_type?': 'string',
  }),
).array()

export type ReputationObjectsSchema = typeof ReputationObjectsSchema.infer

export const RevisionsSchema = type(
  type({
    'body?': 'string',
    'comment?': 'string',
    'creation_date?': 'number.integer',
    'is_rollback?': 'boolean',
    'last_body?': 'string',
    'last_tags?': 'unknown[]',
    'last_title?': 'string',
    'post_id?': 'number.integer',
    'post_type?': 'string',
    'revision_guid?': 'string',
    'revision_number?': 'number.integer',
    'revision_type?': 'string',
    'set_community_wiki?': 'boolean',
    'tags?': 'unknown[]',
    'title?': 'string',
    'user?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
  }),
).array()

export type RevisionsSchema = typeof RevisionsSchema.infer

export const SingleFilterSchema = type({
  'filter?': 'string',
  'filter_type?': 'string',
  'included_fields?': 'unknown[]',
})

export type SingleFilterSchema = typeof SingleFilterSchema.infer

export const SitesSchema = type(
  type({
    'aliases?': 'unknown[]',
    'api_site_parameter?': 'string',
    'audience?': 'string',
    'closed_beta_date?': 'number.integer',
    'favicon_url?': 'string',
    'high_resolution_icon_url?': 'string',
    'icon_url?': 'string',
    'launch_date?': 'number.integer',
    'logo_url?': 'string',
    'markdown_extensions?': 'unknown[]',
    'name?': 'string',
    'open_beta_date?': 'number.integer',
    'related_sites?': 'unknown[]',
    'site_state?': 'string',
    'site_type?': 'string',
    'site_url?': 'string',
    'styling?': type({
      'link_color?': 'string',
      'tag_background_color?': 'string',
      'tag_foreground_color?': 'string',
    }),
    'twitter_account?': 'string',
  }),
).array()

export type SitesSchema = typeof SitesSchema.infer

export const SuggestedEditsSchema = type(
  type({
    'approval_date?': 'number.integer',
    'body?': 'string',
    'comment?': 'string',
    'creation_date?': 'number.integer',
    'post_id?': 'number.integer',
    'post_type?': 'string',
    'proposing_user?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
    'rejection_date?': 'number.integer',
    'suggested_edit_id?': 'number.integer',
    'tags?': 'unknown[]',
    'title?': 'string',
  }),
).array()

export type SuggestedEditsSchema = typeof SuggestedEditsSchema.infer

export const TagScoreObjectsSchema = type(
  type({
    'post_count?': 'number.integer',
    'score?': 'number.integer',
    'user?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
  }),
).array()

export type TagScoreObjectsSchema = typeof TagScoreObjectsSchema.infer

export const TagSynonymsSchema = type(
  type({
    'applied_count?': 'number.integer',
    'creation_date?': 'number.integer',
    'from_tag?': 'string',
    'last_applied_date?': 'number.integer',
    'to_tag?': 'string',
  }),
).array()

export type TagSynonymsSchema = typeof TagSynonymsSchema.infer

export const TagWikisSchema = type(
  type({
    'body?': 'string',
    'body_last_edit_date?': 'number.integer',
    'excerpt?': 'string',
    'excerpt_last_edit_date?': 'number.integer',
    'last_body_editor?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
    'last_excerpt_editor?': type({
      'accept_rate?': 'number.integer',
      'badge_counts?': type({
        'bronze?': 'number.integer',
        'gold?': 'number.integer',
        'silver?': 'number.integer',
      }),
      'display_name?': 'string',
      'link?': 'string',
      'profile_image?': 'string',
      'reputation?': 'number.integer',
      'user_id?': 'number.integer',
      'user_type?': 'string',
    }),
    'tag_name?': 'string',
  }),
).array()

export type TagWikisSchema = typeof TagWikisSchema.infer

export const TagsSchema = type(
  type({
    'count?': 'number.integer',
    'has_synonyms?': 'boolean',
    'is_moderator_only?': 'boolean',
    'is_required?': 'boolean',
    'last_activity_date?': 'number.integer',
    'name?': 'string',
    'synonyms?': 'unknown[]',
    'user_id?': 'number.integer',
  }),
).array()

export type TagsSchema = typeof TagsSchema.infer

export const TopTagObjectsSchema = type(
  type({
    'answer_count?': 'number.integer',
    'answer_score?': 'number.integer',
    'question_count?': 'number.integer',
    'question_score?': 'number.integer',
    'tag_name?': 'string',
    'user_id?': 'number.integer',
  }),
).array()

export type TopTagObjectsSchema = typeof TopTagObjectsSchema.infer

export const UserSchema = type({
  'about_me?': 'string',
  'accept_rate?': 'number.integer',
  'account_id?': 'number.integer',
  'age?': 'number.integer',
  'answer_count?': 'number.integer',
  'badge_counts?': type({
    'bronze?': 'number.integer',
    'gold?': 'number.integer',
    'silver?': 'number.integer',
  }),
  'creation_date?': 'number.integer',
  'display_name?': 'string',
  'down_vote_count?': 'number.integer',
  'is_employee?': 'boolean',
  'last_access_date?': 'number.integer',
  'last_modified_date?': 'number.integer',
  'link?': 'string',
  'location?': 'string',
  'profile_image?': 'string',
  'question_count?': 'number.integer',
  'reputation?': 'number.integer',
  'reputation_change_day?': 'number.integer',
  'reputation_change_month?': 'number.integer',
  'reputation_change_quarter?': 'number.integer',
  'reputation_change_week?': 'number.integer',
  'reputation_change_year?': 'number.integer',
  'timed_penalty_date?': 'number.integer',
  'up_vote_count?': 'number.integer',
  'user_id?': 'number.integer',
  'user_type?': 'string',
  'view_count?': 'number.integer',
  'website_url?': 'string',
})

export type UserSchema = typeof UserSchema.infer

export const UserTimelineObjectsSchema = type(
  type({
    'badge_id?': 'number.integer',
    'comment_id?': 'number.integer',
    'creation_date?': 'number.integer',
    'detail?': 'string',
    'link?': 'string',
    'post_id?': 'number.integer',
    'post_type?': 'string',
    'suggested_edit_id?': 'number.integer',
    'timeline_type?': 'string',
    'title?': 'string',
    'user_id?': 'number.integer',
  }),
).array()

export type UserTimelineObjectsSchema = typeof UserTimelineObjectsSchema.infer

export const UsersSchema = type(
  type({
    'about_me?': 'string',
    'accept_rate?': 'number.integer',
    'account_id?': 'number.integer',
    'age?': 'number.integer',
    'answer_count?': 'number.integer',
    'badge_counts?': type({
      'bronze?': 'number.integer',
      'gold?': 'number.integer',
      'silver?': 'number.integer',
    }),
    'creation_date?': 'number.integer',
    'display_name?': 'string',
    'down_vote_count?': 'number.integer',
    'is_employee?': 'boolean',
    'last_access_date?': 'number.integer',
    'last_modified_date?': 'number.integer',
    'link?': 'string',
    'location?': 'string',
    'profile_image?': 'string',
    'question_count?': 'number.integer',
    'reputation?': 'number.integer',
    'reputation_change_day?': 'number.integer',
    'reputation_change_month?': 'number.integer',
    'reputation_change_quarter?': 'number.integer',
    'reputation_change_week?': 'number.integer',
    'reputation_change_year?': 'number.integer',
    'timed_penalty_date?': 'number.integer',
    'up_vote_count?': 'number.integer',
    'user_id?': 'number.integer',
    'user_type?': 'string',
    'view_count?': 'number.integer',
    'website_url?': 'string',
  }),
).array()

export type UsersSchema = typeof UsersSchema.infer

export const WritePermissionsSchema = type(
  type({
    'can_add?': 'boolean',
    'can_delete?': 'boolean',
    'can_edit?': 'boolean',
    'max_daily_actions?': 'number.integer',
    'min_seconds_between_actions?': 'number.integer',
    'object_type?': 'string',
    'user_id?': 'number.integer',
  }),
).array()

export type WritePermissionsSchema = typeof WritePermissionsSchema.infer

import { Schema } from 'effect'

export const AccessTokensSchema = Schema.Array(
  Schema.Struct({
    access_token: Schema.optionalKey(Schema.String),
    account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    expires_on_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    scope: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  }),
)

export type AccessTokensSchema = Schema.Schema.Type<typeof AccessTokensSchema>

export const AccountMergeSchema = Schema.Array(
  Schema.Struct({
    merge_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    new_account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    old_account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
)

export type AccountMergeSchema = Schema.Schema.Type<typeof AccountMergeSchema>

export const AnswersSchema = Schema.Array(
  Schema.Struct({
    accepted: Schema.optionalKey(Schema.Boolean),
    answer_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    awarded_bounty_amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    awarded_bounty_users: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    body: Schema.optionalKey(Schema.String),
    body_markdown: Schema.optionalKey(Schema.String),
    can_flag: Schema.optionalKey(Schema.Boolean),
    comment_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    comments: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    community_owned_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    down_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    downvoted: Schema.optionalKey(Schema.Boolean),
    is_accepted: Schema.optionalKey(Schema.Boolean),
    last_activity_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    last_edit_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    last_editor: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
    link: Schema.optionalKey(Schema.String),
    locked_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    owner: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
    question_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    share_link: Schema.optionalKey(Schema.String),
    tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    title: Schema.optionalKey(Schema.String),
    up_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    upvoted: Schema.optionalKey(Schema.Boolean),
  }),
)

export type AnswersSchema = Schema.Schema.Type<typeof AnswersSchema>

export const BadgesSchema = Schema.Array(
  Schema.Struct({
    award_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    badge_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    badge_type: Schema.optionalKey(Schema.String),
    description: Schema.optionalKey(Schema.String),
    link: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    rank: Schema.optionalKey(Schema.String),
    user: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
  }),
)

export type BadgesSchema = Schema.Schema.Type<typeof BadgesSchema>

export const CommentsSchema = Schema.Array(
  Schema.Struct({
    body: Schema.optionalKey(Schema.String),
    body_markdown: Schema.optionalKey(Schema.String),
    can_flag: Schema.optionalKey(Schema.Boolean),
    comment_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    edited: Schema.optionalKey(Schema.Boolean),
    link: Schema.optionalKey(Schema.String),
    owner: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
    post_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    post_type: Schema.optionalKey(Schema.String),
    reply_to_user: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
    score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    upvoted: Schema.optionalKey(Schema.Boolean),
  }),
)

export type CommentsSchema = Schema.Schema.Type<typeof CommentsSchema>

export const CreatedCommentSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String),
  body_markdown: Schema.optionalKey(Schema.String),
  can_flag: Schema.optionalKey(Schema.Boolean),
  comment_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  edited: Schema.optionalKey(Schema.Boolean),
  link: Schema.optionalKey(Schema.String),
  owner: Schema.optionalKey(
    Schema.Struct({
      accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      badge_counts: Schema.optionalKey(
        Schema.Struct({
          bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
      display_name: Schema.optionalKey(Schema.String),
      link: Schema.optionalKey(Schema.String),
      profile_image: Schema.optionalKey(Schema.String),
      reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      user_type: Schema.optionalKey(Schema.String),
    }),
  ),
  post_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  post_type: Schema.optionalKey(Schema.String),
  reply_to_user: Schema.optionalKey(
    Schema.Struct({
      accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      badge_counts: Schema.optionalKey(
        Schema.Struct({
          bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
      display_name: Schema.optionalKey(Schema.String),
      link: Schema.optionalKey(Schema.String),
      profile_image: Schema.optionalKey(Schema.String),
      reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      user_type: Schema.optionalKey(Schema.String),
    }),
  ),
  score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  upvoted: Schema.optionalKey(Schema.Boolean),
})

export type CreatedCommentSchema = Schema.Schema.Type<typeof CreatedCommentSchema>

export const ErrorSchema = Schema.Struct({
  error_id: Schema.optionalKey(Schema.Number),
  error_message: Schema.optionalKey(Schema.String),
  error_name: Schema.optionalKey(Schema.String),
})

export type ErrorSchema = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorsSchema = Schema.Array(
  Schema.Struct({
    description: Schema.optionalKey(Schema.String),
    error_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    error_name: Schema.optionalKey(Schema.String),
  }),
)

export type ErrorsSchema = Schema.Schema.Type<typeof ErrorsSchema>

export const EventsSchema = Schema.Array(
  Schema.Struct({
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    event_type: Schema.optionalKey(Schema.String),
    excerpt: Schema.optionalKey(Schema.String),
    link: Schema.optionalKey(Schema.String),
    'the id of the object (answer, comment, question, or user) the event describes':
      Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
)

export type EventsSchema = Schema.Schema.Type<typeof EventsSchema>

export const FiltersSchema = Schema.Array(
  Schema.Struct({
    filter: Schema.optionalKey(Schema.String),
    filter_type: Schema.optionalKey(Schema.String),
    included_fields: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  }),
)

export type FiltersSchema = Schema.Schema.Type<typeof FiltersSchema>

export const InboxItemsSchema = Schema.Array(
  Schema.Struct({
    answer_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    body: Schema.optionalKey(Schema.String),
    comment_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    is_unread: Schema.optionalKey(Schema.Boolean),
    item_type: Schema.optionalKey(Schema.String),
    link: Schema.optionalKey(Schema.String),
    question_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    site: Schema.optionalKey(
      Schema.Struct({
        aliases: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        api_site_parameter: Schema.optionalKey(Schema.String),
        audience: Schema.optionalKey(Schema.String),
        closed_beta_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        favicon_url: Schema.optionalKey(Schema.String),
        high_resolution_icon_url: Schema.optionalKey(Schema.String),
        icon_url: Schema.optionalKey(Schema.String),
        launch_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        logo_url: Schema.optionalKey(Schema.String),
        markdown_extensions: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        name: Schema.optionalKey(Schema.String),
        open_beta_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        related_sites: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        site_state: Schema.optionalKey(Schema.String),
        site_type: Schema.optionalKey(Schema.String),
        site_url: Schema.optionalKey(Schema.String),
        styling: Schema.optionalKey(
          Schema.Struct({
            link_color: Schema.optionalKey(Schema.String),
            tag_background_color: Schema.optionalKey(Schema.String),
            tag_foreground_color: Schema.optionalKey(Schema.String),
          }),
        ),
        twitter_account: Schema.optionalKey(Schema.String),
      }),
    ),
    title: Schema.optionalKey(Schema.String),
  }),
)

export type InboxItemsSchema = Schema.Schema.Type<typeof InboxItemsSchema>

export const InfoObjectSchema = Schema.Struct({
  answers_per_minute: Schema.optionalKey(Schema.Number),
  api_revision: Schema.optionalKey(Schema.String),
  badges_per_minute: Schema.optionalKey(Schema.Number),
  new_active_users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  questions_per_minute: Schema.optionalKey(Schema.Number),
  site: Schema.optionalKey(
    Schema.Struct({
      aliases: Schema.optionalKey(Schema.Array(Schema.Unknown)),
      api_site_parameter: Schema.optionalKey(Schema.String),
      audience: Schema.optionalKey(Schema.String),
      closed_beta_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      favicon_url: Schema.optionalKey(Schema.String),
      high_resolution_icon_url: Schema.optionalKey(Schema.String),
      icon_url: Schema.optionalKey(Schema.String),
      launch_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      logo_url: Schema.optionalKey(Schema.String),
      markdown_extensions: Schema.optionalKey(Schema.Array(Schema.Unknown)),
      name: Schema.optionalKey(Schema.String),
      open_beta_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      related_sites: Schema.optionalKey(Schema.Array(Schema.Unknown)),
      site_state: Schema.optionalKey(Schema.String),
      site_type: Schema.optionalKey(Schema.String),
      site_url: Schema.optionalKey(Schema.String),
      styling: Schema.optionalKey(
        Schema.Struct({
          link_color: Schema.optionalKey(Schema.String),
          tag_background_color: Schema.optionalKey(Schema.String),
          tag_foreground_color: Schema.optionalKey(Schema.String),
        }),
      ),
      twitter_account: Schema.optionalKey(Schema.String),
    }),
  ),
  total_accepted: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total_answers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total_badges: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total_comments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total_questions: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total_unanswered: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total_users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total_votes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type InfoObjectSchema = Schema.Schema.Type<typeof InfoObjectSchema>

export const NetworkUsersSchema = Schema.Array(
  Schema.Struct({
    account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    answer_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    badge_counts: Schema.optionalKey(
      Schema.Struct({
        bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    last_access_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    question_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    site_name: Schema.optionalKey(Schema.String),
    site_url: Schema.optionalKey(Schema.String),
    top_answers: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    top_questions: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    user_type: Schema.optionalKey(Schema.String),
  }),
)

export type NetworkUsersSchema = Schema.Schema.Type<typeof NetworkUsersSchema>

export const NotificationsSchema = Schema.Array(
  Schema.Struct({
    body: Schema.optionalKey(Schema.String),
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    is_unread: Schema.optionalKey(Schema.Boolean),
    notification_type: Schema.optionalKey(Schema.String),
    post_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    site: Schema.optionalKey(
      Schema.Struct({
        aliases: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        api_site_parameter: Schema.optionalKey(Schema.String),
        audience: Schema.optionalKey(Schema.String),
        closed_beta_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        favicon_url: Schema.optionalKey(Schema.String),
        high_resolution_icon_url: Schema.optionalKey(Schema.String),
        icon_url: Schema.optionalKey(Schema.String),
        launch_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        logo_url: Schema.optionalKey(Schema.String),
        markdown_extensions: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        name: Schema.optionalKey(Schema.String),
        open_beta_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        related_sites: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        site_state: Schema.optionalKey(Schema.String),
        site_type: Schema.optionalKey(Schema.String),
        site_url: Schema.optionalKey(Schema.String),
        styling: Schema.optionalKey(
          Schema.Struct({
            link_color: Schema.optionalKey(Schema.String),
            tag_background_color: Schema.optionalKey(Schema.String),
            tag_foreground_color: Schema.optionalKey(Schema.String),
          }),
        ),
        twitter_account: Schema.optionalKey(Schema.String),
      }),
    ),
  }),
)

export type NotificationsSchema = Schema.Schema.Type<typeof NotificationsSchema>

export const PostsSchema = Schema.Array(
  Schema.Struct({
    body: Schema.optionalKey(Schema.String),
    body_markdown: Schema.optionalKey(Schema.String),
    comment_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    comments: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    down_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    downvoted: Schema.optionalKey(Schema.Boolean),
    last_activity_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    last_edit_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    last_editor: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
    link: Schema.optionalKey(Schema.String),
    owner: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
    post_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    post_type: Schema.optionalKey(Schema.String),
    score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    share_link: Schema.optionalKey(Schema.String),
    title: Schema.optionalKey(Schema.String),
    up_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    upvoted: Schema.optionalKey(Schema.Boolean),
  }),
)

export type PostsSchema = Schema.Schema.Type<typeof PostsSchema>

export const PrivilegesSchema = Schema.Array(
  Schema.Struct({
    description: Schema.optionalKey(Schema.String),
    reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    short_description: Schema.optionalKey(Schema.String),
  }),
)

export type PrivilegesSchema = Schema.Schema.Type<typeof PrivilegesSchema>

export const QuestionTimelineEventsSchema = Schema.Array(
  Schema.Struct({
    comment_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    down_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    owner: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
    post_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    question_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    revision_guid: Schema.optionalKey(Schema.String),
    timeline_type: Schema.optionalKey(Schema.String),
    up_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    user: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
  }),
)

export type QuestionTimelineEventsSchema = Schema.Schema.Type<typeof QuestionTimelineEventsSchema>

export const QuestionsSchema = Schema.Array(
  Schema.Struct({
    accepted_answer_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    answer_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    answers: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    body: Schema.optionalKey(Schema.String),
    body_markdown: Schema.optionalKey(Schema.String),
    bounty_amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    bounty_closes_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    bounty_user: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
    can_close: Schema.optionalKey(Schema.Boolean),
    can_flag: Schema.optionalKey(Schema.Boolean),
    close_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    closed_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    closed_details: Schema.optionalKey(
      Schema.Struct({
        by_users: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        description: Schema.optionalKey(Schema.String),
        on_hold: Schema.optionalKey(Schema.Boolean),
        original_questions: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        reason: Schema.optionalKey(Schema.String),
      }),
    ),
    closed_reason: Schema.optionalKey(Schema.String),
    comment_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    comments: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    community_owned_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    delete_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    down_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    downvoted: Schema.optionalKey(Schema.Boolean),
    favorite_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    favorited: Schema.optionalKey(Schema.Boolean),
    is_answered: Schema.optionalKey(Schema.Boolean),
    last_activity_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    last_edit_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    last_editor: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
    link: Schema.optionalKey(Schema.String),
    locked_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    migrated_from: Schema.optionalKey(
      Schema.Struct({
        on_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        other_site: Schema.optionalKey(
          Schema.Struct({
            aliases: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            api_site_parameter: Schema.optionalKey(Schema.String),
            audience: Schema.optionalKey(Schema.String),
            closed_beta_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            favicon_url: Schema.optionalKey(Schema.String),
            high_resolution_icon_url: Schema.optionalKey(Schema.String),
            icon_url: Schema.optionalKey(Schema.String),
            launch_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            logo_url: Schema.optionalKey(Schema.String),
            markdown_extensions: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            name: Schema.optionalKey(Schema.String),
            open_beta_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            related_sites: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            site_state: Schema.optionalKey(Schema.String),
            site_type: Schema.optionalKey(Schema.String),
            site_url: Schema.optionalKey(Schema.String),
            styling: Schema.optionalKey(
              Schema.Struct({
                link_color: Schema.optionalKey(Schema.String),
                tag_background_color: Schema.optionalKey(Schema.String),
                tag_foreground_color: Schema.optionalKey(Schema.String),
              }),
            ),
            twitter_account: Schema.optionalKey(Schema.String),
          }),
        ),
        question_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
    migrated_to: Schema.optionalKey(
      Schema.Struct({
        on_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        other_site: Schema.optionalKey(
          Schema.Struct({
            aliases: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            api_site_parameter: Schema.optionalKey(Schema.String),
            audience: Schema.optionalKey(Schema.String),
            closed_beta_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            favicon_url: Schema.optionalKey(Schema.String),
            high_resolution_icon_url: Schema.optionalKey(Schema.String),
            icon_url: Schema.optionalKey(Schema.String),
            launch_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            logo_url: Schema.optionalKey(Schema.String),
            markdown_extensions: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            name: Schema.optionalKey(Schema.String),
            open_beta_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            related_sites: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            site_state: Schema.optionalKey(Schema.String),
            site_type: Schema.optionalKey(Schema.String),
            site_url: Schema.optionalKey(Schema.String),
            styling: Schema.optionalKey(
              Schema.Struct({
                link_color: Schema.optionalKey(Schema.String),
                tag_background_color: Schema.optionalKey(Schema.String),
                tag_foreground_color: Schema.optionalKey(Schema.String),
              }),
            ),
            twitter_account: Schema.optionalKey(Schema.String),
          }),
        ),
        question_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
    notice: Schema.optionalKey(
      Schema.Struct({
        body: Schema.optionalKey(Schema.String),
        creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        owner_user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
    owner: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
    protected_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    question_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    reopen_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    share_link: Schema.optionalKey(Schema.String),
    tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    title: Schema.optionalKey(Schema.String),
    up_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    upvoted: Schema.optionalKey(Schema.Boolean),
    view_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
)

export type QuestionsSchema = Schema.Schema.Type<typeof QuestionsSchema>

export const ReputationChangesSchema = Schema.Array(
  Schema.Struct({
    link: Schema.optionalKey(Schema.String),
    on_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    post_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    post_type: Schema.optionalKey(Schema.String),
    reputation_change: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    title: Schema.optionalKey(Schema.String),
    user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    vote_type: Schema.optionalKey(Schema.String),
  }),
)

export type ReputationChangesSchema = Schema.Schema.Type<typeof ReputationChangesSchema>

export const ReputationHistorySchema = Schema.Array(
  Schema.Struct({
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    post_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    reputation_change: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    reputation_history_type: Schema.optionalKey(Schema.String),
    user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
)

export type ReputationHistorySchema = Schema.Schema.Type<typeof ReputationHistorySchema>

export const ReputationObjectsSchema = Schema.Array(
  Schema.Struct({
    link: Schema.optionalKey(Schema.String),
    on_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    post_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    post_type: Schema.optionalKey(Schema.String),
    reputation_change: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    title: Schema.optionalKey(Schema.String),
    user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    vote_type: Schema.optionalKey(Schema.String),
  }),
)

export type ReputationObjectsSchema = Schema.Schema.Type<typeof ReputationObjectsSchema>

export const RevisionsSchema = Schema.Array(
  Schema.Struct({
    body: Schema.optionalKey(Schema.String),
    comment: Schema.optionalKey(Schema.String),
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    is_rollback: Schema.optionalKey(Schema.Boolean),
    last_body: Schema.optionalKey(Schema.String),
    last_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    last_title: Schema.optionalKey(Schema.String),
    post_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    post_type: Schema.optionalKey(Schema.String),
    revision_guid: Schema.optionalKey(Schema.String),
    revision_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    revision_type: Schema.optionalKey(Schema.String),
    set_community_wiki: Schema.optionalKey(Schema.Boolean),
    tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    title: Schema.optionalKey(Schema.String),
    user: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
  }),
)

export type RevisionsSchema = Schema.Schema.Type<typeof RevisionsSchema>

export const SingleFilterSchema = Schema.Struct({
  filter: Schema.optionalKey(Schema.String),
  filter_type: Schema.optionalKey(Schema.String),
  included_fields: Schema.optionalKey(Schema.Array(Schema.Unknown)),
})

export type SingleFilterSchema = Schema.Schema.Type<typeof SingleFilterSchema>

export const SitesSchema = Schema.Array(
  Schema.Struct({
    aliases: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    api_site_parameter: Schema.optionalKey(Schema.String),
    audience: Schema.optionalKey(Schema.String),
    closed_beta_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    favicon_url: Schema.optionalKey(Schema.String),
    high_resolution_icon_url: Schema.optionalKey(Schema.String),
    icon_url: Schema.optionalKey(Schema.String),
    launch_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    logo_url: Schema.optionalKey(Schema.String),
    markdown_extensions: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    name: Schema.optionalKey(Schema.String),
    open_beta_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    related_sites: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    site_state: Schema.optionalKey(Schema.String),
    site_type: Schema.optionalKey(Schema.String),
    site_url: Schema.optionalKey(Schema.String),
    styling: Schema.optionalKey(
      Schema.Struct({
        link_color: Schema.optionalKey(Schema.String),
        tag_background_color: Schema.optionalKey(Schema.String),
        tag_foreground_color: Schema.optionalKey(Schema.String),
      }),
    ),
    twitter_account: Schema.optionalKey(Schema.String),
  }),
)

export type SitesSchema = Schema.Schema.Type<typeof SitesSchema>

export const SuggestedEditsSchema = Schema.Array(
  Schema.Struct({
    approval_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    body: Schema.optionalKey(Schema.String),
    comment: Schema.optionalKey(Schema.String),
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    post_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    post_type: Schema.optionalKey(Schema.String),
    proposing_user: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
    rejection_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    suggested_edit_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    title: Schema.optionalKey(Schema.String),
  }),
)

export type SuggestedEditsSchema = Schema.Schema.Type<typeof SuggestedEditsSchema>

export const TagScoreObjectsSchema = Schema.Array(
  Schema.Struct({
    post_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    user: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
  }),
)

export type TagScoreObjectsSchema = Schema.Schema.Type<typeof TagScoreObjectsSchema>

export const TagSynonymsSchema = Schema.Array(
  Schema.Struct({
    applied_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    from_tag: Schema.optionalKey(Schema.String),
    last_applied_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    to_tag: Schema.optionalKey(Schema.String),
  }),
)

export type TagSynonymsSchema = Schema.Schema.Type<typeof TagSynonymsSchema>

export const TagWikisSchema = Schema.Array(
  Schema.Struct({
    body: Schema.optionalKey(Schema.String),
    body_last_edit_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    excerpt: Schema.optionalKey(Schema.String),
    excerpt_last_edit_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    last_body_editor: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
    last_excerpt_editor: Schema.optionalKey(
      Schema.Struct({
        accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        badge_counts: Schema.optionalKey(
          Schema.Struct({
            bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        display_name: Schema.optionalKey(Schema.String),
        link: Schema.optionalKey(Schema.String),
        profile_image: Schema.optionalKey(Schema.String),
        reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        user_type: Schema.optionalKey(Schema.String),
      }),
    ),
    tag_name: Schema.optionalKey(Schema.String),
  }),
)

export type TagWikisSchema = Schema.Schema.Type<typeof TagWikisSchema>

export const TagsSchema = Schema.Array(
  Schema.Struct({
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    has_synonyms: Schema.optionalKey(Schema.Boolean),
    is_moderator_only: Schema.optionalKey(Schema.Boolean),
    is_required: Schema.optionalKey(Schema.Boolean),
    last_activity_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    name: Schema.optionalKey(Schema.String),
    synonyms: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
)

export type TagsSchema = Schema.Schema.Type<typeof TagsSchema>

export const TopTagObjectsSchema = Schema.Array(
  Schema.Struct({
    answer_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    answer_score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    question_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    question_score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    tag_name: Schema.optionalKey(Schema.String),
    user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
)

export type TopTagObjectsSchema = Schema.Schema.Type<typeof TopTagObjectsSchema>

export const UserSchema = Schema.Struct({
  about_me: Schema.optionalKey(Schema.String),
  accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  age: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  answer_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  badge_counts: Schema.optionalKey(
    Schema.Struct({
      bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  display_name: Schema.optionalKey(Schema.String),
  down_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  is_employee: Schema.optionalKey(Schema.Boolean),
  last_access_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_modified_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  link: Schema.optionalKey(Schema.String),
  location: Schema.optionalKey(Schema.String),
  profile_image: Schema.optionalKey(Schema.String),
  question_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  reputation_change_day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  reputation_change_month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  reputation_change_quarter: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  reputation_change_week: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  reputation_change_year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  timed_penalty_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  up_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  user_type: Schema.optionalKey(Schema.String),
  view_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  website_url: Schema.optionalKey(Schema.String),
})

export type UserSchema = Schema.Schema.Type<typeof UserSchema>

export const UserTimelineObjectsSchema = Schema.Array(
  Schema.Struct({
    badge_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    comment_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    detail: Schema.optionalKey(Schema.String),
    link: Schema.optionalKey(Schema.String),
    post_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    post_type: Schema.optionalKey(Schema.String),
    suggested_edit_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    timeline_type: Schema.optionalKey(Schema.String),
    title: Schema.optionalKey(Schema.String),
    user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
)

export type UserTimelineObjectsSchema = Schema.Schema.Type<typeof UserTimelineObjectsSchema>

export const UsersSchema = Schema.Array(
  Schema.Struct({
    about_me: Schema.optionalKey(Schema.String),
    accept_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    age: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    answer_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    badge_counts: Schema.optionalKey(
      Schema.Struct({
        bronze: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        gold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        silver: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
    creation_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    display_name: Schema.optionalKey(Schema.String),
    down_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    is_employee: Schema.optionalKey(Schema.Boolean),
    last_access_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    last_modified_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    link: Schema.optionalKey(Schema.String),
    location: Schema.optionalKey(Schema.String),
    profile_image: Schema.optionalKey(Schema.String),
    question_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    reputation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    reputation_change_day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    reputation_change_month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    reputation_change_quarter: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    reputation_change_week: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    reputation_change_year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    timed_penalty_date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    up_vote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    user_type: Schema.optionalKey(Schema.String),
    view_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    website_url: Schema.optionalKey(Schema.String),
  }),
)

export type UsersSchema = Schema.Schema.Type<typeof UsersSchema>

export const WritePermissionsSchema = Schema.Array(
  Schema.Struct({
    can_add: Schema.optionalKey(Schema.Boolean),
    can_delete: Schema.optionalKey(Schema.Boolean),
    can_edit: Schema.optionalKey(Schema.Boolean),
    max_daily_actions: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    min_seconds_between_actions: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    object_type: Schema.optionalKey(Schema.String),
    user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
)

export type WritePermissionsSchema = Schema.Schema.Type<typeof WritePermissionsSchema>

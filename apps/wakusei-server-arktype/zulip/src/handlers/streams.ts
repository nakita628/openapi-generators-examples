import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BasicChannelBaseSchema,
  BasicChannelSchema,
  JsonSuccessBaseSchema,
  JsonSuccessSchema,
} from '../components'

export const getStreamsStreamIdMembers = os
  .route({
    method: 'GET',
    path: '/streams/{stream_id}/members',
    tags: ['channels'],
    summary: 'Get channel subscribers',
    description:
      'Get all users subscribed to a channel.\n\n**Changes**: Before Zulip 12.0 (feature level 480), this\nendpoint was not supported for archived channels.\n',
    successDescription: 'Success.',
  })
  .input(
    type({
      stream_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type(JsonSuccessBaseSchema).and(
      type({
        'result?': 'unknown',
        'msg?': 'unknown',
        'ignored_parameters_unsupported?': 'unknown',
        'subscribers?': type('number.integer[]').describe(
          'A list containing the IDs of all active users who are subscribed\nto the channel.\n',
        ),
        '+': 'reject',
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStreams = os
  .route({
    method: 'GET',
    path: '/streams',
    tags: ['channels'],
    summary: 'Get all channels',
    description: 'Get all channels that the user [has access to](/help/channel-permissions).\n',
    successDescription: 'Success.',
  })
  .input(
    type({
      'include_public?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_web_public?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_subscribed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exclude_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_all_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_owner_subscribed?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'include_can_access_content?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(
    type(JsonSuccessBaseSchema).and(
      type({
        'result?': 'unknown',
        'msg?': 'unknown',
        'ignored_parameters_unsupported?': 'unknown',
        'streams?': type(
          type(BasicChannelBaseSchema).and(
            type({
              stream_id: 'unknown',
              name: 'unknown',
              is_archived: 'unknown',
              description: 'unknown',
              date_created: 'unknown',
              creator_id: 'unknown | null',
              invite_only: 'unknown',
              rendered_description: 'unknown',
              is_web_public: 'unknown',
              stream_post_policy: 'unknown',
              message_retention_days: 'unknown | null',
              default_push_notifications: 'unknown',
              history_public_to_subscribers: 'unknown',
              'topics_policy?': 'unknown',
              first_message_id: 'unknown | null',
              folder_id: 'unknown | null',
              is_recently_active: 'unknown',
              is_announcement_only: 'unknown',
              'can_add_subscribers_group?': 'unknown',
              can_remove_subscribers_group: 'unknown',
              'can_administer_channel_group?': 'unknown',
              'can_delete_any_message_group?': 'unknown',
              'can_delete_own_message_group?': 'unknown',
              'can_move_messages_out_of_channel_group?': 'unknown',
              'can_move_messages_within_channel_group?': 'unknown',
              'can_send_message_group?': 'unknown',
              'can_resolve_topics_group?': 'unknown',
              can_subscribe_group: 'unknown',
              'can_create_topic_group?': 'unknown',
              subscriber_count: 'unknown',
              stream_weekly_traffic: type('number.integer | null').describe(
                'The average number of messages sent to the channel per week, as\nestimated based on recent weeks, rounded to the nearest integer.\n\nIf `null`, no information is provided on the average traffic.\nThis can be because the channel was recently created and there\nis insufficient data to make an estimate, or because the server\nwishes to omit this information for this client, this realm, or\nthis endpoint or type of event.\n\n**Changes**: New in Zulip 8.0 (feature level 199). Previously,\nthis statistic was available only in subscription objects.\n',
              ),
              'is_default?': type('boolean').describe(
                'Only present when [`include_default`][include_default]\nparameter is `true`.\n\nWhether the given channel is a\n[default channel](/help/set-default-channels-for-new-users).\n\n[include_default]: /api/get-streams#parameter-include_default\n',
              ),
              '+': 'reject',
            }),
          ),
        )
          .array()
          .describe('A list of channel objects with details on the requested channels.\n'),
        '+': 'reject',
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStreamsStreamId = os
  .route({
    method: 'GET',
    path: '/streams/{stream_id}',
    tags: ['channels'],
    summary: 'Get a channel by ID',
    description:
      'Fetch details for the channel with the ID `stream_id`.\n\n**Changes**: Before Zulip 12.0 (feature level 480), this\nendpoint was not supported for archived channels.\n\nNew in Zulip 6.0 (feature level 132).\n',
    successDescription: 'Success.',
  })
  .input(
    type({
      stream_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type(JsonSuccessBaseSchema).and(
      type({
        'result?': 'unknown',
        'msg?': 'unknown',
        'ignored_parameters_unsupported?': 'unknown',
        'stream?': BasicChannelSchema,
        '+': 'reject',
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStreamsStreamId = os
  .route({
    method: 'DELETE',
    path: '/streams/{stream_id}',
    tags: ['channels'],
    summary: 'Archive a channel',
    description: '[Archive the channel](/help/archive-a-channel) with the ID `stream_id`.\n',
    successDescription: 'Success.',
  })
  .input(
    type({
      stream_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStreamsStreamId = os
  .route({
    method: 'PATCH',
    path: '/streams/{stream_id}',
    tags: ['channels'],
    summary: 'Update a channel',
    description:
      "Configure the channel with the ID `stream_id`. This endpoint supports\nan organization administrator editing any property of a channel,\nincluding:\n\n- Channel [name](/help/rename-a-channel) and [description](/help/change-the-channel-description)\n- Channel [permissions](/help/channel-permissions), including\n  [privacy](/help/change-the-privacy-of-a-channel) and [who can\n  send](/help/channel-posting-policy).\n\nNote that an organization administrator's ability to change a\n[private channel's permissions](/help/channel-permissions#private-channels)\ndepends on them being subscribed to the channel.\n\n**Changes**: Before Zulip 10.0 (feature level 362), channel privacy could not be\nedited for archived channels.\n\nRemoved `stream_post_policy` and `is_announcement_only`\nparameters in Zulip 10.0 (feature level 333), as permission to post\nin the channel is now controlled by `can_send_message_group`.\n",
    successDescription: 'Success.',
  })
  .input(
    type({
      stream_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStreamsStreamIdEmailAddress = os
  .route({
    method: 'GET',
    path: '/streams/{stream_id}/email_address',
    tags: ['channels'],
    summary: "Get channel's email address",
    description:
      "Get email address of a channel.\n\nNote that only users with permission to post messages in the channel\ncan access the channel's email address.\n\n**Changes**: Prior to Zulip 12.0 (feature level 448), users without\npermission to post messages in the channel could access the channel's email\nif they had metadata access.\n\nNew in Zulip 8.0 (feature level 226).\n",
    successDescription: 'Success.',
  })
  .input(
    type({
      stream_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sender_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type(JsonSuccessBaseSchema).and(
      type({
        'result?': 'unknown',
        'msg?': 'unknown',
        'ignored_parameters_unsupported?': 'unknown',
        'email?': type('string').describe('Email address of the channel.\n'),
        '+': 'reject',
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStreamsStreamIdDeleteTopic = os
  .route({
    method: 'POST',
    path: '/streams/{stream_id}/delete_topic',
    tags: ['channels'],
    summary: 'Delete a topic',
    description:
      'Delete all messages in a topic.\n\nTopics are a field on messages (not an independent data structure), so\ndeleting all the messages in the topic deletes the topic from Zulip.\n\nBecause this endpoint deletes messages in batches, it is possible for\nthe request to time out after only deleting some messages in the topic.\nWhen this happens, the `complete` boolean field in the success response\nwill be `false`. Clients should repeat the request when handling such a\nresponse. If all messages in the topic were deleted, then the success\nresponse will return `"complete": true`.\n\n**Changes**: Before Zulip 9.0 (feature level 256), the server never sent\n[`stream` op: `update`](/api/get-events#stream-update) events with an\nupdated `first_message_id` for a channel when the oldest message that\nhad been sent to it changed.\n\nBefore Zulip 8.0 (feature level 211), if the server\'s\nprocessing was interrupted by a timeout, but some messages in the topic\nwere deleted, then it would return `"result": "partially_completed"`,\nalong with a `code` field for an error string, in the success response\nto indicate that there was a timeout and that the client should repeat\nthe request.\n\nAs of Zulip 6.0 (feature level 154), instead of returning an error\nresponse when a request times out after successfully deleting some of\nthe messages in the topic, a success response is returned with\n`"result": "partially_completed"` to indicate that some messages were\ndeleted.\n\nBefore Zulip 6.0 (feature level 147), this request did a single atomic\noperation, which could time out for very large topics. As of this\nfeature level, messages are deleted in batches, starting with the newest\nmessages, so that progress is made even if the request times out and\nreturns an error.\n',
    successDescription: 'Success.',
  })
  .input(
    type({
      stream_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type(JsonSuccessBaseSchema).and(
      type({
        'result?': 'unknown',
        'msg?': 'unknown',
        'ignored_parameters_unsupported?': 'unknown',
        complete: type('boolean').describe(
          'Whether all unread messages were marked as read.\n\nWill be `false` if the request successfully marked\nsome, but not all, messages as read.\n',
        ),
        '+': 'reject',
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

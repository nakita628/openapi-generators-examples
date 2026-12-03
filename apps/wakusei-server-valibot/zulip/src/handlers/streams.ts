import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      stream_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.partial(
          v.strictObject({
            result: v.any(),
            msg: v.any(),
            ignored_parameters_unsupported: v.any(),
            subscribers: v.pipe(
              v.array(v.pipe(v.number(), v.integer())),
              v.description(
                'A list containing the IDs of all active users who are subscribed\nto the channel.\n',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ result: 'success', msg: '', subscribers: [11, 26] }] }),
      ),
    ]),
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
    v.object({
      include_public: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      include_web_public: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_subscribed: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      exclude_archived: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      include_all_active: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_all: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_default: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_owner_subscribed: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_can_access_content: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.partial(
          v.strictObject({
            result: v.any(),
            msg: v.any(),
            ignored_parameters_unsupported: v.any(),
            streams: v.pipe(
              v.array(
                v.intersect([
                  BasicChannelBaseSchema,
                  v.strictObject({
                    stream_id: v.any(),
                    name: v.any(),
                    is_archived: v.any(),
                    description: v.any(),
                    date_created: v.any(),
                    creator_id: v.nullable(v.any()),
                    invite_only: v.any(),
                    rendered_description: v.any(),
                    is_web_public: v.any(),
                    stream_post_policy: v.any(),
                    message_retention_days: v.nullable(v.any()),
                    default_push_notifications: v.any(),
                    history_public_to_subscribers: v.any(),
                    topics_policy: v.optional(v.any()),
                    first_message_id: v.nullable(v.any()),
                    folder_id: v.nullable(v.any()),
                    is_recently_active: v.any(),
                    is_announcement_only: v.any(),
                    can_add_subscribers_group: v.optional(v.any()),
                    can_remove_subscribers_group: v.any(),
                    can_administer_channel_group: v.optional(v.any()),
                    can_delete_any_message_group: v.optional(v.any()),
                    can_delete_own_message_group: v.optional(v.any()),
                    can_move_messages_out_of_channel_group: v.optional(v.any()),
                    can_move_messages_within_channel_group: v.optional(v.any()),
                    can_send_message_group: v.optional(v.any()),
                    can_resolve_topics_group: v.optional(v.any()),
                    can_subscribe_group: v.any(),
                    can_create_topic_group: v.optional(v.any()),
                    subscriber_count: v.any(),
                    stream_weekly_traffic: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description(
                        'The average number of messages sent to the channel per week, as\nestimated based on recent weeks, rounded to the nearest integer.\n\nIf `null`, no information is provided on the average traffic.\nThis can be because the channel was recently created and there\nis insufficient data to make an estimate, or because the server\nwishes to omit this information for this client, this realm, or\nthis endpoint or type of event.\n\n**Changes**: New in Zulip 8.0 (feature level 199). Previously,\nthis statistic was available only in subscription objects.\n',
                      ),
                    ),
                    is_default: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description(
                          'Only present when [`include_default`][include_default]\nparameter is `true`.\n\nWhether the given channel is a\n[default channel](/help/set-default-channels-for-new-users).\n\n[include_default]: /api/get-streams#parameter-include_default\n',
                        ),
                      ),
                    ),
                  }),
                ]),
              ),
              v.description('A list of channel objects with details on the requested channels.\n'),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              msg: '',
              result: 'success',
              streams: [
                {
                  can_add_subscribers_group: 10,
                  can_remove_subscribers_group: 10,
                  can_subscribe_group: 10,
                  creator_id: null,
                  date_created: 1691057093,
                  description: 'A private channel',
                  first_message_id: 18,
                  folder_id: 1,
                  is_recently_active: true,
                  history_public_to_subscribers: false,
                  invite_only: true,
                  is_announcement_only: false,
                  is_archived: false,
                  is_default: false,
                  is_web_public: false,
                  message_retention_days: null,
                  default_push_notifications: false,
                  name: 'management',
                  rendered_description: '<p>A private channel</p>',
                  stream_id: 2,
                  stream_post_policy: 1,
                  stream_weekly_traffic: null,
                  subscriber_count: 20,
                },
                {
                  can_add_subscribers_group: 9,
                  can_remove_subscribers_group: 9,
                  can_subscribe_group: 10,
                  creator_id: 12,
                  date_created: 1691057093,
                  description: 'A default public channel',
                  first_message_id: 21,
                  folder_id: null,
                  is_recently_active: true,
                  history_public_to_subscribers: true,
                  invite_only: false,
                  is_announcement_only: false,
                  is_archived: false,
                  is_default: true,
                  is_web_public: false,
                  message_retention_days: null,
                  default_push_notifications: false,
                  name: 'welcome',
                  rendered_description: '<p>A default public channel</p>',
                  stream_id: 1,
                  stream_post_policy: 1,
                  stream_weekly_traffic: null,
                  subscriber_count: 10,
                },
              ],
            },
          ],
        }),
      ),
    ]),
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
    v.object({
      stream_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.partial(
          v.strictObject({
            result: v.any(),
            msg: v.any(),
            ignored_parameters_unsupported: v.any(),
            stream: BasicChannelSchema,
          }),
        ),
        v.metadata({
          examples: [
            {
              msg: '',
              result: 'success',
              stream: {
                description: 'A Scandinavian country',
                first_message_id: 1,
                folder_id: 1,
                is_recently_active: true,
                history_public_to_subscribers: true,
                date_created: 1691057093,
                creator_id: null,
                invite_only: false,
                is_announcement_only: false,
                is_archived: false,
                is_web_public: false,
                message_retention_days: null,
                default_push_notifications: false,
                name: 'Denmark',
                rendered_description: '<p>A Scandinavian country</p>',
                stream_id: 7,
                stream_post_policy: 1,
                can_add_subscribers_group: 2,
                can_remove_subscribers_group: 2,
                can_subscribe_group: 2,
                stream_weekly_traffic: null,
                subscriber_count: 12,
              },
            },
          ],
        }),
      ),
    ]),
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
    v.object({
      stream_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
    v.object({
      stream_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
    v.object({
      stream_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sender_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.partial(
          v.strictObject({
            result: v.any(),
            msg: v.any(),
            ignored_parameters_unsupported: v.any(),
            email: v.pipe(v.string(), v.description('Email address of the channel.\n')),
          }),
        ),
        v.metadata({
          examples: [
            {
              result: 'success',
              msg: '',
              email: 'test.af64447e9e39374841063747ade8e6b0.show-sender@testserver',
            },
          ],
        }),
      ),
    ]),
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
    v.object({
      stream_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.strictObject({
          result: v.optional(v.any()),
          msg: v.optional(v.any()),
          ignored_parameters_unsupported: v.optional(v.any()),
          complete: v.pipe(
            v.boolean(),
            v.description(
              'Whether all unread messages were marked as read.\n\nWill be `false` if the request successfully marked\nsome, but not all, messages as read.\n',
            ),
          ),
        }),
        v.metadata({ examples: [{ msg: '', result: 'success', complete: true }] }),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

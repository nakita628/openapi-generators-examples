import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BasicChannelBaseSchema,
  BasicChannelSchema,
  JsonSuccessBaseSchema,
  JsonSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const streamsRouter = t.router({
  getStreamsStreamIdMembers: t.procedure
    .input(z.object({ stream_id: z.int() }))
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            subscribers: z
              .array(z.int())
              .meta({
                description:
                  'A list containing the IDs of all active users who are subscribed\nto the channel.\n',
              })
              .exactOptional(),
          })
          .meta({ examples: [{ result: 'success', msg: '', subscribers: [11, 26] }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreams: t.procedure
    .input(
      z.object({
        include_public: z.boolean().default(true).exactOptional(),
        include_web_public: z.boolean().default(false).exactOptional(),
        include_subscribed: z.boolean().default(true).exactOptional(),
        exclude_archived: z.boolean().default(true).exactOptional(),
        include_all_active: z.boolean().default(false).exactOptional(),
        include_all: z.boolean().default(false).exactOptional(),
        include_default: z.boolean().default(false).exactOptional(),
        include_owner_subscribed: z.boolean().default(false).exactOptional(),
        include_can_access_content: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            streams: z
              .array(
                z.intersection(
                  BasicChannelBaseSchema,
                  z.strictObject({
                    stream_id: z.any(),
                    name: z.any(),
                    is_archived: z.any(),
                    description: z.any(),
                    date_created: z.any(),
                    creator_id: z.any().nullable(),
                    invite_only: z.any(),
                    rendered_description: z.any(),
                    is_web_public: z.any(),
                    stream_post_policy: z.any(),
                    message_retention_days: z.any().nullable(),
                    default_push_notifications: z.any(),
                    history_public_to_subscribers: z.any(),
                    topics_policy: z.any().exactOptional(),
                    first_message_id: z.any().nullable(),
                    folder_id: z.any().nullable(),
                    is_recently_active: z.any(),
                    is_announcement_only: z.any(),
                    can_add_subscribers_group: z.any().exactOptional(),
                    can_remove_subscribers_group: z.any(),
                    can_administer_channel_group: z.any().exactOptional(),
                    can_delete_any_message_group: z.any().exactOptional(),
                    can_delete_own_message_group: z.any().exactOptional(),
                    can_move_messages_out_of_channel_group: z.any().exactOptional(),
                    can_move_messages_within_channel_group: z.any().exactOptional(),
                    can_send_message_group: z.any().exactOptional(),
                    can_resolve_topics_group: z.any().exactOptional(),
                    can_subscribe_group: z.any(),
                    can_create_topic_group: z.any().exactOptional(),
                    subscriber_count: z.any(),
                    stream_weekly_traffic: z
                      .int()
                      .nullable()
                      .meta({
                        description:
                          'The average number of messages sent to the channel per week, as\nestimated based on recent weeks, rounded to the nearest integer.\n\nIf `null`, no information is provided on the average traffic.\nThis can be because the channel was recently created and there\nis insufficient data to make an estimate, or because the server\nwishes to omit this information for this client, this realm, or\nthis endpoint or type of event.\n\n**Changes**: New in Zulip 8.0 (feature level 199). Previously,\nthis statistic was available only in subscription objects.\n',
                      }),
                    is_default: z
                      .boolean()
                      .meta({
                        description:
                          'Only present when [`include_default`][include_default]\nparameter is `true`.\n\nWhether the given channel is a\n[default channel](/help/set-default-channels-for-new-users).\n\n[include_default]: /api/get-streams#parameter-include_default\n',
                      })
                      .exactOptional(),
                  }),
                ),
              )
              .meta({
                description: 'A list of channel objects with details on the requested channels.\n',
              })
              .exactOptional(),
          })
          .meta({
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreamsStreamId: t.procedure
    .input(z.object({ stream_id: z.int() }))
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            stream: BasicChannelSchema.exactOptional(),
          })
          .meta({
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStreamsStreamId: t.procedure
    .input(z.object({ stream_id: z.int() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStreamsStreamId: t.procedure
    .input(z.object({ stream_id: z.int() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreamsStreamIdEmailAddress: t.procedure
    .input(z.object({ stream_id: z.int(), sender_id: z.int().exactOptional() }))
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            email: z
              .string()
              .meta({ description: 'Email address of the channel.\n' })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                result: 'success',
                msg: '',
                email: 'test.af64447e9e39374841063747ade8e6b0.show-sender@testserver',
              },
            ],
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStreamsStreamIdDeleteTopic: t.procedure
    .input(z.object({ stream_id: z.int() }))
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            complete: z
              .boolean()
              .meta({
                description:
                  'Whether all unread messages were marked as read.\n\nWill be `false` if the request successfully marked\nsome, but not all, messages as read.\n',
              }),
          })
          .meta({ examples: [{ msg: '', result: 'success', complete: true }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

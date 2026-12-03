import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BasicChannelBaseSchema,
  BasicChannelSchema,
  JsonSuccessBaseSchema,
  JsonSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const streamsRouter = t.router({
  getStreamsStreamIdMembers: t.procedure
    .input(v.object({ stream_id: v.pipe(v.number(), v.integer()) }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreams: t.procedure
    .input(
      v.object({
        include_public: v.optional(v.boolean(), true),
        include_web_public: v.optional(v.boolean(), false),
        include_subscribed: v.optional(v.boolean(), true),
        exclude_archived: v.optional(v.boolean(), true),
        include_all_active: v.optional(v.boolean(), false),
        include_all: v.optional(v.boolean(), false),
        include_default: v.optional(v.boolean(), false),
        include_owner_subscribed: v.optional(v.boolean(), false),
        include_can_access_content: v.optional(v.boolean(), false),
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
                v.description(
                  'A list of channel objects with details on the requested channels.\n',
                ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreamsStreamId: t.procedure
    .input(v.object({ stream_id: v.pipe(v.number(), v.integer()) }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStreamsStreamId: t.procedure
    .input(v.object({ stream_id: v.pipe(v.number(), v.integer()) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStreamsStreamId: t.procedure
    .input(v.object({ stream_id: v.pipe(v.number(), v.integer()) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreamsStreamIdEmailAddress: t.procedure
    .input(
      v.object({
        stream_id: v.pipe(v.number(), v.integer()),
        sender_id: v.optional(v.pipe(v.number(), v.integer())),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStreamsStreamIdDeleteTopic: t.procedure
    .input(v.object({ stream_id: v.pipe(v.number(), v.integer()) }))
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

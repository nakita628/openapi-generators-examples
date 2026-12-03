import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  GetChannelChatBadgesResponseSchema,
  GetChannelEmotesResponseSchema,
  GetChatSettingsResponseSchema,
  GetChattersResponseSchema,
  GetEmoteSetsResponseSchema,
  GetGlobalChatBadgesResponseSchema,
  GetGlobalEmotesResponseSchema,
  GetPinnedChatMessageResponseSchema,
  GetUserChatColorResponseSchema,
  GetUserEmotesResponseSchema,
  SendChatMessageBodySchema,
  SendChatMessageResponseSchema,
  UpdateChatSettingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const chatRouter = t.router({
  getChatChatters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetChattersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatEmotes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetChannelEmotesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatEmotesGlobal: t.procedure
    .output(Schema.toStandardSchemaV1(GetGlobalEmotesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatEmotesSet: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ emote_set_id: Schema.Array(Schema.String) })))
    .output(Schema.toStandardSchemaV1(GetEmoteSetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatBadges: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetChannelChatBadgesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatBadgesGlobal: t.procedure
    .output(Schema.toStandardSchemaV1(GetGlobalChatBadgesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetChatSettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          emote_mode: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A Boolean value that determines whether chat messages must contain only emotes.  \n  \nSet to **true** if only emotes are allowed; otherwise, **false**. The default is **false**.',
            }),
          ),
          follower_mode: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A Boolean value that determines whether the broadcaster restricts the chat room to followers only.  \n  \nSet to **true** if the broadcaster restricts the chat room to followers only; otherwise, **false**. The default is **true**.  \n  \nTo specify how long users must follow the broadcaster before being able to participate in the chat room, see the `follower_mode_duration` field.',
            }),
          ),
          follower_mode_duration: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The length of time, in minutes, that users must follow the broadcaster before being able to participate in the chat room. Set only if `follower_mode` is **true**. Possible values are: 0 (no restriction) through 129600 (3 months). The default is 0.',
            }),
          ),
          non_moderator_chat_delay: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A Boolean value that determines whether the broadcaster adds a short delay before chat messages appear in the chat room. This gives chat moderators and bots a chance to remove them before viewers can see the message.  \n  \nSet to **true** if the broadcaster applies a delay; otherwise, **false**. The default is **false**.  \n  \nTo specify the length of the delay, see the `non_moderator_chat_delay_duration` field.',
            }),
          ),
          non_moderator_chat_delay_duration: Schema.optionalKey(
            Schema.Literals([2, 4, 6]).annotate({
              description:
                'The amount of time, in seconds, that messages are delayed before appearing in chat. Set only if `non_moderator_chat_delay` is **true**. Possible values are:  \n  \n* 2 — 2 second delay (recommended)\n* 4 — 4 second delay\n* 6 — 6 second delay',
            }),
          ),
          slow_mode: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A Boolean value that determines whether the broadcaster limits how often users in the chat room are allowed to send messages. Set to **true** if the broadcaster applies a wait period between messages; otherwise, **false**. The default is **false**.  \n  \nTo specify the delay, see the `slow_mode_wait_time` field.',
            }),
          ),
          slow_mode_wait_time: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The amount of time, in seconds, that users must wait between sending messages. Set only if `slow_mode` is **true**.  \n  \nPossible values are: 3 (3 second delay) through 120 (2 minute delay). The default is 30 seconds.',
            }),
          ),
          subscriber_mode: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A Boolean value that determines whether only users that subscribe to the broadcaster’s channel may talk in the chat room.  \n  \nSet to **true** if the broadcaster restricts the chat room to subscribers only; otherwise, **false**. The default is **false**.',
            }),
          ),
          unique_chat_mode: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A Boolean value that determines whether the broadcaster requires users to post only unique messages in the chat room.  \n  \nSet to **true** if the broadcaster allows only unique messages; otherwise, **false**. The default is **false**.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateChatSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatEmotesUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          after: Schema.optionalKey(Schema.String),
          broadcaster_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUserEmotesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatAnnouncements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          message: Schema.String.annotate({
            description:
              'The announcement to make in the broadcaster’s chat room. Announcements are limited to a maximum of 500 characters; announcements longer than 500 characters are truncated.',
          }),
          color: Schema.Literals(['blue', 'green', 'orange', 'purple', 'primary'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('primary')))
            .annotate({
              description:
                'The color used to highlight the announcement. Possible case-sensitive values are:  \n  \n* blue\n* green\n* orange\n* purple\n* primary (default)\n  \nIf `color` is set to _primary_ or is not set, the channel’s accent color is used to highlight the announcement (see **Profile Accent Color** under [profile settings](https://www.twitch.tv/settings/profile), **Channel and Videos**, and **Brand**).',
            }),
          for_source_only: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '**NOTE:** This parameter can only be set when utilizing an App Access Token. It cannot be specified when a User Access Token is used, and will instead result in an HTTP 400 error.  \n  \nDetermines if the chat announcement is sent only to the source channel (defined by _broadcaster\\_id_) during a shared chat session. This has no effect if the announcement is not sent during a shared chat session.  \n  \nThe default value when using an App Access Token is `true`. If you prefer to send an announcement to all channels in a shared chat session, set this parameter to `false`.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatShoutouts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from_broadcaster_id: Schema.String,
          to_broadcaster_id: Schema.String,
          moderator_id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatMessages: t.procedure
    .input(Schema.toStandardSchemaV1(SendChatMessageBodySchema))
    .output(Schema.toStandardSchemaV1(SendChatMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatPins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPinnedChatMessageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChatPins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          message_id: Schema.String,
          duration_seconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatPins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          message_id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatPins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          message_id: Schema.String,
          duration_seconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatColor: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.Array(Schema.String) })))
    .output(Schema.toStandardSchemaV1(GetUserChatColorResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChatColor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          color: Schema.Literals([
            'blue',
            'blue_violet',
            'cadet_blue',
            'chocolate',
            'coral',
            'dodger_blue',
            'firebrick',
            'golden_rod',
            'green',
            'hot_pink',
            'orange_red',
            'red',
            'sea_green',
            'spring_green',
            'yellow_green',
          ]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

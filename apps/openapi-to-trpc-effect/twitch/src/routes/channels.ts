import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetAdScheduleResponseSchema,
  GetChannelEditorsResponseSchema,
  GetChannelFollowersResponseSchema,
  GetChannelInformationResponseSchema,
  GetFollowedChannelsResponseSchema,
  GetVIPsResponseSchema,
  SnoozeNextAdResponseSchema,
  StartCommercialBodySchema,
  StartCommercialResponseSchema,
} from '../components'

const t = initTRPC.create()

export const channelsRouter = t.router({
  postChannelsCommercial: t.procedure
    .input(Schema.toStandardSchemaV1(StartCommercialBodySchema))
    .output(Schema.toStandardSchemaV1(StartCommercialResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsAds: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetAdScheduleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsAdsScheduleSnooze: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SnoozeNextAdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.Array(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(GetChannelInformationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          game_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the game that the user plays. The game is not updated if the ID isn’t a game ID that Twitch recognizes. To unset this field, use “0” or “” (an empty string).',
            }),
          ),
          broadcaster_language: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user’s preferred language. Set the value to an ISO 639-1 two-letter language code (for example, _en_ for English). Set to “other” if the user’s preferred language is not a Twitch supported language. The language isn’t updated if the language code isn’t a Twitch supported language.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The title of the user’s stream. You may not set this field to an empty string.',
            }),
          ),
          delay: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The number of seconds you want your broadcast buffered before streaming it live. The delay helps ensure fairness during competitive play. Only users with Partner status may set this field. The maximum delay is 900 seconds (15 minutes).',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of channel-defined tags to apply to the channel. To remove all tags from the channel, set tags to an empty array. Tags help identify the content that the channel streams. [Learn More](https://help.twitch.tv/s/article/guide-to-tags)  \n  \nA channel may specify a maximum of 10 tags. Each tag is limited to a maximum of 25 characters and may not be an empty string or contain spaces or special characters.',
            }),
          ),
          content_classification_labels: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.Literals([
                  'DebatedSocialIssuesAndPolitics',
                  'DrugsIntoxication',
                  'SexualThemes',
                  'ViolentGraphic',
                  'Gambling',
                  'ProfanityVulgarity',
                ]).annotate({
                  description:
                    'ID of the [Content Classification Labels](https://help.twitch.tv/s/article/content-classification-labels) that must be added/removed from the channel. Can be one of the following values:  \n  \n* DebatedSocialIssuesAndPolitics\n* DrugsIntoxication\n* SexualThemes\n* ViolentGraphic\n* Gambling\n* ProfanityVulgarity',
                }),
                is_enabled: Schema.Boolean.annotate({
                  description:
                    'Boolean flag indicating whether the label should be enabled (true) or disabled for the channel.',
                }),
              }),
            ).annotate({
              description:
                'List of labels that should be set as the Channel’s CCLs.  \n**Note:** To clear CCLs for a channel, set all `is_enabled` for all possible CCLs to `false`',
            }),
          ),
          is_branded_content: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Boolean flag indicating if the channel has branded content.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsEditors: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetChannelEditorsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsFollowed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          broadcaster_id: Schema.optionalKey(Schema.String),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetFollowedChannelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsFollowers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.optionalKey(Schema.String),
          broadcaster_id: Schema.String,
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetChannelFollowersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsVips: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.optionalKey(Schema.Array(Schema.String)),
          broadcaster_id: Schema.String,
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetVIPsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsVips: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String, broadcaster_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsVips: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String, broadcaster_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(StartCommercialBodySchema)
    .output(StartCommercialResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsAds: t.procedure
    .input(v.object({ broadcaster_id: v.string() }))
    .output(GetAdScheduleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsAdsScheduleSnooze: t.procedure
    .input(v.object({ broadcaster_id: v.string() }))
    .output(SnoozeNextAdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannels: t.procedure
    .input(v.object({ broadcaster_id: v.array(v.string()) }))
    .output(GetChannelInformationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChannels: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        game_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the game that the user plays. The game is not updated if the ID isn’t a game ID that Twitch recognizes. To unset this field, use “0” or “” (an empty string).',
            ),
          ),
        ),
        broadcaster_language: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user’s preferred language. Set the value to an ISO 639-1 two-letter language code (for example, _en_ for English). Set to “other” if the user’s preferred language is not a Twitch supported language. The language isn’t updated if the language code isn’t a Twitch supported language.',
            ),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The title of the user’s stream. You may not set this field to an empty string.',
            ),
          ),
        ),
        delay: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The number of seconds you want your broadcast buffered before streaming it live. The delay helps ensure fairness during competitive play. Only users with Partner status may set this field. The maximum delay is 900 seconds (15 minutes).',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of channel-defined tags to apply to the channel. To remove all tags from the channel, set tags to an empty array. Tags help identify the content that the channel streams. [Learn More](https://help.twitch.tv/s/article/guide-to-tags)  \n  \nA channel may specify a maximum of 10 tags. Each tag is limited to a maximum of 25 characters and may not be an empty string or contain spaces or special characters.',
            ),
          ),
        ),
        content_classification_labels: v.optional(
          v.pipe(
            v.array(
              v.object({
                id: v.pipe(
                  v.picklist([
                    'DebatedSocialIssuesAndPolitics',
                    'DrugsIntoxication',
                    'SexualThemes',
                    'ViolentGraphic',
                    'Gambling',
                    'ProfanityVulgarity',
                  ]),
                  v.description(
                    'ID of the [Content Classification Labels](https://help.twitch.tv/s/article/content-classification-labels) that must be added/removed from the channel. Can be one of the following values:  \n  \n* DebatedSocialIssuesAndPolitics\n* DrugsIntoxication\n* SexualThemes\n* ViolentGraphic\n* Gambling\n* ProfanityVulgarity',
                  ),
                ),
                is_enabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'Boolean flag indicating whether the label should be enabled (true) or disabled for the channel.',
                  ),
                ),
              }),
            ),
            v.description(
              'List of labels that should be set as the Channel’s CCLs.  \n**Note:** To clear CCLs for a channel, set all `is_enabled` for all possible CCLs to `false`',
            ),
          ),
        ),
        is_branded_content: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Boolean flag indicating if the channel has branded content.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsEditors: t.procedure
    .input(v.object({ broadcaster_id: v.string() }))
    .output(GetChannelEditorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsFollowed: t.procedure
    .input(
      v.object({
        user_id: v.string(),
        broadcaster_id: v.optional(v.string()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(GetFollowedChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsFollowers: t.procedure
    .input(
      v.object({
        user_id: v.optional(v.string()),
        broadcaster_id: v.string(),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(GetChannelFollowersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsVips: t.procedure
    .input(
      v.object({
        user_id: v.optional(v.array(v.string())),
        broadcaster_id: v.string(),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(GetVIPsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsVips: t.procedure
    .input(v.object({ user_id: v.string(), broadcaster_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsVips: t.procedure
    .input(v.object({ user_id: v.string(), broadcaster_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

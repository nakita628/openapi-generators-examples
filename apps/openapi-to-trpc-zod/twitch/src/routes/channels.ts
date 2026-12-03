import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ broadcaster_id: z.string() }))
    .output(GetAdScheduleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsAdsScheduleSnooze: t.procedure
    .input(z.object({ broadcaster_id: z.string() }))
    .output(SnoozeNextAdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannels: t.procedure
    .input(z.object({ broadcaster_id: z.array(z.string()) }))
    .output(GetChannelInformationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChannels: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        game_id: z
          .string()
          .meta({
            description:
              'The ID of the game that the user plays. The game is not updated if the ID isn’t a game ID that Twitch recognizes. To unset this field, use “0” or “” (an empty string).',
          })
          .exactOptional(),
        broadcaster_language: z
          .string()
          .meta({
            description:
              'The user’s preferred language. Set the value to an ISO 639-1 two-letter language code (for example, _en_ for English). Set to “other” if the user’s preferred language is not a Twitch supported language. The language isn’t updated if the language code isn’t a Twitch supported language.',
          })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description:
              'The title of the user’s stream. You may not set this field to an empty string.',
          })
          .exactOptional(),
        delay: z
          .int32()
          .meta({
            description:
              'The number of seconds you want your broadcast buffered before streaming it live. The delay helps ensure fairness during competitive play. Only users with Partner status may set this field. The maximum delay is 900 seconds (15 minutes).',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description:
              'A list of channel-defined tags to apply to the channel. To remove all tags from the channel, set tags to an empty array. Tags help identify the content that the channel streams. [Learn More](https://help.twitch.tv/s/article/guide-to-tags)  \n  \nA channel may specify a maximum of 10 tags. Each tag is limited to a maximum of 25 characters and may not be an empty string or contain spaces or special characters.',
          })
          .exactOptional(),
        content_classification_labels: z
          .array(
            z.object({
              id: z
                .enum([
                  'DebatedSocialIssuesAndPolitics',
                  'DrugsIntoxication',
                  'SexualThemes',
                  'ViolentGraphic',
                  'Gambling',
                  'ProfanityVulgarity',
                ])
                .meta({
                  description:
                    'ID of the [Content Classification Labels](https://help.twitch.tv/s/article/content-classification-labels) that must be added/removed from the channel. Can be one of the following values:  \n  \n* DebatedSocialIssuesAndPolitics\n* DrugsIntoxication\n* SexualThemes\n* ViolentGraphic\n* Gambling\n* ProfanityVulgarity',
                }),
              is_enabled: z
                .boolean()
                .meta({
                  description:
                    'Boolean flag indicating whether the label should be enabled (true) or disabled for the channel.',
                }),
            }),
          )
          .meta({
            description:
              'List of labels that should be set as the Channel’s CCLs.  \n**Note:** To clear CCLs for a channel, set all `is_enabled` for all possible CCLs to `false`',
          })
          .exactOptional(),
        is_branded_content: z
          .boolean()
          .meta({ description: 'Boolean flag indicating if the channel has branded content.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsEditors: t.procedure
    .input(z.object({ broadcaster_id: z.string() }))
    .output(GetChannelEditorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsFollowed: t.procedure
    .input(
      z.object({
        user_id: z.string(),
        broadcaster_id: z.string().exactOptional(),
        first: z.int32().exactOptional(),
        after: z.string().exactOptional(),
      }),
    )
    .output(GetFollowedChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsFollowers: t.procedure
    .input(
      z.object({
        user_id: z.string().exactOptional(),
        broadcaster_id: z.string(),
        first: z.int32().exactOptional(),
        after: z.string().exactOptional(),
      }),
    )
    .output(GetChannelFollowersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsVips: t.procedure
    .input(
      z.object({
        user_id: z.array(z.string()).exactOptional(),
        broadcaster_id: z.string(),
        first: z.int32().exactOptional(),
        after: z.string().exactOptional(),
      }),
    )
    .output(GetVIPsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsVips: t.procedure
    .input(z.object({ user_id: z.string(), broadcaster_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsVips: t.procedure
    .input(z.object({ user_id: z.string(), broadcaster_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

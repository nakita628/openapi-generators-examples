import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CategorySchema,
  ChannelSchema,
  CommentSchema,
  CreditSchema,
  PictureSchema,
  TagSchema,
  TextTrackSchema,
  UserSchema,
  VideoSchema,
} from '../components'

const t = initTRPC.create()

export const channelsRouter = t.router({
  getChannels: t.procedure
    .input(
      z.object({
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z.literal('featured').exactOptional(),
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        query: z
          .string()
          .meta({ examples: ['Stop motion'] })
          .exactOptional(),
        sort: z.enum(['alphabetical', 'date', 'followers', 'relevant', 'videos']).exactOptional(),
      }),
    )
    .output(z.array(ChannelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannels: t.procedure
    .input(
      z.object({
        description: z
          .string()
          .meta({
            description: 'The description of the channel.',
            examples: ['We really love videos, and these are the videos we really, really love.'],
          })
          .exactOptional(),
        link: z
          .string()
          .meta({
            description:
              'The link to access the channel. You can use a custom name in the URL in place of a numeric channel ID, as in `/channels/{url_custom}`.',
            examples: ['staffpicks'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the channel.', examples: ['Vimeo Staff Picks'] }),
        privacy: z
          .enum(['anybody', 'moderators', 'user'])
          .meta({ description: 'The privacy level of the channel.' }),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelId: t.procedure
    .input(z.object({ channel_id: z.number().meta({ examples: [927] }) }))
    .output(ChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelId: t.procedure
    .input(z.object({ channel_id: z.number().meta({ examples: [927] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChannelsChannelId: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        description: z
          .string()
          .meta({
            description: 'The description of the channel.',
            examples: ['We really love videos, and these are the videos we really, really love.'],
          })
          .exactOptional(),
        link: z
          .string()
          .meta({
            description:
              'The link to access the channel. You can use a custom name in the URL in place of a numeric channel ID, as in `/channels/{url_custom}`. Submitting `""` for this field removes the link alias.',
            examples: ['staffpicks'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the channel.', examples: ['Vimeo Staff Picks'] })
          .exactOptional(),
        privacy: z
          .enum(['anybody', 'moderators', 'users'])
          .meta({ description: 'The privacy level of the channel.' })
          .exactOptional(),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdCategories: t.procedure
    .input(z.object({ channel_id: z.number().meta({ examples: [927] }) }))
    .output(z.array(CategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdCategories: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        channels: z.array(z.string()).meta({ description: 'The array of category URIs to add.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdCategoriesCategory: t.procedure
    .input(
      z.object({
        category: z.string().meta({ examples: ['animation'] }),
        channel_id: z.number().meta({ examples: [927] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdCategoriesCategory: t.procedure
    .input(
      z.object({
        category: z.string().meta({ examples: ['animation'] }),
        channel_id: z.number().meta({ examples: [927] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdModerators: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        query: z
          .string()
          .meta({ examples: ['Stop motion'] })
          .exactOptional(),
        sort: z.enum(['alphabetical', 'date']).exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdModerators: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        user_uri: z
          .string()
          .meta({
            description: 'The URI of a user to add as a moderator.',
            examples: ['/users/152184'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdModerators: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        user_uri: z
          .string()
          .meta({
            description: 'The URI of a user to remove as a moderator.',
            examples: ['/users/152184'],
          }),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChannelsChannelIdModerators: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        user_uri: z
          .string()
          .meta({
            description: 'The URI of the user to add as a moderator.',
            examples: ['/users/152184'],
          }),
      }),
    )
    .output(z.array(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdModeratorsUserId: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdModeratorsUserId: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdModeratorsUserId: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdPrivacyUsers: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdPrivacyUsers: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        users: z
          .array(z.string())
          .meta({
            description:
              'The array of either the user URIs or the user IDs to permit to view the private channel.',
          }),
      }),
    )
    .output(z.array(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdPrivacyUsersUserId: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdPrivacyUsersUserId: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdTags: t.procedure
    .input(z.object({ channel_id: z.number().meta({ examples: [927] }) }))
    .output(z.array(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdTags: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        tag: z.array(z.string()).meta({ description: 'An array of tags to assign.' }),
      }),
    )
    .output(z.array(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdTagsWord: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        word: z.string().meta({ examples: ['awesome'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdTagsWord: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        word: z.string().meta({ examples: ['awesome'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdTagsWord: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        word: z.string().meta({ examples: ['awesome'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdUsers: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z.literal('moderators'),
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        query: z
          .string()
          .meta({ examples: ['Stop motion'] })
          .exactOptional(),
        sort: z.enum(['alphabetical', 'date']).exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideos: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        containing_uri: z
          .string()
          .meta({ examples: ['/videos/258684937'] })
          .exactOptional(),
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z.literal('embeddable').exactOptional(),
        filter_embeddable: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        query: z
          .string()
          .meta({ examples: ['Stop motion'] })
          .exactOptional(),
        sort: z
          .enum([
            'added',
            'alphabetical',
            'comments',
            'date',
            'default',
            'duration',
            'likes',
            'manual',
            'modified_time',
            'plays',
          ])
          .exactOptional(),
      }),
    )
    .output(z.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdVideos: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        video_uri: z
          .string()
          .meta({ description: 'The URI of a video to add.', examples: ['/videos/258684937'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdVideos: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        video_uri: z
          .string()
          .meta({ description: 'The URI of a video to remove.', examples: ['/videos/258684937'] }),
      }),
    )
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoId: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdVideosVideoId: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdVideosVideoId: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoIdComments: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        video_id: z.number().meta({ examples: [258684937] }),
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(z.array(CommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelIdVideosVideoIdComments: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        video_id: z.number().meta({ examples: [258684937] }),
        text: z
          .string()
          .meta({ description: 'The text of the comment.', examples: ['I love this!'] }),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoIdCredits: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        video_id: z.number().meta({ examples: [258684937] }),
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        query: z
          .string()
          .meta({ examples: ['Stop motion'] })
          .exactOptional(),
        sort: z.enum(['alphabetical', 'date']).exactOptional(),
      }),
    )
    .output(z.array(CreditSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelIdVideosVideoIdCredits: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        video_id: z.number().meta({ examples: [258684937] }),
        email: z
          .string()
          .meta({
            description: 'The email address of the credited person.',
            examples: ['user@example.com'],
          }),
        name: z
          .string()
          .meta({ description: 'The name of the credited person.', examples: ['Sam Doe'] }),
        role: z
          .string()
          .meta({ description: 'The role of the credited person.', examples: ['Producer'] }),
        user_uri: z
          .string()
          .meta({
            description: 'The Vimeo URI of the credited person.',
            examples: ['/users/152184'],
          }),
      }),
    )
    .output(CreditSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoIdLikes: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        video_id: z.number().meta({ examples: [258684937] }),
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z.enum(['alphabetical', 'date']).exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoIdPictures: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        video_id: z.number().meta({ examples: [258684937] }),
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(z.array(PictureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelIdVideosVideoIdPictures: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        video_id: z.number().meta({ examples: [258684937] }),
        active: z
          .boolean()
          .meta({
            description:
              'Whether the image created by the **time** field should be the default thumbnail for the video.',
            examples: [true],
          })
          .exactOptional(),
        time: z
          .number()
          .meta({
            description: 'Creates an image of the video from the given time offset.',
            examples: [300],
          })
          .exactOptional(),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoIdPrivacyUsers: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        video_id: z.number().meta({ examples: [258684937] }),
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdVideosVideoIdPrivacyUsers: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .output(z.array(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoIdTexttracks: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .output(z.array(TextTrackSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelIdVideosVideoIdTexttracks: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        video_id: z.number().meta({ examples: [258684937] }),
        active: z
          .boolean()
          .meta({
            description:
              'Whether the current text track is the *active text track*, or the one that appears in the player. Only one text track per language and type can be active.',
            examples: [true],
          })
          .exactOptional(),
        language: z
          .string()
          .meta({
            description:
              'The language of the text track. For a full list of supported language, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.',
            examples: ['en-US'],
          }),
        name: z
          .string()
          .meta({ description: 'The name of the text track.', examples: ['Commentary'] }),
        type: z
          .enum(['captions', 'chapters', 'descriptions', 'metadata', 'subtitles'])
          .meta({ description: 'The type of the text track.' }),
      }),
    )
    .output(TextTrackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
          filter: v.literal('featured'),
          page: v.pipe(v.number(), v.metadata({ examples: [1] })),
          per_page: v.pipe(v.number(), v.metadata({ examples: [10] })),
          query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
          sort: v.picklist(['alphabetical', 'date', 'followers', 'relevant', 'videos']),
        }),
      ),
    )
    .output(v.array(ChannelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannels: t.procedure
    .input(
      v.object({
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the channel.'),
            v.metadata({
              examples: ['We really love videos, and these are the videos we really, really love.'],
            }),
          ),
        ),
        link: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The link to access the channel. You can use a custom name in the URL in place of a numeric channel ID, as in `/channels/{url_custom}`.',
            ),
            v.metadata({ examples: ['staffpicks'] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the channel.'),
          v.metadata({ examples: ['Vimeo Staff Picks'] }),
        ),
        privacy: v.pipe(
          v.picklist(['anybody', 'moderators', 'user']),
          v.description('The privacy level of the channel.'),
        ),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelId: t.procedure
    .input(v.object({ channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })) }))
    .output(ChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelId: t.procedure
    .input(v.object({ channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChannelsChannelId: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the channel.'),
            v.metadata({
              examples: ['We really love videos, and these are the videos we really, really love.'],
            }),
          ),
        ),
        link: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The link to access the channel. You can use a custom name in the URL in place of a numeric channel ID, as in `/channels/{url_custom}`. Submitting `""` for this field removes the link alias.',
            ),
            v.metadata({ examples: ['staffpicks'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the channel.'),
            v.metadata({ examples: ['Vimeo Staff Picks'] }),
          ),
        ),
        privacy: v.optional(
          v.pipe(
            v.picklist(['anybody', 'moderators', 'users']),
            v.description('The privacy level of the channel.'),
          ),
        ),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdCategories: t.procedure
    .input(v.object({ channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })) }))
    .output(v.array(CategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdCategories: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        channels: v.pipe(v.array(v.string()), v.description('The array of category URIs to add.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdCategoriesCategory: t.procedure
    .input(
      v.object({
        category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdCategoriesCategory: t.procedure
    .input(
      v.object({
        category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdModerators: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date'])),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdModerators: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        user_uri: v.pipe(
          v.string(),
          v.description('The URI of a user to add as a moderator.'),
          v.metadata({ examples: ['/users/152184'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdModerators: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        user_uri: v.pipe(
          v.string(),
          v.description('The URI of a user to remove as a moderator.'),
          v.metadata({ examples: ['/users/152184'] }),
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChannelsChannelIdModerators: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        user_uri: v.pipe(
          v.string(),
          v.description('The URI of the user to add as a moderator.'),
          v.metadata({ examples: ['/users/152184'] }),
        ),
      }),
    )
    .output(v.array(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdModeratorsUserId: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdModeratorsUserId: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdModeratorsUserId: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdPrivacyUsers: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdPrivacyUsers: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        users: v.pipe(
          v.array(v.string()),
          v.description(
            'The array of either the user URIs or the user IDs to permit to view the private channel.',
          ),
        ),
      }),
    )
    .output(v.array(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdPrivacyUsersUserId: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdPrivacyUsersUserId: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdTags: t.procedure
    .input(v.object({ channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })) }))
    .output(v.array(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdTags: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        tag: v.pipe(v.array(v.string()), v.description('An array of tags to assign.')),
      }),
    )
    .output(v.array(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdTagsWord: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdTagsWord: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdTagsWord: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdUsers: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.literal('moderators'),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date'])),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideos: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        containing_uri: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937'] })),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('embeddable')),
        filter_embeddable: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(
          v.picklist([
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
          ]),
        ),
      }),
    )
    .output(v.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdVideos: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        video_uri: v.pipe(
          v.string(),
          v.description('The URI of a video to add.'),
          v.metadata({ examples: ['/videos/258684937'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdVideos: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        video_uri: v.pipe(
          v.string(),
          v.description('The URI of a video to remove.'),
          v.metadata({ examples: ['/videos/258684937'] }),
        ),
      }),
    )
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoId: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdVideosVideoId: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdVideosVideoId: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoIdComments: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
      }),
    )
    .output(v.array(CommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelIdVideosVideoIdComments: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
        text: v.pipe(
          v.string(),
          v.description('The text of the comment.'),
          v.metadata({ examples: ['I love this!'] }),
        ),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoIdCredits: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date'])),
      }),
    )
    .output(v.array(CreditSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelIdVideosVideoIdCredits: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
        email: v.pipe(
          v.string(),
          v.description('The email address of the credited person.'),
          v.metadata({ examples: ['user@example.com'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the credited person.'),
          v.metadata({ examples: ['Sam Doe'] }),
        ),
        role: v.pipe(
          v.string(),
          v.description('The role of the credited person.'),
          v.metadata({ examples: ['Producer'] }),
        ),
        user_uri: v.pipe(
          v.string(),
          v.description('The Vimeo URI of the credited person.'),
          v.metadata({ examples: ['/users/152184'] }),
        ),
      }),
    )
    .output(CreditSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoIdLikes: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date'])),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoIdPictures: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
      }),
    )
    .output(v.array(PictureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelIdVideosVideoIdPictures: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the image created by the **time** field should be the default thumbnail for the video.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        time: v.optional(
          v.pipe(
            v.number(),
            v.description('Creates an image of the video from the given time offset.'),
            v.metadata({ examples: [300] }),
          ),
        ),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoIdPrivacyUsers: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdVideosVideoIdPrivacyUsers: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .output(v.array(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoIdTexttracks: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .output(v.array(TextTrackSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelIdVideosVideoIdTexttracks: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the current text track is the *active text track*, or the one that appears in the player. Only one text track per language and type can be active.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        language: v.pipe(
          v.string(),
          v.description(
            'The language of the text track. For a full list of supported language, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.',
          ),
          v.metadata({ examples: ['en-US'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the text track.'),
          v.metadata({ examples: ['Commentary'] }),
        ),
        type: v.pipe(
          v.picklist(['captions', 'chapters', 'descriptions', 'metadata', 'subtitles']),
          v.description('The type of the text track.'),
        ),
      }),
    )
    .output(TextTrackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

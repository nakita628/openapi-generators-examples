import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literal('featured')),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals(['alphabetical', 'date', 'followers', 'relevant', 'videos']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ChannelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the channel.',
              jsonSchemaExamples: [
                'We really love videos, and these are the videos we really, really love.',
              ],
            }),
          ),
          link: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The link to access the channel. You can use a custom name in the URL in place of a numeric channel ID, as in `/channels/{url_custom}`.',
              jsonSchemaExamples: ['staffpicks'],
            }),
          ),
          name: Schema.String.annotate({
            description: 'The name of the channel.',
            jsonSchemaExamples: ['Vimeo Staff Picks'],
          }),
          privacy: Schema.Literals(['anybody', 'moderators', 'user']).annotate({
            description: 'The privacy level of the channel.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChannelsChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the channel.',
              jsonSchemaExamples: [
                'We really love videos, and these are the videos we really, really love.',
              ],
            }),
          ),
          link: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The link to access the channel. You can use a custom name in the URL in place of a numeric channel ID, as in `/channels/{url_custom}`. Submitting `""` for this field removes the link alias.',
              jsonSchemaExamples: ['staffpicks'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the channel.',
              jsonSchemaExamples: ['Vimeo Staff Picks'],
            }),
          ),
          privacy: Schema.optionalKey(
            Schema.Literals(['anybody', 'moderators', 'users']).annotate({
              description: 'The privacy level of the channel.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CategorySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          channels: Schema.Array(Schema.String).annotate({
            description: 'The array of category URIs to add.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdCategoriesCategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdCategoriesCategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdModerators: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdModerators: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          user_uri: Schema.String.annotate({
            description: 'The URI of a user to add as a moderator.',
            jsonSchemaExamples: ['/users/152184'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdModerators: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          user_uri: Schema.String.annotate({
            description: 'The URI of a user to remove as a moderator.',
            jsonSchemaExamples: ['/users/152184'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChannelsChannelIdModerators: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          user_uri: Schema.String.annotate({
            description: 'The URI of the user to add as a moderator.',
            jsonSchemaExamples: ['/users/152184'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdModeratorsUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdModeratorsUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdModeratorsUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdPrivacyUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdPrivacyUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          users: Schema.Array(Schema.String).annotate({
            description:
              'The array of either the user URIs or the user IDs to permit to view the private channel.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdPrivacyUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdPrivacyUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TagSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          tag: Schema.Array(Schema.String).annotate({ description: 'An array of tags to assign.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TagSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdTagsWord: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          word: Schema.String.annotate({ jsonSchemaExamples: ['awesome'] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdTagsWord: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          word: Schema.String.annotate({ jsonSchemaExamples: ['awesome'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdTagsWord: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          word: Schema.String.annotate({ jsonSchemaExamples: ['awesome'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.Literal('moderators'),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          containing_uri: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/videos/258684937'] }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literal('embeddable')),
          filter_embeddable: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals([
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
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VideoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          video_uri: Schema.String.annotate({
            description: 'The URI of a video to add.',
            jsonSchemaExamples: ['/videos/258684937'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          video_uri: Schema.String.annotate({
            description: 'The URI of a video to remove.',
            jsonSchemaExamples: ['/videos/258684937'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdVideosVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdVideosVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CommentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelIdVideosVideoIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
          text: Schema.String.annotate({
            description: 'The text of the comment.',
            jsonSchemaExamples: ['I love this!'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoIdCredits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CreditSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelIdVideosVideoIdCredits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
          email: Schema.String.annotate({
            description: 'The email address of the credited person.',
            jsonSchemaExamples: ['user@example.com'],
          }),
          name: Schema.String.annotate({
            description: 'The name of the credited person.',
            jsonSchemaExamples: ['Sam Doe'],
          }),
          role: Schema.String.annotate({
            description: 'The role of the credited person.',
            jsonSchemaExamples: ['Producer'],
          }),
          user_uri: Schema.String.annotate({
            description: 'The Vimeo URI of the credited person.',
            jsonSchemaExamples: ['/users/152184'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreditSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoIdLikes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoIdPictures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PictureSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelIdVideosVideoIdPictures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the image created by the **time** field should be the default thumbnail for the video.',
              jsonSchemaExamples: [true],
            }),
          ),
          time: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Creates an image of the video from the given time offset.',
              jsonSchemaExamples: [300],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PictureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoIdPrivacyUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdVideosVideoIdPrivacyUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoIdTexttracks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TextTrackSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelIdVideosVideoIdTexttracks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the current text track is the *active text track*, or the one that appears in the player. Only one text track per language and type can be active.',
              jsonSchemaExamples: [true],
            }),
          ),
          language: Schema.String.annotate({
            description:
              'The language of the text track. For a full list of supported language, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.',
            jsonSchemaExamples: ['en-US'],
          }),
          name: Schema.String.annotate({
            description: 'The name of the text track.',
            jsonSchemaExamples: ['Commentary'],
          }),
          type: Schema.Literals([
            'captions',
            'chapters',
            'descriptions',
            'metadata',
            'subtitles',
          ]).annotate({ description: 'The type of the text track.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TextTrackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

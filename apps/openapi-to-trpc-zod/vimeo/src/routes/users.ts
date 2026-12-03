import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  Activity31Schema,
  AlbumSchema,
  CategorySchema,
  ChannelSchema,
  GroupSchema,
  OnDemandPageSchema,
  PictureSchema,
  PortfolioSchema,
  PresetsSchema,
  ProjectSchema,
  UploadAttemptSchema,
  UserSchema,
  VideoSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      z.object({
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
        sort: z.enum(['alphabetical', 'date', 'followers', 'relevant', 'videos']).exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(z.object({ user_id: z.number().meta({ examples: [152184] }) }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserId: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
        bio: z
          .string()
          .meta({
            description: "The user's bio.",
            examples: ['This is where you will find videos and news updates from the staff'],
          })
          .exactOptional(),
        content_filter: z
          .array(z.string())
          .meta({
            description:
              "A list of values describing the content in this video. Find the full list in the [/contentratings](https://developer.vimeo.com/api/reference/videos#get_content_ratings) endpoint. You must provide a comma-separated list if you're using a query string or an array if you're using JSON.",
          })
          .exactOptional(),
        link: z
          .string()
          .meta({ description: "The user's custom Vimeo URL.", examples: ['staff'] })
          .exactOptional(),
        location: z
          .string()
          .meta({ description: "The user's location.", examples: ['New York City'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: "The user's display name.", examples: ['Vimeo Staff'] })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'The default password for all future videos that this user uploads. To use this field, the **videos.privacy.view** field must be `password`.',
            examples: ['hunter1'],
          })
          .exactOptional(),
        videos: z
          .object({
            privacy: z
              .object({
                add: z
                  .boolean()
                  .meta({
                    description:
                      'Whether a user can add the video to an album, channel, or group. This value becomes the default add setting for all future videos that this user uploads.',
                    examples: [true],
                  })
                  .exactOptional(),
                comments: z
                  .enum(['anybody', 'contacts', 'nobody'])
                  .meta({
                    description:
                      'Who can comment on the video. This value becomes the default comment setting for all future videos that this user uploads.',
                  })
                  .exactOptional(),
                download: z
                  .boolean()
                  .meta({
                    description:
                      'Whether a user can download the video. This value becomes the default download setting for all future videos that this user uploads.',
                    examples: [true],
                  })
                  .exactOptional(),
                embed: z
                  .enum(['private', 'public', 'whitelist'])
                  .meta({
                    description:
                      'The privacy for embedded videos. The whitelist value enables you to define all valid embeddable domains. See our [Interacting with Videos](https://developer.vimeo.com/api/guides/videos/interact#set-off-site-privacy) guide for details on adding and removing domains.',
                  })
                  .exactOptional(),
                view: z
                  .enum([
                    'anybody',
                    'contacts',
                    'disable',
                    'nobody',
                    'password',
                    'unlisted',
                    'users',
                  ])
                  .meta({
                    description:
                      'Who can view the video. This value becomes the default view setting for all future videos that this user uploads.',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbums: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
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
        sort: z.enum(['alphabetical', 'date', 'duration', 'videos']).exactOptional(),
      }),
    )
    .output(z.array(AlbumSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdAlbums: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
        brand_color: z
          .string()
          .meta({
            description: 'The hexadecimal code for the color of the player buttons.',
            examples: ['ff66ee'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The description of the album.',
            examples: ['Vimeo holiday videos!'],
          })
          .exactOptional(),
        hide_nav: z
          .boolean()
          .meta({
            description: 'Whether to hide Vimeo navigation when displaying the album.',
            examples: [true],
          })
          .exactOptional(),
        layout: z
          .enum(['grid', 'player'])
          .meta({ description: 'The type of layout for presenting the album.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the album.', examples: ['Vimeo Holiday Videos!'] }),
        password: z
          .string()
          .meta({
            description: "The album's password. Required only if **privacy** is `password`.",
            examples: ['hunter1'],
          })
          .exactOptional(),
        privacy: z
          .enum(['anybody', 'embed_only', 'password'])
          .meta({ description: 'The privacy level of the album.' })
          .exactOptional(),
        review_mode: z
          .boolean()
          .meta({
            description: 'Whether album videos should use the review mode URL.',
            examples: [true],
          })
          .exactOptional(),
        sort: z
          .enum([
            'added_first',
            'added_last',
            'alphabetical',
            'arranged',
            'comments',
            'likes',
            'newest',
            'oldest',
            'plays',
          ])
          .meta({ description: "The default sort order of the album's videos." })
          .exactOptional(),
        theme: z
          .enum(['dark', 'standard'])
          .meta({ description: 'The color theme of the album.' })
          .exactOptional(),
      }),
    )
    .output(AlbumSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbumsAlbumId: t.procedure
    .input(
      z.object({
        album_id: z.number().meta({ examples: [3706071] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .output(AlbumSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdAlbumsAlbumId: t.procedure
    .input(
      z.object({
        album_id: z.number().meta({ examples: [3706071] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdAlbumsAlbumId: t.procedure
    .input(
      z.object({
        album_id: z.number().meta({ examples: [3706071] }),
        user_id: z.number().meta({ examples: [152184] }),
        brand_color: z
          .string()
          .meta({
            description: 'The hexadecimal code for the color of the player buttons.',
            examples: ['ff66ee'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The description of the album.',
            examples: ['Vimeo holiday videos!'],
          })
          .exactOptional(),
        domain: z
          .string()
          .nullable()
          .meta({
            description: 'The custom domain a user has selected for their album.',
            examples: ['mycustomdomain.com'],
          })
          .exactOptional(),
        hide_nav: z
          .boolean()
          .meta({
            description: 'Whether to hide Vimeo navigation when displaying the album.',
            examples: [true],
          })
          .exactOptional(),
        layout: z
          .enum(['grid', 'player'])
          .meta({ description: 'The type of layout for presenting the album.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the album.', examples: ['Vimeo Holiday Videos!'] })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description: "The album's password. Required only if **privacy** is `password`.",
            examples: ['hunter1'],
          })
          .exactOptional(),
        privacy: z
          .enum(['anybody', 'embed_only', 'password'])
          .meta({ description: 'The privacy level of the album.' })
          .exactOptional(),
        review_mode: z
          .boolean()
          .meta({
            description: 'Whether album videos should use the review mode URL.',
            examples: [true],
          })
          .exactOptional(),
        sort: z
          .enum([
            'added_first',
            'added_last',
            'alphabetical',
            'arranged',
            'comments',
            'likes',
            'newest',
            'oldest',
            'plays',
          ])
          .meta({ description: "The default sort order of the album's videos." })
          .exactOptional(),
        theme: z
          .enum(['dark', 'standard'])
          .meta({ description: 'The color theme of the album.' })
          .exactOptional(),
        url: z
          .string()
          .nullable()
          .meta({
            description: 'The custom Vimeo URL a user has selected for their album.',
            examples: ['my-custom-url'],
          })
          .exactOptional(),
        use_custom_domain: z
          .boolean()
          .meta({
            description: 'Whether the user has opted in to use a custom domain for their album.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(AlbumSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbumsAlbumIdCustomThumbnails: t.procedure
    .input(
      z.object({
        album_id: z.number().meta({ examples: [3706071] }),
        user_id: z.number().meta({ examples: [152184] }),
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
  postUsersUserIdAlbumsAlbumIdCustomThumbnails: t.procedure
    .input(
      z.object({
        album_id: z.number().meta({ examples: [3706071] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailId: t.procedure
    .input(
      z.object({
        album_id: z.number().meta({ examples: [3706071] }),
        thumbnail_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .output(PictureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailId: t.procedure
    .input(
      z.object({
        album_id: z.number().meta({ examples: [3706071] }),
        thumbnail_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailId: t.procedure
    .input(
      z.object({
        album_id: z.number().meta({ examples: [3706071] }),
        thumbnail_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
        active: z
          .boolean()
          .meta({
            description: 'Whether to make this the active album thumbnail.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbumsAlbumIdLogos: t.procedure
    .input(
      z.object({
        album_id: z.number().meta({ examples: [3706071] }),
        user_id: z.number().meta({ examples: [152184] }),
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
  postUsersUserIdAlbumsAlbumIdLogos: t.procedure
    .input(
      z.object({
        album_id: z.number().meta({ examples: [3706071] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbumsAlbumIdLogosLogoId: t.procedure
    .input(
      z.object({
        album_id: z.number().meta({ examples: [3706071] }),
        logo_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .output(PictureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdAlbumsAlbumIdLogosLogoId: t.procedure
    .input(
      z.object({
        album_id: z.number().meta({ examples: [3706071] }),
        logo_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdAlbumsAlbumIdLogosLogoId: t.procedure
    .input(
      z.object({
        album_id: z.number().meta({ examples: [3706071] }),
        logo_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
        active: z
          .boolean()
          .meta({ description: 'Whether to make this the active album logo.', examples: [true] })
          .exactOptional(),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbumsAlbumIdVideos: t.procedure
    .input(
      z.object({
        album_id: z.number().meta({ examples: [3706071] }),
        user_id: z.number().meta({ examples: [152184] }),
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
        password: z
          .string()
          .meta({ examples: ['hunter1'] })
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
        weak_search: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(z.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdAlbumsAlbumIdVideos: t.procedure
    .input(
      z.object({
        album_id: z.number().meta({ examples: [3706071] }),
        user_id: z.number().meta({ examples: [152184] }),
        videos: z
          .string()
          .meta({
            description: 'A comma-separated list of video URIs.',
            examples: ['/videos/258684937,/videos/273576296'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbumsAlbumIdVideosVideoId: t.procedure
    .input(
      z.object({
        album_id: z.number().meta({ examples: [3706071] }),
        user_id: z.number().meta({ examples: [152184] }),
        video_id: z.number().meta({ examples: [196367152] }),
        password: z
          .string()
          .meta({ examples: ['hunter1'] })
          .exactOptional(),
      }),
    )
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdAlbumsAlbumIdVideosVideoId: t.procedure
    .input(
      z.object({
        album_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
        video_id: z.number().meta({ examples: [196367152] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdAlbumsAlbumIdVideosVideoId: t.procedure
    .input(
      z.object({
        album_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
        video_id: z.number().meta({ examples: [196367152] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdAlbumsAlbumIdVideosVideoIdSetAlbumThumbnail: t.procedure
    .input(
      z.object({
        album_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
        video_id: z.number().meta({ examples: [196367152] }),
        time_code: z
          .number()
          .meta({
            description: 'The video frame time in seconds to use as the album thumbnail.',
            examples: [300],
          })
          .exactOptional(),
      }),
    )
    .output(AlbumSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAppearances: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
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
          .enum(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays'])
          .exactOptional(),
      }),
    )
    .output(z.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdCategories: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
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
        sort: z.enum(['alphabetical', 'date', 'name']).exactOptional(),
      }),
    )
    .output(z.array(CategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdCategoriesCategory: t.procedure
    .input(
      z.object({
        category: z.string().meta({ examples: ['animation'] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdCategoriesCategory: t.procedure
    .input(
      z.object({
        category: z.number().meta({ examples: [0] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdCategoriesCategory: t.procedure
    .input(
      z.object({
        category: z.string().meta({ examples: ['animation'] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdChannels: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z.literal('moderated').exactOptional(),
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
        sort: z.enum(['alphabetical', 'date', 'followers', 'videos']).exactOptional(),
      }),
    )
    .output(z.array(ChannelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdChannelsChannelId: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdChannelsChannelId: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdChannelsChannelId: t.procedure
    .input(
      z.object({
        channel_id: z.number().meta({ examples: [927] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdCustomlogos: t.procedure
    .input(z.object({ user_id: z.number().meta({ examples: [152184] }) }))
    .output(z.array(PictureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdCustomlogos: t.procedure
    .input(z.object({ user_id: z.number().meta({ examples: [152184] }) }))
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdCustomlogosLogoId: t.procedure
    .input(
      z.object({
        logo_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .output(PictureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdFeed: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
        offset: z
          .string()
          .meta({ examples: ['280'] })
          .exactOptional(),
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        type: z
          .enum([
            'appears',
            'category_featured',
            'channel',
            'facebook_feed',
            'following',
            'group',
            'likes',
            'ondemand_publish',
            'share',
            'tagged_with',
            'twitter_timeline',
            'uploads',
          ])
          .exactOptional(),
      }),
    )
    .output(z.array(Activity31Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdFollowers: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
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
  getUsersUserIdFollowing: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z.literal('online').exactOptional(),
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
  postUsersUserIdFollowing: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
        users: z
          .array(z.string())
          .meta({ description: 'An array of user IDs for the authenticated user to follow.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdFollowingFollowUserId: t.procedure
    .input(
      z.object({
        follow_user_id: z.number().meta({ examples: [3766357] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdFollowingFollowUserId: t.procedure
    .input(
      z.object({
        follow_user_id: z.number().meta({ examples: [3766357] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdFollowingFollowUserId: t.procedure
    .input(
      z.object({
        follow_user_id: z.number().meta({ examples: [3766357] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdGroups: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z.literal('moderated').exactOptional(),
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
        sort: z.enum(['alphabetical', 'date', 'members', 'videos']).exactOptional(),
      }),
    )
    .output(z.array(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdGroupsGroupId: t.procedure
    .input(
      z.object({
        group_id: z.number().meta({ examples: [1108] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdGroupsGroupId: t.procedure
    .input(
      z.object({
        group_id: z.number().meta({ examples: [1108] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdGroupsGroupId: t.procedure
    .input(
      z.object({
        group_id: z.number().meta({ examples: [1108] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdLikes: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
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
          .enum(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays'])
          .exactOptional(),
      }),
    )
    .output(z.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdLikesVideoId: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdLikesVideoId: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdLikesVideoId: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdOndemandPages: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z.enum(['film', 'series']).exactOptional(),
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z
          .enum([
            'added',
            'alphabetical',
            'date',
            'modified_time',
            'name',
            'publish.time',
            'rating',
          ])
          .exactOptional(),
      }),
    )
    .output(z.array(OnDemandPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdOndemandPages: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
        accepted_currencies: z
          .enum([
            'AUD',
            'CAD',
            'CHF',
            'DKK',
            'EUR',
            'GBP',
            'JPY',
            'KRW',
            'NOK',
            'PLN',
            'SEK',
            'USD',
          ])
          .meta({
            description:
              'An array of accepted currencies.\n\nOption descriptions:\n * `AUD` - Australian Dollar\n * `CAD` - Canadian Dollar\n * `CHF` - Swiss Franc\n * `DKK` - Danish Krone\n * `EUR` - Euro\n * `GBP` - British Pound\n * `JPY` - Japanese Yen\n * `KRW` - South Korean Won\n * `NOK` - Norwegian Krone\n * `PLN` - Polish Zloty\n * `SEK` - Swedish Krona\n * `USD` - US Dollar\n',
          })
          .exactOptional(),
        buy: z
          .object({
            active: z
              .boolean()
              .meta({
                description:
                  'Whether the Buy action is active. *Required if `rent.active` is false.',
                examples: [true],
              })
              .exactOptional(),
            download: z
              .boolean()
              .meta({
                description:
                  'Whether people who buy the video can download it. To use this field, `type` must be `film`.',
                examples: [true],
              })
              .exactOptional(),
            price: z
              .object({
                AUD: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in AUD.',
                    examples: [2.99],
                  })
                  .exactOptional(),
                CAD: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in CAD.',
                    examples: [2.99],
                  })
                  .exactOptional(),
                CHF: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in CHF.',
                    examples: [2.99],
                  })
                  .exactOptional(),
                DKK: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in DKK.',
                    examples: [2.99],
                  })
                  .exactOptional(),
                EUR: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in EUR.',
                    examples: [2.99],
                  })
                  .exactOptional(),
                GBP: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in GBP.',
                    examples: [2.99],
                  })
                  .exactOptional(),
                JPY: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in JPY.',
                    examples: [2.99],
                  })
                  .exactOptional(),
                KRW: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in KRW.',
                    examples: [2.99],
                  })
                  .exactOptional(),
                NOK: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in NOK.',
                    examples: [2.99],
                  })
                  .exactOptional(),
                PLN: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in PLN.',
                    examples: [2.99],
                  })
                  .exactOptional(),
                SEK: z
                  .number()
                  .meta({
                    description: 'The purchase price of this video in SEK.',
                    examples: [2.99],
                  })
                  .exactOptional(),
                USD: z
                  .number()
                  .meta({
                    description:
                      'The purchase price of this video in USD when `type` is `film`, or the purchase price of the entire collection in USD when `type` is `series`.',
                    examples: [2.99],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        content_rating: z
          .enum(['drugs', 'language', 'nudity', 'safe', 'unrated', 'violence'])
          .meta({
            description:
              'One or more ratings, either as a comma-separated list or as a JSON array depending on the request format.',
          }),
        description: z
          .string()
          .meta({
            description: 'The description of the On Demand page.',
            examples: [
              'DARBY FOREVER follows the fantasies of Darby, a shopgirl at "Bobbins & Notions".',
            ],
          }),
        domain_link: z
          .string()
          .meta({
            description: 'The custom domain of the On Demand page.',
            examples: ['https://example.com'],
          })
          .exactOptional(),
        episodes: z
          .object({
            buy: z
              .object({
                active: z
                  .boolean()
                  .meta({ description: 'Whether episodes can be bought.', examples: [true] })
                  .exactOptional(),
                download: z
                  .boolean()
                  .meta({
                    description:
                      'Whether people who buy the episode can download it. To use this field, `type` must be `series`.',
                    examples: [true],
                  })
                  .exactOptional(),
                price: z
                  .object({
                    USD: z
                      .number()
                      .meta({
                        description:
                          'The purchase price per episode. *Required if `episodes.buy.active` is true.',
                        examples: [1.99],
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            rent: z
              .object({
                active: z
                  .boolean()
                  .meta({ description: 'Whether episodes can be rented', examples: [true] })
                  .exactOptional(),
                period: z
                  .enum([
                    '1 week',
                    '1 year',
                    '24 hour',
                    '3 month',
                    '30 day',
                    '48 hour',
                    '6 month',
                    '72 hour',
                  ])
                  .meta({ description: 'The period in which this episode can be rented for.' })
                  .exactOptional(),
                price: z
                  .object({
                    USD: z
                      .number()
                      .meta({
                        description:
                          'The default price to rent an episode. This field is applicable only when `type` is `series`. *Required if `episodes.rent.active` is true.',
                        examples: [0.99],
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        link: z
          .string()
          .meta({
            description: "The custom string to use in this On Demand page's Vimeo URL.",
            examples: ['darbyforever'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the On Demand page.', examples: ['Darby Forever'] }),
        rent: z
          .object({
            active: z
              .boolean()
              .meta({
                description: 'Whether the video can be rented. *Required if `buy.active` is false.',
                examples: [true],
              })
              .exactOptional(),
            period: z
              .enum([
                '1 week',
                '1 year',
                '24 hour',
                '3 month',
                '30 day',
                '48 hour',
                '6 month',
                '72 hour',
              ])
              .meta({ description: 'The period in which this can be rented for.' })
              .exactOptional(),
            price: z
              .object({
                AUD: z
                  .number()
                  .meta({ description: 'The rental price of this video in AUD.', examples: [0.99] })
                  .exactOptional(),
                CAD: z
                  .number()
                  .meta({ description: 'The rental price of this video in CAD.', examples: [0.99] })
                  .exactOptional(),
                CHF: z
                  .number()
                  .meta({ description: 'The rental price of this video in CHF.', examples: [0.99] })
                  .exactOptional(),
                DKK: z
                  .number()
                  .meta({ description: 'The rental price of this video in DKK.', examples: [0.99] })
                  .exactOptional(),
                EUR: z
                  .number()
                  .meta({ description: 'The rental price of this video in EUR.', examples: [0.99] })
                  .exactOptional(),
                GBP: z
                  .number()
                  .meta({ description: 'The rental price of this video in GBP.', examples: [0.99] })
                  .exactOptional(),
                JPY: z
                  .number()
                  .meta({ description: 'The rental price of this video in JPY.', examples: [0.99] })
                  .exactOptional(),
                KRW: z
                  .number()
                  .meta({ description: 'The rental price of this video in KRW.', examples: [0.99] })
                  .exactOptional(),
                NOK: z
                  .number()
                  .meta({ description: 'The rental price of this video in NOK.', examples: [0.99] })
                  .exactOptional(),
                PLN: z
                  .number()
                  .meta({ description: 'The rental price of this video in PLN.', examples: [0.99] })
                  .exactOptional(),
                SEK: z
                  .number()
                  .meta({ description: 'The rental price of this video in SEK.', examples: [0.99] })
                  .exactOptional(),
                USD: z
                  .number()
                  .meta({
                    description:
                      'The rental price of this video in USD when `type` is `film`, or the rental price of the entire collection in USD when `type` is `series`.',
                    examples: [0.99],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        subscription: z
          .object({
            monthly: z
              .object({
                active: z
                  .boolean()
                  .meta({
                    description:
                      'Whether monthly subscription is active. *Required if `rent.active` and `buy.active` are false.',
                    examples: [true],
                  })
                  .exactOptional(),
                price: z
                  .object({
                    USD: z
                      .number()
                      .meta({
                        description:
                          'The monthly subscription price in USD. *Required if `subscription.active` is true.',
                        examples: [9.99],
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        type: z.enum(['film', 'series']).meta({ description: 'The type of On Demand page.' }),
      }),
    )
    .output(OnDemandPageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdOndemandPurchases: t.procedure
    .input(z.object({ user_id: z.number().meta({ examples: [152184] }) }))
    .output(OnDemandPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPictures: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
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
  postUsersUserIdPictures: t.procedure
    .input(z.object({ user_id: z.number().meta({ examples: [152184] }) }))
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPicturesPortraitsetId: t.procedure
    .input(
      z.object({
        portraitset_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .output(PictureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdPicturesPortraitsetId: t.procedure
    .input(
      z.object({
        portraitset_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdPicturesPortraitsetId: t.procedure
    .input(
      z.object({
        portraitset_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
        active: z
          .boolean()
          .meta({
            description: "Whether the picture is the authenticated user's active portrait.",
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPortfolios: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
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
    .output(z.array(PortfolioSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPortfoliosPortfolioId: t.procedure
    .input(
      z.object({
        portfolio_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .output(PortfolioSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPortfoliosPortfolioIdVideos: t.procedure
    .input(
      z.object({
        portfolio_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
        containing_uri: z
          .string()
          .meta({ examples: ['/videos/258684937'] })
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
        sort: z
          .enum(['alphabetical', 'comments', 'date', 'default', 'likes', 'manual', 'plays'])
          .exactOptional(),
      }),
    )
    .output(z.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPortfoliosPortfolioIdVideosVideoId: t.procedure
    .input(
      z.object({
        portfolio_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdPortfoliosPortfolioIdVideosVideoId: t.procedure
    .input(
      z.object({
        portfolio_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdPortfoliosPortfolioIdVideosVideoId: t.procedure
    .input(
      z.object({
        portfolio_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPresets: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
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
    .output(z.array(PresetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPresetsPresetId: t.procedure
    .input(
      z.object({
        preset_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .output(PresetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdPresetsPresetId: t.procedure
    .input(
      z.object({
        preset_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
        outro: z.literal('nothing').meta({ description: 'Disable the outro.' }).exactOptional(),
      }),
    )
    .output(PresetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPresetsPresetIdVideos: t.procedure
    .input(
      z.object({
        preset_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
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
    .output(z.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdProjects: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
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
        sort: z.enum(['date', 'default', 'modified_time', 'name']).exactOptional(),
      }),
    )
    .output(z.array(ProjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdProjects: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
        name: z
          .string()
          .meta({ description: 'The name of the project.', examples: ['Rough cuts'] }),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdProjectsProjectId: t.procedure
    .input(
      z.object({
        project_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdProjectsProjectId: t.procedure
    .input(
      z.object({
        project_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
        should_delete_clips: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdProjectsProjectId: t.procedure
    .input(
      z.object({
        project_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
        name: z
          .string()
          .meta({ description: 'The name of the project.', examples: ['Rough cuts'] }),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdProjectsProjectIdVideos: t.procedure
    .input(
      z.object({
        project_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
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
        sort: z
          .enum(['alphabetical', 'date', 'default', 'duration', 'last_user_action_event_date'])
          .exactOptional(),
      }),
    )
    .output(z.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdProjectsProjectIdVideos: t.procedure
    .input(
      z.object({
        project_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
        uris: z.string().meta({ examples: ['/videos/258684937,/videos/273576296'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdProjectsProjectIdVideos: t.procedure
    .input(
      z.object({
        project_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
        should_delete_clips: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        uris: z.string().meta({ examples: ['/videos/258684937,/videos/273576296'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdProjectsProjectIdVideosVideoId: t.procedure
    .input(
      z.object({
        project_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdProjectsProjectIdVideosVideoId: t.procedure
    .input(
      z.object({
        project_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdUploadsUploadId: t.procedure
    .input(
      z.object({
        upload_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
      }),
    )
    .output(UploadAttemptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdUploadsUploadId: t.procedure
    .input(
      z.object({
        upload_id: z.number().meta({ examples: [12345] }),
        user_id: z.number().meta({ examples: [152184] }),
        signature: z.string().meta({ examples: ['cd89a20adde7a608f3331e71c37bdfa087bacbf3'] }),
        video_file_id: z.number().meta({ examples: [1234] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdVideos: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
        containing_uri: z
          .string()
          .meta({ examples: ['/videos/258684937'] })
          .exactOptional(),
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z.enum(['app_only', 'embeddable', 'featured', 'playable']).exactOptional(),
        filter_embeddable: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        filter_playable: z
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
            'alphabetical',
            'comments',
            'date',
            'default',
            'duration',
            'last_user_action_event_date',
            'likes',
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
  postUsersUserIdVideos: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
        content_rating: z
          .array(z.string())
          .meta({
            description:
              'A list of values describing the content in this video. Find the full list in the [`/contentratings`](https://developer.vimeo.com/api/reference/videos#get_content_ratings) endpoint.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The description of the video.',
            examples: ['A celebration of 10 years of Staff Picks.'],
          })
          .exactOptional(),
        embed: z
          .object({
            buttons: z
              .object({
                embed: z
                  .boolean()
                  .meta({
                    description: 'Whether to show the embed button on the embeddable player.',
                    examples: [true],
                  })
                  .exactOptional(),
                fullscreen: z
                  .boolean()
                  .meta({
                    description: 'Whether to show the fullscreen button on the embeddable player.',
                    examples: [true],
                  })
                  .exactOptional(),
                hd: z
                  .boolean()
                  .meta({
                    description: 'Whether to show the HD button on the embeddable player.',
                    examples: [true],
                  })
                  .exactOptional(),
                like: z
                  .boolean()
                  .meta({ description: 'Show or hide the Like button.', examples: [true] })
                  .exactOptional(),
                scaling: z
                  .boolean()
                  .meta({
                    description:
                      'Whether to show the scaling button on the embeddable player in fullscreen mode.',
                    examples: [true],
                  })
                  .exactOptional(),
                share: z
                  .boolean()
                  .meta({
                    description: 'Whether to show the share button on the embeddable player.',
                    examples: [true],
                  })
                  .exactOptional(),
                watchlater: z
                  .boolean()
                  .meta({
                    description: 'Whether to show the watch later button on the embeddable player.',
                    examples: [true],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            color: z
              .string()
              .meta({
                description: 'The main color of the embeddable player.',
                examples: ['#1ab7ea'],
              })
              .exactOptional(),
            logos: z
              .object({
                custom: z
                  .object({
                    active: z
                      .boolean()
                      .meta({
                        description:
                          'Whether to show the active custom logo on the embeddable player.',
                        examples: [true],
                      })
                      .exactOptional(),
                    link: z
                      .string()
                      .meta({
                        description: 'The URL that loads when the user clicks the custom logo.',
                        examples: ['https://example.com'],
                      })
                      .exactOptional(),
                    sticky: z
                      .boolean()
                      .meta({
                        description:
                          'Whether the custom logo is always visible on the embeddable player (`true`) or whether the logo appears and disappears with the rest of the UI (`false`).',
                        examples: [true],
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
                vimeo: z
                  .boolean()
                  .meta({
                    description: 'Whether to show the Vimeo logo on the embeddable player.',
                    examples: [true],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            playbar: z
              .boolean()
              .meta({
                description: 'Whether to show the playbar on the embeddable player.',
                examples: [true],
              })
              .exactOptional(),
            title: z
              .object({
                name: z
                  .enum(['hide', 'show', 'user'])
                  .meta({
                    description:
                      'How to handle the video title in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the video title.\n * `show` - Show the video title.\n * `user` - Enable the user to decide.\n',
                  })
                  .exactOptional(),
                owner: z
                  .enum(['hide', 'show', 'user'])
                  .meta({
                    description:
                      'How to handle the owner information in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the owner info.\n * `show` - Show the owner info.\n * `user` - Enable the user to decide.\n',
                  })
                  .exactOptional(),
                portrait: z
                  .enum(['hide', 'show', 'user'])
                  .meta({
                    description:
                      'How to handle the owner portrait in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the portrait.\n * `show` - Show the portrait.\n * `user` - Enable the user to decide.\n',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            volume: z
              .boolean()
              .meta({
                description: 'Whether to show the volume selector on the embeddable player.',
                examples: [true],
              })
              .exactOptional(),
          })
          .exactOptional(),
        license: z
          .enum(['by', 'by-nc', 'by-nc-nd', 'by-nc-sa', 'by-nd', 'by-sa', 'cc0'])
          .meta({ description: 'The Creative Commons license under which the video is offered.' })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            description:
              "The video's default language. For a full list of supported languages, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.",
            examples: ['en_US'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The title of the video.',
            examples: ['Celebrating 10 Years of Staff Picks'],
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'The password. When you set **privacy.view** to `password`, you must provide the password as an additional parameter.',
            examples: ['hunter1'],
          })
          .exactOptional(),
        privacy: z
          .object({
            add: z
              .boolean()
              .meta({
                description: 'Whether a user can add the video to an album, channel, or group.',
                examples: [true],
              })
              .exactOptional(),
            comments: z
              .enum(['anybody', 'contacts', 'nobody'])
              .meta({ description: 'The privacy level required to comment on the video.' })
              .exactOptional(),
            download: z
              .boolean()
              .meta({
                description:
                  'Whether a user can download the video. Not available to Vimeo Basic members.',
                examples: [true],
              })
              .exactOptional(),
            embed: z
              .enum(['private', 'public', 'whitelist'])
              .meta({
                description:
                  "The video's embed setting. Specify the `whitelist` value if you want to provide a list of all valid embed domains; see our [Interacting with Videos](https://developer.vimeo.com/api/guides/videos/interact#set-off-site-privacy) guide for more information.",
              })
              .exactOptional(),
            view: z
              .enum(['anybody', 'contacts', 'disable', 'nobody', 'password', 'unlisted', 'users'])
              .meta({
                description:
                  "The video's privacy setting. When this value is `users`, `application/json` is the only valid content type. Also, Vimeo Basic members can't set this value to `disable` or `unlisted`.",
              })
              .exactOptional(),
          })
          .exactOptional(),
        review_page: z
          .object({
            active: z
              .boolean()
              .meta({ description: 'Whether to enable video review.', examples: [true] })
              .exactOptional(),
          })
          .exactOptional(),
        spatial: z
          .object({
            director_timeline: z
              .array(
                z.object({
                  pitch: z
                    .number()
                    .meta({
                      description:
                        'The 360 director timeline pitch. This value must be between −90 and 90. Required only when **spatial.director_timeline** is defined.',
                      examples: [70],
                    }),
                  roll: z
                    .number()
                    .meta({ description: 'The 360 director timeline roll.' })
                    .exactOptional(),
                  time_code: z
                    .number()
                    .meta({
                      description:
                        'The 360 director timeline time code. Required only when **spatial.director_timeline** is defined.',
                      examples: [5],
                    }),
                  yaw: z
                    .number()
                    .meta({
                      description:
                        'The 360 director timeline yaw. This value must be between 0 and 360. Required only when **spatial.director_timeline** is defined.',
                      examples: [125],
                    }),
                }),
              )
              .meta({ description: 'An array representing the 360 director timeline.' })
              .exactOptional(),
            field_of_view: z
              .number()
              .meta({
                description:
                  'The 360 field of view. This value must be between 30 and 90. The default is 50.',
                examples: [50],
              })
              .exactOptional(),
            projection: z
              .enum(['cubical', 'cylindrical', 'dome', 'equirectangular', 'pyramid'])
              .meta({ description: 'The 360 spatial projection.' })
              .exactOptional(),
            stereo_format: z
              .enum(['left-right', 'mono', 'top-bottom'])
              .meta({ description: 'The 360 spatial stereo format.' })
              .exactOptional(),
          })
          .exactOptional(),
        upload: z.object({
          approach: z
            .enum(['post', 'pull', 'streaming', 'tus'])
            .meta({ description: 'The upload approach.' }),
          link: z
            .string()
            .meta({
              description:
                'The public URL at which the video is hosted. The URL must be valid for at least 24 hours. Use this parameter when `approach` is `pull`.',
              examples: ['https://example.com/video.mp4'],
            })
            .exactOptional(),
          redirect_url: z
            .string()
            .meta({
              description: "The app's redirect URL. Use this parameter when `approach` is `post`.",
              examples: ['https://example.com'],
            })
            .exactOptional(),
          size: z
            .string()
            .meta({
              description: 'The size in bytes of the video to upload.',
              examples: ['13623861'],
            })
            .exactOptional(),
        }),
      }),
    )
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdVideosVideoId: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdWatchlater: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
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
          .enum(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays'])
          .exactOptional(),
      }),
    )
    .output(z.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdWatchlaterVideoId: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdWatchlaterVideoId: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdWatchlaterVideoId: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

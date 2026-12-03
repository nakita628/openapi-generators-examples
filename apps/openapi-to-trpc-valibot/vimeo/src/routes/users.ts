import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
          page: v.pipe(v.number(), v.metadata({ examples: [1] })),
          per_page: v.pipe(v.number(), v.metadata({ examples: [10] })),
          query: v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] })),
          sort: v.picklist(['alphabetical', 'date', 'followers', 'relevant', 'videos']),
        }),
      ),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(v.object({ user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })) }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        bio: v.optional(
          v.pipe(
            v.string(),
            v.description("The user's bio."),
            v.metadata({
              examples: ['This is where you will find videos and news updates from the staff'],
            }),
          ),
        ),
        content_filter: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "A list of values describing the content in this video. Find the full list in the [/contentratings](https://developer.vimeo.com/api/reference/videos#get_content_ratings) endpoint. You must provide a comma-separated list if you're using a query string or an array if you're using JSON.",
            ),
          ),
        ),
        link: v.optional(
          v.pipe(
            v.string(),
            v.description("The user's custom Vimeo URL."),
            v.metadata({ examples: ['staff'] }),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description("The user's location."),
            v.metadata({ examples: ['New York City'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description("The user's display name."),
            v.metadata({ examples: ['Vimeo Staff'] }),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The default password for all future videos that this user uploads. To use this field, the **videos.privacy.view** field must be `password`.',
            ),
            v.metadata({ examples: ['hunter1'] }),
          ),
        ),
        videos: v.optional(
          v.partial(
            v.object({
              privacy: v.partial(
                v.object({
                  add: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether a user can add the video to an album, channel, or group. This value becomes the default add setting for all future videos that this user uploads.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  comments: v.pipe(
                    v.picklist(['anybody', 'contacts', 'nobody']),
                    v.description(
                      'Who can comment on the video. This value becomes the default comment setting for all future videos that this user uploads.',
                    ),
                  ),
                  download: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether a user can download the video. This value becomes the default download setting for all future videos that this user uploads.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  embed: v.pipe(
                    v.picklist(['private', 'public', 'whitelist']),
                    v.description(
                      'The privacy for embedded videos. The whitelist value enables you to define all valid embeddable domains. See our [Interacting with Videos](https://developer.vimeo.com/api/guides/videos/interact#set-off-site-privacy) guide for details on adding and removing domains.',
                    ),
                  ),
                  view: v.pipe(
                    v.picklist([
                      'anybody',
                      'contacts',
                      'disable',
                      'nobody',
                      'password',
                      'unlisted',
                      'users',
                    ]),
                    v.description(
                      'Who can view the video. This value becomes the default view setting for all future videos that this user uploads.',
                    ),
                  ),
                }),
              ),
            }),
          ),
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbums: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date', 'duration', 'videos'])),
      }),
    )
    .output(v.array(AlbumSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdAlbums: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        brand_color: v.optional(
          v.pipe(
            v.string(),
            v.description('The hexadecimal code for the color of the player buttons.'),
            v.metadata({ examples: ['ff66ee'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the album.'),
            v.metadata({ examples: ['Vimeo holiday videos!'] }),
          ),
        ),
        hide_nav: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to hide Vimeo navigation when displaying the album.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        layout: v.optional(
          v.pipe(
            v.picklist(['grid', 'player']),
            v.description('The type of layout for presenting the album.'),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the album.'),
          v.metadata({ examples: ['Vimeo Holiday Videos!'] }),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description("The album's password. Required only if **privacy** is `password`."),
            v.metadata({ examples: ['hunter1'] }),
          ),
        ),
        privacy: v.optional(
          v.pipe(
            v.picklist(['anybody', 'embed_only', 'password']),
            v.description('The privacy level of the album.'),
          ),
        ),
        review_mode: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether album videos should use the review mode URL.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.picklist([
              'added_first',
              'added_last',
              'alphabetical',
              'arranged',
              'comments',
              'likes',
              'newest',
              'oldest',
              'plays',
            ]),
            v.description("The default sort order of the album's videos."),
          ),
        ),
        theme: v.optional(
          v.pipe(v.picklist(['dark', 'standard']), v.description('The color theme of the album.')),
        ),
      }),
    )
    .output(AlbumSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbumsAlbumId: t.procedure
    .input(
      v.object({
        album_id: v.pipe(v.number(), v.metadata({ examples: [3706071] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .output(AlbumSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdAlbumsAlbumId: t.procedure
    .input(
      v.object({
        album_id: v.pipe(v.number(), v.metadata({ examples: [3706071] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdAlbumsAlbumId: t.procedure
    .input(
      v.object({
        album_id: v.pipe(v.number(), v.metadata({ examples: [3706071] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        brand_color: v.optional(
          v.pipe(
            v.string(),
            v.description('The hexadecimal code for the color of the player buttons.'),
            v.metadata({ examples: ['ff66ee'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the album.'),
            v.metadata({ examples: ['Vimeo holiday videos!'] }),
          ),
        ),
        domain: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The custom domain a user has selected for their album.'),
            v.metadata({ examples: ['mycustomdomain.com'] }),
          ),
        ),
        hide_nav: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to hide Vimeo navigation when displaying the album.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        layout: v.optional(
          v.pipe(
            v.picklist(['grid', 'player']),
            v.description('The type of layout for presenting the album.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the album.'),
            v.metadata({ examples: ['Vimeo Holiday Videos!'] }),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description("The album's password. Required only if **privacy** is `password`."),
            v.metadata({ examples: ['hunter1'] }),
          ),
        ),
        privacy: v.optional(
          v.pipe(
            v.picklist(['anybody', 'embed_only', 'password']),
            v.description('The privacy level of the album.'),
          ),
        ),
        review_mode: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether album videos should use the review mode URL.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.picklist([
              'added_first',
              'added_last',
              'alphabetical',
              'arranged',
              'comments',
              'likes',
              'newest',
              'oldest',
              'plays',
            ]),
            v.description("The default sort order of the album's videos."),
          ),
        ),
        theme: v.optional(
          v.pipe(v.picklist(['dark', 'standard']), v.description('The color theme of the album.')),
        ),
        url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The custom Vimeo URL a user has selected for their album.'),
            v.metadata({ examples: ['my-custom-url'] }),
          ),
        ),
        use_custom_domain: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the user has opted in to use a custom domain for their album.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(AlbumSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbumsAlbumIdCustomThumbnails: t.procedure
    .input(
      v.object({
        album_id: v.pipe(v.number(), v.metadata({ examples: [3706071] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
      }),
    )
    .output(v.array(PictureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdAlbumsAlbumIdCustomThumbnails: t.procedure
    .input(
      v.object({
        album_id: v.pipe(v.number(), v.metadata({ examples: [3706071] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailId: t.procedure
    .input(
      v.object({
        album_id: v.pipe(v.number(), v.metadata({ examples: [3706071] })),
        thumbnail_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .output(PictureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailId: t.procedure
    .input(
      v.object({
        album_id: v.pipe(v.number(), v.metadata({ examples: [3706071] })),
        thumbnail_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailId: t.procedure
    .input(
      v.object({
        album_id: v.pipe(v.number(), v.metadata({ examples: [3706071] })),
        thumbnail_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to make this the active album thumbnail.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbumsAlbumIdLogos: t.procedure
    .input(
      v.object({
        album_id: v.pipe(v.number(), v.metadata({ examples: [3706071] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
      }),
    )
    .output(v.array(PictureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdAlbumsAlbumIdLogos: t.procedure
    .input(
      v.object({
        album_id: v.pipe(v.number(), v.metadata({ examples: [3706071] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbumsAlbumIdLogosLogoId: t.procedure
    .input(
      v.object({
        album_id: v.pipe(v.number(), v.metadata({ examples: [3706071] })),
        logo_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .output(PictureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdAlbumsAlbumIdLogosLogoId: t.procedure
    .input(
      v.object({
        album_id: v.pipe(v.number(), v.metadata({ examples: [3706071] })),
        logo_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdAlbumsAlbumIdLogosLogoId: t.procedure
    .input(
      v.object({
        album_id: v.pipe(v.number(), v.metadata({ examples: [3706071] })),
        logo_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to make this the active album logo.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbumsAlbumIdVideos: t.procedure
    .input(
      v.object({
        album_id: v.pipe(v.number(), v.metadata({ examples: [3706071] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        containing_uri: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937'] })),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('embeddable')),
        filter_embeddable: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        password: v.optional(v.pipe(v.string(), v.metadata({ examples: ['hunter1'] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(
          v.picklist([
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
        weak_search: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .output(v.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdAlbumsAlbumIdVideos: t.procedure
    .input(
      v.object({
        album_id: v.pipe(v.number(), v.metadata({ examples: [3706071] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        videos: v.pipe(
          v.string(),
          v.description('A comma-separated list of video URIs.'),
          v.metadata({ examples: ['/videos/258684937,/videos/273576296'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbumsAlbumIdVideosVideoId: t.procedure
    .input(
      v.object({
        album_id: v.pipe(v.number(), v.metadata({ examples: [3706071] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [196367152] })),
        password: v.optional(v.pipe(v.string(), v.metadata({ examples: ['hunter1'] }))),
      }),
    )
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdAlbumsAlbumIdVideosVideoId: t.procedure
    .input(
      v.object({
        album_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [196367152] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdAlbumsAlbumIdVideosVideoId: t.procedure
    .input(
      v.object({
        album_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [196367152] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdAlbumsAlbumIdVideosVideoIdSetAlbumThumbnail: t.procedure
    .input(
      v.object({
        album_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [196367152] })),
        time_code: v.optional(
          v.pipe(
            v.number(),
            v.description('The video frame time in seconds to use as the album thumbnail.'),
            v.metadata({ examples: [300] }),
          ),
        ),
      }),
    )
    .output(AlbumSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAppearances: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('embeddable')),
        filter_embeddable: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(
          v.picklist(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
        ),
      }),
    )
    .output(v.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdCategories: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date', 'name'])),
      }),
    )
    .output(v.array(CategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdCategoriesCategory: t.procedure
    .input(
      v.object({
        category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdCategoriesCategory: t.procedure
    .input(
      v.object({
        category: v.pipe(v.number(), v.metadata({ examples: [0] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdCategoriesCategory: t.procedure
    .input(
      v.object({
        category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdChannels: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('moderated')),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date', 'followers', 'videos'])),
      }),
    )
    .output(v.array(ChannelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdChannelsChannelId: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdChannelsChannelId: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdChannelsChannelId: t.procedure
    .input(
      v.object({
        channel_id: v.pipe(v.number(), v.metadata({ examples: [927] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdCustomlogos: t.procedure
    .input(v.object({ user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })) }))
    .output(v.array(PictureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdCustomlogos: t.procedure
    .input(v.object({ user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })) }))
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdCustomlogosLogoId: t.procedure
    .input(
      v.object({
        logo_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .output(PictureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdFeed: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        offset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['280'] }))),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        type: v.optional(
          v.picklist([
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
          ]),
        ),
      }),
    )
    .output(v.array(Activity31Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdFollowers: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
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
  getUsersUserIdFollowing: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('online')),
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
  postUsersUserIdFollowing: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        users: v.pipe(
          v.array(v.string()),
          v.description('An array of user IDs for the authenticated user to follow.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdFollowingFollowUserId: t.procedure
    .input(
      v.object({
        follow_user_id: v.pipe(v.number(), v.metadata({ examples: [3766357] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdFollowingFollowUserId: t.procedure
    .input(
      v.object({
        follow_user_id: v.pipe(v.number(), v.metadata({ examples: [3766357] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdFollowingFollowUserId: t.procedure
    .input(
      v.object({
        follow_user_id: v.pipe(v.number(), v.metadata({ examples: [3766357] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdGroups: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('moderated')),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date', 'members', 'videos'])),
      }),
    )
    .output(v.array(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdGroupsGroupId: t.procedure
    .input(
      v.object({
        group_id: v.pipe(v.number(), v.metadata({ examples: [1108] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdGroupsGroupId: t.procedure
    .input(
      v.object({
        group_id: v.pipe(v.number(), v.metadata({ examples: [1108] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdGroupsGroupId: t.procedure
    .input(
      v.object({
        group_id: v.pipe(v.number(), v.metadata({ examples: [1108] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdLikes: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        filter: v.optional(v.literal('embeddable')),
        filter_embeddable: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(
          v.picklist(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
        ),
      }),
    )
    .output(v.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdLikesVideoId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdLikesVideoId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdLikesVideoId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdOndemandPages: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.picklist(['film', 'series'])),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        sort: v.optional(
          v.picklist([
            'added',
            'alphabetical',
            'date',
            'modified_time',
            'name',
            'publish.time',
            'rating',
          ]),
        ),
      }),
    )
    .output(v.array(OnDemandPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdOndemandPages: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        accepted_currencies: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'An array of accepted currencies.\n\nOption descriptions:\n * `AUD` - Australian Dollar\n * `CAD` - Canadian Dollar\n * `CHF` - Swiss Franc\n * `DKK` - Danish Krone\n * `EUR` - Euro\n * `GBP` - British Pound\n * `JPY` - Japanese Yen\n * `KRW` - South Korean Won\n * `NOK` - Norwegian Krone\n * `PLN` - Polish Zloty\n * `SEK` - Swedish Krona\n * `USD` - US Dollar\n',
            ),
          ),
        ),
        buy: v.optional(
          v.partial(
            v.object({
              active: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the Buy action is active. *Required if `rent.active` is false.',
                ),
                v.metadata({ examples: [true] }),
              ),
              download: v.pipe(
                v.boolean(),
                v.description(
                  'Whether people who buy the video can download it. To use this field, `type` must be `film`.',
                ),
                v.metadata({ examples: [true] }),
              ),
              price: v.partial(
                v.object({
                  AUD: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in AUD.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  CAD: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in CAD.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  CHF: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in CHF.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  DKK: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in DKK.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  EUR: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in EUR.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  GBP: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in GBP.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  JPY: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in JPY.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  KRW: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in KRW.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  NOK: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in NOK.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  PLN: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in PLN.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  SEK: v.pipe(
                    v.number(),
                    v.description('The purchase price of this video in SEK.'),
                    v.metadata({ examples: [2.99] }),
                  ),
                  USD: v.pipe(
                    v.number(),
                    v.description(
                      'The purchase price of this video in USD when `type` is `film`, or the purchase price of the entire collection in USD when `type` is `series`.',
                    ),
                    v.metadata({ examples: [2.99] }),
                  ),
                }),
              ),
            }),
          ),
        ),
        content_rating: v.pipe(
          v.picklist(['drugs', 'language', 'nudity', 'safe', 'unrated', 'violence']),
          v.description(
            'One or more ratings, either as a comma-separated list or as a JSON array depending on the request format.',
          ),
        ),
        description: v.pipe(
          v.string(),
          v.description('The description of the On Demand page.'),
          v.metadata({
            examples: [
              'DARBY FOREVER follows the fantasies of Darby, a shopgirl at "Bobbins & Notions".',
            ],
          }),
        ),
        domain_link: v.optional(
          v.pipe(
            v.string(),
            v.description('The custom domain of the On Demand page.'),
            v.metadata({ examples: ['https://example.com'] }),
          ),
        ),
        episodes: v.optional(
          v.partial(
            v.object({
              buy: v.partial(
                v.object({
                  active: v.pipe(
                    v.boolean(),
                    v.description('Whether episodes can be bought.'),
                    v.metadata({ examples: [true] }),
                  ),
                  download: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether people who buy the episode can download it. To use this field, `type` must be `series`.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  price: v.partial(
                    v.object({
                      USD: v.pipe(
                        v.number(),
                        v.description(
                          'The purchase price per episode. *Required if `episodes.buy.active` is true.',
                        ),
                        v.metadata({ examples: [1.99] }),
                      ),
                    }),
                  ),
                }),
              ),
              rent: v.partial(
                v.object({
                  active: v.pipe(
                    v.boolean(),
                    v.description('Whether episodes can be rented'),
                    v.metadata({ examples: [true] }),
                  ),
                  period: v.pipe(
                    v.picklist([
                      '1 week',
                      '1 year',
                      '24 hour',
                      '3 month',
                      '30 day',
                      '48 hour',
                      '6 month',
                      '72 hour',
                    ]),
                    v.description('The period in which this episode can be rented for.'),
                  ),
                  price: v.partial(
                    v.object({
                      USD: v.pipe(
                        v.number(),
                        v.description(
                          'The default price to rent an episode. This field is applicable only when `type` is `series`. *Required if `episodes.rent.active` is true.',
                        ),
                        v.metadata({ examples: [0.99] }),
                      ),
                    }),
                  ),
                }),
              ),
            }),
          ),
        ),
        link: v.optional(
          v.pipe(
            v.string(),
            v.description("The custom string to use in this On Demand page's Vimeo URL."),
            v.metadata({ examples: ['darbyforever'] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the On Demand page.'),
          v.metadata({ examples: ['Darby Forever'] }),
        ),
        rent: v.optional(
          v.partial(
            v.object({
              active: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the video can be rented. *Required if `buy.active` is false.',
                ),
                v.metadata({ examples: [true] }),
              ),
              period: v.pipe(
                v.picklist([
                  '1 week',
                  '1 year',
                  '24 hour',
                  '3 month',
                  '30 day',
                  '48 hour',
                  '6 month',
                  '72 hour',
                ]),
                v.description('The period in which this can be rented for.'),
              ),
              price: v.partial(
                v.object({
                  AUD: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in AUD.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  CAD: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in CAD.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  CHF: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in CHF.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  DKK: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in DKK.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  EUR: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in EUR.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  GBP: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in GBP.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  JPY: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in JPY.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  KRW: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in KRW.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  NOK: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in NOK.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  PLN: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in PLN.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  SEK: v.pipe(
                    v.number(),
                    v.description('The rental price of this video in SEK.'),
                    v.metadata({ examples: [0.99] }),
                  ),
                  USD: v.pipe(
                    v.number(),
                    v.description(
                      'The rental price of this video in USD when `type` is `film`, or the rental price of the entire collection in USD when `type` is `series`.',
                    ),
                    v.metadata({ examples: [0.99] }),
                  ),
                }),
              ),
            }),
          ),
        ),
        subscription: v.optional(
          v.partial(
            v.object({
              monthly: v.partial(
                v.object({
                  active: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether monthly subscription is active. *Required if `rent.active` and `buy.active` are false.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  price: v.partial(
                    v.object({
                      USD: v.pipe(
                        v.number(),
                        v.description(
                          'The monthly subscription price in USD. *Required if `subscription.active` is true.',
                        ),
                        v.metadata({ examples: [9.99] }),
                      ),
                    }),
                  ),
                }),
              ),
            }),
          ),
        ),
        type: v.pipe(v.picklist(['film', 'series']), v.description('The type of On Demand page.')),
      }),
    )
    .output(OnDemandPageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdOndemandPurchases: t.procedure
    .input(v.object({ user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })) }))
    .output(OnDemandPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPictures: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
      }),
    )
    .output(v.array(PictureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPictures: t.procedure
    .input(v.object({ user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })) }))
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPicturesPortraitsetId: t.procedure
    .input(
      v.object({
        portraitset_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .output(PictureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdPicturesPortraitsetId: t.procedure
    .input(
      v.object({
        portraitset_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdPicturesPortraitsetId: t.procedure
    .input(
      v.object({
        portraitset_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description("Whether the picture is the authenticated user's active portrait."),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPortfolios: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date'])),
      }),
    )
    .output(v.array(PortfolioSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPortfoliosPortfolioId: t.procedure
    .input(
      v.object({
        portfolio_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .output(PortfolioSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPortfoliosPortfolioIdVideos: t.procedure
    .input(
      v.object({
        portfolio_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        containing_uri: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937'] })),
        ),
        filter: v.optional(v.literal('embeddable')),
        filter_embeddable: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        sort: v.optional(
          v.picklist(['alphabetical', 'comments', 'date', 'default', 'likes', 'manual', 'plays']),
        ),
      }),
    )
    .output(v.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPortfoliosPortfolioIdVideosVideoId: t.procedure
    .input(
      v.object({
        portfolio_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdPortfoliosPortfolioIdVideosVideoId: t.procedure
    .input(
      v.object({
        portfolio_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdPortfoliosPortfolioIdVideosVideoId: t.procedure
    .input(
      v.object({
        portfolio_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPresets: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
      }),
    )
    .output(v.array(PresetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPresetsPresetId: t.procedure
    .input(
      v.object({
        preset_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .output(PresetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdPresetsPresetId: t.procedure
    .input(
      v.object({
        preset_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        outro: v.optional(v.pipe(v.literal('nothing'), v.description('Disable the outro.'))),
      }),
    )
    .output(PresetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPresetsPresetIdVideos: t.procedure
    .input(
      v.object({
        preset_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
      }),
    )
    .output(v.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdProjects: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        sort: v.optional(v.picklist(['date', 'default', 'modified_time', 'name'])),
      }),
    )
    .output(v.array(ProjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdProjects: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        name: v.pipe(
          v.string(),
          v.description('The name of the project.'),
          v.metadata({ examples: ['Rough cuts'] }),
        ),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdProjectsProjectId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdProjectsProjectId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        should_delete_clips: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdProjectsProjectId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        name: v.pipe(
          v.string(),
          v.description('The name of the project.'),
          v.metadata({ examples: ['Rough cuts'] }),
        ),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdProjectsProjectIdVideos: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        sort: v.optional(
          v.picklist([
            'alphabetical',
            'date',
            'default',
            'duration',
            'last_user_action_event_date',
          ]),
        ),
      }),
    )
    .output(v.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdProjectsProjectIdVideos: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        uris: v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937,/videos/273576296'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdProjectsProjectIdVideos: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        should_delete_clips: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        uris: v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937,/videos/273576296'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdProjectsProjectIdVideosVideoId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdProjectsProjectIdVideosVideoId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdUploadsUploadId: t.procedure
    .input(
      v.object({
        upload_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
      }),
    )
    .output(UploadAttemptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdUploadsUploadId: t.procedure
    .input(
      v.object({
        upload_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        signature: v.pipe(
          v.string(),
          v.metadata({ examples: ['cd89a20adde7a608f3331e71c37bdfa087bacbf3'] }),
        ),
        video_file_id: v.pipe(v.number(), v.metadata({ examples: [1234] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdVideos: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        containing_uri: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/videos/258684937'] })),
        ),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.picklist(['app_only', 'embeddable', 'featured', 'playable'])),
        filter_embeddable: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        filter_playable: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(
          v.picklist([
            'alphabetical',
            'comments',
            'date',
            'default',
            'duration',
            'last_user_action_event_date',
            'likes',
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
  postUsersUserIdVideos: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        content_rating: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of values describing the content in this video. Find the full list in the [`/contentratings`](https://developer.vimeo.com/api/reference/videos#get_content_ratings) endpoint.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the video.'),
            v.metadata({ examples: ['A celebration of 10 years of Staff Picks.'] }),
          ),
        ),
        embed: v.optional(
          v.partial(
            v.object({
              buttons: v.partial(
                v.object({
                  embed: v.pipe(
                    v.boolean(),
                    v.description('Whether to show the embed button on the embeddable player.'),
                    v.metadata({ examples: [true] }),
                  ),
                  fullscreen: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether to show the fullscreen button on the embeddable player.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  hd: v.pipe(
                    v.boolean(),
                    v.description('Whether to show the HD button on the embeddable player.'),
                    v.metadata({ examples: [true] }),
                  ),
                  like: v.pipe(
                    v.boolean(),
                    v.description('Show or hide the Like button.'),
                    v.metadata({ examples: [true] }),
                  ),
                  scaling: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether to show the scaling button on the embeddable player in fullscreen mode.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  share: v.pipe(
                    v.boolean(),
                    v.description('Whether to show the share button on the embeddable player.'),
                    v.metadata({ examples: [true] }),
                  ),
                  watchlater: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether to show the watch later button on the embeddable player.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                }),
              ),
              color: v.pipe(
                v.string(),
                v.description('The main color of the embeddable player.'),
                v.metadata({ examples: ['#1ab7ea'] }),
              ),
              logos: v.partial(
                v.object({
                  custom: v.partial(
                    v.object({
                      active: v.pipe(
                        v.boolean(),
                        v.description(
                          'Whether to show the active custom logo on the embeddable player.',
                        ),
                        v.metadata({ examples: [true] }),
                      ),
                      link: v.pipe(
                        v.string(),
                        v.description('The URL that loads when the user clicks the custom logo.'),
                        v.metadata({ examples: ['https://example.com'] }),
                      ),
                      sticky: v.pipe(
                        v.boolean(),
                        v.description(
                          'Whether the custom logo is always visible on the embeddable player (`true`) or whether the logo appears and disappears with the rest of the UI (`false`).',
                        ),
                        v.metadata({ examples: [true] }),
                      ),
                    }),
                  ),
                  vimeo: v.pipe(
                    v.boolean(),
                    v.description('Whether to show the Vimeo logo on the embeddable player.'),
                    v.metadata({ examples: [true] }),
                  ),
                }),
              ),
              playbar: v.pipe(
                v.boolean(),
                v.description('Whether to show the playbar on the embeddable player.'),
                v.metadata({ examples: [true] }),
              ),
              title: v.partial(
                v.object({
                  name: v.pipe(
                    v.picklist(['hide', 'show', 'user']),
                    v.description(
                      'How to handle the video title in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the video title.\n * `show` - Show the video title.\n * `user` - Enable the user to decide.\n',
                    ),
                  ),
                  owner: v.pipe(
                    v.picklist(['hide', 'show', 'user']),
                    v.description(
                      'How to handle the owner information in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the owner info.\n * `show` - Show the owner info.\n * `user` - Enable the user to decide.\n',
                    ),
                  ),
                  portrait: v.pipe(
                    v.picklist(['hide', 'show', 'user']),
                    v.description(
                      'How to handle the owner portrait in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the portrait.\n * `show` - Show the portrait.\n * `user` - Enable the user to decide.\n',
                    ),
                  ),
                }),
              ),
              volume: v.pipe(
                v.boolean(),
                v.description('Whether to show the volume selector on the embeddable player.'),
                v.metadata({ examples: [true] }),
              ),
            }),
          ),
        ),
        license: v.optional(
          v.pipe(
            v.picklist(['by', 'by-nc', 'by-nc-nd', 'by-nc-sa', 'by-nd', 'by-sa', 'cc0']),
            v.description('The Creative Commons license under which the video is offered.'),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The video's default language. For a full list of supported languages, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.",
            ),
            v.metadata({ examples: ['en_US'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The title of the video.'),
            v.metadata({ examples: ['Celebrating 10 Years of Staff Picks'] }),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The password. When you set **privacy.view** to `password`, you must provide the password as an additional parameter.',
            ),
            v.metadata({ examples: ['hunter1'] }),
          ),
        ),
        privacy: v.optional(
          v.partial(
            v.object({
              add: v.pipe(
                v.boolean(),
                v.description('Whether a user can add the video to an album, channel, or group.'),
                v.metadata({ examples: [true] }),
              ),
              comments: v.pipe(
                v.picklist(['anybody', 'contacts', 'nobody']),
                v.description('The privacy level required to comment on the video.'),
              ),
              download: v.pipe(
                v.boolean(),
                v.description(
                  'Whether a user can download the video. Not available to Vimeo Basic members.',
                ),
                v.metadata({ examples: [true] }),
              ),
              embed: v.pipe(
                v.picklist(['private', 'public', 'whitelist']),
                v.description(
                  "The video's embed setting. Specify the `whitelist` value if you want to provide a list of all valid embed domains; see our [Interacting with Videos](https://developer.vimeo.com/api/guides/videos/interact#set-off-site-privacy) guide for more information.",
                ),
              ),
              view: v.pipe(
                v.picklist([
                  'anybody',
                  'contacts',
                  'disable',
                  'nobody',
                  'password',
                  'unlisted',
                  'users',
                ]),
                v.description(
                  "The video's privacy setting. When this value is `users`, `application/json` is the only valid content type. Also, Vimeo Basic members can't set this value to `disable` or `unlisted`.",
                ),
              ),
            }),
          ),
        ),
        review_page: v.optional(
          v.partial(
            v.object({
              active: v.pipe(
                v.boolean(),
                v.description('Whether to enable video review.'),
                v.metadata({ examples: [true] }),
              ),
            }),
          ),
        ),
        spatial: v.optional(
          v.partial(
            v.object({
              director_timeline: v.pipe(
                v.array(
                  v.object({
                    pitch: v.pipe(
                      v.number(),
                      v.description(
                        'The 360 director timeline pitch. This value must be between −90 and 90. Required only when **spatial.director_timeline** is defined.',
                      ),
                      v.metadata({ examples: [70] }),
                    ),
                    roll: v.optional(
                      v.pipe(v.number(), v.description('The 360 director timeline roll.')),
                    ),
                    time_code: v.pipe(
                      v.number(),
                      v.description(
                        'The 360 director timeline time code. Required only when **spatial.director_timeline** is defined.',
                      ),
                      v.metadata({ examples: [5] }),
                    ),
                    yaw: v.pipe(
                      v.number(),
                      v.description(
                        'The 360 director timeline yaw. This value must be between 0 and 360. Required only when **spatial.director_timeline** is defined.',
                      ),
                      v.metadata({ examples: [125] }),
                    ),
                  }),
                ),
                v.description('An array representing the 360 director timeline.'),
              ),
              field_of_view: v.pipe(
                v.number(),
                v.description(
                  'The 360 field of view. This value must be between 30 and 90. The default is 50.',
                ),
                v.metadata({ examples: [50] }),
              ),
              projection: v.pipe(
                v.picklist(['cubical', 'cylindrical', 'dome', 'equirectangular', 'pyramid']),
                v.description('The 360 spatial projection.'),
              ),
              stereo_format: v.pipe(
                v.picklist(['left-right', 'mono', 'top-bottom']),
                v.description('The 360 spatial stereo format.'),
              ),
            }),
          ),
        ),
        upload: v.object({
          approach: v.pipe(
            v.picklist(['post', 'pull', 'streaming', 'tus']),
            v.description('The upload approach.'),
          ),
          link: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The public URL at which the video is hosted. The URL must be valid for at least 24 hours. Use this parameter when `approach` is `pull`.',
              ),
              v.metadata({ examples: ['https://example.com/video.mp4'] }),
            ),
          ),
          redirect_url: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "The app's redirect URL. Use this parameter when `approach` is `post`.",
              ),
              v.metadata({ examples: ['https://example.com'] }),
            ),
          ),
          size: v.optional(
            v.pipe(
              v.string(),
              v.description('The size in bytes of the video to upload.'),
              v.metadata({ examples: ['13623861'] }),
            ),
          ),
        }),
      }),
    )
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdVideosVideoId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdWatchlater: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.literal('embeddable')),
        filter_embeddable: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(
          v.picklist(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
        ),
      }),
    )
    .output(v.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdWatchlaterVideoId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdWatchlaterVideoId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdWatchlaterVideoId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

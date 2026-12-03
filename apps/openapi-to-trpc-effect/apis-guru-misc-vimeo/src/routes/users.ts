import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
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
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          bio: Schema.optionalKey(
            Schema.String.annotate({
              description: "The user's bio.",
              jsonSchemaExamples: [
                'This is where you will find videos and news updates from the staff',
              ],
            }),
          ),
          content_filter: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of values describing the content in this video. Find the full list in the [/contentratings](https://developer.vimeo.com/api/endpoints/videos#GET/contentratings) endpoint. You must provide a comma-separated list if you are using a query string or an array if you are using JSON.',
            }),
          ),
          link: Schema.optionalKey(
            Schema.String.annotate({
              description: "The user's custom Vimeo URL slug.",
              jsonSchemaExamples: ['staff'],
            }),
          ),
          location: Schema.optionalKey(
            Schema.String.annotate({
              description: "The user's location.",
              jsonSchemaExamples: ['New York City'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: "The user's display name.",
              jsonSchemaExamples: ['Vimeo Staff'],
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The default password for all future videos that this user uploads. To use this field, the `videos.privacy.view` field must be `password`.',
              jsonSchemaExamples: ['hunter1'],
            }),
          ),
          videos: Schema.optionalKey(
            Schema.Struct({
              privacy: Schema.optionalKey(
                Schema.Struct({
                  add: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether a user can add the video to an album, channel, or group. This value becomes the default add setting for all future videos uploaded by the user.',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                  comments: Schema.optionalKey(
                    Schema.Literals(['anybody', 'contacts', 'nobody']).annotate({
                      description:
                        'Who can comment on the video. This value becomes the default comment setting for all future videos that this user uploads.',
                    }),
                  ),
                  download: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether a user can download the video. This value becomes the default download setting for all future videos that this user uploads.',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                  embed: Schema.optionalKey(
                    Schema.Literals(['private', 'public', 'whitelist']).annotate({
                      description:
                        'The privacy for embed videos. The `whitelist` value enables you to define all valid embed domains. See our [documentation](https://developer.vimeo.com/api/endpoints/videos#/{video_id}/privacy/domains) for adding and removing domains.',
                    }),
                  ),
                  view: Schema.optionalKey(
                    Schema.Literals([
                      'anybody',
                      'contacts',
                      'disable',
                      'nobody',
                      'password',
                      'unlisted',
                      'users',
                    ]).annotate({
                      description:
                        'Who can view the video. This value becomes the default view setting for all future videos that this user uploads.',
                    }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbums: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date', 'duration', 'videos'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AlbumSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdAlbums: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          brand_color: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hexadecimal code for the color of the player buttons.',
              jsonSchemaExamples: ['ff66ee'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the album.',
              jsonSchemaExamples: ['Vimeo holiday videos!'],
            }),
          ),
          hide_nav: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to hide Vimeo navigation when displaying the album.',
              jsonSchemaExamples: ['true'],
            }),
          ),
          layout: Schema.optionalKey(
            Schema.Literals(['grid', 'player']).annotate({
              description: 'The type of layout for presenting the album.',
            }),
          ),
          name: Schema.String.annotate({
            description: 'The name of the album.',
            jsonSchemaExamples: ['Vimeo Holiday Videos!'],
          }),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: "The album's password. Required only if **privacy** is `password`.",
              jsonSchemaExamples: ['hunter1'],
            }),
          ),
          privacy: Schema.optionalKey(
            Schema.Literals(['anybody', 'embed_only', 'password']).annotate({
              description: 'The privacy level of the album.',
            }),
          ),
          review_mode: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether album videos should use the review mode URL.',
              jsonSchemaExamples: ['true'],
            }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals([
              'added_first',
              'added_last',
              'alphabetical',
              'arranged',
              'comments',
              'likes',
              'newest',
              'oldest',
              'plays',
            ]).annotate({ description: "The default sort order of the album's videos." }),
          ),
          theme: Schema.optionalKey(
            Schema.Literals(['dark', 'standard']).annotate({
              description: 'The color theme of the album.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlbumSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbumsAlbumId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.Number.annotate({ jsonSchemaExamples: [3706071] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlbumSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdAlbumsAlbumId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.Number.annotate({ jsonSchemaExamples: [3706071] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdAlbumsAlbumId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.Number.annotate({ jsonSchemaExamples: [3706071] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          brand_color: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hexadecimal code for the color of the player buttons.',
              jsonSchemaExamples: ['ff66ee'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the album.',
              jsonSchemaExamples: ['Vimeo holiday videos!'],
            }),
          ),
          domain: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The custom domain a user has selected for their album.',
              jsonSchemaExamples: ['mycustomdomain.com'],
            }),
          ),
          hide_nav: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to hide Vimeo navigation when displaying the album.',
              jsonSchemaExamples: ['true'],
            }),
          ),
          layout: Schema.optionalKey(
            Schema.Literals(['grid', 'player']).annotate({
              description: 'The type of layout for presenting the album.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the album.',
              jsonSchemaExamples: ['Vimeo Holiday Videos!'],
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: "The album's password. Required only if **privacy** is `password`.",
              jsonSchemaExamples: ['hunter1'],
            }),
          ),
          privacy: Schema.optionalKey(
            Schema.Literals(['anybody', 'embed_only', 'password']).annotate({
              description: 'The privacy level of the album.',
            }),
          ),
          review_mode: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether album videos should use the review mode URL.',
              jsonSchemaExamples: ['true'],
            }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals([
              'added_first',
              'added_last',
              'alphabetical',
              'arranged',
              'comments',
              'likes',
              'newest',
              'oldest',
              'plays',
            ]).annotate({ description: "The default sort order of the album's videos." }),
          ),
          theme: Schema.optionalKey(
            Schema.Literals(['dark', 'standard']).annotate({
              description: 'The color theme of the album.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The custom Vimeo URL a user has selected for their album.',
              jsonSchemaExamples: ['my-custom-url'],
            }),
          ),
          use_custom_domain: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the user has opted in to use a custom domain for their album.',
              jsonSchemaExamples: ['true'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlbumSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbumsAlbumIdCustomThumbnails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.Number.annotate({ jsonSchemaExamples: [3706071] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PictureSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdAlbumsAlbumIdCustomThumbnails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.Number.annotate({ jsonSchemaExamples: [3706071] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PictureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.Number.annotate({ jsonSchemaExamples: [3706071] }),
          thumbnail_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PictureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.Number.annotate({ jsonSchemaExamples: [3706071] }),
          thumbnail_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdAlbumsAlbumIdCustomThumbnailsThumbnailId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.Number.annotate({ jsonSchemaExamples: [3706071] }),
          thumbnail_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to make this the active album thumbnail.',
              jsonSchemaExamples: ['true'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PictureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbumsAlbumIdLogos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.Number.annotate({ jsonSchemaExamples: [3706071] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PictureSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdAlbumsAlbumIdLogos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.Number.annotate({ jsonSchemaExamples: [3706071] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PictureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbumsAlbumIdLogosLogoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.Number.annotate({ jsonSchemaExamples: [3706071] }),
          logo_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PictureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdAlbumsAlbumIdLogosLogoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.Number.annotate({ jsonSchemaExamples: [3706071] }),
          logo_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdAlbumsAlbumIdLogosLogoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.Number.annotate({ jsonSchemaExamples: [3706071] }),
          logo_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to make this the active album logo.',
              jsonSchemaExamples: ['true'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PictureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbumsAlbumIdVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.Number.annotate({ jsonSchemaExamples: [3706071] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          containing_uri: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/videos/258684937'] }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literal('embeddable')),
          filter_embeddable: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: ['true'] }),
          ),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['hunter1'] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals([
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
          weak_search: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: ['false'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VideoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdAlbumsAlbumIdVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.Number.annotate({ jsonSchemaExamples: [3706071] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          videos: Schema.String.annotate({
            description: 'A comma-separated list of video URIs.',
            jsonSchemaExamples: ['/videos/258684937,/videos/273576296'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAlbumsAlbumIdVideosVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.Number.annotate({ jsonSchemaExamples: [3706071] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [196367152] }),
          password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['hunter1'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdAlbumsAlbumIdVideosVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [196367152] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdAlbumsAlbumIdVideosVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [196367152] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdAlbumsAlbumIdVideosVideoIdSetAlbumThumbnail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [196367152] }),
          time_code: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The video frame time in seconds to use as the album thumbnail.',
              jsonSchemaExamples: [300],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlbumSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAppearances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literal('embeddable')),
          filter_embeddable: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: ['true'] }),
          ),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VideoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date', 'name'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CategorySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdCategoriesCategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdCategoriesCategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.Number.annotate({ jsonSchemaExamples: [0] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdCategoriesCategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literal('moderated')),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals(['alphabetical', 'date', 'followers', 'videos']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ChannelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdChannelsChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.Number.annotate({ jsonSchemaExamples: [927] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdChannelsChannelId: t.procedure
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
  deleteUsersUserIdChannelsChannelId: t.procedure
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
  getUsersUserIdCustomlogos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PictureSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdCustomlogos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PictureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdCustomlogosLogoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          logo_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PictureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdFeed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['280'] })),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          type: Schema.optionalKey(
            Schema.Literals([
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
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Activity31Schema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdFollowers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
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
  getUsersUserIdFollowing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literal('online')),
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
  postUsersUserIdFollowing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          users: Schema.Array(Schema.String).annotate({
            description: 'An array of user URIs for the list of users to follow.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdFollowingFollowUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          follow_user_id: Schema.Number.annotate({ jsonSchemaExamples: [3766357] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdFollowingFollowUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          follow_user_id: Schema.Number.annotate({ jsonSchemaExamples: [3766357] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdFollowingFollowUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          follow_user_id: Schema.Number.annotate({ jsonSchemaExamples: [3766357] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literal('moderated')),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date', 'members', 'videos'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.Number.annotate({ jsonSchemaExamples: [1108] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.Number.annotate({ jsonSchemaExamples: [1108] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.Number.annotate({ jsonSchemaExamples: [1108] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdLikes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          filter: Schema.optionalKey(Schema.Literal('embeddable')),
          filter_embeddable: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: ['true'] }),
          ),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VideoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdLikesVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdLikesVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdLikesVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdOndemandPages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literals(['film', 'series'])),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          sort: Schema.optionalKey(
            Schema.Literals([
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
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OnDemandPageSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdOndemandPages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          accepted_currencies: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'An array of accepted currencies.\n\nOption descriptions:\n * `AUD` - Australian Dollar\n * `CAD` - Canadian Dollar\n * `CHF` - Swiss Franc\n * `DKK` - Danish Krone\n * `EUR` - Euro\n * `GBP` - British Pound\n * `JPY` - Japanese Yen\n * `KRW` - South Korean Won\n * `NOK` - Norwegian Krone\n * `PLN` - Polish Zloty\n * `SEK` - Swedish Krona\n * `USD` - US Dollar\n',
            }),
          ),
          buy: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the Buy action is active. *Required if `rent.active` is false.',
                  jsonSchemaExamples: ['true'],
                }),
              ),
              download: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether people who buy the video can download it. To use this field, `type` must be `film`.',
                  jsonSchemaExamples: ['true'],
                }),
              ),
              price: Schema.optionalKey(
                Schema.Struct({
                  AUD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in AUD.',
                      jsonSchemaExamples: [2.99],
                    }),
                  ),
                  CAD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in CAD.',
                      jsonSchemaExamples: [2.99],
                    }),
                  ),
                  CHF: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in CHF.',
                      jsonSchemaExamples: [2.99],
                    }),
                  ),
                  DKK: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in DKK.',
                      jsonSchemaExamples: [2.99],
                    }),
                  ),
                  EUR: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in EUR.',
                      jsonSchemaExamples: [2.99],
                    }),
                  ),
                  GBP: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in GBP.',
                      jsonSchemaExamples: [2.99],
                    }),
                  ),
                  JPY: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in JPY.',
                      jsonSchemaExamples: [2.99],
                    }),
                  ),
                  KRW: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in KRW.',
                      jsonSchemaExamples: [2.99],
                    }),
                  ),
                  NOK: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in NOK.',
                      jsonSchemaExamples: [2.99],
                    }),
                  ),
                  PLN: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in PLN.',
                      jsonSchemaExamples: [2.99],
                    }),
                  ),
                  SEK: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in SEK.',
                      jsonSchemaExamples: [2.99],
                    }),
                  ),
                  USD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The purchase price of this video in USD when `type` is `film`, or the purchase price of the entire collection in USD when `type` is `series`.',
                      jsonSchemaExamples: [2.99],
                    }),
                  ),
                }),
              ),
            }),
          ),
          content_rating: Schema.Literals([
            'drugs',
            'language',
            'nudity',
            'safe',
            'unrated',
            'violence',
          ]).annotate({
            description:
              'One or more ratings, either as a comma-separated list or as a JSON array depending on the request format.',
          }),
          description: Schema.String.annotate({
            description: 'The description of the On Demand page.',
            jsonSchemaExamples: [
              'DARBY FOREVER follows the fantasies of Darby, a shopgirl at "Bobbins & Notions".',
            ],
          }),
          domain_link: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The custom domain of the On Demand page.',
              jsonSchemaExamples: ['https://example.com'],
            }),
          ),
          episodes: Schema.optionalKey(
            Schema.Struct({
              buy: Schema.optionalKey(
                Schema.Struct({
                  active: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Whether episodes can be bought.',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                  download: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether people who buy the episode can download it. To use this field, `type` must be `series`.',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                  price: Schema.optionalKey(
                    Schema.Struct({
                      USD: Schema.optionalKey(
                        Schema.Number.annotate({
                          description:
                            'The purchase price per episode. *Required if `episodes.buy.active` is true.',
                          jsonSchemaExamples: [1.99],
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              rent: Schema.optionalKey(
                Schema.Struct({
                  active: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Whether episodes can be rented',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                  period: Schema.optionalKey(
                    Schema.Literals([
                      '1 week',
                      '1 year',
                      '24 hour',
                      '3 month',
                      '30 day',
                      '48 hour',
                      '6 month',
                      '72 hour',
                    ]).annotate({
                      description: 'The period in which this episode can be rented for.',
                    }),
                  ),
                  price: Schema.optionalKey(
                    Schema.Struct({
                      USD: Schema.optionalKey(
                        Schema.Number.annotate({
                          description:
                            'The default price to rent an episode. This field is applicable only when `type` is `series`. *Required if `episodes.rent.active` is true.',
                          jsonSchemaExamples: [0.99],
                        }),
                      ),
                    }),
                  ),
                }),
              ),
            }),
          ),
          link: Schema.optionalKey(
            Schema.String.annotate({
              description: "The custom string to use in this On Demand page's Vimeo URL.",
              jsonSchemaExamples: ['darbyforever'],
            }),
          ),
          name: Schema.String.annotate({
            description: 'The name of the On Demand page.',
            jsonSchemaExamples: ['Darby Forever'],
          }),
          rent: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the video can be rented. *Required if `buy.active` is false.',
                  jsonSchemaExamples: ['true'],
                }),
              ),
              period: Schema.optionalKey(
                Schema.Literals([
                  '1 week',
                  '1 year',
                  '24 hour',
                  '3 month',
                  '30 day',
                  '48 hour',
                  '6 month',
                  '72 hour',
                ]).annotate({ description: 'The period in which this can be rented for.' }),
              ),
              price: Schema.optionalKey(
                Schema.Struct({
                  AUD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in AUD.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  CAD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in CAD.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  CHF: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in CHF.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  DKK: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in DKK.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  EUR: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in EUR.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  GBP: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in GBP.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  JPY: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in JPY.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  KRW: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in KRW.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  NOK: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in NOK.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  PLN: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in PLN.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  SEK: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in SEK.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  USD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The rental price of this video in USD when `type` is `film`, or the rental price of the entire collection in USD when `type` is `series`.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                }),
              ),
            }),
          ),
          subscription: Schema.optionalKey(
            Schema.Struct({
              monthly: Schema.optionalKey(
                Schema.Struct({
                  active: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether monthly subscription is active. *Required if `rent.active` and `buy.active` are false.',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                  price: Schema.optionalKey(
                    Schema.Struct({
                      USD: Schema.optionalKey(
                        Schema.Number.annotate({
                          description:
                            'The monthly subscription price in USD. *Required if `subscription.active` is true.',
                          jsonSchemaExamples: [9.99],
                        }),
                      ),
                    }),
                  ),
                }),
              ),
            }),
          ),
          type: Schema.Literals(['film', 'series']).annotate({
            description: 'The type of On Demand page.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OnDemandPageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdOndemandPurchases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OnDemandPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPictures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PictureSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPictures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PictureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPicturesPortraitsetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portraitset_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PictureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdPicturesPortraitsetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portraitset_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdPicturesPortraitsetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portraitset_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Whether the picture is the user's active portrait.",
              jsonSchemaExamples: ['true'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PictureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPortfolios: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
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
    .output(Schema.toStandardSchemaV1(Schema.Array(PortfolioSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPortfoliosPortfolioId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolio_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortfolioSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPortfoliosPortfolioIdVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolio_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          containing_uri: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/videos/258684937'] }),
          ),
          filter: Schema.optionalKey(Schema.Literal('embeddable')),
          filter_embeddable: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: ['true'] }),
          ),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          sort: Schema.optionalKey(
            Schema.Literals([
              'alphabetical',
              'comments',
              'date',
              'default',
              'likes',
              'manual',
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
  getUsersUserIdPortfoliosPortfolioIdVideosVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolio_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdPortfoliosPortfolioIdVideosVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolio_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdPortfoliosPortfolioIdVideosVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolio_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPresets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PresetsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPresetsPresetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          preset_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PresetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdPresetsPresetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          preset_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          outro: Schema.optionalKey(
            Schema.Literal('nothing').annotate({ description: 'Disable the outro.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PresetsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPresetsPresetIdVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          preset_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VideoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          sort: Schema.optionalKey(Schema.Literals(['date', 'default', 'modified_time', 'name'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProjectSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          name: Schema.String.annotate({
            description: 'The name of the project.',
            jsonSchemaExamples: ['Rough cuts'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          should_delete_clips: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: ['true'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          name: Schema.String.annotate({
            description: 'The name of the project.',
            jsonSchemaExamples: ['Rough cuts'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdProjectsProjectIdVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          sort: Schema.optionalKey(
            Schema.Literals([
              'alphabetical',
              'date',
              'default',
              'duration',
              'last_user_action_event_date',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VideoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdProjectsProjectIdVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          uris: Schema.String.annotate({
            jsonSchemaExamples: ['/videos/258684937,/videos/273576296'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdProjectsProjectIdVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          should_delete_clips: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: ['false'] }),
          ),
          uris: Schema.String.annotate({
            jsonSchemaExamples: ['/videos/258684937,/videos/273576296'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdProjectsProjectIdVideosVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdProjectsProjectIdVideosVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdUploadsUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          upload: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UploadAttemptSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdUploadsUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          upload: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          signature: Schema.String.annotate({
            jsonSchemaExamples: ['cd89a20adde7a608f3331e71c37bdfa087bacbf3'],
          }),
          video_file_id: Schema.Number.annotate({ jsonSchemaExamples: [1234] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          containing_uri: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/videos/258684937'] }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(
            Schema.Literals(['app_only', 'embeddable', 'featured', 'playable']),
          ),
          filter_embeddable: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: ['true'] }),
          ),
          filter_playable: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: ['true'] }),
          ),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals([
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
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VideoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          content_rating: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of values describing the content in this video. Find the full list in the [/contentratings](https://developer.vimeo.com/api/endpoints/videos#GET/contentratings) endpoint.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the video.',
              jsonSchemaExamples: ['A celebration of 10 years of Staff Picks.'],
            }),
          ),
          embed: Schema.optionalKey(
            Schema.Struct({
              buttons: Schema.optionalKey(
                Schema.Struct({
                  embed: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Show or hide the Embed button.',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                  fullscreen: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Show or hide the Fullscreen button.',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                  hd: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Show or hide the HD button.',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                  like: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Show or hide the Like button.',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                  scaling: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Show or hide the Scaling button (shown only in Fullscreen mode).',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                  share: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Show or hide the Share button.',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                  watchlater: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Show or hide the Watch Later button.',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                }),
              ),
              color: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The main color of the embed player.',
                  jsonSchemaExamples: ['#1ab7ea'],
                }),
              ),
              logos: Schema.optionalKey(
                Schema.Struct({
                  custom: Schema.optionalKey(
                    Schema.Struct({
                      active: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Show or hide your custom logo.',
                          jsonSchemaExamples: ['true'],
                        }),
                      ),
                      link: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The URL that loads when the user clicks your custom logo.',
                          jsonSchemaExamples: ['https://example.com'],
                        }),
                      ),
                      sticky: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether always to show the custom logo or to hide it after time with the rest of the UI.',
                          jsonSchemaExamples: ['true'],
                        }),
                      ),
                    }),
                  ),
                  vimeo: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Show or hide the Vimeo logo.',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                }),
              ),
              playbar: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Show or hide the playbar.',
                  jsonSchemaExamples: ['true'],
                }),
              ),
              title: Schema.optionalKey(
                Schema.Struct({
                  name: Schema.optionalKey(
                    Schema.Literals(['hide', 'show', 'user']).annotate({
                      description:
                        'Show or hide the video title, or enable the user to determine whether the video title appears.',
                    }),
                  ),
                  owner: Schema.optionalKey(
                    Schema.Literals(['hide', 'show', 'user']).annotate({
                      description:
                        'Show or hide the owner information, or enable the user to determine whether the owner information appears.',
                    }),
                  ),
                  portrait: Schema.optionalKey(
                    Schema.Literals(['hide', 'show', 'user']).annotate({
                      description:
                        'Show or hide the owner portrait, or enable the user to determine whether the owner portrait appears.',
                    }),
                  ),
                }),
              ),
              volume: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Show or hide the volume selector.',
                  jsonSchemaExamples: ['true'],
                }),
              ),
            }),
          ),
          license: Schema.optionalKey(
            Schema.Literals([
              'by',
              'by-nc',
              'by-nc-nd',
              'by-nc-sa',
              'by-nd',
              'by-sa',
              'cc0',
            ]).annotate({ description: 'The Creative Commons license.' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The video's default language. For a full list of valid languages, use the [/languages?filter=texttracks](https://developer.vimeo.com/api/endpoints/videos#GET/languages) endpoint.",
              jsonSchemaExamples: ['en_US'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The title of the video.',
              jsonSchemaExamples: ['Celebrating 10 Years of Staff Picks'],
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The password. When you set `privacy.view` to `password`, you must provide the password as an additional parameter.',
              jsonSchemaExamples: ['hunter1'],
            }),
          ),
          privacy: Schema.optionalKey(
            Schema.Struct({
              add: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether a user can add the video to an album, channel, or group.',
                  jsonSchemaExamples: ['true'],
                }),
              ),
              comments: Schema.optionalKey(
                Schema.Literals(['anybody', 'contacts', 'nobody']).annotate({
                  description: 'The privacy level required to comment on the video.',
                }),
              ),
              download: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether a user can download the video. Not available to users with a Basic membership',
                  jsonSchemaExamples: ['true'],
                }),
              ),
              embed: Schema.optionalKey(
                Schema.Literals(['private', 'public', 'whitelist']).annotate({
                  description:
                    "The video's embed settings. The `whitelist` value enables you to define all valid embed domains. See our [documentation](https://developer.vimeo.com/api/endpoints/videos#/{video_id}/privacy/domains) for details on adding and removing domains.",
                }),
              ),
              view: Schema.optionalKey(
                Schema.Literals([
                  'anybody',
                  'contacts',
                  'disable',
                  'nobody',
                  'password',
                  'unlisted',
                  'users',
                ]).annotate({
                  description:
                    "The video's privacy setting. When privacy is `users`, `application/json` is the only valid content type. Basic users can't set privacy to `unlisted`.",
                }),
              ),
            }),
          ),
          ratings: Schema.optionalKey(
            Schema.Struct({
              mpaa: Schema.optionalKey(
                Schema.Struct({
                  reason: Schema.optionalKey(
                    Schema.Literals(['at', 'bn', 'n', 'sl', 'ss', 'v']).annotate({
                      description:
                        "The reason for the video's MPAA rating.\n\nOption descriptions:\n * `at` - Adult themes\n * `bn` - Brief nudity\n * `n` - Nudity\n * `sl` - Strong language\n * `ss` - Sexual situations\n * `v` - Violence\n",
                    }),
                  ),
                }),
              ),
              tv: Schema.optionalKey(
                Schema.Struct({
                  reason: Schema.optionalKey(
                    Schema.Literals(['d', 'fv', 'l', 'ss', 'v']).annotate({
                      description:
                        "The reason for the video's TV rating.\n\nOption descriptions:\n * `d` - Suggestive dialogue\n * `fv` - Fantasy violence\n * `l` - Language\n * `ss` - Sexual situations\n * `v` - Violence\n",
                    }),
                  ),
                }),
              ),
            }),
          ),
          review_page: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Enable or disable video review.',
                  jsonSchemaExamples: ['true'],
                }),
              ),
            }),
          ),
          spatial: Schema.optionalKey(
            Schema.Struct({
              director_timeline: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    pitch: Schema.Number.annotate({
                      description: 'The timeline pitch. This value must be between -90 and 90.',
                      jsonSchemaExamples: [70],
                    }),
                    roll: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'The timeline roll.' }),
                    ),
                    time_code: Schema.Number.annotate({
                      description: 'The 360 director timeline time code.',
                      jsonSchemaExamples: [5],
                    }),
                    yaw: Schema.Number.annotate({
                      description: 'The timeline yaw. This value must be between 0 and 360.',
                      jsonSchemaExamples: [125],
                    }),
                  }),
                ).annotate({ description: 'The 360 director timeline.' }),
              ),
              field_of_view: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The 360 field of view: default 50, minimum 30, maximum 90.',
                  jsonSchemaExamples: [50],
                }),
              ),
              projection: Schema.optionalKey(
                Schema.Literals([
                  'cubical',
                  'cylindrical',
                  'dome',
                  'equirectangular',
                  'pyramid',
                ]).annotate({ description: 'The 360 spatial projection.' }),
              ),
              stereo_format: Schema.optionalKey(
                Schema.Literals(['left-right', 'mono', 'top-bottom']).annotate({
                  description: 'The 360 spatial stereo format.',
                }),
              ),
            }),
          ),
          upload: Schema.Struct({
            approach: Schema.Literals(['post', 'pull', 'streaming', 'tus']).annotate({
              description: 'The upload approach.',
            }),
            link: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The public URL at which the video is hosted. The URL must be valid for at least 24 hours. Use this parameter when `approach` is `pull`.',
                jsonSchemaExamples: ['https://example.com/video.mp4'],
              }),
            ),
            redirect_url: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The app's redirect URL. Use this parameter when `approach` is `post`.",
                jsonSchemaExamples: ['https://example.com'],
              }),
            ),
            size: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The size in bytes of the video to upload.',
                jsonSchemaExamples: ['13623861'],
              }),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdVideosVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdWatchlater: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literal('embeddable')),
          filter_embeddable: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: ['true'] }),
          ),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VideoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdWatchlaterVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdWatchlaterVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdWatchlaterVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

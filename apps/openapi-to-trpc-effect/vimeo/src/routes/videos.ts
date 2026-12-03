import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AlbumSchema,
  CategorySchema,
  ChannelSchema,
  CommentSchema,
  CreditSchema,
  DomainSchema,
  PictureSchema,
  TagSchema,
  TextTrackSchema,
  UserSchema,
  VideoSchema,
  VideoVersionsSchema,
} from '../components'

const t = initTRPC.create()

export const videosRouter = t.router({
  getVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(
            Schema.Literals([
              'CC',
              'CC-BY',
              'CC-BY-NC',
              'CC-BY-NC-ND',
              'CC-BY-NC-SA',
              'CC-BY-ND',
              'CC-BY-SA',
              'CC0',
              'categories',
              'duration',
              'in-progress',
              'minimum_likes',
              'trending',
              'upload_date',
            ]),
          ),
          links: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['https://vimeo.com/122375452,https://vimeo.com/273576296'],
            }),
          ),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          query: Schema.String.annotate({ jsonSchemaExamples: ['staff picks'] }),
          sort: Schema.optionalKey(
            Schema.Literals([
              'alphabetical',
              'comments',
              'date',
              'duration',
              'likes',
              'plays',
              'relevant',
            ]),
          ),
          uris: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/videos/122375452,/videos/273576296'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VideoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
          content_rating: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of values describing the content in this video. Find the full list in the [`/contentratings`](https://developer.vimeo.com/api/reference/videos#get_content_ratings) endpoint.',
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
                      description: 'Whether to show the embed button on the embeddable player.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  fullscreen: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether to show the fullscreen button on the embeddable player.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  hd: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether to show the fullscreen button on the embeddable player.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  like: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Whether to show the like button on the embeddable player.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  scaling: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether to show the scaling button on the embeddable player in fullscreen mode.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  share: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Whether to show the share button on the embeddable player.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  watchlater: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether to show the watch later button on the embeddable player.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                }),
              ),
              color: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The main color of the embeddable player.',
                  jsonSchemaExamples: ['#1ab7ea'],
                }),
              ),
              logos: Schema.optionalKey(
                Schema.Struct({
                  custom: Schema.optionalKey(
                    Schema.Struct({
                      active: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether to show the active custom logo on the embeddable player.',
                          jsonSchemaExamples: [true],
                        }),
                      ),
                      link: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The URL that loads when the user clicks the custom logo.',
                          jsonSchemaExamples: ['https://example.com'],
                        }),
                      ),
                      sticky: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether the custom logo is always visible on the embeddable player (`true`) or whether the logo appears and disappears with the rest of the UI (`false`).',
                          jsonSchemaExamples: [true],
                        }),
                      ),
                    }),
                  ),
                  vimeo: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Whether to show the Vimeo logo on the embeddable player.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                }),
              ),
              playbar: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to show the playbar on the embeddable player.',
                  jsonSchemaExamples: [true],
                }),
              ),
              title: Schema.optionalKey(
                Schema.Struct({
                  name: Schema.optionalKey(
                    Schema.Literals(['hide', 'show', 'user']).annotate({
                      description:
                        'How to handle the video title in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the video title.\n * `show` - Show the video title.\n * `user` - Enable the user to decide.\n',
                    }),
                  ),
                  owner: Schema.optionalKey(
                    Schema.Literals(['hide', 'show', 'user']).annotate({
                      description:
                        'How to handle the owner information in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the owner info.\n * `show` - Show the owner info.\n * `user` - Enable the user to decide.\n',
                    }),
                  ),
                  portrait: Schema.optionalKey(
                    Schema.Literals(['hide', 'show', 'user']).annotate({
                      description:
                        'How to handle the owner portrait in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the portrait.\n * `show` - Show the portrait.\n * `user` - Enable the user to decide.\n',
                    }),
                  ),
                }),
              ),
              volume: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to show the volume selector on the embeddable player.',
                  jsonSchemaExamples: [true],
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
            ]).annotate({
              description: 'The Creative Commons license under which the video is offered.',
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The video's default language. For a full list of supported languages, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.",
              jsonSchemaExamples: ['en-US'],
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
                'The password. When you set **privacy.view** to `password`, you must provide the password as an additional parameter.',
              jsonSchemaExamples: ['hunter1'],
            }),
          ),
          privacy: Schema.optionalKey(
            Schema.Struct({
              add: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether a user can add the video to an album, channel, or group.',
                  jsonSchemaExamples: [true],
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
                    'Whether a user can download the video. Not available to Vimeo Basic members.',
                  jsonSchemaExamples: [true],
                }),
              ),
              embed: Schema.optionalKey(
                Schema.Literals(['private', 'public', 'whitelist']).annotate({
                  description:
                    "The video's embed setting. Specify the `whitelist` value if you want to provide a list of all valid embed domains; see our [Interacting with Videos](https://developer.vimeo.com/api/guides/videos/interact#set-off-site-privacy) guide for more information.",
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
                    "The video's privacy setting. When this value is `users`, `application/json` is the only valid content type. Also, Vimeo Basic members can't set this value to `disable` or `unlisted`.",
                }),
              ),
            }),
          ),
          review_page: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to enable video review.',
                  jsonSchemaExamples: [true],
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
                      description:
                        'The 360 director timeline pitch. This value must be between −90 and 90. Required only when **spatial.director_timeline** is defined.',
                      jsonSchemaExamples: [70],
                    }),
                    roll: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'The 360 director timeline roll.' }),
                    ),
                    time_code: Schema.Number.annotate({
                      description:
                        'The 360 director timeline time code. Required only when **spatial.director_timeline** is defined.',
                      jsonSchemaExamples: [5],
                    }),
                    yaw: Schema.Number.annotate({
                      description:
                        'The 360 director timeline yaw. This value must be between 0 and 360. Required only when **spatial.director_timeline** is defined.',
                      jsonSchemaExamples: [125],
                    }),
                  }),
                ).annotate({ description: 'An array representing the 360 director timeline.' }),
              ),
              field_of_view: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The 360 field of view. This value must be between 30 and 90. The default is 50.',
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdAvailableAlbums: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AlbumSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdAvailableChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ChannelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CategorySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVideosVideoIdCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
          category: Schema.Array(Schema.String).annotate({
            description: "The array of the names of the categories that you're suggesting.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  postVideosVideoIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  getVideosVideoIdCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoIdCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
          text: Schema.String.annotate({
            description: 'The new comment text.',
            jsonSchemaExamples: ['I love this!'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdCommentsCommentIdReplies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CommentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdCommentsCommentIdReplies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
          text: Schema.String.annotate({
            description: 'The reply to the comment.',
            jsonSchemaExamples: ['I love this!'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdCredits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  postVideosVideoIdCredits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  getVideosVideoIdCreditsCreditId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credit_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreditSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdCreditsCreditId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credit_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoIdCreditsCreditId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credit_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the credited person.',
              jsonSchemaExamples: ['Sam Doe'],
            }),
          ),
          role: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The role of the credited person.',
              jsonSchemaExamples: ['Producer'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreditSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdLikes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  getVideosVideoIdPictures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  postVideosVideoIdPictures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  getVideosVideoIdPicturesPictureId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          picture_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PictureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdPicturesPictureId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          picture_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoIdPicturesPictureId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          picture_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether this thumbnail is the default.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PictureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdPresetsPresetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          preset_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVideosVideoIdPresetsPresetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          preset_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdPresetsPresetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          preset_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdPrivacyDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DomainSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVideosVideoIdPrivacyDomainsDomain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdPrivacyDomainsDomain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdPrivacyUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  putVideosVideoIdPrivacyUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVideosVideoIdPrivacyUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Number.annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdPrivacyUsersUserId: t.procedure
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
  getVideosVideoIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TagSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVideosVideoIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
          name: Schema.String.annotate({
            description:
              'The name of the tag to apply. Specify multiple tag names as a batch request; see [Using Common Formats and Parameters](https://developer.vimeo.com/api/common-formats#working-with-batch-requests) for details.',
            jsonSchemaExamples: ['awesome'],
          }),
          page: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The page number of the results to show.',
              jsonSchemaExamples: [1],
            }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The number of items to show on each page of results, up to a maximum of 100.',
              jsonSchemaExamples: [10],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TagSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdTagsWord: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
          word: Schema.String.annotate({ jsonSchemaExamples: ['awesome'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVideosVideoIdTagsWord: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
          word: Schema.String.annotate({ jsonSchemaExamples: ['awesome'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdTagsWord: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
          word: Schema.String.annotate({ jsonSchemaExamples: ['awesome'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdTexttracks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TextTrackSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdTexttracks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  getVideosVideoIdTexttracksTexttrackId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          texttrack_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TextTrackSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdTexttracksTexttrackId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          texttrack_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoIdTexttracksTexttrackId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          texttrack_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the current text track is the active text track, or the one that appears in the player. Only one text track per language and per type can be active.',
              jsonSchemaExamples: [true],
            }),
          ),
          language: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The language of the text track. For a full list of supported languages, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.',
              jsonSchemaExamples: ['en-US'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the text track.',
              jsonSchemaExamples: ['Commentary'],
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'captions',
              'chapters',
              'descriptions',
              'metadata',
              'subtitles',
            ]).annotate({ description: 'The type of the text track.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TextTrackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdTimelinethumbnails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PictureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdTimelinethumbnailsThumbnailId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbnail_id: Schema.Number.annotate({ jsonSchemaExamples: [12345] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PictureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
          file_name: Schema.String.annotate({
            description: 'The name of the version',
            jsonSchemaExamples: ['untitled.mp4'],
          }),
          upload: Schema.Struct({
            approach: Schema.Literals(['post', 'pull', 'streaming', 'tus']).annotate({
              description: 'The approach by which to upload the version.',
            }),
            link: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'When **upload.approach** is `pull`, the public URL from which to download the version. This URL must be valid for at least 24 hours.',
                jsonSchemaExamples: ['https://example.com'],
              }),
            ),
            redirect_url: Schema.optionalKey(
              Schema.String.annotate({
                description: "When **upload.approach** is `post`, the app's redirect URL.",
                jsonSchemaExamples: ['https://example.com'],
              }),
            ),
            size: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The upload size of the version.',
                jsonSchemaExamples: ['13623861'],
              }),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoVersionsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [258684937] }),
          filter: Schema.optionalKey(Schema.Literal('related')),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VideoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

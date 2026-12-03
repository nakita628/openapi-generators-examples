import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(
          v.picklist([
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
        links: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['https://vimeo.com/122375452,https://vimeo.com/273576296'] }),
          ),
        ),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        query: v.pipe(v.string(), v.metadata({ examples: ['staff picks'] })),
        sort: v.optional(
          v.picklist([
            'alphabetical',
            'comments',
            'date',
            'duration',
            'likes',
            'plays',
            'relevant',
          ]),
        ),
        uris: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['/videos/122375452,/videos/273576296'] })),
        ),
      }),
    )
    .output(v.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoId: t.procedure
    .input(v.object({ video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })) }))
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoId: t.procedure
    .input(v.object({ video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoId: t.procedure
    .input(
      v.object({
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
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
                    v.description(
                      'Whether to show the fullscreen button on the embeddable player.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  like: v.pipe(
                    v.boolean(),
                    v.description('Whether to show the like button on the embeddable player.'),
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
            v.metadata({ examples: ['en-US'] }),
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
      }),
    )
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdAvailableAlbums: t.procedure
    .input(
      v.object({
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
      }),
    )
    .output(v.array(AlbumSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdAvailableChannels: t.procedure
    .input(v.object({ video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })) }))
    .output(v.array(ChannelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdCategories: t.procedure
    .input(v.object({ video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })) }))
    .output(v.array(CategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVideosVideoIdCategories: t.procedure
    .input(
      v.object({
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
        category: v.pipe(
          v.array(v.string()),
          v.description("The array of the names of the categories that you're suggesting."),
        ),
      }),
    )
    .output(CategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdComments: t.procedure
    .input(
      v.object({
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
  postVideosVideoIdComments: t.procedure
    .input(
      v.object({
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
  getVideosVideoIdCommentsCommentId: t.procedure
    .input(
      v.object({
        comment_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .output(CommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdCommentsCommentId: t.procedure
    .input(
      v.object({
        comment_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoIdCommentsCommentId: t.procedure
    .input(
      v.object({
        comment_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
        text: v.pipe(
          v.string(),
          v.description('The new comment text.'),
          v.metadata({ examples: ['I love this!'] }),
        ),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdCommentsCommentIdReplies: t.procedure
    .input(
      v.object({
        comment_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
      }),
    )
    .output(v.array(CommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdCommentsCommentIdReplies: t.procedure
    .input(
      v.object({
        comment_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
        text: v.pipe(
          v.string(),
          v.description('The reply to the comment.'),
          v.metadata({ examples: ['I love this!'] }),
        ),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdCredits: t.procedure
    .input(
      v.object({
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
  postVideosVideoIdCredits: t.procedure
    .input(
      v.object({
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
  getVideosVideoIdCreditsCreditId: t.procedure
    .input(
      v.object({
        credit_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .output(CreditSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdCreditsCreditId: t.procedure
    .input(
      v.object({
        credit_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoIdCreditsCreditId: t.procedure
    .input(
      v.object({
        credit_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the credited person.'),
            v.metadata({ examples: ['Sam Doe'] }),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.string(),
            v.description('The role of the credited person.'),
            v.metadata({ examples: ['Producer'] }),
          ),
        ),
      }),
    )
    .output(CreditSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdLikes: t.procedure
    .input(
      v.object({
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
  getVideosVideoIdPictures: t.procedure
    .input(
      v.object({
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
      }),
    )
    .output(v.array(PictureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdPictures: t.procedure
    .input(
      v.object({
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
  getVideosVideoIdPicturesPictureId: t.procedure
    .input(
      v.object({
        picture_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .output(PictureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdPicturesPictureId: t.procedure
    .input(
      v.object({
        picture_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoIdPicturesPictureId: t.procedure
    .input(
      v.object({
        picture_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether this thumbnail is the default.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdPresetsPresetId: t.procedure
    .input(
      v.object({
        preset_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVideosVideoIdPresetsPresetId: t.procedure
    .input(
      v.object({
        preset_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdPresetsPresetId: t.procedure
    .input(
      v.object({
        preset_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdPrivacyDomains: t.procedure
    .input(
      v.object({
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
      }),
    )
    .output(v.array(DomainSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVideosVideoIdPrivacyDomainsDomain: t.procedure
    .input(
      v.object({
        domain: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdPrivacyDomainsDomain: t.procedure
    .input(
      v.object({
        domain: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdPrivacyUsers: t.procedure
    .input(
      v.object({
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVideosVideoIdPrivacyUsers: t.procedure
    .input(v.object({ video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })) }))
    .output(v.array(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVideosVideoIdPrivacyUsersUserId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdPrivacyUsersUserId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.metadata({ examples: [152184] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdTags: t.procedure
    .input(v.object({ video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })) }))
    .output(v.array(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVideosVideoIdTags: t.procedure
    .input(
      v.object({
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the tag to apply. Specify multiple tag names as a batch request; see [Using Common Formats and Parameters](https://developer.vimeo.com/api/common-formats#working-with-batch-requests) for details.',
          ),
          v.metadata({ examples: ['awesome'] }),
        ),
        page: v.optional(
          v.pipe(
            v.number(),
            v.description('The page number of the results to show.'),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The number of items to show on each page of results, up to a maximum of 100.',
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    )
    .output(v.array(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdTagsWord: t.procedure
    .input(
      v.object({
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
        word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })),
      }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVideosVideoIdTagsWord: t.procedure
    .input(
      v.object({
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
        word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdTagsWord: t.procedure
    .input(
      v.object({
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
        word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdTexttracks: t.procedure
    .input(v.object({ video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })) }))
    .output(v.array(TextTrackSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdTexttracks: t.procedure
    .input(
      v.object({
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
  getVideosVideoIdTexttracksTexttrackId: t.procedure
    .input(
      v.object({
        texttrack_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .output(TextTrackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdTexttracksTexttrackId: t.procedure
    .input(
      v.object({
        texttrack_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoIdTexttracksTexttrackId: t.procedure
    .input(
      v.object({
        texttrack_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the current text track is the active text track, or the one that appears in the player. Only one text track per language and per type can be active.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The language of the text track. For a full list of supported languages, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.',
            ),
            v.metadata({ examples: ['en-US'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the text track.'),
            v.metadata({ examples: ['Commentary'] }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['captions', 'chapters', 'descriptions', 'metadata', 'subtitles']),
            v.description('The type of the text track.'),
          ),
        ),
      }),
    )
    .output(TextTrackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdTimelinethumbnails: t.procedure
    .input(v.object({ video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })) }))
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdTimelinethumbnailsThumbnailId: t.procedure
    .input(
      v.object({
        thumbnail_id: v.pipe(v.number(), v.metadata({ examples: [12345] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
      }),
    )
    .output(PictureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdVersions: t.procedure
    .input(
      v.object({
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
        file_name: v.pipe(
          v.string(),
          v.description('The name of the version'),
          v.metadata({ examples: ['untitled.mp4'] }),
        ),
        upload: v.object({
          approach: v.pipe(
            v.picklist(['post', 'pull', 'streaming', 'tus']),
            v.description('The approach by which to upload the version.'),
          ),
          link: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'When **upload.approach** is `pull`, the public URL from which to download the version. This URL must be valid for at least 24 hours.',
              ),
              v.metadata({ examples: ['https://example.com'] }),
            ),
          ),
          redirect_url: v.optional(
            v.pipe(
              v.string(),
              v.description("When **upload.approach** is `post`, the app's redirect URL."),
              v.metadata({ examples: ['https://example.com'] }),
            ),
          ),
          size: v.optional(
            v.pipe(
              v.string(),
              v.description('The upload size of the version.'),
              v.metadata({ examples: ['13623861'] }),
            ),
          ),
        }),
      }),
    )
    .output(VideoVersionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdVideos: t.procedure
    .input(
      v.object({
        video_id: v.pipe(v.number(), v.metadata({ examples: [258684937] })),
        filter: v.optional(v.literal('related')),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
      }),
    )
    .output(v.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

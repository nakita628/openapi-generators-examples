import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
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
      z.object({
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        filter: z
          .enum([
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
          ])
          .exactOptional(),
        links: z
          .string()
          .meta({ examples: ['https://vimeo.com/122375452,https://vimeo.com/273576296'] })
          .exactOptional(),
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        query: z.string().meta({ examples: ['staff picks'] }),
        sort: z
          .enum(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays', 'relevant'])
          .exactOptional(),
        uris: z
          .string()
          .meta({ examples: ['/videos/122375452,/videos/273576296'] })
          .exactOptional(),
      }),
    )
    .output(z.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoId: t.procedure
    .input(z.object({ video_id: z.number().meta({ examples: [258684937] }) }))
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoId: t.procedure
    .input(z.object({ video_id: z.number().meta({ examples: [258684937] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoId: t.procedure
    .input(
      z.object({
        video_id: z.number().meta({ examples: [258684937] }),
        content_rating: z
          .array(z.string())
          .meta({
            description:
              'A list of values describing the content in this video. You can find the full list in the [`/contentratings`](https://developer.vimeo.com/api/endpoints/videos#GET/contentratings) endpoint.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The new description of the video.',
            examples: ['A celebration of 10 years of Staff Picks.'],
          })
          .exactOptional(),
        embed: z
          .object({
            buttons: z
              .object({
                embed: z
                  .boolean()
                  .meta({ description: 'Show or hide the Embed button.', examples: ['true'] })
                  .exactOptional(),
                fullscreen: z
                  .boolean()
                  .meta({ description: 'Show or hide the Fullscreen button.', examples: ['true'] })
                  .exactOptional(),
                hd: z
                  .boolean()
                  .meta({ description: 'Show or hide the HD button.', examples: ['true'] })
                  .exactOptional(),
                like: z
                  .boolean()
                  .meta({ description: 'Show or hide the Like button.', examples: ['true'] })
                  .exactOptional(),
                scaling: z
                  .boolean()
                  .meta({
                    description: 'Show or hide the Scaling button (shown only in Fullscreen mode).',
                    examples: ['true'],
                  })
                  .exactOptional(),
                share: z
                  .boolean()
                  .meta({ description: 'Show or hide the Share button.', examples: ['true'] })
                  .exactOptional(),
                watchlater: z
                  .boolean()
                  .meta({ description: 'Show or hide the Watch Later button.', examples: ['true'] })
                  .exactOptional(),
              })
              .exactOptional(),
            color: z
              .string()
              .meta({ description: 'The main color of the embed player.', examples: ['#1ab7ea'] })
              .exactOptional(),
            logos: z
              .object({
                custom: z
                  .object({
                    active: z
                      .boolean()
                      .meta({ description: 'Show or hide your custom logo.', examples: ['true'] })
                      .exactOptional(),
                    link: z
                      .string()
                      .meta({
                        description: 'The URL that loads when the user clicks your custom logo.',
                        examples: ['https://example.com'],
                      })
                      .exactOptional(),
                    sticky: z
                      .boolean()
                      .meta({
                        description:
                          'Whether always to show the custom logo or to hide it after time with the rest of the UI.',
                        examples: ['true'],
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
                vimeo: z
                  .boolean()
                  .meta({ description: 'Show or hide the Vimeo logo.', examples: ['true'] })
                  .exactOptional(),
              })
              .exactOptional(),
            playbar: z
              .boolean()
              .meta({ description: 'Show or hide the playbar.', examples: ['true'] })
              .exactOptional(),
            title: z
              .object({
                name: z
                  .enum(['hide', 'show', 'user'])
                  .meta({
                    description:
                      'Show or hide the video title, or enable the user to determine whether the video title appears.',
                  })
                  .exactOptional(),
                owner: z
                  .enum(['hide', 'show', 'user'])
                  .meta({
                    description:
                      'Show or hide the owner information, or enable the user to determine whether the owner information appears.',
                  })
                  .exactOptional(),
                portrait: z
                  .enum(['hide', 'show', 'user'])
                  .meta({
                    description:
                      'Show or hide the owner portrait, or enable the user to determine whether the owner portrait appears.',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            volume: z
              .boolean()
              .meta({ description: 'Show or hide the volume selector.', examples: ['true'] })
              .exactOptional(),
          })
          .exactOptional(),
        license: z
          .enum(['by', 'by-nc', 'by-nc-nd', 'by-nc-sa', 'by-nd', 'by-sa', 'cc0'])
          .meta({ description: 'The Creative Commons license.' })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            description:
              "The video's default language. For a full list of valid languages, use the [/languages?filter=texttracks](https://developer.vimeo.com/api/endpoints/videos#GET/languages) endpoint.",
            examples: ['en-US'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The new title for the video.',
            examples: ['Celebrating 10 Years of Staff Picks'],
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'The password. When you set `privacy.view` to `password`, you must provide the password as an additional parameter.',
            examples: ['hunter1'],
          })
          .exactOptional(),
        privacy: z
          .object({
            add: z
              .boolean()
              .meta({
                description: 'Whether a user can add the video to an album, channel, or group.',
                examples: ['true'],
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
                  'Whether a user can download the video. Not available to users with a Basic membership.',
                examples: ['true'],
              })
              .exactOptional(),
            embed: z
              .enum(['private', 'public', 'whitelist'])
              .meta({
                description:
                  "The video's new embed settings. The `whitelist` value enables you to define all valid embed domains. See our [documentation](https://developer.vimeo.com/api/endpoints/videos#/{video_id}/privacy/domains) for details on adding and removing domains.",
              })
              .exactOptional(),
            view: z
              .enum(['anybody', 'contacts', 'disable', 'nobody', 'password', 'unlisted', 'users'])
              .meta({
                description:
                  "The video's new privacy setting. When privacy is `users`, `application/json` is the only valid content type. Basic users can't set privacy to `unlisted`.",
              })
              .exactOptional(),
          })
          .exactOptional(),
        ratings: z
          .object({
            mpaa: z
              .object({
                reason: z
                  .enum(['at', 'bn', 'n', 'sl', 'ss', 'v'])
                  .meta({
                    description:
                      "The reason for the video's MPAA rating.\n\nOption descriptions:\n * `at` - Adult themes\n * `bn` - Brief nudity\n * `n` - Nudity\n * `sl` - Strong language\n * `ss` - Sexual situations\n * `v` - Violence\n",
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            tv: z
              .object({
                reason: z
                  .enum(['d', 'fv', 'l', 'ss', 'v'])
                  .meta({
                    description:
                      "The reason for the video's TV rating.\n\nOption descriptions:\n * `d` - Suggestive dialogue\n * `fv` - Fantasy violence\n * `l` - Language\n * `ss` - Sexual situations\n * `v` - Violence\n",
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        review_page: z
          .object({
            active: z
              .boolean()
              .meta({ description: 'Enable or disable video review.', examples: ['true'] })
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
                      description: 'The timeline pitch. This value must be between -90 and 90.',
                      examples: [70],
                    }),
                  roll: z.number().meta({ description: 'The timeline roll.' }).exactOptional(),
                  time_code: z
                    .number()
                    .meta({ description: 'The 360 director timeline time code.', examples: [5] }),
                  yaw: z
                    .number()
                    .meta({
                      description: 'The timeline yaw. This value must be between 0 and 360.',
                      examples: [125],
                    }),
                }),
              )
              .meta({ description: 'The 360 director timeline.' })
              .exactOptional(),
            field_of_view: z
              .number()
              .meta({
                description: 'The 360 field of view: default 50, minimum 30, maximum 90.',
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
      }),
    )
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdAvailableChannels: t.procedure
    .input(z.object({ video_id: z.number().meta({ examples: [258684937] }) }))
    .output(z.array(ChannelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdCategories: t.procedure
    .input(z.object({ video_id: z.number().meta({ examples: [258684937] }) }))
    .output(z.array(CategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVideosVideoIdCategories: t.procedure
    .input(
      z.object({
        video_id: z.number().meta({ examples: [258684937] }),
        category: z
          .array(z.string())
          .meta({
            description: "The array of the names of the categories that you're suggesting.",
          }),
      }),
    )
    .output(CategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdComments: t.procedure
    .input(
      z.object({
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
  postVideosVideoIdComments: t.procedure
    .input(
      z.object({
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
  getVideosVideoIdCommentsCommentId: t.procedure
    .input(
      z.object({
        comment_id: z.number().meta({ examples: [12345] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .output(CommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdCommentsCommentId: t.procedure
    .input(
      z.object({
        comment_id: z.number().meta({ examples: [12345] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoIdCommentsCommentId: t.procedure
    .input(
      z.object({
        comment_id: z.number().meta({ examples: [12345] }),
        video_id: z.number().meta({ examples: [258684937] }),
        text: z
          .string()
          .meta({ description: 'The next text of the comment.', examples: ['I love this!'] }),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdCommentsCommentIdReplies: t.procedure
    .input(
      z.object({
        comment_id: z.number().meta({ examples: [12345] }),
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
    .output(z.array(CommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdCommentsCommentIdReplies: t.procedure
    .input(
      z.object({
        comment_id: z.number().meta({ examples: [12345] }),
        video_id: z.number().meta({ examples: [258684937] }),
        text: z
          .string()
          .meta({ description: 'The reply to the comment.', examples: ['I love this!'] }),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdCredits: t.procedure
    .input(
      z.object({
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
  postVideosVideoIdCredits: t.procedure
    .input(
      z.object({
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
            description: 'The URI of the Vimeo user who should be given credit in this video.',
            examples: ['/users/152184'],
          }),
      }),
    )
    .output(CreditSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdCreditsCreditId: t.procedure
    .input(
      z.object({
        credit_id: z.number().meta({ examples: [12345] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .output(CreditSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdCreditsCreditId: t.procedure
    .input(
      z.object({
        credit_id: z.number().meta({ examples: [12345] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoIdCreditsCreditId: t.procedure
    .input(
      z.object({
        credit_id: z.number().meta({ examples: [12345] }),
        video_id: z.number().meta({ examples: [258684937] }),
        name: z
          .string()
          .meta({ description: 'The name of the person being credited.', examples: ['Sam Doe'] })
          .exactOptional(),
        role: z
          .string()
          .meta({ description: 'The role of the person being credited.', examples: ['Producer'] })
          .exactOptional(),
      }),
    )
    .output(CreditSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdLikes: t.procedure
    .input(
      z.object({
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
  getVideosVideoIdPictures: t.procedure
    .input(
      z.object({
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
  postVideosVideoIdPictures: t.procedure
    .input(
      z.object({
        video_id: z.number().meta({ examples: [258684937] }),
        active: z
          .boolean()
          .meta({
            description:
              'Whether the image created by the `time` field should be the default thumbnail for the video.',
            examples: ['true'],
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
  getVideosVideoIdPicturesPictureId: t.procedure
    .input(
      z.object({
        picture_id: z.number().meta({ examples: [12345] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .output(PictureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdPicturesPictureId: t.procedure
    .input(
      z.object({
        picture_id: z.number().meta({ examples: [12345] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoIdPicturesPictureId: t.procedure
    .input(
      z.object({
        picture_id: z.number().meta({ examples: [12345] }),
        video_id: z.number().meta({ examples: [258684937] }),
        active: z
          .boolean()
          .meta({ description: 'Whether this thumbnail is the default.', examples: ['true'] })
          .exactOptional(),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdPresetsPresetId: t.procedure
    .input(
      z.object({
        preset_id: z.number().meta({ examples: [12345] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVideosVideoIdPresetsPresetId: t.procedure
    .input(
      z.object({
        preset_id: z.number().meta({ examples: [12345] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdPresetsPresetId: t.procedure
    .input(
      z.object({
        preset_id: z.number().meta({ examples: [12345] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdPrivacyDomains: t.procedure
    .input(
      z.object({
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
    .output(z.array(DomainSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVideosVideoIdPrivacyDomainsDomain: t.procedure
    .input(
      z.object({
        domain: z.string().meta({ examples: ['example.com'] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdPrivacyDomainsDomain: t.procedure
    .input(
      z.object({
        domain: z.string().meta({ examples: ['example.com'] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdPrivacyUsers: t.procedure
    .input(
      z.object({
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
  putVideosVideoIdPrivacyUsers: t.procedure
    .input(z.object({ video_id: z.number().meta({ examples: [258684937] }) }))
    .output(z.array(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVideosVideoIdPrivacyUsersUserId: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdPrivacyUsersUserId: t.procedure
    .input(
      z.object({
        user_id: z.number().meta({ examples: [152184] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdTags: t.procedure
    .input(z.object({ video_id: z.number().meta({ examples: [258684937] }) }))
    .output(z.array(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVideosVideoIdTags: t.procedure
    .input(
      z.object({
        video_id: z.number().meta({ examples: [258684937] }),
        name: z
          .string()
          .meta({
            description:
              'The name of the tag to apply. See our documentation on [batch requests](https://developer.vimeo.com/api/common-formats#batch-requests) for more information.',
            examples: ['awesome'],
          }),
        page: z
          .number()
          .meta({ description: 'The page number of the results to show.', examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({
            description:
              'The number of items to show on each page of results, up to a maximum of 100.',
            examples: [10],
          })
          .exactOptional(),
      }),
    )
    .output(z.array(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdTagsWord: t.procedure
    .input(
      z.object({
        video_id: z.number().meta({ examples: [258684937] }),
        word: z.string().meta({ examples: ['awesome'] }),
      }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVideosVideoIdTagsWord: t.procedure
    .input(
      z.object({
        video_id: z.number().meta({ examples: [258684937] }),
        word: z.string().meta({ examples: ['awesome'] }),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdTagsWord: t.procedure
    .input(
      z.object({
        video_id: z.number().meta({ examples: [258684937] }),
        word: z.string().meta({ examples: ['awesome'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdTexttracks: t.procedure
    .input(z.object({ video_id: z.number().meta({ examples: [258684937] }) }))
    .output(z.array(TextTrackSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdTexttracks: t.procedure
    .input(
      z.object({
        video_id: z.number().meta({ examples: [258684937] }),
        active: z
          .boolean()
          .meta({
            description:
              'Active text tracks appear in the player and are visible to other users. Only one text track per language can be active.',
            examples: ['true'],
          })
          .exactOptional(),
        language: z
          .string()
          .meta({
            description:
              'The language of the text track. For a complete list of valid languages, use the [/languages?filter=texttracks](https://developer.vimeo.com/api/endpoints/videos#GET/languages) endpoint.',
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
  getVideosVideoIdTexttracksTexttrackId: t.procedure
    .input(
      z.object({
        texttrack_id: z.number().meta({ examples: [12345] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .output(TextTrackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdTexttracksTexttrackId: t.procedure
    .input(
      z.object({
        texttrack_id: z.number().meta({ examples: [12345] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoIdTexttracksTexttrackId: t.procedure
    .input(
      z.object({
        texttrack_id: z.number().meta({ examples: [12345] }),
        video_id: z.number().meta({ examples: [258684937] }),
        active: z
          .boolean()
          .meta({
            description:
              'Whether the text track is active, meaning that it appears in the player. Only one text track per language, and type, can be active.',
            examples: ['true'],
          })
          .exactOptional(),
        language: z
          .string()
          .meta({
            description:
              'The language of the text track. For a full list of valid languages, use the [/languages?filter=texttracks](https://developer.vimeo.com/api/endpoints/videos#GET/languages) endpoint.',
            examples: ['en-US'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the text track.', examples: ['Commentary'] })
          .exactOptional(),
        type: z
          .enum(['captions', 'chapters', 'descriptions', 'metadata', 'subtitles'])
          .meta({ description: 'The text track type.' })
          .exactOptional(),
      }),
    )
    .output(TextTrackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdTimelinethumbnails: t.procedure
    .input(z.object({ video_id: z.number().meta({ examples: [258684937] }) }))
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdTimelinethumbnailsThumbnailId: t.procedure
    .input(
      z.object({
        thumbnail_id: z.number().meta({ examples: [12345] }),
        video_id: z.number().meta({ examples: [258684937] }),
      }),
    )
    .output(PictureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdVersions: t.procedure
    .input(
      z.object({
        video_id: z.number().meta({ examples: [258684937] }),
        file_name: z
          .string()
          .meta({ description: 'The name of the version', examples: ['untitled.mp4'] }),
        upload: z.object({
          approach: z
            .enum(['post', 'pull', 'streaming', 'tus'])
            .meta({ description: 'Upload approach' }),
          link: z
            .string()
            .meta({
              description:
                'If your upload approach is pull, Vimeo will download the video hosted at this public URL. This URL must be valid for at least 24 hours.',
              examples: ['https://example.com'],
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
            .meta({ description: 'Upload size', examples: ['13623861'] })
            .exactOptional(),
        }),
      }),
    )
    .output(VideoVersionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdVideos: t.procedure
    .input(
      z.object({
        video_id: z.number().meta({ examples: [258684937] }),
        filter: z.literal('related').exactOptional(),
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
})

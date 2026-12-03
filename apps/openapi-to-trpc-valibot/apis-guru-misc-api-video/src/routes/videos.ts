import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CaptionsListResponseSchema,
  ChapterSchema,
  ChaptersListResponseSchema,
  MetadataSchema,
  SubtitleSchema,
  VideoCreatePayloadSchema,
  VideoSchema,
  VideosListResponseSchema,
  VideostatusSchema,
} from '../components'

const t = initTRPC.create()

export const videosRouter = t.router({
  getVideos: t.procedure
    .input(
      v.object({
        title: v.optional(v.string()),
        tags: v.optional(v.array(v.string())),
        metadata: v.optional(v.array(v.string())),
        description: v.optional(v.string()),
        liveStreamId: v.optional(v.string()),
        sortBy: v.optional(v.string()),
        sortOrder: v.optional(v.string()),
        currentPage: v.optional(v.pipe(v.number(), v.integer()), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 25),
      }),
    )
    .output(VideosListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideos: t.procedure
    .input(VideoCreatePayloadSchema)
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoId: t.procedure
    .input(v.object({ videoId: v.string() }))
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoId: t.procedure.input(v.object({ videoId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchVideosVideoId: t.procedure
    .input(
      v.object({
        videoId: v.string(),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A brief description of the video.'),
            v.metadata({ examples: ['A film about good books.'] }),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.array(MetadataSchema),
            v.description(
              'A list (array) of dictionaries where each dictionary contains a key value pair that describes the video. As with tags, you must send the complete list of metadata you want as whatever you send here will overwrite the existing metadata for the video. [Dynamic Metadata](https://api.video/blog/endpoints/dynamic-metadata) allows you to define a key that allows any value pair.',
            ),
          ),
        ),
        mp4Support: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the player supports the mp4 format.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        panoramic: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the video is a 360 degree or immersive video.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        playerId: v.optional(
          v.pipe(
            v.string(),
            v.description('The unique ID for the player you want to associate with your video.'),
            v.metadata({ examples: ['pl4k0jvEUuaTdRAEjQ4Jfrgz'] }),
          ),
        ),
        public: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the video is publicly available or not. False means it is set to private. Default is true. Tutorials on [private videos](https://api.video/blog/endpoints/private-videos).',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of terms or words you want to tag the video with. Make sure the list includes all the tags you want as whatever you send in this list will overwrite the existing list for the video.',
            ),
            v.metadata({ examples: ['["maths", "string theory", "video"]'] }),
          ),
        ),
        title: v.optional(
          v.pipe(v.string(), v.description('The title you want to use for your video.')),
        ),
      }),
    )
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdCaptions: t.procedure
    .input(
      v.object({
        videoId: v.string(),
        currentPage: v.optional(v.pipe(v.number(), v.integer()), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 25),
      }),
    )
    .output(CaptionsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdCaptionsLanguage: t.procedure
    .input(v.object({ videoId: v.string(), language: v.string() }))
    .output(SubtitleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdCaptionsLanguage: t.procedure
    .input(v.object({ videoId: v.string(), language: v.string() }))
    .output(SubtitleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdCaptionsLanguage: t.procedure
    .input(v.object({ videoId: v.string(), language: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoIdCaptionsLanguage: t.procedure
    .input(
      v.object({ videoId: v.string(), language: v.string(), default: v.optional(v.boolean()) }),
    )
    .output(SubtitleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdChapters: t.procedure
    .input(
      v.object({
        videoId: v.string(),
        currentPage: v.optional(v.pipe(v.number(), v.integer()), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 25),
      }),
    )
    .output(ChaptersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdChaptersLanguage: t.procedure
    .input(v.object({ videoId: v.string(), language: v.string() }))
    .output(ChapterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdChaptersLanguage: t.procedure
    .input(v.object({ videoId: v.string(), language: v.string() }))
    .output(ChapterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdChaptersLanguage: t.procedure
    .input(v.object({ videoId: v.string(), language: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdSource: t.procedure
    .input(v.object({ videoId: v.string() }))
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdStatus: t.procedure
    .input(v.object({ videoId: v.string() }))
    .output(VideostatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdThumbnail: t.procedure
    .input(v.object({ videoId: v.string() }))
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoIdThumbnail: t.procedure
    .input(
      v.object({
        videoId: v.string(),
        timecode: v.pipe(
          v.pipe(v.string(), v.regex(/00:00:00.00/)),
          v.description(
            'Frame in video to be used as a placeholder before the video plays. \nExample: \'"00:01:00.000" for 1 minute into the video.\'\nValid Patterns: \n"hh:mm:ss.ms"\n"hh:mm:ss:frameNumber"\n"124" (integer value is reported as seconds) \nIf selection is out of range, "00:00:00.00" will be chosen.',
          ),
        ),
      }),
    )
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

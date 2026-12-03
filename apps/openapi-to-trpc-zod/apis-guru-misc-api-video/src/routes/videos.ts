import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        title: z.string().exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        metadata: z.array(z.string()).exactOptional(),
        description: z.string().exactOptional(),
        liveStreamId: z.string().exactOptional(),
        sortBy: z.string().exactOptional(),
        sortOrder: z.string().exactOptional(),
        currentPage: z.int().default(1).exactOptional(),
        pageSize: z.int().default(25).exactOptional(),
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
    .input(z.object({ videoId: z.string() }))
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoId: t.procedure.input(z.object({ videoId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchVideosVideoId: t.procedure
    .input(
      z.object({
        videoId: z.string(),
        description: z
          .string()
          .meta({
            description: 'A brief description of the video.',
            examples: ['A film about good books.'],
          })
          .exactOptional(),
        metadata: z
          .array(MetadataSchema)
          .meta({
            description:
              'A list (array) of dictionaries where each dictionary contains a key value pair that describes the video. As with tags, you must send the complete list of metadata you want as whatever you send here will overwrite the existing metadata for the video. [Dynamic Metadata](https://api.video/blog/endpoints/dynamic-metadata) allows you to define a key that allows any value pair.',
          })
          .exactOptional(),
        mp4Support: z
          .boolean()
          .meta({ description: 'Whether the player supports the mp4 format.', examples: [true] })
          .exactOptional(),
        panoramic: z
          .boolean()
          .meta({
            description: 'Whether the video is a 360 degree or immersive video.',
            examples: [false],
          })
          .exactOptional(),
        playerId: z
          .string()
          .meta({
            description: 'The unique ID for the player you want to associate with your video.',
            examples: ['pl4k0jvEUuaTdRAEjQ4Jfrgz'],
          })
          .exactOptional(),
        public: z
          .boolean()
          .meta({
            description:
              'Whether the video is publicly available or not. False means it is set to private. Default is true. Tutorials on [private videos](https://api.video/blog/endpoints/private-videos).',
            examples: [true],
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description:
              'A list of terms or words you want to tag the video with. Make sure the list includes all the tags you want as whatever you send in this list will overwrite the existing list for the video.',
            examples: ['["maths", "string theory", "video"]'],
          })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'The title you want to use for your video.' })
          .exactOptional(),
      }),
    )
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdCaptions: t.procedure
    .input(
      z.object({
        videoId: z.string(),
        currentPage: z.int().default(1).exactOptional(),
        pageSize: z.int().default(25).exactOptional(),
      }),
    )
    .output(CaptionsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdCaptionsLanguage: t.procedure
    .input(z.object({ videoId: z.string(), language: z.string() }))
    .output(SubtitleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdCaptionsLanguage: t.procedure
    .input(z.object({ videoId: z.string(), language: z.string() }))
    .output(SubtitleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdCaptionsLanguage: t.procedure
    .input(z.object({ videoId: z.string(), language: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoIdCaptionsLanguage: t.procedure
    .input(
      z.object({ videoId: z.string(), language: z.string(), default: z.boolean().exactOptional() }),
    )
    .output(SubtitleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdChapters: t.procedure
    .input(
      z.object({
        videoId: z.string(),
        currentPage: z.int().default(1).exactOptional(),
        pageSize: z.int().default(25).exactOptional(),
      }),
    )
    .output(ChaptersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdChaptersLanguage: t.procedure
    .input(z.object({ videoId: z.string(), language: z.string() }))
    .output(ChapterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdChaptersLanguage: t.procedure
    .input(z.object({ videoId: z.string(), language: z.string() }))
    .output(ChapterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdChaptersLanguage: t.procedure
    .input(z.object({ videoId: z.string(), language: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdSource: t.procedure
    .input(z.object({ videoId: z.string() }))
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdStatus: t.procedure
    .input(z.object({ videoId: z.string() }))
    .output(VideostatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdThumbnail: t.procedure
    .input(z.object({ videoId: z.string() }))
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoIdThumbnail: t.procedure
    .input(
      z.object({
        videoId: z.string(),
        timecode: z
          .string()
          .regex(/00:00:00.00/)
          .meta({
            description:
              'Frame in video to be used as a placeholder before the video plays. \nExample: \'"00:01:00.000" for 1 minute into the video.\'\nValid Patterns: \n"hh:mm:ss.ms"\n"hh:mm:ss:frameNumber"\n"124" (integer value is reported as seconds) \nIf selection is out of range, "00:00:00.00" will be chosen.',
          }),
      }),
    )
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

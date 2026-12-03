import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PodcastChaptersSchema, VideoPrivacySetSchema } from '../components'

const t = initTRPC.create()

export const feedsRouter = t.router({
  getFeedsVideoCommentsFormat: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
        videoId: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
        accountName: z.string().exactOptional(),
        videoChannelId: z.string().exactOptional(),
        videoChannelName: z.string().exactOptional(),
        isLocal: z.boolean().exactOptional(),
        onLocalVideo: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedsVideosFormat: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
        accountId: z.string().exactOptional(),
        accountName: z.string().exactOptional(),
        videoChannelId: z.string().exactOptional(),
        videoChannelName: z.string().exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        isLocal: z.boolean().exactOptional(),
        include: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(2),
            z.literal(4),
            z.literal(8),
            z.literal(16),
            z.literal(32),
          ])
          .exactOptional(),
        privacyOneOf: VideoPrivacySetSchema.exactOptional(),
        hasHLSFiles: z.boolean().exactOptional(),
        hasWebVideoFiles: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedsSubscriptionsFormat: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
        accountId: z.string(),
        token: z.string(),
        sort: z
          .string()
          .meta({ examples: ['-createdAt'] })
          .exactOptional(),
        nsfw: z.enum(['true', 'false']).exactOptional(),
        isLocal: z.boolean().exactOptional(),
        include: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(2),
            z.literal(4),
            z.literal(8),
            z.literal(16),
            z.literal(32),
          ])
          .exactOptional(),
        privacyOneOf: VideoPrivacySetSchema.exactOptional(),
        hasHLSFiles: z.boolean().exactOptional(),
        hasWebVideoFiles: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedsPodcastVideosXml: t.procedure
    .input(
      z.object({
        videoChannelId: z.string().exactOptional(),
        playlistId: z.string().exactOptional(),
        enclosurePreference: z.enum(['video-only', 'audio-only']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedsPodcastVideoChaptersJson: t.procedure
    .input(z.object({ videoId: z.string() }))
    .output(PodcastChaptersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

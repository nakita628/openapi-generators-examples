import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { VideoPrivacySetSchema } from '../components'

const t = initTRPC.create()

export const feedsRouter = t.router({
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
          .union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)])
          .exactOptional(),
        privacyOneOf: VideoPrivacySetSchema.exactOptional(),
        hasHLSFiles: z.boolean().exactOptional(),
        hasWebtorrentFiles: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedsVideoCommentsFormat: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
        videoId: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
        accountName: z.string().exactOptional(),
        videoChannelId: z.string().exactOptional(),
        videoChannelName: z.string().exactOptional(),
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
          .union([z.literal(0), z.literal(1), z.literal(2), z.literal(4), z.literal(8)])
          .exactOptional(),
        privacyOneOf: VideoPrivacySetSchema.exactOptional(),
        hasHLSFiles: z.boolean().exactOptional(),
        hasWebtorrentFiles: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

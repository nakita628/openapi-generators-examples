import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { VideoPrivacySetSchema } from '../components'

const t = initTRPC.create()

export const feedsRouter = t.router({
  getFeedsSubscriptionsFormat: t.procedure
    .input(
      v.object({
        format: v.picklist(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
        accountId: v.string(),
        token: v.string(),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
        nsfw: v.optional(v.picklist(['true', 'false'])),
        isLocal: v.optional(v.boolean()),
        include: v.optional(
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8)]),
        ),
        privacyOneOf: v.optional(VideoPrivacySetSchema),
        hasHLSFiles: v.optional(v.boolean()),
        hasWebtorrentFiles: v.optional(v.boolean()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedsVideoCommentsFormat: t.procedure
    .input(
      v.object({
        format: v.picklist(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
        videoId: v.optional(v.string()),
        accountId: v.optional(v.string()),
        accountName: v.optional(v.string()),
        videoChannelId: v.optional(v.string()),
        videoChannelName: v.optional(v.string()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedsVideosFormat: t.procedure
    .input(
      v.object({
        format: v.picklist(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
        accountId: v.optional(v.string()),
        accountName: v.optional(v.string()),
        videoChannelId: v.optional(v.string()),
        videoChannelName: v.optional(v.string()),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-createdAt'] }))),
        nsfw: v.optional(v.picklist(['true', 'false'])),
        isLocal: v.optional(v.boolean()),
        include: v.optional(
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(4), v.literal(8)]),
        ),
        privacyOneOf: v.optional(VideoPrivacySetSchema),
        hasHLSFiles: v.optional(v.boolean()),
        hasWebtorrentFiles: v.optional(v.boolean()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

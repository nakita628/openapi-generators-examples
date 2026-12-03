import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FeedIdSchema, FeedSchema } from '../components'

const t = initTRPC.create()

export const feedsRouter = t.router({
  getFeeds: t.procedure.output(z.object({ feeds: z.array(FeedSchema) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFeeds: t.procedure
    .input(
      z.object({
        name: z.string().min(1).max(100),
        url: z.url().max(2000),
        enabled: z.boolean(),
        importTags: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(FeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedsFeedId: t.procedure
    .input(z.object({ feedId: FeedIdSchema }))
    .output(FeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFeedsFeedId: t.procedure.input(z.object({ feedId: FeedIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchFeedsFeedId: t.procedure
    .input(
      z.object({
        feedId: FeedIdSchema,
        name: z.string().min(1).max(100).exactOptional(),
        url: z.url().max(2000).exactOptional(),
        enabled: z.boolean().exactOptional(),
        importTags: z.boolean().exactOptional(),
      }),
    )
    .output(FeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsFeedIdFetch: t.procedure.input(z.object({ feedId: FeedIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

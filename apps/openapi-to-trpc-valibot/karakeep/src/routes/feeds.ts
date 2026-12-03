import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FeedIdSchema, FeedSchema } from '../components'

const t = initTRPC.create()

export const feedsRouter = t.router({
  getFeeds: t.procedure.output(v.object({ feeds: v.array(FeedSchema) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFeeds: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        url: v.pipe(v.string(), v.url(), v.maxCodePoints(2000)),
        enabled: v.boolean(),
        importTags: v.optional(v.boolean(), false),
      }),
    )
    .output(FeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedsFeedId: t.procedure
    .input(v.object({ feedId: FeedIdSchema }))
    .output(FeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFeedsFeedId: t.procedure.input(v.object({ feedId: FeedIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchFeedsFeedId: t.procedure
    .input(
      v.object({
        feedId: FeedIdSchema,
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        url: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(2000))),
        enabled: v.optional(v.boolean()),
        importTags: v.optional(v.boolean()),
      }),
    )
    .output(FeedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsFeedIdFetch: t.procedure.input(v.object({ feedId: FeedIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
